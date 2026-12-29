# @rnef/platform-android

## 0.16.0

### Minor Changes

- 01a3823: Support React Native 0.89. `rock start` now uses Metro 0.88 and runs `react-native/setup-env` before the app. `rock bundle` uses the default transform profile of the project's React Native (`hermes-stable` on 0.89). Rock now uses `@react-native-community/cli-*` 21 internally, and `create-rock` removes only the Community CLI packages a project has.

### Patch Changes

- Updated dependencies [0efd71c]
  - @rock-js/tools@0.16.0

## 0.15.5

### Patch Changes

- 4930287: Add `--extra-params` to `package:aar` and `publish-local:aar` to pass extra parameters to Gradle, as `build:android` already does.
- f74284c: Add `--sourcemap-output` to `sign:ios` and `sign:android` to write the source map of the JS bundle built with `--build-jsbundle`.
- Updated dependencies [cb08140]
  - @rock-js/tools@0.15.5

## 0.15.4

### Patch Changes

- @rock-js/tools@0.15.4

## 0.15.3

### Patch Changes

- @rock-js/tools@0.15.3

## 0.15.2

### Patch Changes

- @rock-js/tools@0.15.2

## 0.15.1

### Patch Changes

- @rock-js/tools@0.15.1

## 0.15.0

### Patch Changes

- @rock-js/tools@0.15.0

## 0.14.1

### Patch Changes

- @rock-js/tools@0.14.1

## 0.14.0

### Patch Changes

- @rock-js/tools@0.14.0

## 0.13.5

### Patch Changes

- c4d1b74: feat: added docstring descriptions to option typings
  - @rock-js/tools@0.13.5

## 0.13.4

### Patch Changes

- @rock-js/tools@0.13.4

## 0.13.3

### Patch Changes

- @rock-js/tools@0.13.3

## 0.13.2

### Patch Changes

- 0286470: fix: add and normalize package metadata to fix OIDC publishing
- Updated dependencies [0286470]
  - @rock-js/tools@0.13.2

## 0.13.1

### Patch Changes

- @rock-js/tools@0.13.1

## 0.13.0

### Patch Changes

- Updated dependencies [b99059b]
  - @rock-js/tools@0.13.0

## 0.12.12

### Patch Changes

- @rock-js/tools@0.12.12

## 0.12.11

### Patch Changes

- Updated dependencies [ddf9194]
  - @rock-js/tools@0.12.11

## 0.12.10

### Patch Changes

- 1db5743: feat: add android command validate-elf-alignment
  - @rock-js/tools@0.12.10

## 0.12.9

### Patch Changes

- 562051e: add host cli flag to run:android & run:ios
  - @rock-js/tools@0.12.9

## 0.12.8

### Patch Changes

- @rock-js/tools@0.12.8

## 0.12.7

### Patch Changes

- e4349d2: feat: filter xcodebuild errors for readability
- Updated dependencies [795ff4b]
  - @rock-js/tools@0.12.7

## 0.12.6

### Patch Changes

- @rock-js/tools@0.12.6

## 0.12.5

### Patch Changes

- @rock-js/tools@0.12.5

## 0.12.4

### Patch Changes

- @rock-js/tools@0.12.4

## 0.12.3

### Patch Changes

- @rock-js/tools@0.12.3

## 0.12.2

### Patch Changes

- Updated dependencies [483f8c6]
  - @rock-js/tools@0.12.2

## 0.12.1

### Patch Changes

- @rock-js/tools@0.12.1

## 0.12.0

### Minor Changes

- 45666ed: feat: upgrade templates to RN 0.83

### Patch Changes

- Updated dependencies [45666ed]
  - @rock-js/tools@0.12.0

## 0.11.14

### Patch Changes

- @rock-js/tools@0.11.14

## 0.11.13

### Patch Changes

- 14ab0fe: fix: androidSign method and re-sign flow
- a0297f1: fix: android fallback in case of missing app name in projects with non-standard folder structure
  - @rock-js/tools@0.11.13

## 0.11.12

### Patch Changes

- e9b9ea6: chore: use compileSdk 36 for brownfield; update prompt instruction
- Updated dependencies [e9b9ea6]
  - @rock-js/tools@0.11.12

## 0.11.11

### Patch Changes

- 447683c: fix: use npm run instead of pnpm in package:aar command
- Updated dependencies [447683c]
  - @rock-js/tools@0.11.11

## 0.11.10

### Patch Changes

- @rock-js/tools@0.11.10

## 0.11.9

### Patch Changes

- c819d6c: bump packages
- Updated dependencies [c819d6c]
  - @rock-js/tools@0.11.9

## 0.11.8

### Patch Changes

- @rock-js/tools@0.11.8

## 0.11.7

### Patch Changes

- 644f897: feat: allow running dev server from run commands with `--dev-server` flag
- 0a593f4: feat: android aab signing
  - @rock-js/tools@0.11.7

## 0.11.6

### Patch Changes

- b47210e: feat: add experimental support for HarmonyOS platform
- Updated dependencies [b47210e]
  - @rock-js/tools@0.11.6

## 0.11.5

### Patch Changes

- 94e2fba: chore: add missing description fields to package.jsons
- Updated dependencies [3be5269]
- Updated dependencies [94e2fba]
  - @rock-js/tools@0.11.5

## 0.11.4

### Patch Changes

- Updated dependencies [c904ec9]
  - @rock-js/tools@0.11.4

## 0.11.3

### Patch Changes

- @rock-js/tools@0.11.3

## 0.11.2

### Patch Changes

- b2b156a: fix: use v3 actions in docs and simplify instructions
- Updated dependencies [b2b156a]
  - @rock-js/tools@0.11.2

## 0.11.1

### Patch Changes

- Updated dependencies [4f8c7dc]
  - @rock-js/tools@0.11.1

## 0.11.0

### Minor Changes

- 88f18d4: feat: use fs-fingerprint

### Patch Changes

- Updated dependencies [88f18d4]
  - @rock-js/tools@0.11.0

## 0.10.2

### Patch Changes

- ee95903: chore: add repository informatino for npm
- Updated dependencies [ee95903]
  - @rock-js/tools@0.10.2

## 0.10.1

### Patch Changes

- b10225e: fix: run only on connected Android devices
- Updated dependencies [b10225e]
  - @rock-js/tools@0.10.1

## 0.10.0

### Minor Changes

- 03dc80e: feat: upgrade templates to 0.81

### Patch Changes

- d6e1bb0: feat: change AppTheme parent to Material3
- Updated dependencies [03dc80e]
- Updated dependencies [fbbc26b]
  - @rock-js/tools@0.10.0

## 0.9.2

### Patch Changes

- Updated dependencies [b80451d]
- Updated dependencies [1f0999d]
- Updated dependencies [8180d73]
  - @rock-js/tools@0.9.2

## 0.9.1

### Patch Changes

- @rock-js/tools@0.9.1

## 0.9.0

### Minor Changes

- 47ec267: Let there be Rock

### Patch Changes

- Updated dependencies [47ec267]
  - @rock-js/tools@0.9.0

## 0.8.13

### Patch Changes

- @rnef/tools@0.8.13

## 0.8.12

### Patch Changes

- @rnef/tools@0.8.12

## 0.8.11

### Patch Changes

- Updated dependencies [cb43201]
  - @rnef/tools@0.8.11

## 0.8.10

### Patch Changes

- @rnef/tools@0.8.10

## 0.8.9

### Patch Changes

- @rnef/tools@0.8.9

## 0.8.8

### Patch Changes

- 6800150: chore: bump and cleanup deps in root project
- Updated dependencies [6800150]
- Updated dependencies [07e3239]
  - @rnef/tools@0.8.8

## 0.8.7

### Patch Changes

- @rnef/tools@0.8.7

## 0.8.6

### Patch Changes

- @rnef/tools@0.8.6

## 0.8.5

### Patch Changes

- Updated dependencies [0183d14]
  - @rnef/tools@0.8.5

## 0.8.4

### Patch Changes

- 7aeb527: Add types field to package.json files
- Updated dependencies [7aeb527]
  - @rnef/tools@0.8.4

## 0.8.3

### Patch Changes

- @rnef/tools@0.8.3

## 0.8.2

### Patch Changes

- 3b3e374: feat: support local cache for build:\* commands
- c3c3dec: feat: support local cache for build:\* commands
- Updated dependencies [3b3e374]
- Updated dependencies [c3c3dec]
  - @rnef/tools@0.8.2

## 0.8.1

### Patch Changes

- Updated dependencies [771403d]
- Updated dependencies [3e45983]
  - @rnef/tools@0.8.1

## 0.8.0

### Minor Changes

- 4c0a3eb: feat: upgrade templates to 0.80

### Patch Changes

- d2948de: feat: new looks that makes important information easier to parse
- 7157d23: chore: update RNC CLI to 19.1 for RN 0.80 compat
- Updated dependencies [d2948de]
  - @rnef/tools@0.8.0

## 0.7.28

### Patch Changes

- @rnef/tools@0.7.28

## 0.7.27

### Patch Changes

- 24d6e3a: fix: better errors when android install fails
- 6f898c3: feat: add '--app' flag to sign:ios to support replacing js bundle in APP files
- dc200cd: feat: continue with local build instead of prompting
  - @rnef/tools@0.7.27

## 0.7.26

### Patch Changes

- @rnef/tools@0.7.26

## 0.7.25

### Patch Changes

- d509636: feat: turn on R8 by default in release
- e45fc32: feat: support hermes sourcemap compose
- Updated dependencies [02d0a0b]
- Updated dependencies [e5e6a31]
- Updated dependencies [e45fc32]
  - @rnef/tools@0.7.25

## 0.7.24

### Patch Changes

- @rnef/tools@0.7.24

## 0.7.23

### Patch Changes

- @rnef/tools@0.7.23

## 0.7.22

### Patch Changes

- @rnef/tools@0.7.22

## 0.7.21

### Patch Changes

- Updated dependencies [ac68104]
  - @rnef/tools@0.7.21

## 0.7.20

### Patch Changes

- @rnef/tools@0.7.20

## 0.7.19

### Patch Changes

- @rnef/tools@0.7.19

## 0.7.18

### Patch Changes

- @rnef/tools@0.7.18

## 0.7.17

### Patch Changes

- @rnef/tools@0.7.17

## 0.7.16

### Patch Changes

- c765b64: chore: use "default" condition instead of "import" in package exports across packages
- Updated dependencies [c765b64]
- Updated dependencies [040e772]
  - @rnef/tools@0.7.16

## 0.7.15

### Patch Changes

- f2b4435: feat: local build cache
- Updated dependencies [795aeb5]
- Updated dependencies [6d057cc]
- Updated dependencies [f2b4435]
  - @rnef/tools@0.7.15

## 0.7.14

### Patch Changes

- @rnef/tools@0.7.14

## 0.7.13

### Patch Changes

- 9fcbbee: feat: ask whether to continue with local build when remote fails
  - @rnef/tools@0.7.13

## 0.7.12

### Patch Changes

- @rnef/tools@0.7.12

## 0.7.11

### Patch Changes

- Updated dependencies [dc7ba26]
  - @rnef/tools@0.7.11

## 0.7.10

### Patch Changes

- Updated dependencies [3a88d7b]
  - @rnef/tools@0.7.10

## 0.7.9

### Patch Changes

- Updated dependencies [fc771e7]
  - @rnef/tools@0.7.9

## 0.7.8

### Patch Changes

- Updated dependencies [184cc74]
- Updated dependencies [af32d6f]
  - @rnef/tools@0.7.8

## 0.7.7

### Patch Changes

- 5944f07: feat: retry installing android app when insufficient storage
- 07d7668: fix: lazy load autolinking platform config
  - @rnef/tools@0.7.7

## 0.7.6

### Patch Changes

- @rnef/tools@0.7.6

## 0.7.5

### Patch Changes

- @rnef/tools@0.7.5

## 0.7.4

### Patch Changes

- @rnef/tools@0.7.4

## 0.7.3

### Patch Changes

- 0be7484: feat: refactor and expose remote cache provider
- b410121: feat: structured build settings information
- Updated dependencies [0be7484]
  - @rnef/tools@0.7.3

## 0.7.2

### Patch Changes

- @rnef/tools@0.7.2

## 0.7.1

### Patch Changes

- @rnef/tools@0.7.1

## 0.7.0

### Minor Changes

- ea7abde: feat: upgrade templates to 0.79

### Patch Changes

- @rnef/tools@0.7.0

## 0.6.2

### Patch Changes

- 3ec7e00: refactor: unify spawn verbose output
- 9c37e12: feat(sign:android): support passing key alias
- Updated dependencies [3ec7e00]
  - @rnef/tools@0.6.2

## 0.6.1

### Patch Changes

- 4a3ca21: fix: pass user config to commands and config from rnccli
  - @rnef/tools@0.6.1

## 0.6.0

### Patch Changes

- Updated dependencies [cd34f4f]
  - @rnef/tools@0.6.0

## 0.5.3

### Patch Changes

- 22233c5: feat: export config type; support typed config; point to mjs
  - @rnef/tools@0.5.3

## 0.5.2

### Patch Changes

- @rnef/tools@0.5.2

## 0.5.1

### Patch Changes

- 772ecba: fix: sign android on SDK lower than 35
  - @rnef/tools@0.5.1

## 0.5.0

### Patch Changes

- 77b6379: add android brownfield plugin
  - @rnef/tools@0.5.0

## 0.4.1

### Patch Changes

- b3cbcab: chore: public release setup
- Updated dependencies [b3cbcab]
  - @rnef/tools@0.4.1

## 0.4.0

### Patch Changes

- 51a7c7f: Add support for customizing `extraSources` & `ignorePaths`
- 8e1e2ef: refactor(ios): building, installing and launching apps
- Updated dependencies [51a7c7f]
  - @rnef/tools@0.4.0
