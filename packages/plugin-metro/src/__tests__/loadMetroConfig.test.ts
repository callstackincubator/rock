import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import loadMetroConfig, {
  resolveSetupEnvModule,
} from '../lib/start/loadMetroConfig.js';

const fixtures = path.join(
  path.dirname(fileURLToPath(import.meta.url)),
  '__fixtures__',
);
const root = path.join(fixtures, 'no-config');

const ctx = {
  root,
  reactNativeVersion: '0.86.0',
  reactNativePath: path.join(root, 'node_modules', 'react-native'),
  platforms: { ios: {}, android: {} },
};

function makeTempProject(prefix: string) {
  return fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), prefix)));
}

function writeFiles(directory: string, files: Record<string, string>) {
  for (const [file, contents] of Object.entries(files)) {
    fs.mkdirSync(path.dirname(path.join(directory, file)), {
      recursive: true,
    });
    fs.writeFileSync(path.join(directory, file), contents);
  }
}

describe('loadMetroConfig', () => {
  it('watches the project root and applies CLI options when no metro.config.js exists', async () => {
    const config = await loadMetroConfig(ctx, {
      port: '8088',
      resetCache: true,
      watchFolders: ['/extra/watch/folder'],
    });

    expect(config.projectRoot).toBe(root);
    expect(config.watchFolders).toEqual([root, '/extra/watch/folder']);
    expect(config.server.port).toBe(8088);
    expect(config.resetCache).toBe(true);
    expect(config.resolver.platforms).toEqual(['ios', 'android', 'native']);
  });

  it('applies framework defaults when no metro.config.js exists', async () => {
    const config = await loadMetroConfig({
      ...ctx,
      platforms: { android: {} },
    });

    expect(config.resolver.platforms).toEqual(['android', 'native']);
  });

  it('does not warn about a metro.config.js that extends @react-native/metro-config', async () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
    const withConfig = path.join(fixtures, 'with-config');

    try {
      const config = await loadMetroConfig({ ...ctx, root: withConfig });

      expect(config.projectRoot).toBe(withConfig);
      expect(warn).not.toHaveBeenCalledWith(
        expect.stringContaining('should extend'),
      );
    } finally {
      warn.mockRestore();
    }
  });
});

describe('loadMetroConfig on React Native 0.87 and older', () => {
  let projectRoot: string;
  let warn: ReturnType<typeof vi.spyOn>;

  beforeEach(() => {
    projectRoot = makeTempProject('rock-metro-config-');
    // Up to 0.87, @react-native/metro-config flags a config that extends it.
    writeFiles(projectRoot, {
      'package.json': JSON.stringify({ name: 'app', private: true }),
      'node_modules/@react-native/metro-config/package.json': JSON.stringify({
        name: '@react-native/metro-config',
        main: 'index.js',
      }),
      'node_modules/@react-native/metro-config/index.js': `
        exports.getDefaultConfig = () => {
          global.__REACT_NATIVE_METRO_CONFIG_LOADED = true;
          // metro-config up to 0.87 ignores transformer.globalPrefix here.
          return {
            serializer: {
              getRunModuleStatement: (moduleId) =>
                \`__r(\${JSON.stringify(moduleId)});\`,
            },
          };
        };
        exports.setFrameworkDefaults = () => {};
      `,
    });
    warn = vi.spyOn(console, 'warn').mockImplementation(() => {});
  });

  afterEach(() => {
    warn.mockRestore();
    // @ts-expect-error - test cleanup of the global flag
    delete global.__REACT_NATIVE_METRO_CONFIG_LOADED;
    fs.rmSync(projectRoot, { recursive: true, force: true });
  });

  it('warns about a metro.config.js that does not extend @react-native/metro-config', async () => {
    writeFiles(projectRoot, { 'metro.config.js': 'module.exports = {};' });

    await loadMetroConfig({ ...ctx, root: projectRoot });

    expect(warn).toHaveBeenCalledWith(expect.stringContaining('should extend'));
  });

  it('does not warn about a metro.config.js that extends @react-native/metro-config', async () => {
    writeFiles(projectRoot, {
      'metro.config.js':
        "module.exports = require('@react-native/metro-config').getDefaultConfig(__dirname);",
    });

    await loadMetroConfig({ ...ctx, root: projectRoot });

    expect(warn).not.toHaveBeenCalledWith(
      expect.stringContaining('should extend'),
    );
  });

  it('runs the main module with transformer.globalPrefix', async () => {
    writeFiles(projectRoot, {
      'metro.config.js': `module.exports = {
        ...require('@react-native/metro-config').getDefaultConfig(__dirname),
        transformer: { globalPrefix: 'foo' },
      };`,
    });

    const config = await loadMetroConfig({ ...ctx, root: projectRoot });

    expect(config.serializer.getRunModuleStatement(0, 'foo')).toBe(
      'foo__r(0);',
    );
  });

  it('keeps a custom getRunModuleStatement', async () => {
    writeFiles(projectRoot, {
      'metro.config.js': `module.exports = {
        ...require('@react-native/metro-config').getDefaultConfig(__dirname),
        serializer: { getRunModuleStatement: (moduleId) => \`custom(\${moduleId});\` },
        transformer: { globalPrefix: 'foo' },
      };`,
    });

    const config = await loadMetroConfig({ ...ctx, root: projectRoot });

    expect(config.serializer.getRunModuleStatement(0, 'foo')).toBe(
      'custom(0);',
    );
  });
});

describe('resolveSetupEnvModule', () => {
  let projectRoot: string;

  beforeEach(() => {
    projectRoot = makeTempProject('rock-setup-env-');
  });

  afterEach(() => {
    fs.rmSync(projectRoot, { recursive: true, force: true });
  });

  function writeReactNative(files: Record<string, string>) {
    const reactNativePath = path.join(
      projectRoot,
      'node_modules',
      'react-native',
    );
    writeFiles(reactNativePath, files);
    return reactNativePath;
  }

  it('resolves react-native/setup-env on React Native 0.87 and newer', () => {
    const reactNativePath = writeReactNative({
      'package.json': JSON.stringify({
        name: 'react-native',
        exports: {
          './setup-env': './src/setup-env.js',
          './Libraries/*': './Libraries/*',
        },
      }),
      'src/setup-env.js': '',
      'Libraries/Core/InitializeCore.js': "require('../../src/setup-env');",
    });

    expect(
      resolveSetupEnvModule(
        'react-native',
        projectRoot,
        path.join(reactNativePath, 'Libraries/Core/InitializeCore'),
      ),
    ).toBe(path.join(reactNativePath, 'src', 'setup-env.js'));
  });

  it('falls back to InitializeCore on React Native 0.86 and older', () => {
    const reactNativePath = writeReactNative({
      'package.json': JSON.stringify({
        name: 'react-native',
        exports: { './*': './*' },
      }),
      'Libraries/Core/InitializeCore.js': '',
    });

    expect(
      resolveSetupEnvModule(
        'react-native',
        projectRoot,
        path.join(reactNativePath, 'Libraries/Core/InitializeCore'),
      ),
    ).toBe(
      path.join(reactNativePath, 'Libraries', 'Core', 'InitializeCore.js'),
    );
  });

  it("uses the app's React Native 0.86 in a monorepo with a newer root React Native", () => {
    writeFiles(projectRoot, {
      'node_modules/react-native/package.json': JSON.stringify({
        name: 'react-native',
        exports: { './setup-env': './src/setup-env.js' },
      }),
      'node_modules/react-native/src/setup-env.js': '',
    });
    const appRoot = path.join(projectRoot, 'apps', 'app');
    const appReactNativePath = path.join(
      appRoot,
      'node_modules',
      'react-native',
    );
    writeFiles(appReactNativePath, {
      'package.json': JSON.stringify({
        name: 'react-native',
        exports: { './*': { default: './*.js' } },
      }),
      'Libraries/Core/InitializeCore.js': '',
    });

    expect(
      resolveSetupEnvModule(
        'react-native',
        appRoot,
        path.join(appReactNativePath, 'Libraries/Core/InitializeCore'),
      ),
    ).toBe(
      path.join(appReactNativePath, 'Libraries', 'Core', 'InitializeCore.js'),
    );
  });
});
