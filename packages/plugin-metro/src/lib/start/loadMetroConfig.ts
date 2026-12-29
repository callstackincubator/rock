/**
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */

import { createRequire } from 'node:module';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { logger } from '@rock-js/tools';
import type { ConfigT, InputConfigT, YargArguments } from 'metro-config';
import { loadConfig, mergeConfig, resolveConfig } from 'metro-config';
import { reactNativePlatformResolver } from './metroPlatformResolver.js';

export type ConfigLoadingContext = Readonly<{
  root: string;
  reactNativePath: string;
  platforms: Record<string, object>;
}>;

/**
 * Get the config options to override based on RN CLI inputs.
 */
function getCommunityCliDefaultConfig(
  ctx: ConfigLoadingContext,
  config: ConfigT,
): InputConfigT {
  const outOfTreePlatforms = Object.keys(ctx.platforms).filter(
    // @ts-expect-error - TBD
    (platform) => ctx.platforms[platform].npmPackageName,
  );
  const resolver: Partial<ConfigT['resolver']> = {
    platforms: [...Object.keys(ctx.platforms), 'native'],
  };

  if (outOfTreePlatforms.length) {
    // @ts-expect-error - TBD
    resolver.resolveRequest = reactNativePlatformResolver(
      outOfTreePlatforms.reduce<{ [platform: string]: string }>(
        (result, platform) => {
          // @ts-expect-error - TBD
          result[platform] = ctx.platforms[platform].npmPackageName;
          return result;
        },
        {},
      ),
      config.resolver?.resolveRequest,
    );
  }

  return {
    resolver,
    serializer: {
      // We can include multiple copies of the setup module here because metro will
      // only add ones that are already part of the bundle
      getModulesRunBeforeMainModule: () => [
        resolveSetupEnvModule(
          'react-native',
          ctx.root,
          path.join(ctx.reactNativePath, 'Libraries/Core/InitializeCore'),
        ),
        ...outOfTreePlatforms.map((platform) => {
          // @ts-expect-error - TBD
          const packageName: string = ctx.platforms[platform].npmPackageName;
          return resolveSetupEnvModule(
            packageName,
            ctx.root,
            `${packageName}/Libraries/Core/InitializeCore`,
          );
        }),
      ],
    },
  };
}

/**
 * Resolve the module that sets up the React Native environment before the
 * main module runs.
 *
 * React Native 0.87+ exports it as `<package>/setup-env`. From 0.89 nothing in
 * the bundle imports `Libraries/Core/InitializeCore` any more, so Metro would
 * skip it. Older versions only have `InitializeCore` (`legacyModule`).
 */
export function resolveSetupEnvModule(
  packageName: string,
  root: string,
  legacyModule: string,
): string {
  const require = createRequire(import.meta.url);
  try {
    return require.resolve(`${packageName}/setup-env`, { paths: [root] });
  } catch {
    return require.resolve(legacyModule, { paths: [root] });
  }
}

/**
 * Load Metro config.
 *
 * Allows the CLI to override select values in `metro.config.js` based on
 * dynamic user options in `ctx`.
 */
export default async function loadMetroConfig(
  ctx: {
    platforms: Record<string, object>;
    reactNativeVersion: string;
    reactNativePath: string;
    root: string;
  },
  options: YargArguments = {},
): Promise<ConfigT> {
  const require = createRequire(import.meta.url);
  let RNMetroConfig = null;
  try {
    RNMetroConfig = await import(
      pathToFileURL(
        require.resolve('@react-native/metro-config', { paths: [ctx.root] }),
      ).href
    );
  } catch {
    throw new Error(
      "Cannot resolve `@react-native/metro-config`. Ensure it is listed in your project's `devDependencies`.",
    );
  }

  // Up to RN 0.87, `getDefaultConfig` sets this flag, so a project config that
  // doesn't extend `@react-native/metro-config` can be detected. RN 0.88+ dropped it.
  const rnGlobal = globalThis as {
    __REACT_NATIVE_METRO_CONFIG_LOADED?: boolean;
  };
  const isRnMetroConfigLoaded = () =>
    rnGlobal.__REACT_NATIVE_METRO_CONFIG_LOADED === true;
  rnGlobal.__REACT_NATIVE_METRO_CONFIG_LOADED = false;
  // Get the RN defaults before our customisations
  const defaultConfig = RNMetroConfig.getDefaultConfig(ctx.root);
  const canDetectNotExtendedConfig = isRnMetroConfigLoaded();
  // Unflag the config as being loaded - it must be loaded again in userland.
  rnGlobal.__REACT_NATIVE_METRO_CONFIG_LOADED = false;

  // Add our defaults to `@react-native/metro-config` before the user config
  // loads them.
  // Available since RN 0.81
  if (typeof RNMetroConfig.setFrameworkDefaults === 'function') {
    RNMetroConfig.setFrameworkDefaults(
      getCommunityCliDefaultConfig(ctx, defaultConfig),
    );
  }
  const cwd = ctx.root;
  const projectConfig = await resolveConfig(options.config, cwd);

  // If no metro.config.js exists, use defaults from @react-native/metro-config
  if (projectConfig.isEmpty) {
    logger.debug('No metro.config.js found, using default configuration');

    if (typeof RNMetroConfig.setFrameworkDefaults === 'function') {
      // Call getDefaultConfig again, so that it includes the framework
      // defaults registered above.
      return loadConfig(
        { cwd, ...options },
        RNMetroConfig.getDefaultConfig(ctx.root),
      );
    } else {
      // Fallback to the old API for RN < 0.81
      const overrideConfig = getCommunityCliDefaultConfig(ctx, defaultConfig);
      return loadConfig(
        { cwd, ...options },
        mergeConfig(defaultConfig, overrideConfig),
      );
    }
  }

  logger.debug(`Reading Metro config from ${projectConfig.filepath}`);

  if (canDetectNotExtendedConfig && !isRnMetroConfigLoaded()) {
    const warning = `
=================================================================================================
From React Native 0.73, your project's Metro config should extend '@react-native/metro-config'
or it will fail to build. Please copy the template at:
https://github.com/react-native-community/template/blob/main/template/metro.config.js
This warning will be removed in future (https://github.com/facebook/metro/issues/1018).
=================================================================================================
    `;

    for (const line of warning.trim().split('\n')) {
      console.warn(line);
    }
  }

  const config = await loadConfig({ cwd, ...options });

  if (typeof RNMetroConfig.setFrameworkDefaults === 'function') {
    return withGlobalPrefixedRunModuleStatement(config);
  } else {
    // Fallback to the old API for RN < 0.81
    const overrideConfig = getCommunityCliDefaultConfig(ctx, config);
    return withGlobalPrefixedRunModuleStatement(
      mergeConfig(config, overrideConfig),
    );
  }
}

/**
 * Metro 0.88 defines `__r` with `transformer.globalPrefix`, but the
 * `metro-config` defaults of React Native 0.88 and older run the main module
 * with a bare `__r(...)`. Prefix that old default so the bundle can start.
 */
function withGlobalPrefixedRunModuleStatement(config: ConfigT): ConfigT {
  const { globalPrefix } = config.transformer;
  if (
    !globalPrefix ||
    config.serializer.getRunModuleStatement(0, globalPrefix) !== '__r(0);'
  ) {
    return config;
  }
  return mergeConfig(config, {
    serializer: {
      getRunModuleStatement: (moduleId, prefix = '') =>
        `${prefix}__r(${JSON.stringify(moduleId)});`,
    },
  });
}
