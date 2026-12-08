# @codeimage/highlight

## 0.14.0

### Minor Changes

- [#827](https://github.com/riccardoperra/codeimage/pull/827) [`0b4b4f5`](https://github.com/riccardoperra/codeimage/commit/0b4b4f5ac7b1305c54af7b45969c8dfaa7e770eb) Thanks [@riccardoperra](https://github.com/riccardoperra)! - Add 15 editor themes: Vesper, TanStack Dark and Light, Catppuccin Mocha and Latte, Tokyo Night and Tokyo Night Light, Rosé Pine and Rosé Pine Dawn, Kanagawa, Gruvbox Material Dark, Nord, Ayu Mirage, Ayu Light and Vitesse Light. The theme picker credits the applied theme's author. New images start with the Accent wash surface. The wash now covers the active tab, and the window border stays visible on top of the tabs. The Orb theme card style is removed, and the theme card choice moves from Experiments to Appearance.

## 0.13.0

### Minor Changes

- [#730](https://github.com/riccardoperra/codeimage/pull/730) [`9ee98a9`](https://github.com/riccardoperra/codeimage/commit/9ee98a9d63b7ce2a005926214ed869e1605ff267) Thanks [@riccardoperra](https://github.com/riccardoperra)! - Add VSCode Dark 2026 and VSCode Light 2026 editor themes. Keep the original VSCode Dark colors under the VSCode Dark (classic) label.

- [#732](https://github.com/riccardoperra/codeimage/pull/732) [`1d7183c`](https://github.com/riccardoperra/codeimage/commit/1d7183c600530df80a3cd97753f063fdb0cbbe2b) Thanks [@riccardoperra](https://github.com/riccardoperra)! - Add Card, Editor and Terminal window styles, an Accent wash surface, a theme-derived Hairline border and an Ambient frame suggestion. Persist surface choices in projects and presets, and expose generated keyword accents on built-in themes.

## 0.12.0

### Minor Changes

- [#685](https://github.com/riccardoperra/codeimage/pull/685) [`22b1ca8`](https://github.com/riccardoperra/codeimage/commit/22b1ca841bc709909818164323f7bf59733938ff) Thanks [@riccardoperra](https://github.com/riccardoperra)! - [#685](https://github.com/riccardoperra/codeimage/issues/685) Refactor codebase to use latest stack

  CodeImage tech stack will be upgraded with latest modern versions
  - General workspace upgrades
  - [x] Eslint -> Oxlint
  - [x] Prettier -> Oxlint
  - [x] pnpm 6 -> pnpm 10
  - @codeimage/app
  - [x] Vite 5.4 -> Vite 8
  - [x] Solid 1.6 -> 1.9
  - @codeimage/api
  - [x] Fastify 4.18.0 -> 5.8.2
  - [x] Prisma 4.15 -> 7.5.0 https://github.com/riccardoperra/codeimage/pull/688
  - [x] TypeScript 5.3 -> 6.0.2 https://github.com/riccardoperra/codeimage/pull/687
  - [x] Tsup -> Tsdown
  - [x] Vitest 0.31.4 -> 4.1.0
  - codeimage/website
  - [x] solid-start 0.2.26 -> TanStack Start (SSG)
  - [x] Vite 3.2 -> Vite 8
  - @codeimage/{config,locale,atomic-state,highlight}
  - [x] Vite 3.2 -> Vite 8
  - [x] Vitest 0.26.2 -> 4.1.0
  - [x] TypeScript 5.3.2 -> 6.0.2
  - [x] Rollup 2.79.2 -> tsdown
  - [x] prettier 2.8 -> prettier 3.8 (application logic for code formatting into canvas)
  - @codeimage/ui
  - [x] Vite 3.2.5 -> Vite 8
  - [x] Rollup 2.79 -> 4.60.0
  - [x] vanilla-extract latest versions

### Patch Changes

- [#685](https://github.com/riccardoperra/codeimage/pull/685) [`0a6bbf9`](https://github.com/riccardoperra/codeimage/commit/0a6bbf97a1692e73daa51449a76ae32388ffcbaa) Thanks [@riccardoperra](https://github.com/riccardoperra)! - Update to TypeScript 6.0

## 0.11.1

### Patch Changes

- [#650](https://github.com/riccardoperra/codeimage/pull/650) [`4ed8ff18`](https://github.com/riccardoperra/codeimage/commit/4ed8ff18c8759c762ac02b4d0196aaa695610157) Thanks [@EndBug](https://github.com/EndBug)! - fix: fix spelling of GitHub

## 0.11.0

### Minor Changes

- [#647](https://github.com/riccardoperra/codeimage/pull/647) [`db76eb05`](https://github.com/riccardoperra/codeimage/commit/db76eb0564534953ed3c05d1daadfc680d8277ae) Thanks [@riccardoperra](https://github.com/riccardoperra)! - Update @codeui dependency, update vite/rollup and infra deps

## 0.10.10

### Patch Changes

- [#642](https://github.com/riccardoperra/codeimage/pull/642) [`5bb5f2a8`](https://github.com/riccardoperra/codeimage/commit/5bb5f2a824e69d7cd3d9c2616eaed2409dce5626) Thanks [@riccardoperra](https://github.com/riccardoperra)! - fix: update fleet theme

## 0.10.9

### Patch Changes

- [#631](https://github.com/riccardoperra/codeimage/pull/631) [`d8b472a2`](https://github.com/riccardoperra/codeimage/commit/d8b472a2a3ddc1fd113d89688d045755046ee8b0) Thanks [@riccardoperra](https://github.com/riccardoperra)! - feat: add support for go lang

## 0.10.8

### Patch Changes

- [#595](https://github.com/riccardoperra/codeimage/pull/595) [`dc55fe03`](https://github.com/riccardoperra/codeimage/commit/dc55fe0355f8cc37a62af142e74b88bbe2266746) Thanks [@riccardoperra](https://github.com/riccardoperra)! - add c language

- [#589](https://github.com/riccardoperra/codeimage/pull/589) [`953a0811`](https://github.com/riccardoperra/codeimage/commit/953a081191928079fe92efaa6c37de9a7f889a7c) Thanks [@riccardoperra](https://github.com/riccardoperra)! - feat: add xcode light/dark theme

## 0.10.7

### Patch Changes

- [#570](https://github.com/riccardoperra/codeimage/pull/570) [`c43b882a`](https://github.com/riccardoperra/codeimage/commit/c43b882aff469b7f3dce92964a593a6194058362) Thanks [@riccardoperra](https://github.com/riccardoperra)! - add Fleet theme

## 0.10.6

### Patch Changes

- [#450](https://github.com/riccardoperra/codeimage/pull/450) [`f57497fc`](https://github.com/riccardoperra/codeimage/commit/f57497fce4d1aeea72d2e55e0261acbf6a4744dc) Thanks [@riccardoperra](https://github.com/riccardoperra)! - feat(app/highlight): add github dark dimmed theme

## 0.10.5

### Patch Changes

- [#431](https://github.com/riccardoperra/codeimage/pull/431) [`52d3cab6`](https://github.com/riccardoperra/codeimage/commit/52d3cab6a9ff446287380229fd7dfd0eb4c4afef) Thanks [@zihan-ch](https://github.com/zihan-ch)! - feat: add aura theme

## 0.10.4

### Patch Changes

- [#390](https://github.com/riccardoperra/codeimage/pull/390) [`ba3389a`](https://github.com/riccardoperra/codeimage/commit/ba3389a635ba8a5dae619ca59b38b48f2cb7a768) Thanks [@riccardoperra](https://github.com/riccardoperra)! - update dependencies

## 0.10.3

### Patch Changes

- [#372](https://github.com/riccardoperra/codeimage/pull/372) [`15e6f54`](https://github.com/riccardoperra/codeimage/commit/15e6f541210f41b30bb865658a8b0cbc983b2138) Thanks [@SIMRAN88](https://github.com/SIMRAN88)! - feat: add moonlight theme

- [#370](https://github.com/riccardoperra/codeimage/pull/370) [`4f95ff1`](https://github.com/riccardoperra/codeimage/commit/4f95ff171db0bb23b6f7d1ad48745f6b16d8889d) Thanks [@SIMRAN88](https://github.com/SIMRAN88)! - feat: shades of purple theme

- [#367](https://github.com/riccardoperra/codeimage/pull/367) [`6a976a6`](https://github.com/riccardoperra/codeimage/commit/6a976a6ecd3725ca6190ecea1ae1513c4c61b6a6) Thanks [@TGlide](https://github.com/TGlide)! - feat(highlight): panda theme

## 0.10.2

### Patch Changes

- [#302](https://github.com/riccardoperra/codeimage/pull/302) [`01cc5fd`](https://github.com/riccardoperra/codeimage/commit/01cc5fd0886ec14d3ef07d7f965a6bcbfed25bdc) Thanks [@Kalmarv](https://github.com/Kalmarv)! - feat(highlight): add poimandres theme

## 0.10.1

### Patch Changes

- [#298](https://github.com/riccardoperra/codeimage/pull/298) [`ac93b10`](https://github.com/riccardoperra/codeimage/commit/ac93b10887d52648a68a57e72ba6a1e427494c55) Thanks [@riccardoperra](https://github.com/riccardoperra)! - update dependencies and solid-codemirror to 2.0.0

## 0.10.0

### Minor Changes

- [#291](https://github.com/riccardoperra/codeimage/pull/291) [`09882a0`](https://github.com/riccardoperra/codeimage/commit/09882a071b87b198691f4884dc3756ddccfe3c49) Thanks [@riccardoperra](https://github.com/riccardoperra)! - feat(highlight): add github dark theme

* [#291](https://github.com/riccardoperra/codeimage/pull/291) [`97833d0`](https://github.com/riccardoperra/codeimage/commit/97833d07a26f5ad4270a6a495594ac9f92a3c08d) Thanks [@riccardoperra](https://github.com/riccardoperra)! - feat(highlight): add github light theme

## 0.9.0

### Minor Changes

- [#281](https://github.com/riccardoperra/codeimage/pull/281) [`18c1e22`](https://github.com/riccardoperra/codeimage/commit/18c1e224c4b717cad54b7c36f87d9501501197ce) Thanks [@riccardoperra](https://github.com/riccardoperra)! - perf: bundle/performance improvements, skeleton, split chunks and lazy loading

### Patch Changes

- [#280](https://github.com/riccardoperra/codeimage/pull/280) [`6fa601c`](https://github.com/riccardoperra/codeimage/commit/6fa601c553f564fe94c54ad3469b1634d6b333b0) Thanks [@riccardoperra](https://github.com/riccardoperra)! - perf: add @codeimage/highlight chunk split

## 0.8.0

### Minor Changes

- [#262](https://github.com/riccardoperra/codeimage/pull/262) [`f12b7ee`](https://github.com/riccardoperra/codeimage/commit/f12b7eeeb2dcc11d1856a64617381847b4cf6868) Thanks [@riccardoperra](https://github.com/riccardoperra)! - feat: add editor background type

* [#258](https://github.com/riccardoperra/codeimage/pull/258) [`79058e8`](https://github.com/riccardoperra/codeimage/commit/79058e84bfbe627430cdd79939d19ae7322244b6) Thanks [@riccardoperra](https://github.com/riccardoperra)! - feat: add support for gradient colors

### Patch Changes

- [#261](https://github.com/riccardoperra/codeimage/pull/261) [`41d2949`](https://github.com/riccardoperra/codeimage/commit/41d294914fb0ec241476fdaf62aa8ae3dfd5f408) Thanks [@riccardoperra](https://github.com/riccardoperra)! - fix: fix broken editor when themeId configuration does not match

* [#256](https://github.com/riccardoperra/codeimage/pull/256) [`10839dc`](https://github.com/riccardoperra/codeimage/commit/10839dc41edc22ca81002083c34d5150f705df3e) Thanks [@riccardoperra](https://github.com/riccardoperra)! - build: update SolidJS to 1.4.2

## 0.7.0

### Minor Changes

- [#228](https://github.com/riccardoperra/codeimage/pull/228) [`2b7248e`](https://github.com/riccardoperra/codeimage/commit/2b7248e9ba080dec9de44f954a56d7f560dfd899) Thanks [@riccardoperra](https://github.com/riccardoperra)! - Update dependencies and codemirror

* [#226](https://github.com/riccardoperra/codeimage/pull/226) [`e8aa8a3`](https://github.com/riccardoperra/codeimage/commit/e8aa8a3a2dd10e024991a42a9c858c665092d1e7) Thanks [@riccardoperra](https://github.com/riccardoperra)! - update deps, update codemirror

- [#214](https://github.com/riccardoperra/codeimage/pull/214) [`e3ca614`](https://github.com/riccardoperra/codeimage/commit/e3ca6148a66cee7919d8a34311cf5033480e692e) Thanks [@riccardoperra](https://github.com/riccardoperra)! - Refactor theme integration

### Patch Changes

- [#214](https://github.com/riccardoperra/codeimage/pull/214) [`719ac23`](https://github.com/riccardoperra/codeimage/commit/719ac23d91f93e11fe522633206787b56f8ef073) Thanks [@riccardoperra](https://github.com/riccardoperra)! - Theme improvements

## 0.6.0

### Minor Changes

- [#198](https://github.com/riccardoperra/codeimage/pull/198) [`c868a0f`](https://github.com/riccardoperra/codeimage/commit/c868a0fe5a0590454067675ff93dd6d958404066) Thanks [@riccardoperra](https://github.com/riccardoperra)! - feat: add material light theme

## 0.5.3

### Patch Changes

- [#168](https://github.com/riccardoperra/codeimage/pull/168) [`7012ef8`](https://github.com/riccardoperra/codeimage/commit/7012ef8db63c6ae956c79bb09d652f474f6f4ee7) Thanks [@riccardoperra](https://github.com/riccardoperra)! - fix: add editor auto-complete theme style

* [#165](https://github.com/riccardoperra/codeimage/pull/165) [`fa30bbe`](https://github.com/riccardoperra/codeimage/commit/fa30bbeaf83ab528973cbb23db97113b61a3f87e) Thanks [@riccardoperra](https://github.com/riccardoperra)! - build: update vite dependency

## 0.5.2

### Patch Changes

- b84600e: fix: fix cursor theme

## 0.5.1

### Patch Changes

- 9d538e7: feat: add material palenight theme

## 0.5.0

### Minor Changes

- a54c1e6: feat: add custom theme api improvements

### Patch Changes

- 1e9495e: feat: add night owl theme
- 0e38805: feat: add holi theme
- 36f7cde: feat: add duotone-dark theme
- 1266e9c: feat: add coldark theme

## 0.4.4

### Patch Changes

- ff4d634: fix: fix broken image export using safari

## 0.4.3

### Patch Changes

- 4d087e3: Workflow update

## 0.4.2

### Patch Changes

- c8ffdf7: New changeset workflow

## 0.4.1

### Patch Changes

- 96e2b77: feat: add arc dark theme

## 0.4.0

### Minor Changes

- d53c7c8: feat: add mobile ui
- d44324d: feat: add pwa support
- 97ab722: feat: add font change support

### Patch Changes

- da5674c: feat: add arc dark theme

## 0.3.0

### Minor Changes

- f653b6f: feat: add multiple language editor support
- fda1ee7: feat: add @codeimage/config

## 0.2.2

### Patch Changes

- d29b226: feat: add info line on resize

## 0.2.1

### Patch Changes

- 01b9832: feat: add dracula theme

## 0.2.0

### Minor Changes

- 171d02f: Update package to @codeimage

## 0.1.0

### Minor Changes

- 5d94d1c: Add dynamic theme switch

## 0.0.2

### Patch Changes

- Add ui dynamic theme support
