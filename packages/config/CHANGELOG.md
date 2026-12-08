# @codeimage/highlight

## 10.1.1

### Patch Changes

- Updated dependencies [[`0b4b4f5`](https://github.com/riccardoperra/codeimage/commit/0b4b4f5ac7b1305c54af7b45969c8dfaa7e770eb)]:
  - @codeimage/highlight@0.14.0

## 10.1.0

### Minor Changes

- [#702](https://github.com/riccardoperra/codeimage/pull/702) [`82f9d8e`](https://github.com/riccardoperra/codeimage/commit/82f9d8ecac523c8f5de44b0d5000e9cefd225e9f) Thanks [@riccardoperra](https://github.com/riccardoperra)! - Add the codeimage command to export source files or stdin with web presets, language inference, line ranges, themes, and image formats. Add `inferLanguageFromPath` to `@codeimage/config`.

- [#698](https://github.com/riccardoperra/codeimage/pull/698) [`746c072`](https://github.com/riccardoperra/codeimage/commit/746c0726fad17bfcbc8a8ebb2a6c7a51cb78930c) Thanks [@riccardoperra](https://github.com/riccardoperra)! - Add undoable diff, highlight, and focus line marks to the web editor and image exports. Import unified diffs and Shiki annotations on paste, and persist marks with each project tab.

- [#696](https://github.com/riccardoperra/codeimage/pull/696) [`4f73ae6`](https://github.com/riccardoperra/codeimage/commit/4f73ae6a2a96069a26f8fe2e2d1171faceccdd5e) Thanks [@riccardoperra](https://github.com/riccardoperra)! - Add exact social export sizes and an optional handle signature. Fit the whole code window inside each target, retain the existing watermark, and persist the target and signature in projects and presets.

### Patch Changes

- Updated dependencies [[`9ee98a9`](https://github.com/riccardoperra/codeimage/commit/9ee98a9d63b7ce2a005926214ed869e1605ff267), [`1d7183c`](https://github.com/riccardoperra/codeimage/commit/1d7183c600530df80a3cd97753f063fdb0cbbe2b)]:
  - @codeimage/highlight@0.13.0

## 10.0.0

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

- Updated dependencies [[`22b1ca8`](https://github.com/riccardoperra/codeimage/commit/22b1ca841bc709909818164323f7bf59733938ff), [`0a6bbf9`](https://github.com/riccardoperra/codeimage/commit/0a6bbf97a1692e73daa51449a76ae32388ffcbaa)]:
  - @codeimage/highlight@0.12.0

## 9.0.4

### Patch Changes

- [#676](https://github.com/riccardoperra/codeimage/pull/676) [`d0d069fd`](https://github.com/riccardoperra/codeimage/commit/d0d069fd029ccab53c6b4d4950dc1605e67aabbb) Thanks [@riccardoperra](https://github.com/riccardoperra)! - Add support for solidity language

## 9.0.3

### Patch Changes

- [#660](https://github.com/riccardoperra/codeimage/pull/660) [`439c8541`](https://github.com/riccardoperra/codeimage/commit/439c854188c0b6612241d9f86b07b92c7e6f479c) Thanks [@riccardoperra](https://github.com/riccardoperra)! - Fix WindowTab attributes

- Updated dependencies [[`4ed8ff18`](https://github.com/riccardoperra/codeimage/commit/4ed8ff18c8759c762ac02b4d0196aaa695610157)]:
  - @codeimage/highlight@0.11.1

## 9.0.2

### Patch Changes

- [`9bc923d7`](https://github.com/riccardoperra/codeimage/commit/9bc923d7bbfc6e41ae3aa5a3b034e731d1107ea4) Thanks [@riccardoperra](https://github.com/riccardoperra)! - Add support for visual basic and php plain language

## 9.0.1

### Patch Changes

- [#652](https://github.com/riccardoperra/codeimage/pull/652) [`e5a3ec31`](https://github.com/riccardoperra/codeimage/commit/e5a3ec31547650031536980545475b4d3e27906b) Thanks [@riccardoperra](https://github.com/riccardoperra)! - Add support for pascal

## 9.0.0

### Patch Changes

- Updated dependencies [[`db76eb05`](https://github.com/riccardoperra/codeimage/commit/db76eb0564534953ed3c05d1daadfc680d8277ae)]:
  - @codeimage/highlight@0.11.0

## 8.2.8

### Patch Changes

- [#645](https://github.com/riccardoperra/codeimage/pull/645) [`581ee890`](https://github.com/riccardoperra/codeimage/commit/581ee8905775d0a0d37cf1077a89b925afa29f16) Thanks [@riccardoperra](https://github.com/riccardoperra)! - Add protobuf language support

## 8.2.7

### Patch Changes

- Updated dependencies [[`5bb5f2a8`](https://github.com/riccardoperra/codeimage/commit/5bb5f2a824e69d7cd3d9c2616eaed2409dce5626)]:
  - @codeimage/highlight@0.10.10

## 8.2.6

### Patch Changes

- [#631](https://github.com/riccardoperra/codeimage/pull/631) [`d8b472a2`](https://github.com/riccardoperra/codeimage/commit/d8b472a2a3ddc1fd113d89688d045755046ee8b0) Thanks [@riccardoperra](https://github.com/riccardoperra)! - feat: add support for go lang

- Updated dependencies [[`d8b472a2`](https://github.com/riccardoperra/codeimage/commit/d8b472a2a3ddc1fd113d89688d045755046ee8b0)]:
  - @codeimage/highlight@0.10.9

## 8.2.5

### Patch Changes

- [#621](https://github.com/riccardoperra/codeimage/pull/621) [`1f9e5788`](https://github.com/riccardoperra/codeimage/commit/1f9e5788e1a011542f850d2abd35f12201a19b8b) Thanks [@riccardoperra](https://github.com/riccardoperra)! - add yaml language

## 8.2.4

### Patch Changes

- Updated dependencies [[`dc55fe03`](https://github.com/riccardoperra/codeimage/commit/dc55fe0355f8cc37a62af142e74b88bbe2266746), [`953a0811`](https://github.com/riccardoperra/codeimage/commit/953a081191928079fe92efaa6c37de9a7f889a7c)]:
  - @codeimage/highlight@0.10.8

## 8.2.3

### Patch Changes

- Updated dependencies [[`c43b882a`](https://github.com/riccardoperra/codeimage/commit/c43b882aff469b7f3dce92964a593a6194058362)]:
  - @codeimage/highlight@0.10.7

## 8.2.2

### Patch Changes

- [#560](https://github.com/riccardoperra/codeimage/pull/560) [`cbb04b7c`](https://github.com/riccardoperra/codeimage/commit/cbb04b7c0504ca5b32d1dd59f9273c70a4265bd3) Thanks [@riccardoperra](https://github.com/riccardoperra)! - feat: customize formatter

## 8.2.1

### Patch Changes

- [#550](https://github.com/riccardoperra/codeimage/pull/550) [`a6e4cad9`](https://github.com/riccardoperra/codeimage/commit/a6e4cad9b8e7a56fb522f7191d5674d47d84f39e) Thanks [@riccardoperra](https://github.com/riccardoperra)! - feat: add dart and scala support

- Updated dependencies []:
  - @codeimage/highlight@0.10.6

## 8.2.0

### Minor Changes

- [#534](https://github.com/riccardoperra/codeimage/pull/534) [`09d36e2c`](https://github.com/riccardoperra/codeimage/commit/09d36e2c70bb1846f23d0c721c0b7f3fe20308a5) Thanks [@riccardoperra](https://github.com/riccardoperra)! - add Aspect Ratio config

### Patch Changes

- Updated dependencies []:
  - @codeimage/highlight@0.10.6

## 8.1.4

### Patch Changes

- [#488](https://github.com/riccardoperra/codeimage/pull/488) [`dc6b66ae`](https://github.com/riccardoperra/codeimage/commit/dc6b66aeeae6f14f72b6a60958c7da145128a42f) Thanks [@riccardoperra](https://github.com/riccardoperra)! - feat(app,config): sort editor language by featured property and alphabetically

## 8.1.3

### Patch Changes

- [#464](https://github.com/riccardoperra/codeimage/pull/464) [`a2abb3d7`](https://github.com/riccardoperra/codeimage/commit/a2abb3d7c824fa4acf10ff024d462d127c90615f) Thanks [@hackpirodev](https://github.com/hackpirodev)! - feat(config): added csharp

## 8.1.2

### Patch Changes

- [#455](https://github.com/riccardoperra/codeimage/pull/455) [`0730775f`](https://github.com/riccardoperra/codeimage/commit/0730775fbcf1afe457a0e72cbde3098291df4641) Thanks [@riccardoperra](https://github.com/riccardoperra)! - feat(config): add support for shell, dockerfile, swift

## 8.1.1

### Patch Changes

- Updated dependencies [[`f57497fc`](https://github.com/riccardoperra/codeimage/commit/f57497fce4d1aeea72d2e55e0261acbf6a4744dc)]:
  - @codeimage/highlight@0.10.6

## 8.1.0

### Minor Changes

- [`513c6aa6`](https://github.com/riccardoperra/codeimage/commit/513c6aa66356ef43d96cdd18906b13bf5d8218da) Thanks [@riccardoperra](https://github.com/riccardoperra)! - Add prettier language formatting support

### Patch Changes

- Updated dependencies []:
  - @codeimage/highlight@0.10.5

## 8.0.7

### Patch Changes

- Updated dependencies [[`52d3cab6`](https://github.com/riccardoperra/codeimage/commit/52d3cab6a9ff446287380229fd7dfd0eb4c4afef)]:
  - @codeimage/highlight@0.10.5

## 8.0.6

### Patch Changes

- [#429](https://github.com/riccardoperra/codeimage/pull/429) [`1b042f82`](https://github.com/riccardoperra/codeimage/commit/1b042f82f2798b7d23936235e93811e69a3fce1b) Thanks [@riccardoperra](https://github.com/riccardoperra)! - feat(app/config): vue highlighting support

## 8.0.5

### Patch Changes

- [#390](https://github.com/riccardoperra/codeimage/pull/390) [`ba3389a`](https://github.com/riccardoperra/codeimage/commit/ba3389a635ba8a5dae619ca59b38b48f2cb7a768) Thanks [@riccardoperra](https://github.com/riccardoperra)! - update dependencies

- Updated dependencies [[`ba3389a`](https://github.com/riccardoperra/codeimage/commit/ba3389a635ba8a5dae619ca59b38b48f2cb7a768)]:
  - @codeimage/highlight@0.10.4

## 8.0.4

### Patch Changes

- [#394](https://github.com/riccardoperra/codeimage/pull/394) [`c6f16a1`](https://github.com/riccardoperra/codeimage/commit/c6f16a132d2358cc3c852e566b77c71b42644bd2) Thanks [@riccardoperra](https://github.com/riccardoperra)! - add ruby syntax highlighting

## 8.0.3

### Patch Changes

- Updated dependencies [[`15e6f54`](https://github.com/riccardoperra/codeimage/commit/15e6f541210f41b30bb865658a8b0cbc983b2138), [`4f95ff1`](https://github.com/riccardoperra/codeimage/commit/4f95ff171db0bb23b6f7d1ad48745f6b16d8889d), [`6a976a6`](https://github.com/riccardoperra/codeimage/commit/6a976a6ecd3725ca6190ecea1ae1513c4c61b6a6)]:
  - @codeimage/highlight@0.10.3

## 8.0.2

### Patch Changes

- Updated dependencies [[`01cc5fd`](https://github.com/riccardoperra/codeimage/commit/01cc5fd0886ec14d3ef07d7f965a6bcbfed25bdc)]:
  - @codeimage/highlight@0.10.2

## 8.0.1

### Patch Changes

- [#298](https://github.com/riccardoperra/codeimage/pull/298) [`ac93b10`](https://github.com/riccardoperra/codeimage/commit/ac93b10887d52648a68a57e72ba6a1e427494c55) Thanks [@riccardoperra](https://github.com/riccardoperra)! - update dependencies and solid-codemirror to 2.0.0

- Updated dependencies [[`ac93b10`](https://github.com/riccardoperra/codeimage/commit/ac93b10887d52648a68a57e72ba6a1e427494c55)]:
  - @codeimage/highlight@0.10.1

## 8.0.0

### Minor Changes

- [#293](https://github.com/riccardoperra/codeimage/pull/293) [`05b9b94`](https://github.com/riccardoperra/codeimage/commit/05b9b941edd70d60aef49dc1b86fcef531a0f968) Thanks [@hackpirodev](https://github.com/hackpirodev)! - added new language: Spanish

### Patch Changes

- Updated dependencies [[`09882a0`](https://github.com/riccardoperra/codeimage/commit/09882a071b87b198691f4884dc3756ddccfe3c49), [`97833d0`](https://github.com/riccardoperra/codeimage/commit/97833d07a26f5ad4270a6a495594ac9f92a3c08d)]:
  - @codeimage/highlight@0.10.0

## 7.0.0

### Minor Changes

- [#281](https://github.com/riccardoperra/codeimage/pull/281) [`18c1e22`](https://github.com/riccardoperra/codeimage/commit/18c1e224c4b717cad54b7c36f87d9501501197ce) Thanks [@riccardoperra](https://github.com/riccardoperra)! - perf: bundle/performance improvements, skeleton, split chunks and lazy loading

### Patch Changes

- [#280](https://github.com/riccardoperra/codeimage/pull/280) [`6fa601c`](https://github.com/riccardoperra/codeimage/commit/6fa601c553f564fe94c54ad3469b1634d6b333b0) Thanks [@riccardoperra](https://github.com/riccardoperra)! - perf: add @codeimage/highlight chunk split

- Updated dependencies [[`6fa601c`](https://github.com/riccardoperra/codeimage/commit/6fa601c553f564fe94c54ad3469b1634d6b333b0), [`18c1e22`](https://github.com/riccardoperra/codeimage/commit/18c1e224c4b717cad54b7c36f87d9501501197ce)]:
  - @codeimage/highlight@0.9.0

## 6.1.0

### Minor Changes

- [#274](https://github.com/riccardoperra/codeimage/pull/274) [`8f15683`](https://github.com/riccardoperra/codeimage/commit/8f156838938a012a0666632218153724667c0377) Thanks [@riccardoperra](https://github.com/riccardoperra)! - feat: add kotlin language legacy support

## 6.0.0

### Minor Changes

- [#262](https://github.com/riccardoperra/codeimage/pull/262) [`f12b7ee`](https://github.com/riccardoperra/codeimage/commit/f12b7eeeb2dcc11d1856a64617381847b4cf6868) Thanks [@riccardoperra](https://github.com/riccardoperra)! - feat: add editor background type

* [#258](https://github.com/riccardoperra/codeimage/pull/258) [`79058e8`](https://github.com/riccardoperra/codeimage/commit/79058e84bfbe627430cdd79939d19ae7322244b6) Thanks [@riccardoperra](https://github.com/riccardoperra)! - feat: add support for gradient colors

### Patch Changes

- [#256](https://github.com/riccardoperra/codeimage/pull/256) [`10839dc`](https://github.com/riccardoperra/codeimage/commit/10839dc41edc22ca81002083c34d5150f705df3e) Thanks [@riccardoperra](https://github.com/riccardoperra)! - build: update SolidJS to 1.4.2

- Updated dependencies [[`41d2949`](https://github.com/riccardoperra/codeimage/commit/41d294914fb0ec241476fdaf62aa8ae3dfd5f408), [`f12b7ee`](https://github.com/riccardoperra/codeimage/commit/f12b7eeeb2dcc11d1856a64617381847b4cf6868), [`10839dc`](https://github.com/riccardoperra/codeimage/commit/10839dc41edc22ca81002083c34d5150f705df3e), [`79058e8`](https://github.com/riccardoperra/codeimage/commit/79058e84bfbe627430cdd79939d19ae7322244b6)]:
  - @codeimage/highlight@0.8.0

## 5.0.0

### Minor Changes

- [#228](https://github.com/riccardoperra/codeimage/pull/228) [`2b7248e`](https://github.com/riccardoperra/codeimage/commit/2b7248e9ba080dec9de44f954a56d7f560dfd899) Thanks [@riccardoperra](https://github.com/riccardoperra)! - Update dependencies and codemirror

* [#226](https://github.com/riccardoperra/codeimage/pull/226) [`e8aa8a3`](https://github.com/riccardoperra/codeimage/commit/e8aa8a3a2dd10e024991a42a9c858c665092d1e7) Thanks [@riccardoperra](https://github.com/riccardoperra)! - update deps, update codemirror

- [#214](https://github.com/riccardoperra/codeimage/pull/214) [`e3ca614`](https://github.com/riccardoperra/codeimage/commit/e3ca6148a66cee7919d8a34311cf5033480e692e) Thanks [@riccardoperra](https://github.com/riccardoperra)! - Refactor theme integration

* [#221](https://github.com/riccardoperra/codeimage/pull/221) [`f9b8474`](https://github.com/riccardoperra/codeimage/commit/f9b84748a631e62d32a903898c7ca8caac668964) Thanks [@riccardoperra](https://github.com/riccardoperra)! - add support for copy to clipboard

### Patch Changes

- [#223](https://github.com/riccardoperra/codeimage/pull/223) [`6350e1b`](https://github.com/riccardoperra/codeimage/commit/6350e1bbd36b76d114242ce30f8ceb92c92d0de1) Thanks [@riccardoperra](https://github.com/riccardoperra)! - Style improvements for MacOSX

- Updated dependencies [[`719ac23`](https://github.com/riccardoperra/codeimage/commit/719ac23d91f93e11fe522633206787b56f8ef073), [`2b7248e`](https://github.com/riccardoperra/codeimage/commit/2b7248e9ba080dec9de44f954a56d7f560dfd899), [`e8aa8a3`](https://github.com/riccardoperra/codeimage/commit/e8aa8a3a2dd10e024991a42a9c858c665092d1e7), [`e3ca614`](https://github.com/riccardoperra/codeimage/commit/e3ca6148a66cee7919d8a34311cf5033480e692e)]:
  - @codeimage/highlight@0.7.0

## 4.0.0

### Minor Changes

- [#198](https://github.com/riccardoperra/codeimage/pull/198) [`c868a0f`](https://github.com/riccardoperra/codeimage/commit/c868a0fe5a0590454067675ff93dd6d958404066) Thanks [@riccardoperra](https://github.com/riccardoperra)! - feat: add material light theme

### Patch Changes

- Updated dependencies [[`c868a0f`](https://github.com/riccardoperra/codeimage/commit/c868a0fe5a0590454067675ff93dd6d958404066)]:
  - @codeimage/highlight@0.6.0

## 3.4.3

### Patch Changes

- [#171](https://github.com/riccardoperra/codeimage/pull/171) [`dedd4b6`](https://github.com/riccardoperra/codeimage/commit/dedd4b69ecb912c035218ab873cf9aa458652392) Thanks [@riccardoperra](https://github.com/riccardoperra)! - update dependencies

## 3.4.2

### Patch Changes

- [#165](https://github.com/riccardoperra/codeimage/pull/165) [`fa30bbe`](https://github.com/riccardoperra/codeimage/commit/fa30bbeaf83ab528973cbb23db97113b61a3f87e) Thanks [@riccardoperra](https://github.com/riccardoperra)! - build: update vite dependency

- Updated dependencies [[`7012ef8`](https://github.com/riccardoperra/codeimage/commit/7012ef8db63c6ae956c79bb09d652f474f6f4ee7), [`fa30bbe`](https://github.com/riccardoperra/codeimage/commit/fa30bbeaf83ab528973cbb23db97113b61a3f87e)]:
  - @codeimage/highlight@0.5.3

## 3.4.1

### Patch Changes

- [#153](https://github.com/riccardoperra/codeimage/pull/153) [`13921c9`](https://github.com/riccardoperra/codeimage/commit/13921c9e166706db8c8f5c6b4fa866f8ef7bafed) Thanks [@riccardoperra](https://github.com/riccardoperra)! - fix: add history plugin to CodeMirror options

## 3.4.0

### Minor Changes

- 54e5311: feat: add tab name icon dropdown hint

## 3.3.1

### Patch Changes

- 03789fb: feat: add german language
- Updated dependencies [b84600e]
  - @codeimage/highlight@0.5.2

## 3.3.0

### Minor Changes

- a376af1: feat: add dynamic imports for tab svg icon

### Patch Changes

- 2c5d528: fix: fix accessibility issues

## 3.2.0

### Minor Changes

- 3e3613e: feat: add auto language switch on extension change

### Patch Changes

- abd80ec: fix: add missing angular component icon

## 3.1.1

### Patch Changes

- 9d538e7: feat: add material palenight theme
- Updated dependencies [9d538e7]
  - @codeimage/highlight@0.5.1

## 3.1.0

### Minor Changes

- 69e52be: feat: add terminal dynamic tab icon and language configuration

## 3.0.0

### Minor Changes

- a54c1e6: feat: add custom theme api improvements

### Patch Changes

- 36f7cde: feat: add duotone-dark theme
- Updated dependencies [1e9495e]
- Updated dependencies [a54c1e6]
- Updated dependencies [0e38805]
- Updated dependencies [36f7cde]
- Updated dependencies [1266e9c]
  - @codeimage/highlight@0.5.0

## 2.0.4

### Patch Changes

- ff4d634: fix: fix broken image export using safari
- Updated dependencies [ff4d634]
  - @codeimage/highlight@0.4.4

## 2.0.3

### Patch Changes

- 4d087e3: Workflow update
- Updated dependencies [4d087e3]
  - @codeimage/highlight@0.4.3

## 2.0.2

### Patch Changes

- c8ffdf7: New changeset workflow
- Updated dependencies [c8ffdf7]
  - @codeimage/highlight@0.4.2

## 2.0.1

### Patch Changes

- 96e2b77: feat: add arc dark theme
- Updated dependencies [96e2b77]
  - @codeimage/highlight@0.4.1

## 2.0.0

### Minor Changes

- d53c7c8: feat: add mobile ui
- d44324d: feat: add pwa support
- 97ab722: feat: add font change support

### Patch Changes

- da5674c: feat: add arc dark theme
- Updated dependencies [d53c7c8]
- Updated dependencies [d44324d]
- Updated dependencies [da5674c]
- Updated dependencies [97ab722]
  - @codeimage/highlight@0.4.0

## 1.0.0

### Minor Changes

- fda1ee7: feat: add @codeimage/config

### Patch Changes

- Updated dependencies [f653b6f]
- Updated dependencies [fda1ee7]
  - @codeimage/highlight@0.3.0

## 0.2.0

### Minor Changes

- 171d02f: Update package to @codeimage
- 56a7c2b: feat: add language selector

## 0.1.0

### Minor Changes

- 642944c: Add localization support

### Patch Changes

- 1d6b98e: fix use-i18n typings

## 0.1.0

### Minor Changes

- 5d94d1c: Add dynamic theme switch

## 0.0.2

### Patch Changes

- Add ui dynamic theme support
