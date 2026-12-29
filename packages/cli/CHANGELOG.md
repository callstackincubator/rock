# rock

## 0.16.0

### Minor Changes

- 01a3823: Support React Native 0.89. `rock start` now uses Metro 0.88 and runs `react-native/setup-env` before the app. `rock bundle` uses the default transform profile of the project's React Native (`hermes-stable` on 0.89). Rock now uses `@react-native-community/cli-*` 21 internally, and `create-rock` removes only the Community CLI packages a project has.

### Patch Changes

- 0efd71c: Upgrade `tar` to v8. tar 8 requires Node.js 22 or newer, so Rock now requires Node.js 22+ (the default template's `engines.node` is bumped to `>=22`).
- Updated dependencies [0efd71c]
  - @rock-js/tools@0.16.0
  - @rock-js/config@0.16.0

## 0.15.5

### Patch Changes

- Updated dependencies [cb08140]
  - @rock-js/tools@0.15.5
  - @rock-js/config@0.15.5

## 0.15.4

### Patch Changes

- @rock-js/config@0.15.4
- @rock-js/tools@0.15.4

## 0.15.3

### Patch Changes

- @rock-js/config@0.15.3
- @rock-js/tools@0.15.3

## 0.15.2

### Patch Changes

- Updated dependencies [dce336d]
  - @rock-js/config@0.15.2
  - @rock-js/tools@0.15.2

## 0.15.1

### Patch Changes

- 365b0be: Add `remote-cache status` for checking whether the current native fingerprint has a matching GitHub Actions or S3 remote build artifact.
  - @rock-js/config@0.15.1
  - @rock-js/tools@0.15.1

## 0.15.0

### Patch Changes

- @rock-js/config@0.15.0
- @rock-js/tools@0.15.0

## 0.14.1

### Patch Changes

- @rock-js/config@0.14.1
- @rock-js/tools@0.14.1

## 0.14.0

### Patch Changes

- @rock-js/config@0.14.0
- @rock-js/tools@0.14.0

## 0.13.5

### Patch Changes

- @rock-js/config@0.13.5
- @rock-js/tools@0.13.5

## 0.13.4

### Patch Changes

- @rock-js/config@0.13.4
- @rock-js/tools@0.13.4

## 0.13.3

### Patch Changes

- @rock-js/config@0.13.3
- @rock-js/tools@0.13.3

## 0.13.2

### Patch Changes

- 0286470: fix: add and normalize package metadata to fix OIDC publishing
- Updated dependencies [0286470]
  - @rock-js/config@0.13.2
  - @rock-js/tools@0.13.2

## 0.13.1

### Patch Changes

- @rock-js/config@0.13.1
- @rock-js/tools@0.13.1

## 0.13.0

### Patch Changes

- Updated dependencies [b99059b]
  - @rock-js/tools@0.13.0
  - @rock-js/config@0.13.0

## 0.12.12

### Patch Changes

- @rock-js/config@0.12.12
- @rock-js/tools@0.12.12

## 0.12.11

### Patch Changes

- Updated dependencies [ddf9194]
  - @rock-js/tools@0.12.11
  - @rock-js/config@0.12.11

## 0.12.10

### Patch Changes

- 1bcb11d: fix: ios build for new app on ruby 3.4.0
  - @rock-js/config@0.12.10
  - @rock-js/tools@0.12.10

## 0.12.9

### Patch Changes

- @rock-js/config@0.12.9
- @rock-js/tools@0.12.9

## 0.12.8

### Patch Changes

- @rock-js/config@0.12.8
- @rock-js/tools@0.12.8

## 0.12.7

### Patch Changes

- Updated dependencies [795ff4b]
  - @rock-js/tools@0.12.7
  - @rock-js/config@0.12.7

## 0.12.6

### Patch Changes

- Updated dependencies [12fc050]
  - @rock-js/config@0.12.6
  - @rock-js/tools@0.12.6

## 0.12.5

### Patch Changes

- @rock-js/config@0.12.5
- @rock-js/tools@0.12.5

## 0.12.4

### Patch Changes

- @rock-js/config@0.12.4
- @rock-js/tools@0.12.4

## 0.12.3

### Patch Changes

- @rock-js/config@0.12.3
- @rock-js/tools@0.12.3

## 0.12.2

### Patch Changes

- Updated dependencies [483f8c6]
  - @rock-js/tools@0.12.2
  - @rock-js/config@0.12.2

## 0.12.1

### Patch Changes

- @rock-js/config@0.12.1
- @rock-js/tools@0.12.1

## 0.12.0

### Minor Changes

- 45666ed: feat: upgrade templates to RN 0.83

### Patch Changes

- Updated dependencies [45666ed]
  - @rock-js/config@0.12.0
  - @rock-js/tools@0.12.0

## 0.11.14

### Patch Changes

- b0282a5: feat: android adhoc builds
  - @rock-js/config@0.11.14
  - @rock-js/tools@0.11.14

## 0.11.13

### Patch Changes

- Updated dependencies [2396563]
  - @rock-js/config@0.11.13
  - @rock-js/tools@0.11.13

## 0.11.12

### Patch Changes

- e9b9ea6: chore: use compileSdk 36 for brownfield; update prompt instruction
- Updated dependencies [e9b9ea6]
  - @rock-js/config@0.11.12
  - @rock-js/tools@0.11.12

## 0.11.11

### Patch Changes

- 447683c: fix: use npm run instead of pnpm in package:aar command
- Updated dependencies [447683c]
  - @rock-js/config@0.11.11
  - @rock-js/tools@0.11.11

## 0.11.10

### Patch Changes

- 3070360: feat: add ccache support in clean command
  - @rock-js/config@0.11.10
  - @rock-js/tools@0.11.10

## 0.11.9

### Patch Changes

- c819d6c: bump packages
- Updated dependencies [c819d6c]
  - @rock-js/config@0.11.9
  - @rock-js/tools@0.11.9

## 0.11.8

### Patch Changes

- e4c7365: bump packages

## 0.11.7

### Patch Changes

- 698ef47: bump packages
- Updated dependencies [644f897]
  - @rock-js/config@0.11.7
  - @rock-js/tools@0.11.7

## 0.11.6

### Patch Changes

- 810cafa: website: update wording to emphasize Rock's strengths
- b47210e: feat: add experimental support for HarmonyOS platform
- Updated dependencies [b47210e]
  - @rock-js/tools@0.11.6
  - @rock-js/config@0.11.6

## 0.11.5

### Patch Changes

- 94e2fba: chore: add missing description fields to package.jsons
- Updated dependencies [3be5269]
- Updated dependencies [94e2fba]
  - @rock-js/tools@0.11.5
  - @rock-js/config@0.11.5

## 0.11.4

### Patch Changes

- c904ec9: fix: properly take env value into account; hash sensitive data
- Updated dependencies [c904ec9]
  - @rock-js/tools@0.11.4
  - @rock-js/config@0.11.4

## 0.11.3

### Patch Changes

- 052c384: chore: bump tar dep
  - @rock-js/config@0.11.3
  - @rock-js/tools@0.11.3

## 0.11.2

### Patch Changes

- b2b156a: fix: use v3 actions in docs and simplify instructions
- Updated dependencies [b2b156a]
  - @rock-js/config@0.11.2
  - @rock-js/tools@0.11.2

## 0.11.0

### Minor Changes

- 88f18d4: feat: use fs-fingerprint

### Patch Changes

- Updated dependencies [88f18d4]
  - @rock-js/config@0.11.0
  - @rock-js/tools@0.11.0

## 0.10.2

### Patch Changes

- ee95903: chore: add repository informatino for npm
- Updated dependencies [ee95903]
  - @rock-js/config@0.10.2
  - @rock-js/tools@0.10.2

## 0.10.1

### Patch Changes

- b10225e: fix: run only on connected Android devices
- Updated dependencies [b10225e]
  - @rock-js/config@0.10.1
  - @rock-js/tools@0.10.1

## 0.10.0

### Minor Changes

- 03dc80e: feat: upgrade templates to 0.81

### Patch Changes

- Updated dependencies [03dc80e]
- Updated dependencies [fbbc26b]
  - @rock-js/config@0.10.0
  - @rock-js/tools@0.10.0

## 0.9.2

### Patch Changes

- 8180d73: fix: launch iOS app on device
- ffedb09: docs: update create-app readmes
- Updated dependencies [b80451d]
- Updated dependencies [1f0999d]
- Updated dependencies [8180d73]
  - @rock-js/tools@0.9.2
  - @rock-js/config@0.9.2

## 0.9.0

### Minor Changes

- 47ec267: Let there be Rock

### Patch Changes

- Updated dependencies [47ec267]
  - @rock-js/config@0.9.0
  - @rock-js/tools@0.9.0

## 0.8.13

### Patch Changes

- @rnef/config@0.8.13
- @rnef/tools@0.8.13

## 0.8.12

### Patch Changes

- @rnef/config@0.8.12
- @rnef/tools@0.8.12

## 0.8.11

### Patch Changes

- Updated dependencies [cb43201]
  - @rnef/tools@0.8.11
  - @rnef/config@0.8.11

## 0.8.10

### Patch Changes

- @rnef/config@0.8.10
- @rnef/tools@0.8.10

## 0.8.9

### Patch Changes

- d9102bf: fix: upload ad-hoc buffer
  - @rnef/config@0.8.9
  - @rnef/tools@0.8.9

## 0.8.8

### Patch Changes

- 6800150: chore: bump and cleanup deps in root project
- 07e3239: feat: uploadAdhocFolder for providers; support S3"
- c20aa22: fix: check for args.binaryPath before bailing with no app.tar.gz
- Updated dependencies [6800150]
- Updated dependencies [07e3239]
  - @rnef/config@0.8.8
  - @rnef/tools@0.8.8

## 0.8.7

### Patch Changes

- @rnef/config@0.8.7
- @rnef/tools@0.8.7

## 0.8.6

### Patch Changes

- fe37baa: fix: upload app.tar.gz with binary-path
  - @rnef/config@0.8.6
  - @rnef/tools@0.8.6

## 0.8.5

### Patch Changes

- 0183d14: fix: remote-cache in json mode
- Updated dependencies [0183d14]
  - @rnef/tools@0.8.5
  - @rnef/config@0.8.5

## 0.8.4

### Patch Changes

- Updated dependencies [7aeb527]
  - @rnef/config@0.8.4
  - @rnef/tools@0.8.4

## 0.8.3

### Patch Changes

- @rnef/config@0.8.3
- @rnef/tools@0.8.3

## 0.8.2

### Patch Changes

- Updated dependencies [3b3e374]
- Updated dependencies [c3c3dec]
  - @rnef/tools@0.8.2
  - @rnef/config@0.8.2

## 0.8.1

### Patch Changes

- 771403d: fix(fingerprint): pass relative path to processedSources
- Updated dependencies [771403d]
- Updated dependencies [3e45983]
  - @rnef/tools@0.8.1
  - @rnef/config@0.8.1

## 0.8.0

### Patch Changes

- d2948de: feat: new looks that makes important information easier to parse
- 7157d23: chore: update RNC CLI to 19.1 for RN 0.80 compat
- Updated dependencies [d2948de]
  - @rnef/config@0.8.0
  - @rnef/tools@0.8.0

## 0.7.28

### Patch Changes

- aa48ebd: Added clean command `rnef clean` to clean caches and build artifacts
  - @rnef/config@0.7.28
  - @rnef/tools@0.7.28

## 0.7.27

### Patch Changes

- @rnef/config@0.7.27
- @rnef/tools@0.7.27

## 0.7.26

### Patch Changes

- 778a11f: fix: export Config type from rnef
  - @rnef/config@0.7.26
  - @rnef/tools@0.7.26

## 0.7.25

### Patch Changes

- 65ba8a8: fix: filter null fingerprint sources; output sources to stderr when --raw
- Updated dependencies [02d0a0b]
- Updated dependencies [e5e6a31]
- Updated dependencies [e45fc32]
  - @rnef/tools@0.7.25
  - @rnef/config@0.7.25

## 0.7.24

### Patch Changes

- @rnef/config@0.7.24
- @rnef/tools@0.7.24

## 0.7.23

### Patch Changes

- @rnef/config@0.7.23
- @rnef/tools@0.7.23

## 0.7.22

### Patch Changes

- c7a4a52: feat: add --binary-path flag to remote-cache upload
  - @rnef/config@0.7.22
  - @rnef/tools@0.7.22

## 0.7.21

### Patch Changes

- Updated dependencies [ac68104]
  - @rnef/tools@0.7.21
  - @rnef/config@0.7.21

## 0.7.20

### Patch Changes

- @rnef/config@0.7.20
- @rnef/tools@0.7.20

## 0.7.19

### Patch Changes

- 65aac17: feat: add get-provider-name action for remote-cache
- dce9c01: perf: avoid double invoking of native deps in config command
- Updated dependencies [b3472c2]
  - @rnef/config@0.7.19
  - @rnef/tools@0.7.19

## 0.7.18

### Patch Changes

- @rnef/config@0.7.18
- @rnef/tools@0.7.18

## 0.7.17

### Patch Changes

- @rnef/config@0.7.17
- @rnef/tools@0.7.17

## 0.7.16

### Patch Changes

- Updated dependencies [c765b64]
- Updated dependencies [040e772]
  - @rnef/config@0.7.16
  - @rnef/tools@0.7.16

## 0.7.15

### Patch Changes

- 6d057cc: feat: s3 remote cache provider
- f2b4435: feat: local build cache
- Updated dependencies [795aeb5]
- Updated dependencies [6d057cc]
- Updated dependencies [f2b4435]
  - @rnef/tools@0.7.15
  - @rnef/config@0.7.15

## 0.7.14

### Patch Changes

- @rnef/config@0.7.14
- @rnef/tools@0.7.14

## 0.7.13

### Patch Changes

- @rnef/config@0.7.13
- @rnef/tools@0.7.13

## 0.7.12

### Patch Changes

- Updated dependencies [dfed056]
  - @rnef/config@0.7.12
  - @rnef/tools@0.7.12

## 0.7.11

### Patch Changes

- Updated dependencies [dc7ba26]
  - @rnef/tools@0.7.11
  - @rnef/config@0.7.11

## 0.7.10

### Patch Changes

- 3a88d7b: feat: add --all flag to list and delete, --all-but-latest to delete
- Updated dependencies [3a88d7b]
  - @rnef/tools@0.7.10
  - @rnef/config@0.7.10

## 0.7.9

### Patch Changes

- 51316ba: fix: remote-cache list returninig undefined instead of empty
- fc771e7: fix: download message in remote-cache --json
- Updated dependencies [fc771e7]
  - @rnef/tools@0.7.9
  - @rnef/config@0.7.9

## 0.7.8

### Patch Changes

- af32d6f: feat: add remote-cache command
- e8c9da7: refactor: internal plugins
- Updated dependencies [184cc74]
- Updated dependencies [af32d6f]
- Updated dependencies [e8c9da7]
  - @rnef/config@0.7.8
  - @rnef/tools@0.7.8

## 0.7.7

### Patch Changes

- @rnef/config@0.7.7
- @rnef/tools@0.7.7

## 0.7.6

### Patch Changes

- @rnef/config@0.7.6
- @rnef/tools@0.7.6

## 0.7.5

### Patch Changes

- @rnef/config@0.7.5
- @rnef/tools@0.7.5

## 0.7.4

### Patch Changes

- @rnef/config@0.7.4
- @rnef/tools@0.7.4

## 0.7.3

### Patch Changes

- Updated dependencies [0be7484]
  - @rnef/config@0.7.3
  - @rnef/tools@0.7.3

## 0.7.2

### Patch Changes

- @rnef/config@0.7.2
- @rnef/tools@0.7.2

## 0.7.1

### Patch Changes

- c9bf48e: fix: autolinking config missing project
  - @rnef/config@0.7.1
  - @rnef/tools@0.7.1

## 0.7.0

### Minor Changes

- ea7abde: feat: upgrade templates to 0.79

### Patch Changes

- a004ed5: fix: incorrectly resolving root
- Updated dependencies [a004ed5]
  - @rnef/config@0.7.0
  - @rnef/tools@0.7.0

## 0.6.2

### Patch Changes

- Updated dependencies [3ec7e00]
- Updated dependencies [3b12651]
  - @rnef/tools@0.6.2
  - @rnef/config@0.6.2

## 0.6.1

### Patch Changes

- 4a3ca21: fix: pass user config to commands and config from rnccli
- Updated dependencies [4a3ca21]
  - @rnef/config@0.6.1
  - @rnef/tools@0.6.1

## 0.6.0

### Patch Changes

- e4be1de: feat: add --raw flag to fingerprint
- Updated dependencies [cd34f4f]
  - @rnef/tools@0.6.0
  - @rnef/config@0.6.0

## 0.5.3

### Patch Changes

- 22233c5: feat: export config type; support typed config; point to mjs
- Updated dependencies [22233c5]
  - @rnef/config@0.5.3
  - @rnef/tools@0.5.3

## 0.5.2

### Patch Changes

- @rnef/config@0.5.2
- @rnef/tools@0.5.2

## 0.5.1

### Patch Changes

- @rnef/config@0.5.1
- @rnef/tools@0.5.1

## 0.5.0

### Patch Changes

- @rnef/config@0.5.0
- @rnef/tools@0.5.0

## 0.4.1

### Patch Changes

- b3cbcab: chore: public release setup
- Updated dependencies [b3cbcab]
  - @rnef/config@0.4.1
  - @rnef/tools@0.4.1

## 0.4.0

### Patch Changes

- 51a7c7f: Add support for customizing `extraSources` & `ignorePaths`
- Updated dependencies [cacd767]
- Updated dependencies [51a7c7f]
- Updated dependencies [b87265a]
  - @rnef/config@0.4.0
  - @rnef/tools@0.4.0
