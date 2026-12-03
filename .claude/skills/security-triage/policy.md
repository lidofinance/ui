# Security triage policy

Long-lived decisions about dependency alerts on this repository. Read this before triaging anything,
and hand it to every subagent.

Edit it like source: a new "we don't upgrade X" line is a pull request with a reason attached, not
something decided in the middle of a run.

---

## Rules that are not up for discussion

These exist because a run reached the wrong answer once, or because the right answer is a decision
somebody already made. Do not argue past them, and do not let a subagent argue past them.

### Never upgrade

- **`react` / `react-dom` peer ranges** — the packages declare `^18` (or `16 || 17 || 18` in
  `lido-ui`) as peers. Widening or raising a peer range changes what every consuming product must
  install; that is a release decision, never part of an automated dependency run.
- **`styled-components` peer range in `lido-ui`** — same reason. `lido-ui` is deprecated; its
  public contract is frozen.

Alerts that can only be closed by touching one of these get "Needs a human", never an edit.

### Known bad fixes

- **`vitest` bump re-resolving `vite`** — vitest 4 declares `vite ^6 || ^7 || ^8`, so a fresh
  resolution picks vite 8, which `@vitejs/plugin-react` 4 does not support. Keep vite on 7.x with
  `yarn set resolution "vite@npm:^6.0.0 || ^7.0.0 || ^8.0.0" npm:7.3.8` until plugin-react moves on.
- **`NodeJS.*` types in browser source** — vitest 3's `vitest/globals` leaked Node typings into
  `lido-ui`'s production declaration build; vitest 4 does not. Use `ReturnType<typeof setTimeout>`
  and similar instead of adding Node types to a browser package.

### Checks that rewrite files

These exercise a package properly but cannot be verification gates, because they write into the
repository. They go into the report as steps for the developer, paired with the command that undoes
them.

- **`svgo` / `@svgr/*`** → `yarn workspace <pkg> icons:convert`, undone with
  `git checkout -- packages/<pkg>/src/icons`. The icon conversion is the only thing that exercises
  the SVG pipeline, but it rewrites generated icon components.

---

## Repository topology

One Yarn 4 project (node-modules linker, PnP off) with workspaces under `packages/*`:
`lido-ui`, `lido-landing-ui`, `lido-app-ui`, `lido-shared-ui`. One lockfile at the root. The
`resolutions` block in the root `package.json` applies to every workspace — **but only inside this
repository** (see below).

The default branch is **`main`**. `develop` is stale; branch from `main`.

**Only these files are ever edited by a triage run:**

```
package.json          yarn.lock
packages/lido-ui/package.json
packages/lido-landing-ui/package.json
packages/lido-app-ui/package.json
packages/lido-shared-ui/package.json
```

Plus **source files under `packages/*/src`**, only in the fix wave and only to adapt to a bump
(e.g. a type that moved), never to silence a gate. Workflows, configs, `.nvmrc` and the
`Dockerfile` are out of scope for a triage run — a needed change there goes to "Needs a human".

Lockfiles are never hand-edited — they follow from the manifests when the install runs (`yarn
install`, `yarn up -R`, `yarn set resolution` are all fine; editing `yarn.lock` text is not).

## What actually ships

This is a **component library published to npm**, not a deployed application. That changes what
"reachable" means.

- **Shipped to consumers**: the `dist/` of each package plus whatever is listed under its
  `dependencies` (and `peerDependencies`, which the consumer installs). Today that is a short list:
  `classnames`, `react-jazzicon`, `react-collapsed`, `react-toastify`, `react-transition-group`,
  `ua-parser-js`, `use-callback-ref`, `styled-system`, `@styled-system/should-forward-prop`, and the
  internal `@lidofinance/lido-shared-ui`. Rollup bundles the package's own source; external deps are
  resolved by the consumer's package manager.
- **Root `resolutions` do not reach consumers.** A resolution here only changes what this repo
  installs. If a vulnerable package sits under a *shipped* dependency, the fix that protects
  consumers is raising that direct dependency in the package's `package.json` — a resolution only
  silences the alert here.
- **Everything else is tooling**: Vitest, Storybook (7 and 8 lines), Rollup/Babel/PostCSS,
  ESLint/Stylelint, `@storybook/test-runner` and its puppeteer/playwright stack,
  `multi-semantic-release` with `@semantic-release/*` and `npm`/`pacote`/`node-gyp`. None of it ends
  up in what consumers download.
- **Storybook is deployed as static files.** The `Dockerfile` builds `storybook-static` and serves it
  with `serve`; there is no Storybook dev server, no Vite server, no Express in production. Advisories
  that need the dev server, a request path, or the Storybook manager's Node side are not reachable
  there. The browser bundle Storybook ships (`@storybook/preview-api`, `qs` inside it, etc.) *is*
  served to visitors of the preview site.
- **Release tooling runs in CI with publish credentials** (`NPM_TOKEN`, `GITHUB_TOKEN`) on pushes to
  `main`/`develop`. Network-facing or archive-extracting code in that chain (`undici` under
  `@semantic-release/github`, `tar` under `npm`/`pacote`) talks only to the npm registry and GitHub
  API, but it runs with secrets — prefer fixing over dismissing when a cheap fix exists.

A vulnerability that needs an input path this repository never exposes is not reachable, and the
honest verdict is **no-action** with that reasoning spelled out.

## Dependency scope

- Dependabot's `scope: "runtime"` on a `yarn.lock` alert means nothing here — it is set for most
  transitive entries regardless of who pulls them in. **Check what actually pulls the package in**
  (`yarn why`) before assuming it ships.
- A package is shipped only if it is reachable from some workspace's `dependencies`. Everything else
  is build, test, docs or release tooling — still worth fixing when cheap, since it clears the alert
  list and keeps the signal useful, but the risk profile is different.

## Choosing a fix

- **Direct dependency** — bump the range in the owning `package.json`, keeping the existing prefix
  style (`^`, `~`, or an exact pin — most deps here are exact pins). Several workspaces often declare
  the same dev dependency (`vitest` in all four); bump them **together** to the same version.
- **Transitive dependency, patch inside every declared range** — refresh the lockfile with
  `yarn up -R <pkg>` (action `refresh-lockfile`). No resolution: a pin outlives the reason for it and
  has to be maintained by hand afterwards. Check after the install that every vulnerable copy moved —
  a parent with a tilde range (`~6.15.1`) stays where it is.
- **Transitive dependency, patch outside some parent's range** — add or raise an entry in the root
  `resolutions` block, only within the floors below; otherwise it is a parent upgrade. When you add or
  raise a resolution, **also raise the direct declaration of the same package** in any workspace
  that declares it — otherwise the two drift and the next run has to reconcile them.
- **Transitive under a shipped dependency** — raise the shipped direct dependency (that protects
  consumers). A resolution alone is not a fix for consumers; if it is the only option, say so in the
  report.
- **No patched version exists** — needs a human. Say so plainly and note whether the package is
  reachable at all, since an unreachable one with no patch is usually a dismissal.
- **Two major lines of the same package installed at once** — the trap. A single resolution covers
  one line and quietly leaves the other vulnerable. Selective resolutions pin each range separately:
  `"pkg@^7.0.0": "7.5.11"` next to `"pkg@^8.0.0": "8.21.0"`. Name both lines and what pulls each in.
- **The fix is really an upgrade of the parent** — name the parent that owns the transitive package,
  rather than only explaining why a resolution would not work. Storybook 7 packages linger next to
  Storybook 8 here; an alert only reachable through the 7 line may close by removing what still pulls
  it in, which is a human call.
- **Major bump of a direct dependency** — allowed for tooling, only when the migration is small and
  obvious. The gates decide: if it breaks types, lint, tests or the build and cannot be adapted in
  one focused pass, revert it and hand it over. A major bump of a **shipped** dependency is never
  made in a triage run — it is a release decision.

## Floors a fix must clear

- Never target a version **below the published patch** the advisory names.
- Never target a version **below what is already installed**.
- Never target a version that **does not exist on the registry** — confirm with
  `yarn npm info <pkg> --fields versions --json` before writing it.
- A package on the never-upgrade list above is not fixed at all, whatever the alert says.
- Never write a resolution **outside the range a consumer declares**. Read the ranges from
  `yarn why <pkg>` first; forcing `6.x` onto a parent that asks for `^5` installs without complaint
  and breaks at runtime. If the patch only exists on a line the consumer does not accept, the fix is
  the parent upgrade, or it needs a human.
- Never raise a pin for a package **nothing installs any more**. When a bump removes the last
  consumer, leave the existing resolution as it is and say so in the report.
- A bump must still satisfy the Node version in `.nvmrc`, the `Dockerfile` (`node:24.x-alpine`) and
  `engines` in the root `package.json` (`>=20 <25`) — compare the new version's `engines` before
  writing it. CI installs with `yarn install --immutable`, so the lockfile must be committed together
  with the manifests.
- A bump of a **shipped** dependency must not raise the consumer-facing requirements: check its
  `engines` and peer dependencies against the package's `browserslist` and peer ranges.

## Releases

Every merge to `main` runs `multi-semantic-release`. Only `feat`/`fix`/`perf` commits publish.

- Changes limited to tooling and the root lockfile → suggest `chore(deps): ...` (no release).
- A change to a **shipped** dependency in `packages/*/package.json` → suggest `fix(deps): ...`
  scoped to the package, so consumers get a patch release.

## Writing the dismissal text

When the verdict is no-action because the vulnerable code is not reachable, produce the text the
on-call developer pastes into the Dependabot UI.

- `reason` is normally **`Vulnerable code is not actually used`**.
- The comment is one or two sentences with the concrete reason: dev-only tooling, not in any
  workspace's `dependencies`, Storybook served as static files, release-only code talking to npm and
  GitHub only. Someone auditing the repo in six months should be able to tell whether the reasoning
  still holds.
- Do not write a dismissal for anything you are not confident about. Unknown reachability plus a
  cheap available fix means **fix it**, not dismiss it.
- A dismissal only belongs on a group nothing was changed for. Never attach one to a bump.
