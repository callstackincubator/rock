---
'@rock-js/plugin-metro': minor
'@rock-js/platform-android': minor
'@rock-js/platform-apple-helpers': minor
'@rock-js/platform-harmony': minor
'@rock-js/platform-ios': minor
'@rock-js/plugin-brownfield-android': minor
'@rock-js/plugin-brownfield-ios': minor
'rock': minor
'create-rock': minor
---

Support React Native 0.89. `rock start` now uses Metro 0.88 and runs `react-native/setup-env` before the app. `rock bundle` uses the default transform profile of the project's React Native (`hermes-stable` on 0.89). Rock now uses `@react-native-community/cli-*` 21 internally, and `create-rock` removes only the Community CLI packages a project has.
