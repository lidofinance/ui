# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Repository overview

Yarn workspaces monorepo (managed with [Turborepo](https://turbo.build/repo)) providing React component libraries for Lido Finance products, published to npm. Package manager is Yarn 4.9 (via Corepack) with PnP disabled; Node `>=20 <25` (see `.nvmrc`).

### Packages (`packages/*`)

| Package | npm name | Purpose | Internal deps | Storybook port |
| --- | --- | --- | --- | --- |
| `lido-ui` | `@lidofinance/lido-ui` | **Deprecated/legacy** component library (buttons, inputs, modals, data tables, icons, theming, etc). Being slowly replaced — see note below. | none | 5555 |
| `lido-landing-ui` | `@lidofinance/lido-landing-ui` | Components for landing/marketing pages (banners, cards, tags, tooltips, typography). One of the two replacements for `lido-ui`. | `lido-shared-ui` | 5556 |
| `lido-app-ui` | `@lidofinance/lido-app-ui` | Components for Lido app/widget products. Small, still growing. The other replacement for `lido-ui`. | `lido-shared-ui` | 5557 |
| `lido-shared-ui` | `@lidofinance/lido-shared-ui` | Shared hooks, utils, theme CSS and types consumed by the other packages. No Storybook of its own. | none | — |

> **`lido-ui` is deprecated.** It's no longer the primary library and is being slowly replaced by `lido-landing-ui` or `lido-app-ui`, depending on the design requirements of the consuming project. Don't add new components to `lido-ui`; when asked to add or migrate a component, pick `lido-landing-ui` or `lido-app-ui` based on which design system the target project uses (ask if unclear).

Each package has the same internal layout: `src/` (source), `dist/` (build output, `cjs` + `esm`, not committed), `rollup.config.mjs`, `tsconfig.json` / `tsconfig.production.json`, `vitest.config.ts`. Component folders under `src/` typically contain `Component.tsx`, `Component.stories.tsx`, `Component.test.tsx`, `types.tsx`, and an `index.ts` barrel.

Because `lido-landing-ui` and `lido-app-ui` depend on `lido-shared-ui`, always build `lido-shared-ui` first when working across packages (Turbo's `^build` dependency handles this automatically for `yarn build`).

## Commands

Run from the repo root unless noted. All root scripts fan out through Turborepo across every package.

```bash
nvm use                # match required Node version
yarn install           # install deps (immutable in CI: yarn install --immutable)

yarn build             # turbo run build — builds all packages (respects internal dep order)
yarn test              # turbo run test — vitest across all packages
yarn lint              # turbo run lint — eslint across all packages
yarn lint:css          # turbo run lint:css — stylelint across all packages
yarn types             # turbo run types — tsc --noEmit across all packages
yarn check:coverage    # turbo run check:coverage — every component folder has a story, test and export
yarn size              # turbo run size — gzip dist entries vs size-budget.json (build first)
yarn build-storybook   # turbo run build-storybook

yarn storybook:ui       # Storybook for lido-ui, port 5555
yarn storybook:landing  # Storybook for lido-landing-ui, port 5556
yarn storybook:app      # Storybook for lido-app-ui, port 5557
```

Target a single package with `yarn workspace <name> <script>`, e.g.:

```bash
yarn workspace @lidofinance/lido-ui test
yarn workspace @lidofinance/lido-ui test src/button/Button.test.tsx   # single test file (vitest)
```

Root-hoisted bins (`eslint`, `tsc`, `stylelint`) aren't on PATH under `yarn workspace`, so run `lint`/`types`/`lint:css` for one package via Turbo:

```bash
yarn turbo run lint types --filter=@lidofinance/lido-landing-ui
```

Icon conversion (`icons:convert`, all three UI packages) and CSS-variable generation (`css-variables:generate`, `lido-ui` and `lido-landing-ui`):

```bash
yarn workspace @lidofinance/lido-landing-ui icons:convert
yarn workspace @lidofinance/lido-ui css-variables:generate
```

To add an icon: drop the SVG under the package's `src/icons/svg/` and commit — the pre-commit hook runs that package's `icons:convert` and stages the output (or run it manually). Layout differs per package:

- `lido-ui`: flat `svg/*.svg`; names → PascalCase components in a single `icons/index.tsx`.
- `lido-landing-ui`: category folders `base/ defi/ general/ lido/ logo/ strategies/ token/`; `logo/` icons get a `Logo` suffix (`AaveLogo`).
- `lido-app-ui`: `base/ chains/ protocols/ token/ wallets/`; `base/` → `Icon` prefix (`IconArrowUp`), `token/` → `Token` prefix (`TokenAave`).

Tests run on Vitest with `jsdom` + `@vitejs/plugin-react`. Linting is ESLint 9 flat config (root `eslint.config.js`: recommended, typescript-eslint, React, jsx-a11y, Prettier, Storybook plugin) plus Stylelint (`stylelint-config-standard`) for CSS (`yarn lint:css`).

## Architecture notes

- **Build tool per package**: Rollup (`rollup.config.mjs`) compiles `src/index.ts` to `dist/cjs` and `dist/esm` (via `@rollup/plugin-babel`), then `tsc --project tsconfig.production.json` generates declaration files. In `lido-landing-ui`, `lido-app-ui` and `lido-shared-ui`, styles are extracted to a single `index.css` per package via `rollup-plugin-postcss` (CSS Modules enabled except for `styles/global.css`); `lido-ui` styles with styled-components instead.
- **Browser targets**: each package has its own `browserslist` in `package.json` (no root one); `rollup.config.mjs` pins `BROWSERSLIST_CONFIG` to it because Babel and cssnano otherwise look it up from the repo root. `lido-app-ui` targets Chrome/Edge 111, Firefox 121, Safari/iOS 16.4; the other packages Chrome 100, Firefox 91, Safari 15. Explicit minimums, not moving queries.
- **Token prefixes are per-package, not shared**: `lido-ui` and `lido-landing-ui` both publish `--lido-ui-*` variables under the same names with different values, so a product importing both CSS bundles gets whichever loaded last. `lido-app-ui` therefore namespaces its own layer as `--lido-app-ui-*`. When adding tokens to a package, stay inside that package's prefix rather than reaching for a "shared" one.
- **Theming**: CSS custom properties (the package's prefix, see above) drive typography, colors, border radii, and light/dark visibility; consumers override them in their own CSS after importing the package's `index.css`. Two theme providers exist: `ThemeProvider` (static theme) and `CookieThemeProvider` (theme resolved from override → URL query → cookie → initial value → system preference → default), paired with `ThemeToggler` when a product supports switching themes. Shared theme logic (cookie handling, constants, theme provider primitives) lives in `lido-shared-ui/src/theme-css`.
- **Typography** (`lido-landing-ui`, `lido-app-ui`) is consumed as PostCSS mixins via `postcss-mixins` pointed at `dist/styles`; `lido-landing-ui` also ships a plain `styles/typography.css`.
- **Per-breakpoint props** (`lido-app-ui`): when a prop needs a different value at some widths, type it as `Responsive<T>` (`utils/responsive.ts`) and let consumers pass the object notation, e.g. `gap={{ base: 24, smDown: 8 }}` or `bottomOffset={{ base: 20, smDown: 12 }}`; render it with `responsiveVars` + the `responsive-prop` CSS mixin. Never add separate `mobileX`/`desktopX` props for this.
- **Cross-package dependency direction**: `lido-shared-ui` is the only package with no internal dependencies; both `lido-landing-ui` and `lido-app-ui` build on top of it. `lido-ui` is independent of the others and not built on the shared foundation (consistent with it being legacy/deprecated). Keep this direction in mind when moving code between packages — shared primitives belong in `lido-shared-ui`, not the other way around.
- **Releases**: all packages are versioned and published together by [multi-semantic-release](https://github.com/dhoulb/multi-semantic-release) (wraps `semantic-release`, using the Conventional Commits preset), which understands the dependency graph above — e.g. a breaking change in `lido-shared-ui` bumps the packages depending on it too. Publishing is triggered by CI on pushes to `main` (production channel) and `develop` (alpha channel, prerelease id `alpha`). Use `!` in a commit type (e.g. `feat!: ...`) to trigger a new major version. Full detail, known issues, and CI wiring are in `RELEASES.md`.
- **CI** (`.github/workflows/test.yml`): security/docker/actions linters from `lidofinance/linters`, then, in parallel jobs, `yarn lint` + `yarn lint:css`, `yarn check:coverage` (in the lint job), `yarn types`, `yarn test` and a `yarn build` smoke check followed by `yarn size`, all gated behind a shared `cache-deps` job (node_modules keyed on `yarn.lock`, Turbo cache keyed on commit SHA).

## Storybook conventions

- Slot props (ReactNode: `children`, `footer`, `action`...) get no control by default (global enhancer in `lido-app-ui/.storybook/slotControls.ts`; string args get a text control). Icon-named slots (`icon`, `iconLeft`...) get an automatic icon select: pass a bare `<IconX />` or the name `'IconX'` in args (elements with props stay renderable but show blank). `dataTestId` is hidden globally. For other slots worth switching, use `options` + `mapping` to named fixtures + `control: { type: 'select' }` (see `ErrorPage.stories.tsx` `action`, `Footer.stories.tsx`). Never rely on raw JSX in `args` showing a usable control.
- Story-only helpers must not look like library components in the sidebar/docs: keep them in `storyFixtures.tsx` or `.storybook/components`, name them clearly as demo helpers, never as `Meta.component`.
- Storybook is the primary doc: every exported component, provider and hook gets a story.
- A layout/wrapper component gets its own story file, not a section inside another component's story.
- Stories show realistic usage (states, compositions), not a single bare default.
