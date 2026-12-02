---
name: lido-app-ui-from-figma
description: Build an app screen with the published @lidofinance/lido-app-ui component library from a Figma mockup — setting up a fresh project to consume it, mapping Figma layers/variants onto existing components and design tokens instead of hand-rolling CSS, and falling back cleanly when a piece genuinely isn't in the library yet. Use when a dev has (or is given) a figma.com link and needs to turn it into React code on top of lido-app-ui. Not for changing lido-app-ui itself — that's `figma-component-port`, a sibling skill in the lidofinance/ui monorepo.
---

# Building app UI from Figma with `@lidofinance/lido-app-ui`

## Portability

This skill is self-contained: it only assumes the published npm package
`@lidofinance/lido-app-ui` (plus its peer/`lido-shared-ui` re-exports), not
the `lidofinance/ui` monorepo source. It's written to live in *this* repo
(`.claude/skills/lido-app-ui-from-figma/SKILL.md`) but is meant to be copied
as-is into any consuming app's own `.claude/skills/` directory — do not add
monorepo-relative paths or assume the target repo has this source checked
out anywhere.

If you *are* working inside the `lidofinance/ui` monorepo itself (adding a
component to the library, not consuming it in an app) — stop and use
`figma-component-port` instead. This skill is for the other direction:
treat `lido-app-ui` as a black-box dependency and build *around* it.

## 0. Scope check

Ask (or infer from the repo): is the target app's design system actually
`lido-app-ui`, or `lido-landing-ui`? `lido-app-ui` is for app/widget
products (dashboards, forms, wallet-connected flows); `lido-landing-ui` is
for marketing/landing pages. Wrong package = wrong token prefix and a
missing component for half the screen. If genuinely unclear, ask the user
rather than guessing from vibes.

## 1. Project setup (skip if already wired up)

Check first — don't redo work that's already there:

```bash
grep -r "@lidofinance/lido-app-ui" package.json
grep -r "lido-app-ui/index.css" src 2>/dev/null
```

If not installed yet:

```bash
yarn add @lidofinance/lido-app-ui @lidofinance/lido-shared-ui
# peer deps the package expects — check its package.json for current versions
yarn add react@^18 react-dom@^18 @inline-svg-unique-id/react@^1.2.3
```

Import the stylesheet **once**, at the app's entry point (not per-component
— it carries the whole `--lido-app-ui-*` token layer, the bundled Manrope
font, and every component's CSS):

```tsx
import '@lidofinance/lido-app-ui/index.css'
```

Wrap the app (or the subtree that uses these components) in a theme
provider — components read colors from the `data-lido-theme` attribute, not
from props, so without one they fall back to whatever the ambient
attribute/system preference resolves to:

```tsx
import { ThemeProvider, CookieThemeProvider } from '@lidofinance/lido-app-ui'

// static theme, no user toggle:
<ThemeProvider themeName='light'>{children}</ThemeProvider>

// theme resolved from override → URL query → cookie → initial value →
// system preference → default, with a toggler available:
<CookieThemeProvider>{children}</CookieThemeProvider>
```

If the product needs a theme switch control, pair `CookieThemeProvider`
with `ThemeToggler` (also re-exported). Don't build a custom light/dark
switch — it already handles the cookie persistence.

Optional, only if the app wants typography mixins / breakpoint globals via
PostCSS (`postcss-mixins` + `postcss-custom-media`) instead of plain CSS —
see the package README's `Customization` section for the exact
`postcss.config.js` wiring. Skip this for a plain CSS or CSS-modules setup;
components work fine without it.

## 2. Read the Figma mockup

Load the Figma MCP server's own `figma-use` skill before any
`get_design_context`/`get_screenshot` call — it's enforced by that tool's
own description, not optional here.

1. `get_metadata` on the frame/section node first if it's more than one
   component — gives you every layer name and its rough structure in one
   call, cheaper than drilling node-by-node.
2. For each distinct UI chunk, `get_design_context` (React output is fine
   to read for structure/spacing/state logic — never paste it verbatim,
   it won't use this library's components or tokens) and `get_screenshot`
   for a visual reference to compare against later.
3. Note the **exact variant matrix** per chunk (e.g. a button that's
   `primary` filled vs `outline` vs disabled, a card that's selected vs
   not) — this is what you match against the component's own prop types
   in step 3, not something to re-derive from CSS.

## 3. Map Figma layers onto existing components — don't hand-roll first

Before writing any new markup/CSS for a piece of the mockup, check whether
it's already a `lido-app-ui` component. Current catalog (import names from
`@lidofinance/lido-app-ui`; browse live, with all variants, at
[ui.lido.fi/lido-app-ui](https://ui.lido.fi/lido-app-ui/)):

| Figma pattern | Likely component |
| --- | --- |
| Filled/outline/ghost button, with loading spinner | `Button` (`variant`: `primary`/`outline`/`subtle`/`ghost`/`error`, `size`: `big`/`small`, `loading`, `iconLeft`/`iconRight`) |
| Icon-only button | `IconButton` |
| Text input, amount input with max/balance | `Input`, `RichInput` |
| Token amount display (icon + symbol + value) | `TokenAmount`, `TokenIcon` |
| Token/chain picker dropdown | `TokenSelector` |
| Pill/status label | `Tag`, `Badge`, `Counter` |
| Segmented tabs / toggle group | `SegmentedControl`, `SegmentedControlCard`, `Tabs` |
| Checkbox / radio / toggle switch | `Checkbox`, `RadioButton`, `Switch` |
| Slider / range input | `Slider` |
| Card container, small stat card | `Card`, `SmallCard`, `StatItem` |
| Collapsible section | `Accordion` |
| Inline banner/alert/toast | `Banner`, `MessageBox`, `Notification` |
| Modal/dialog | `Modal` |
| Avatar / identicon | `Identicon` |
| Section heading | `SectionTitle` |
| Link styled as text | `TextLink` |
| Transaction/status pill (pending/success/failed) | `TxStatus` |
| List of label/value rows | `DataList` |
| Tooltip on hover | `Tooltip` |
| Headings/body text styles | `Typography` components, or the CSS typography classes/mixins |
| Any icon glyph (chain logo, protocol logo, token logo, wallet logo, generic icon) | `src/icons` — check `base`, `chains`, `protocols`, `token`, `wallets` categories before drawing a new SVG |

If a component exists, read its exported prop type (TypeScript types ship
with the package — hover/go-to-definition works without needing monorepo
source) to confirm the variant matrix from Figma actually matches what the
component supports. A mismatch (Figma shows a state the component has no
prop for) is the signal to go to §5, not to fork the component's CSS.

## 4. Match tokens, not hex values

The package ships CSS custom properties under the `--lido-app-ui-*`
prefix (colors, `--lido-app-ui-border-radius-*`, spacing, typography
scale, shadows) — defined in the published `styles/tokens.css` inside
`node_modules/@lidofinance/lido-app-ui/`. Before writing a raw hex, px
radius, or box-shadow in app code:

1. Grep `node_modules/@lidofinance/lido-app-ui/dist/styles/tokens.css`
   (or the copy bundled in `index.css`) for the hex `get_variable_defs`
   gave you for that Figma layer.
2. Match by **token name matching the Figma variable name**, not just by
   hex — two tokens can share a value in light mode and diverge in dark
   (this has bitten the library itself: `background-default-active` and
   `background-surface` are both `#fff` in light, different in dark).
   Map the Figma variable's path segments onto the token's own naming
   (`Background/Elements/default-active` → look for a
   `--lido-app-ui-color-background-default-active`-shaped name).
3. This prefix is **not shared** with `lido-landing-ui` or the deprecated
   `lido-ui` — if the app also imports one of those stylesheets, don't
   mix up which prefix a given override belongs to.
4. If a component's default look doesn't match the mockup but the
   difference is just a token value, override the token in the app's own
   CSS after the stylesheet import (`:root { --lido-app-ui-color-border-active: ... }`)
   rather than overriding the component's CSS Modules classes directly —
   token overrides stay theme-aware (light/dark) for free, direct class
   overrides don't.

## 5. When the component genuinely isn't there

This package is small and still growing — don't assume a gap is permanent
without checking the live Storybook (link above) and the package's latest
published version first (`yarn info @lidofinance/lido-app-ui version` /
check its npm page), since it moves fast.

If it's really missing:

- Compose the piece from existing primitives + tokens (e.g. a custom card
  layout built from `Card` + `Typography` + tokens) rather than writing
  disconnected raw CSS — it stays visually consistent and themeable.
- Don't fork a `lido-app-ui` component's internals into the app and modify
  them — that silently diverges from future upstream fixes. If the gap is
  structural (a whole new component type the design system should
  probably have), flag it to the user as a candidate to request upstream
  (`lidofinance/ui` repo) instead of quietly working around it forever.
- Only use raw hex/px as an explicit last resort, and say so out loud —
  don't let it slip in silently next to token-based values.

## 6. Verify against the mockup

1. Typecheck/lint whatever the consuming app already uses (don't invent a
   new toolchain for this) — this skill doesn't assume Vitest/ESLint
   configs beyond what the target repo already has.
2. Render the built screen and compare side-by-side against the Figma
   `get_screenshot` reference — check spacing, radius, and state
   (hover/disabled/selected) per component, not just the overall layout.
3. **Check both themes** if the app supports theme switching — a token
   mismatch often only shows up in dark mode (see §4.2).
4. Report concretely what matches and what's an intentional fallback
   (§5) vs. an actual gap still open — don't claim pixel-parity you
   haven't checked.
