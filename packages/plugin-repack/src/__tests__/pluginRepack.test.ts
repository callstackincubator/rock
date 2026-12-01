import { expect, test } from 'vitest';
import { pluginRepack } from '../lib/pluginRepack.js';

const pluginApi = {
  registerCommand: vi.fn(),
  getProjectRoot: vi.fn(),
  getReactNativePath: vi.fn(),
  getReactNativeVersion: vi.fn(),
  getPlatforms: vi.fn(),
  getRemoteCacheProvider: vi.fn(),
};

test('plugin is called with correct arguments and returns its name and description', () => {
  const plugin = pluginRepack({
    platforms: {
      android: {},
    },
  })(pluginApi);

  expect(plugin).toMatchObject({
    name: '@rock-js/plugin-repack',
    description: 'Rock plugin for Re.Pack toolkit with Rspack.',
  });
});

describe('bundler', () => {
  const bundle = vi.fn();
  const start = vi.fn();
  const options = [{ name: '--bundler <string>', description: '' }];

  async function registerCommands() {
    vi.resetModules();
    vi.doMock('@callstack/repack/commands', () => ({
      default: [
        { name: 'bundle', options, func: bundle },
        { name: 'start', options, func: start },
      ],
    }));
    vi.doMock('@rock-js/tools', async (importOriginal) => ({
      ...(await importOriginal<object>()),
      findDevServerPort: async () => ({ port: 8081, startDevServer: true }),
      intro: vi.fn(),
    }));
    const { pluginRepack } = await import('../lib/pluginRepack.js');
    const { logger } = await import('@rock-js/tools');
    const warn = vi.spyOn(logger, 'warn').mockImplementation(() => undefined);
    const registerCommand = vi.fn();
    pluginRepack()({ ...pluginApi, registerCommand });
    const run = (name: string, args: object) =>
      registerCommand.mock.calls
        .map(([command]) => command)
        .find((command) => command.name === name)
        .action(args);
    return { run, warn };
  }

  beforeEach(() => {
    bundle.mockReset();
    start.mockReset();
  });

  afterEach(() => {
    vi.doUnmock('@callstack/repack/commands');
    vi.doUnmock('@rock-js/tools');
    vi.restoreAllMocks();
  });

  test('bundle and start always use rspack', async () => {
    const { run, warn } = await registerCommands();

    await run('bundle', { entryFile: 'index.js' });
    await run('start', {});

    await vi.waitFor(() => expect(start).toHaveBeenCalled());
    expect(bundle.mock.calls[0]?.[3]).toBe('rspack');
    expect(start.mock.calls[0]?.[3]).toBe('rspack');
    expect(warn).not.toHaveBeenCalled();
  });

  test.each(['bundle', 'start'])(
    '%s warns when a different bundler is requested',
    async (name) => {
      const { run, warn } = await registerCommands();

      await run(name, { entryFile: 'index.js', bundler: 'webpack' });

      expect(warn).toHaveBeenCalledWith(
        'Ignoring "--bundler webpack" because Rock uses Re.Pack with rspack.',
      );
    },
  );
});
