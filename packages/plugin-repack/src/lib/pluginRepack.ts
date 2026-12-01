import commands from '@callstack/repack/commands';
import type {
  BundlerPluginOutput,
  CommandType,
  PluginApi,
  StartDevServerArgs,
} from '@rock-js/config';
import {
  colorLink,
  findDevServerPort,
  intro,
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

// Without it Re.Pack picks the bundler from the config files in the project.
const BUNDLER = 'rspack';

function warnIfBundlerIgnored(bundler?: string) {
  if (bundler && bundler !== BUNDLER) {
    logger.warn(
      `Ignoring "--bundler ${bundler}" because Rock uses Re.Pack with ${BUNDLER}.`,
    );
  }
}

export async function startDevServer(
  {
    root,
    args,
    reactNativeVersion: _reactNativeVersion,
    reactNativePath,
    platforms,
  }: StartDevServerArgs,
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
    BUNDLER,
  );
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
        warnIfBundlerIgnored(args.bundler);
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
        warnIfBundlerIgnored(args.bundler);
        intro('Compiling JS bundle with Re.Pack');
        const root = api.getProjectRoot();
        const platforms = api.getPlatforms();
        await bundleCommand.func(
          [],
          // @ts-expect-error TODO fix getPlatforms type
          { root, platforms, ...pluginConfig },
          args,
          BUNDLER,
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
        ...(bundleCommand.options as NonNullable<CommandType['options']>),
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
    };
  };

export default pluginRepack;
