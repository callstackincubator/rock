import commands from '@callstack/repack/commands/rspack';
import type {
  BundlerPluginOutput,
  NativeRunDevServer,
  PluginApi,
  StartDevServerArgs,
} from '@rock-js/config';
import {
  colorLink,
  findDevServerPort,
  intro,
  isDevServerRunning,
  logger,
  RockError,
  runHermes,
  spinner,
} from '@rock-js/tools';

type PluginConfig = {
  platforms?: {
    [key: string]: object;
  };
};

type StartArgs = Parameters<NonNullable<typeof startCommand>['func']>[2];
type BundleArgs = Parameters<NonNullable<typeof bundleCommand>['func']>[2] & {
  // custom flags
  hermes: boolean;
};

const startCommand = commands.find((command) => command.name === 'start');
const bundleCommand = commands.find((command) => command.name === 'bundle');
const warmupRequestTimeoutMs = 2000;

async function warmRunningServer(port: string, platform: string) {
  try {
    const response = await fetch(
      `http://localhost:${port}/api/warmup/${encodeURIComponent(platform)}`,
      { method: 'POST', signal: AbortSignal.timeout(warmupRequestTimeoutMs) },
    );
    await response.body?.cancel();
    if (response.status !== 204) {
      logger.warn(
        `The running dev server did not start the ${platform} bundle (${response.status}). It can still build on the first request.`,
      );
    }
  } catch (error) {
    logger.warn(`Could not warm up the ${platform} bundle: ${String(error)}`);
  }
}

export async function startDevServer(
  { root, args, reactNativePath, platforms }: StartDevServerArgs,
  pluginConfig: PluginConfig = {},
) {
  const { port, startDevServer } = await findDevServerPort(
    args.port ? Number(args.port) : 8081,
    root,
  );

  if (!startDevServer) {
    return;
  }

  if (!startCommand) {
    throw new RockError('Re.Pack "start" command not found.');
  }

  logger.info('Starting Re.Pack dev server...');

  startCommand.func(
    [],
    // @ts-expect-error TODO fix getPlatforms type
    { reactNativePath, root, platforms, ...pluginConfig },
    { ...args, port },
  );
}

async function startForNativeRun(
  options: StartDevServerArgs & { platform: string },
  pluginConfig: PluginConfig,
): Promise<NativeRunDevServer | undefined> {
  const { args, platforms, root, reactNativePath, platform } = options;
  const { port, startDevServer } = await findDevServerPort(
    args.port ? Number(args.port) : 8081,
    root,
  );
  if (!startDevServer) {
    // The user can also decline a port change. Only reuse a same-project server.
    const server = await isDevServerRunning(port);
    if (server.status === 'running' && server.root === root) {
      void warmRunningServer(port, platform);
    }
    return;
  }
  if (!startCommand) {
    throw new RockError('Re.Pack "start" command not found.');
  }

  let enableInteractions: (() => void) | undefined;
  const nativeRunArgs = {
    ...args,
    port,
    warmupPlatform: platform,
    deferInteractions: (enable: () => void) => {
      enableInteractions = enable;
    },
  };
  logger.info('Starting Re.Pack dev server...');
  const startup = startCommand.func(
    [],
    // @ts-expect-error TODO fix getPlatforms type
    { reactNativePath, root, platforms, ...pluginConfig },
    nativeRunArgs,
  );
  return {
    port,
    startupSettled: Promise.resolve(startup).then(
      () => {},
      () => {},
    ),
    async finishStartup() {
      await startup;
      enableInteractions?.();
    },
  };
}

export const pluginRepack =
  (pluginConfig: PluginConfig = {}) =>
  (api: PluginApi): BundlerPluginOutput => {
    if (!startCommand) {
      throw new RockError('Re.Pack "start" command not found.');
    }

    if (!bundleCommand) {
      throw new RockError('Re.Pack "bundle" command not found.');
    }

    api.registerCommand({
      name: 'start',
      description: 'Starts Re.Pack dev server.',
      action: async (args: StartArgs) => {
        startDevServer({
          root: api.getProjectRoot(),
          reactNativeVersion: api.getReactNativeVersion(),
          reactNativePath: api.getReactNativePath(),
          platforms: api.getPlatforms(),
          // @ts-expect-error Re.Pack doesn't have clientLogs
          args,
        });
      },
      // @ts-expect-error fixup types
      options: startCommand.options,
    });

    api.registerCommand({
      name: 'bundle',
      description: 'Bundles JavaScript with Re.Pack.',
      action: async (args: BundleArgs) => {
        if (!args.entryFile) {
          throw new RockError(
            '"rock bundle" command is missing "--entry-file" argument.',
          );
        }
        intro('Compiling JS bundle with Re.Pack');
        const root = api.getProjectRoot();
        const platforms = api.getPlatforms();
        await bundleCommand.func(
          [],
          // @ts-expect-error TODO fix getPlatforms type
          { root, platforms, ...pluginConfig },
          args,
        );

        if (args.hermes) {
          if (!args.bundleOutput) {
            throw new RockError(
              'Missing "--bundle-output" argument to run "bundle --hermes".',
            );
          }

          const loader = spinner();
          loader.start('Running Hermes compiler...');
          await runHermes({
            bundleOutputPath: args.bundleOutput,
            sourcemapOutputPath: args.sourcemapOutput,
          });
          loader.stop(
            `Hermes bytecode bundle created at: ${colorLink(args.bundleOutput)}`,
          );
        } else if (args.bundleOutput) {
          logger.info(
            `JavaScript bundle created at: ${colorLink(args.bundleOutput)}`,
          );
        }
      },
      options: [
        ...bundleCommand.options,
        {
          name: '--hermes',
          description:
            'Passes the output JS bundle to Hermes compiler and outputs a bytecode file.',
        },
      ],
    });

    return {
      name: '@rock-js/plugin-repack',
      description: 'Rock plugin for Re.Pack toolkit with Rspack.',
      start: startDevServer,
      // Older Re.Pack releases still use the ordinary post-launch start path.
      startForNativeRun: startCommand.options.some(({ name }) =>
        name.startsWith('--warmup-platform '),
      )
        ? (options) => startForNativeRun(options, pluginConfig)
        : undefined,
    };
  };

export default pluginRepack;
