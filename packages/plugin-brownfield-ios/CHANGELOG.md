# @rnef/plugin-brownfield-ios

## 0.16.0

### Minor Changes

- 01a3823: Support React Native 0.89. `rock start` now uses Metro 0.88 and runs `react-native/setup-env` before the app. `rock bundle` uses the default transform profile of the project's React Native (`hermes-stable` on 0.89). Rock now uses `@react-native-community/cli-*` 21 internally, and `create-rock` removes only the Community CLI packages a project has.

### Patch Changes

- Updated dependencies [01a3823]
- Updated dependencies [0efd71c]
  - @rock-js/platform-apple-helpers@0.16.0
  - @rock-js/tools@0.16.0

## 0.15.5

### Patch Changes

- Updated dependencies [f74284c]
- Updated dependencies [cb08140]
  - @rock-js/platform-apple-helpers@0.15.5
  - @rock-js/tools@0.15.5

## 0.15.4

### Patch Changes

- @rock-js/platform-apple-helpers@0.15.4
- @rock-js/tools@0.15.4

## 0.15.3

### Patch Changes

- ae00c3e: Respect the requested iOS destination when packaging XCFramework slices and report a clear error when the expected framework product is missing.
  - @rock-js/platform-apple-helpers@0.15.3
  - @rock-js/tools@0.15.3

## 0.15.2

### Patch Changes

- Updated dependencies [8689e90]
  - @rock-js/platform-apple-helpers@0.15.2
  - @rock-js/tools@0.15.2

## 0.15.1

### Patch Changes

- @rock-js/platform-apple-helpers@0.15.1
- @rock-js/tools@0.15.1

## 0.15.0

### Patch Changes

- @rock-js/platform-apple-helpers@0.15.0
- @rock-js/tools@0.15.0

## 0.14.1

### Patch Changes

- @rock-js/platform-apple-helpers@0.14.1
- @rock-js/tools@0.14.1

## 0.14.0

### Patch Changes

- Updated dependencies [364fdbc]
  - @rock-js/platform-apple-helpers@0.14.0
  - @rock-js/tools@0.14.0

## 0.13.5

### Patch Changes

- Updated dependencies [c4d1b74]
  - @rock-js/platform-apple-helpers@0.13.5
  - @rock-js/tools@0.13.5

## 0.13.4

### Patch Changes

- @rock-js/platform-apple-helpers@0.13.4
- @rock-js/tools@0.13.4

## 0.13.3

### Patch Changes

- @rock-js/platform-apple-helpers@0.13.3
- @rock-js/tools@0.13.3

## 0.13.2

### Patch Changes

- 0286470: fix: add and normalize package metadata to fix OIDC publishing
- Updated dependencies [0286470]
  - @rock-js/platform-apple-helpers@0.13.2
  - @rock-js/tools@0.13.2

## 0.13.1

### Patch Changes

- 20a14bb: feat: copy React Native prebuilt frameworks
  - @rock-js/platform-apple-helpers@0.13.1
  - @rock-js/tools@0.13.1

## 0.13.0

### Patch Changes

- Updated dependencies [b99059b]
  - @rock-js/tools@0.13.0
  - @rock-js/platform-apple-helpers@0.13.0

## 0.12.12

### Patch Changes

- @rock-js/platform-apple-helpers@0.12.12
- @rock-js/tools@0.12.12

## 0.12.11

### Patch Changes

- Updated dependencies [ddf9194]
  - @rock-js/tools@0.12.11
  - @rock-js/platform-apple-helpers@0.12.11

## 0.12.10

### Patch Changes

- @rock-js/platform-apple-helpers@0.12.10
- @rock-js/tools@0.12.10

## 0.12.9

### Patch Changes

- Updated dependencies [562051e]
  - @rock-js/platform-apple-helpers@0.12.9
  - @rock-js/tools@0.12.9

## 0.12.8

### Patch Changes

- 6bd1a49: fix(brownfield-ios): set output dir based on sourceDir
  - @rock-js/platform-apple-helpers@0.12.8
  - @rock-js/tools@0.12.8

## 0.12.7

### Patch Changes

- e4349d2: feat: filter xcodebuild errors for readability
- Updated dependencies [795ff4b]
- Updated dependencies [e4349d2]
  - @rock-js/tools@0.12.7
  - @rock-js/platform-apple-helpers@0.12.7

## 0.12.6

### Patch Changes

- 12fc050: fix: set usePrebuiltRNCore as boolean
- Updated dependencies [12fc050]
  - @rock-js/platform-apple-helpers@0.12.6
  - @rock-js/tools@0.12.6

## 0.12.5

### Patch Changes

- 3547ac0: fix: make iOS brownfield action run without cache, as on Android
- d6d6db9: feat: expose logic of brownfield plugin actions
- Updated dependencies [3547ac0]
- Updated dependencies [d6d6db9]
  - @rock-js/platform-apple-helpers@0.12.5
  - @rock-js/tools@0.12.5

## 0.12.4

### Patch Changes

- Updated dependencies [8ec7496]
  - @rock-js/platform-apple-helpers@0.12.4
  - @rock-js/tools@0.12.4

## 0.12.3

### Patch Changes

- abc9d79: fix: brownfield linked as not-static library for iOS when running 'pod install'
  - @rock-js/platform-apple-helpers@0.12.3
  - @rock-js/tools@0.12.3

## 0.12.2

### Patch Changes

- Updated dependencies [483f8c6]
  - @rock-js/tools@0.12.2
  - @rock-js/platform-apple-helpers@0.12.2

## 0.12.1

### Patch Changes

- a09a4e8: chore: move & export mergeFrameworks from plugin-brownfield-ios to platform-apple-helpers, export buildApp
- Updated dependencies [a09a4e8]
  - @rock-js/platform-apple-helpers@0.12.1
  - @rock-js/tools@0.12.1

## 0.12.0

### Minor Changes

- 45666ed: feat: upgrade templates to RN 0.83

### Patch Changes

- Updated dependencies [45666ed]
  - @rock-js/platform-apple-helpers@0.12.0
  - @rock-js/tools@0.12.0

## 0.11.14

### Patch Changes

- @rock-js/platform-apple-helpers@0.11.14
- @rock-js/tools@0.11.14

## 0.11.13

### Patch Changes

- 2396563: feat: add usePrebuiltRNCore to rock.config.mjs
- Updated dependencies [2396563]
- Updated dependencies [b036ba4]
- Updated dependencies [6b020d5]
  - @rock-js/platform-apple-helpers@0.11.13
  - @rock-js/tools@0.11.13

## 0.11.12

### Patch Changes

- e9b9ea6: chore: use compileSdk 36 for brownfield; update prompt instruction
- Updated dependencies [e9b9ea6]
  - @rock-js/platform-apple-helpers@0.11.12
  - @rock-js/tools@0.11.12

## 0.11.11

### Patch Changes

- 447683c: fix: use npm run instead of pnpm in package:aar command
- Updated dependencies [447683c]
  - @rock-js/platform-apple-helpers@0.11.11
  - @rock-js/tools@0.11.11

## 0.11.10

### Patch Changes

- 665bd9b: feat: use latest brownfield with fixes for 0.81+ on Android
  - @rock-js/platform-apple-helpers@0.11.10
  - @rock-js/tools@0.11.10

## 0.11.9

### Patch Changes

- c819d6c: bump packages
- Updated dependencies [c819d6c]
  - @rock-js/platform-apple-helpers@0.11.9
  - @rock-js/tools@0.11.9

## 0.11.8

### Patch Changes

- Updated dependencies [c61b273]
  - @rock-js/platform-apple-helpers@0.11.8
  - @rock-js/tools@0.11.8

## 0.11.7

### Patch Changes

- Updated dependencies [644f897]
  - @rock-js/platform-apple-helpers@0.11.7
  - @rock-js/tools@0.11.7

## 0.11.6

### Patch Changes

- Updated dependencies [b47210e]
  - @rock-js/tools@0.11.6
  - @rock-js/platform-apple-helpers@0.11.6

## 0.11.5

### Patch Changes

- 94e2fba: chore: add missing description fields to package.jsons
- Updated dependencies [3be5269]
- Updated dependencies [2dbae42]
- Updated dependencies [94e2fba]
  - @rock-js/platform-apple-helpers@0.11.5
  - @rock-js/tools@0.11.5

## 0.11.4

### Patch Changes

- Updated dependencies [c904ec9]
  - @rock-js/tools@0.11.4
  - @rock-js/platform-apple-helpers@0.11.4

## 0.11.3

### Patch Changes

- Updated dependencies [a865a55]
- Updated dependencies [1a92e61]
  - @rock-js/platform-apple-helpers@0.11.3
  - @rock-js/tools@0.11.3

## 0.11.2

### Patch Changes

- b2b156a: fix: use v3 actions in docs and simplify instructions
- Updated dependencies [b2b156a]
  - @rock-js/platform-apple-helpers@0.11.2
  - @rock-js/tools@0.11.2

## 0.11.1

### Patch Changes

- Updated dependencies [4f8c7dc]
  - @rock-js/platform-apple-helpers@0.11.1
  - @rock-js/tools@0.11.1

## 0.11.0

### Minor Changes

- ee4e5d9: feat: enable prebuilds ios by default

### Patch Changes

- Updated dependencies [88f18d4]
  - @rock-js/platform-apple-helpers@0.11.0
  - @rock-js/tools@0.11.0

## 0.10.2

### Patch Changes

- ee95903: chore: add repository informatino for npm
- Updated dependencies [ee95903]
  - @rock-js/platform-apple-helpers@0.10.2
  - @rock-js/tools@0.10.2

## 0.10.1

### Patch Changes

- b10225e: fix: run only on connected Android devices
- Updated dependencies [b10225e]
  - @rock-js/platform-apple-helpers@0.10.1
  - @rock-js/tools@0.10.1

## 0.10.0

### Minor Changes

- 03dc80e: feat: upgrade templates to 0.81

### Patch Changes

- Updated dependencies [03dc80e]
- Updated dependencies [fbbc26b]
  - @rock-js/platform-apple-helpers@0.10.0
  - @rock-js/tools@0.10.0

## 0.9.2

### Patch Changes

- Updated dependencies [b80451d]
- Updated dependencies [1f0999d]
- Updated dependencies [8180d73]
  - @rock-js/tools@0.9.2
  - @rock-js/platform-apple-helpers@0.9.2

## 0.9.1

### Patch Changes

- @rock-js/platform-apple-helpers@0.9.1
- @rock-js/tools@0.9.1

## 0.9.0

### Minor Changes

- 47ec267: Let there be Rock

### Patch Changes

- Updated dependencies [47ec267]
  - @rock-js/platform-apple-helpers@0.9.0
  - @rock-js/tools@0.9.0

## 0.8.13

### Patch Changes

- @rnef/platform-apple-helpers@0.8.13
- @rnef/tools@0.8.13

## 0.8.12

### Patch Changes

- Updated dependencies [a1995b6]
  - @rnef/platform-apple-helpers@0.8.12
  - @rnef/tools@0.8.12

## 0.8.11

### Patch Changes

- Updated dependencies [cb43201]
- Updated dependencies [b1f8d85]
  - @rnef/tools@0.8.11
  - @rnef/platform-apple-helpers@0.8.11

## 0.8.10

### Patch Changes

- Updated dependencies [42ad8db]
  - @rnef/platform-apple-helpers@0.8.10
  - @rnef/tools@0.8.10

## 0.8.9

### Patch Changes

- @rnef/platform-apple-helpers@0.8.9
- @rnef/tools@0.8.9

## 0.8.8

### Patch Changes

- 6800150: chore: bump and cleanup deps in root project
- Updated dependencies [241659b]
- Updated dependencies [6800150]
- Updated dependencies [07e3239]
  - @rnef/platform-apple-helpers@0.8.8
  - @rnef/tools@0.8.8

## 0.8.7

### Patch Changes

- @rnef/platform-apple-helpers@0.8.7
- @rnef/tools@0.8.7

## 0.8.6

### Patch Changes

- @rnef/platform-apple-helpers@0.8.6
- @rnef/tools@0.8.6

## 0.8.5

### Patch Changes

- Updated dependencies [0183d14]
  - @rnef/tools@0.8.5
  - @rnef/platform-apple-helpers@0.8.5

## 0.8.4

### Patch Changes

- 7aeb527: Add types field to package.json files
- Updated dependencies [7aeb527]
  - @rnef/platform-apple-helpers@0.8.4
  - @rnef/tools@0.8.4

## 0.8.3

### Patch Changes

- @rnef/platform-apple-helpers@0.8.3
- @rnef/tools@0.8.3

## 0.8.2

### Patch Changes

- 3b3e374: feat: support local cache for build:\* commands
- c3c3dec: feat: support local cache for build:\* commands
- Updated dependencies [3b3e374]
- Updated dependencies [c3c3dec]
  - @rnef/platform-apple-helpers@0.8.2
  - @rnef/tools@0.8.2

## 0.8.1

### Patch Changes

- Updated dependencies [771403d]
- Updated dependencies [3e45983]
  - @rnef/tools@0.8.1
  - @rnef/platform-apple-helpers@0.8.1

## 0.8.0

### Patch Changes

- d2948de: feat: new looks that makes important information easier to parse
- 7157d23: chore: update RNC CLI to 19.1 for RN 0.80 compat
- Updated dependencies [d2948de]
- Updated dependencies [7157d23]
  - @rnef/platform-apple-helpers@0.8.0
  - @rnef/tools@0.8.0

## 0.7.28

### Patch Changes

- 656717b: fix: make brownfield plugin optional; update dep; add android
  - @rnef/platform-apple-helpers@0.7.28
  - @rnef/tools@0.7.28

## 0.7.27

### Patch Changes

- Updated dependencies [24d6e3a]
- Updated dependencies [6f898c3]
- Updated dependencies [dc200cd]
  - @rnef/platform-apple-helpers@0.7.27
  - @rnef/tools@0.7.27

## 0.7.26

### Patch Changes

- 6acb2db: Implement [react-native-brownfield](https://github.com/callstack/react-native-brownfield) to iOS brownfield template.
  - @rnef/platform-apple-helpers@0.7.26
  - @rnef/tools@0.7.26

## 0.7.25

### Patch Changes

- Updated dependencies [02d0a0b]
- Updated dependencies [e5e6a31]
- Updated dependencies [e45fc32]
  - @rnef/tools@0.7.25
  - @rnef/platform-apple-helpers@0.7.25

## 0.7.24

### Patch Changes

- Updated dependencies [98c44d8]
  - @rnef/platform-apple-helpers@0.7.24
  - @rnef/tools@0.7.24

## 0.7.23

### Patch Changes

- @rnef/platform-apple-helpers@0.7.23
- @rnef/tools@0.7.23

## 0.7.22

### Patch Changes

- @rnef/platform-apple-helpers@0.7.22
- @rnef/tools@0.7.22

## 0.7.21

### Patch Changes

- Updated dependencies [ac68104]
  - @rnef/platform-apple-helpers@0.7.21
  - @rnef/tools@0.7.21

## 0.7.20

### Patch Changes

- Updated dependencies [7d348ee]
  - @rnef/platform-apple-helpers@0.7.20
  - @rnef/tools@0.7.20

## 0.7.19

### Patch Changes

- Updated dependencies [bf92778]
  - @rnef/platform-apple-helpers@0.7.19
  - @rnef/tools@0.7.19

## 0.7.18

### Patch Changes

- Updated dependencies [997487e]
  - @rnef/platform-apple-helpers@0.7.18
  - @rnef/tools@0.7.18

## 0.7.17

### Patch Changes

- Updated dependencies [e2ddcde]
  - @rnef/platform-apple-helpers@0.7.17
  - @rnef/tools@0.7.17

## 0.7.16

### Patch Changes

- c765b64: chore: use "default" condition instead of "import" in package exports across packages
- Updated dependencies [c765b64]
- Updated dependencies [46763b6]
- Updated dependencies [040e772]
  - @rnef/platform-apple-helpers@0.7.16
  - @rnef/tools@0.7.16

## 0.7.15

### Patch Changes

- f2b4435: feat: local build cache
- Updated dependencies [795aeb5]
- Updated dependencies [6d057cc]
- Updated dependencies [f2b4435]
  - @rnef/tools@0.7.15
  - @rnef/platform-apple-helpers@0.7.15

## 0.7.14

### Patch Changes

- @rnef/platform-apple-helpers@0.7.14
- @rnef/tools@0.7.14

## 0.7.13

### Patch Changes

- 80cc3d1: unify --destination and --destinations flags; fix building universal (device+simu) iOS brownfield framework
- Updated dependencies [9fcbbee]
- Updated dependencies [80cc3d1]
  - @rnef/platform-apple-helpers@0.7.13
  - @rnef/tools@0.7.13

## 0.7.12

### Patch Changes

- @rnef/platform-apple-helpers@0.7.12
- @rnef/tools@0.7.12

## 0.7.11

### Patch Changes

- 34f1c59: Interactive Xcode scheme selector for `package:ios` command
- Updated dependencies [dc7ba26]
- Updated dependencies [34f1c59]
  - @rnef/tools@0.7.11
  - @rnef/platform-apple-helpers@0.7.11

## 0.7.10

### Patch Changes

- Updated dependencies [3a88d7b]
  - @rnef/tools@0.7.10
  - @rnef/platform-apple-helpers@0.7.10

## 0.7.9

### Patch Changes

- Updated dependencies [fc771e7]
  - @rnef/tools@0.7.9
  - @rnef/platform-apple-helpers@0.7.9

## 0.7.8

### Patch Changes

- Updated dependencies [184cc74]
- Updated dependencies [af32d6f]
  - @rnef/tools@0.7.8
  - @rnef/platform-apple-helpers@0.7.8

## 0.7.7

### Patch Changes

- 07d7668: fix: lazy load autolinking platform config
  - @rnef/platform-apple-helpers@0.7.7
  - @rnef/tools@0.7.7

## 0.7.6

### Patch Changes

- Updated dependencies [232e0a6]
  - @rnef/platform-apple-helpers@0.7.6
  - @rnef/tools@0.7.6

## 0.7.5

### Patch Changes

- b119921: fix: mark brownfield plugins as public for publishing
  - @rnef/platform-apple-helpers@0.7.5
  - @rnef/tools@0.7.5

## 0.7.4

### Patch Changes

- Updated dependencies [44ebc93]
  - @rnef/platform-apple-helpers@0.7.4
  - @rnef/tools@0.7.4

## 0.7.3

### Patch Changes

- ab730d9: chore: improve error messages around installing pods; run codegen
- Updated dependencies [f11fd91]
- Updated dependencies [0be7484]
- Updated dependencies [b410121]
- Updated dependencies [ab730d9]
  - @rnef/platform-apple-helpers@0.7.3
  - @rnef/tools@0.7.3

## 0.7.2

### Patch Changes

- @rnef/platform-apple-helpers@0.7.2
- @rnef/tools@0.7.2

## 0.7.1

### Patch Changes

- @rnef/platform-apple-helpers@0.7.1
- @rnef/tools@0.7.1

## 0.7.0

### Minor Changes

- ea7abde: feat: upgrade templates to 0.79

### Patch Changes

- Updated dependencies [ea7abde]
  - @rnef/platform-apple-helpers@0.7.0
  - @rnef/tools@0.7.0

## 0.6.2

### Patch Changes

- 3ec7e00: refactor: unify spawn verbose output
- Updated dependencies [3ec7e00]
- Updated dependencies [de24926]
  - @rnef/platform-apple-helpers@0.6.2
  - @rnef/tools@0.6.2

## 0.6.1

### Patch Changes

- 4a3ca21: fix: pass user config to commands and config from rnccli
- Updated dependencies [4a3ca21]
  - @rnef/platform-apple-helpers@0.6.1
  - @rnef/tools@0.6.1

## 0.6.0

### Patch Changes

- 92bb57e: refactor: move project config validation to command registration
- Updated dependencies [cd34f4f]
- Updated dependencies [92bb57e]
  - @rnef/platform-apple-helpers@0.6.0
  - @rnef/tools@0.6.0

## 0.5.3

### Patch Changes

- Updated dependencies [22233c5]
  - @rnef/platform-apple-helpers@0.5.3
  - @rnef/tools@0.5.3

## 0.5.2

### Patch Changes

- Updated dependencies [df957f8]
  - @rnef/platform-apple-helpers@0.5.2
  - @rnef/tools@0.5.2

## 0.5.1

### Patch Changes

- @rnef/platform-apple-helpers@0.5.1
- @rnef/tools@0.5.1

## 0.5.0

### Minor Changes

- 49e7bc0: feat(ios): brownfield plugin

### Patch Changes

- Updated dependencies [49e7bc0]
- Updated dependencies [b0977c8]
  - @rnef/platform-apple-helpers@0.5.0
  - @rnef/tools@0.5.0
