---
name: security-triage
description: Walk every open Dependabot security alert on this repository (lidofinance/ui), prepare the fixes that are safe to prepare, and explain the ones deliberately left alone. Groups the alerts, fans out subagents for the judgement calls, edits manifests, verifies against a baseline, isolates and reverts whatever breaks, runs a code review over the resulting diff and fixes what it finds, and writes a report. Use when asked to handle Dependabot alerts, security advisories, or the weekly vulnerability pass.
---

# Dependabot triage

One pass over every open alert. You collect them, decide what happens to each package, make the
changes, prove nothing broke, have the result reviewed, and write up what is left.

Read `policy.md` next to this file before anything else. It holds the standing decisions — what is
never upgraded, what actually ships to consumers, which files may be edited — and you hand it to
every subagent you spawn.

**Nothing is staged, committed or pushed, and nothing is written back to GitHub.** Dismissals come
out as text the developer pastes into the Dependabot UI themselves.

---

## 0. Before starting

```bash
gh auth status                  # must be logged in and able to read security alerts
git status --porcelain          # must be empty
nvm use && node -v && yarn -v   # must match .nvmrc and packageManager (Yarn 4)
```

**A clean tree is load-bearing, not politeness.** Isolating a broken bump means `git checkout --`
over the manifests and the lockfile, which would silently swallow uncommitted edits in the same
files. If the tree is dirty, stop and say so.

The base branch is `main` (`develop` is stale here):

```bash
git checkout main && git pull --ff-only
git checkout -b chore/dependabot-$(date +%Y-%m-%d)
```

Keep a scratch directory for this run (`$SCRATCH` below) — baseline output, verdicts, notes. Use
your scratchpad, not the repository.

## 1. Collect the alerts

```bash
gh api --paginate '/repos/lidofinance/ui/dependabot/alerts?state=open&per_page=100' \
  --jq '.[] | {n: .number, url: .html_url, pkg: .dependency.package.name,
               manifest: .dependency.manifest_path, scope: .dependency.scope,
               sev: .security_advisory.severity, ghsa: .security_advisory.ghsa_id,
               summary: .security_advisory.summary,
               range: .security_vulnerability.vulnerable_version_range,
               patched: .security_vulnerability.first_patched_version.identifier}'
```

Use `--jq` rather than piping raw JSON: `--paginate` concatenates one array per page, and advisory
descriptions are full of brackets, so parsing the raw stream by eye goes wrong.

**Group by `pkg`.** The same package often has one alert on `yarn.lock` and one per workspace
`package.json` (`vitest` shows up five times) — that is one unit of work: one decision, one edit,
one verdict. Sort by highest severity first.

Settle two kinds of group immediately, without a subagent:

- The package is on the **never-upgrade** list in `policy.md` → needs a human or dismissal, no edit.
- Every installed version is **already at or above** the published patch → nothing to do; the alert
  closes on its own when GitHub rescans.

An alert whose `manifest` is not one of the files `policy.md` lists goes in the report as
uncovered — do not guess at it.

## 2. Baseline

What counts as a regression is a *new* diagnostic, not an exit code, so record what is already there
first. Run every gate through Turbo with `--force`: a cache hit replays an old log and says nothing
about the dependencies installed now.

```bash
yarn install
T="yarn turbo run --force --ui=stream --output-logs=errors-only"
$T types           > $SCRATCH/base-types.txt    2>&1
$T lint            > $SCRATCH/base-lint.txt     2>&1
$T lint:css        > $SCRATCH/base-lint-css.txt 2>&1
$T test            > $SCRATCH/base-test.txt     2>&1
$T check:coverage  > $SCRATCH/base-coverage.txt 2>&1
$T build size      > $SCRATCH/base-build.txt    2>&1
```

Record every exit code too. When comparing later, **normalise before diffing**: strip Turbo task
hashes, timings, line and column numbers, so an unrelated shift does not read as a new error. Drop
lint *warnings* on both sides; they do not fail CI either.

If `yarn install` itself fails here, stop. Without a working baseline there is nothing to compare
against.

## 3. Gather the facts, then triage

For each group that needs a decision, collect what can be established rather than guessed:

```bash
yarn why <pkg>                                     # installed versions and who pulls them in
grep -n '"<pkg>"' package.json packages/*/package.json
yarn npm info <pkg> --fields versions,engines --json
```

Note whether the package is declared directly (and in which workspaces, under `dependencies` or
`devDependencies`), whether a `resolutions` entry already exists, whether it is reachable from any
workspace's **`dependencies`** (shipped) or only from tooling, and whether **more than one major
line is installed** — that last one is the trap `policy.md` warns about.

Then launch one `security-triage-decide` subagent per group, **all in one message** so they run
concurrently. They are read-only, so parallelism is safe. Give each one the group's facts, the
alerts, and the path to `policy.md`. (If the agent type is not registered in the session, spawn a
general-purpose agent with the content of `.claude/agents/security-triage-decide.md` as its brief
and tell it not to edit anything.)

Check every verdict that comes back against the floors in `policy.md` — published patch, installed
version, registry existence, never-upgrade list, consumer ranges. A verdict that fails one of those
is not applied; it becomes an open question with the reason recorded. A verdict with no real
reasoning behind it is the same: for a no-action group that text *is* the dismissal comment, so an
empty one is worse than no verdict at all.

## 4. Apply, then isolate

Make **every** version change first — manifest edits, then `yarn install`, then one
`yarn up -R <pkg> <pkg> ...` for all `refresh-lockfile` groups — then verify once with the same gate
commands as the baseline, plus `yarn install --immutable` (what CI runs). Compare each against its baseline. Clean → done, and that is the common case.

Dirty → find the culprit by halving, not by inspection:

```bash
git checkout -- package.json yarn.lock packages/*/package.json
# re-apply half the changes, reinstall, re-run the gates, repeat
```

Reset the manifests **every time** before applying a subset. Skipping that once gives a wrong answer
silently — the tree still holds the previous attempt's edits.

Keep the loop mechanical. It is boring on purpose, and the boredom is what makes it correct.

## 5. The fix wave

Two kinds of group are left: a version change the gates rejected, and a group no plain bump could
close. Both need edit access and both are handled the same way.

Before each one, **record what every already-modified file holds** — copy them into your scratch
directory. That copy is the only thing a revert can work from, and it has to be the exact bytes, not
a memory of what changed.

Then run `security-triage-fix` subagents **one at a time** — they share a working tree, so parallel
runs would race. Give each the group's facts, the failure output where there is one, and
`policy.md`.

Verify the **whole wave at once**, not after each edit.

If the wave comes back dirty, revert edits **newest first**, re-checking after each: a later edit may
only break because of an earlier one, and undoing them in the other order blames the wrong change.

An agent that reports a fix but changed no file did not fix anything. Check the tree, not the claim.

## 6. Code review

The gates only prove that types, lint, tests and the library build did not regress. They say nothing
about a resolution that forces a consumer outside its declared range, a pin left behind for a
package nothing installs any more, a bump whose `engines` no longer match the Node in `.nvmrc` or the
`Dockerfile`, or a shipped dependency whose new version raises what consumers must run. Those are
what a reviewer finds afterwards, so the review happens here, inside the run.

Run it whenever the tree differs from the branch head. Invoke the `code-review` skill through the
Skill tool, at `medium`, over the working-tree diff:

```
code-review medium
```

No `--comment` (nothing is written to GitHub) and no `--fix` (edits in this run go through the floors
and the gates, not around them). Never `max` or `ultra`. Tell it `yarn.lock` is generated: it is
evidence for what got installed, not something to review line by line.

Then, for **every** finding:

1. **Check it against the tree.** `yarn why`, the manifest, the workflow file it names. A finding is
   a claim until you have seen what it points at.
2. **Real and inside the change** → fix it, subject to the floors in `policy.md`. Anything touching
   source goes to a `security-triage-fix` subagent, one at a time, with the same file snapshot as in
   the fix wave.
3. **Real, but the only way through is to silence it or to widen the change** → revert that group
   and move it to "Needs a human" with the finding as the reason.
4. **Real, but about code this run did not touch** → report it, do not fix it.
5. **Not real** → record it with the evidence that refutes it. Do not drop it silently.

Any edit made here invalidates the gates: run the full cycle from step 4 again. Then run the review
**once more** over the new diff. Two rounds at most — whatever is still open after the second goes
into the report as an open finding.

If the `code-review` skill is not available in the session, report the review as **skipped**, with
the reason — never as passed — and make "run `/code-review`" the first item under "Check by hand".

## 7. Storybook build

`yarn build` already ran as a gate. Storybook is deployed (Dockerfile, GitHub Pages) but not part of
the cheap gates, so when anything Storybook-, Vite-, Babel- or PostCSS-related moved, run it once over
a set that passed the gates and the review:

```bash
yarn turbo run build-storybook --force --ui=stream --output-logs=errors-only
```

A failure here is not automatically your doing. Before counting it, find out whether it predates the
run: stash the changes, **reinstall**, build again, then restore.

```bash
git stash push --include-untracked -m "triage build probe"
yarn install && yarn turbo run build-storybook --force
git stash pop && yarn install
```

That stash is the one moment the tree looks clean while a whole run's work is hidden. If the pop
fails, stop and say so loudly rather than carrying on.

## 8. Check what actually closed

A change can land cleanly and still leave a vulnerable copy behind, usually when two major lines are
installed. Re-read the installed versions after the final install and, **per alert**, check whether
any surviving version still falls inside that alert's vulnerable range.

Saying "closes #302" in one section and "#302 stays open" in another is worse than either alone. If a
copy survived, say which alerts stay open and what pulls the old copy in (`yarn why <pkg>`).

## 9. Browser smoke, if it is worth it

Only when a **shipped** dependency or the Storybook toolchain changed and the gates are clean. Start
the matching Storybook through the session's preview tools — never via Bash. If the developer's
local `.claude/launch.json` (git-ignored) has no config for it, the commands are
`yarn storybook:ui` (5555), `yarn storybook:landing` (5556), `yarn storybook:app` (5557). Open the stories of the
components that use the changed package, read the console, move on.

**This is a smoke check** — did it come up, is the console clean. No screenshots, no visual
regression, no Figma comparison. Skip it if preview tools are unavailable and put the stories in the
report instead.

## 10. Report

Write `.security-triage/report-<date>.md` (git-ignored):

- **Summary** — alerts open, groups triaged, fixes prepared and how many alerts they close, ready to
  dismiss, waiting on a human, already satisfied.
- **Applied** — every edit with file, from, to. For each group: which alerts it closes, and where a
  vulnerable copy survived, which alerts **stay open** and why.
- **Release impact** — whether any shipped dependency changed, and the suggested commit type from
  `policy.md` (`chore(deps):` vs `fix(deps):`), with a ready commit message as text.
- **Check by hand** — numbered *actions*, in the order worth doing them. Only things that could not
  be done for the developer. **Never** an install, a lockfile regeneration, a type-check, a lint
  run, a test, a build or a code review — those already happened.
- **Dismiss in the Dependabot UI** — per group: alert links, reason, comment, ready to paste.
- **Needs a human** — no fix exists, or the call is a product or release decision. Say what has to
  be decided.
- **Code review** — level and number of rounds, then every finding and what happened to it. "No
  findings" is stated explicitly; a skipped review is stated as skipped.
- **Verification** — which gates ran, which regressed, what was already failing beforehand, what was
  skipped and why. The gate results are the ones from **after** the last review fix.
- **Changed files.**

Then tell the developer plainly: nothing was staged or committed, review the diff, and how to get
back to the branch they started on.

---

## Rules

> **Never commit, stage or push.** No `git add`, no `git commit`. The developer reviews the
> changeset. If asked for a commit message, write it out as text.

> **Never write back to GitHub.** `gh` is used to read alerts and nothing else. Dismissals are pasted
> by a human.

> **Never call a run finished with the review missing or its findings unanswered.**

> **Never hand-edit a lockfile.** It follows from the manifests when the install runs.

> **Never silence a failure.** Casting to `any`, disabling a lint rule, deleting or skipping a test,
> loosening a type until an error goes away — that moves a real failure past a gate that exists to
> catch it. If that is the only way through, the fix was not made.

> **Never update visual or Storybook snapshots** to make a gate pass.

- Stop and ask when a fix would need a product or release decision, or when the working tree is not
  clean.
- If you are interrupted mid-run, say where you stopped and how to get the tree back:
  `git checkout -- . && git clean -fd` returns to the branch head, and `git stash list` is worth
  checking if it happened during the build probe.
- `node_modules` is reinstalled many times over a run, so hand-patched packages, `yalc` links and
  `yarn link` will not survive one. Say so if the developer has any.
