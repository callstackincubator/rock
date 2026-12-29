import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import type { PluginApi } from '@rock-js/config';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { registerBundleCommand } from '../lib/bundle/command.js';
import { getReactNativeCommunityCliPlugin } from '../lib/getReactNativeDeps.js';

vi.mock('../lib/getReactNativeDeps.js', () => ({
  getReactNativeCommunityCliPlugin: vi.fn(),
}));

type Command = Parameters<PluginApi['registerCommand']>[0];

function getBundleCommand() {
  let command: Command | undefined;
  const api = {
    registerCommand: (registered: Command) => {
      command = registered;
    },
    getProjectRoot: () => '/project',
    getReactNativeVersion: () => '0.89.1',
    getReactNativePath: () => '/project/node_modules/react-native',
    getPlatforms: () => ({}),
  } as unknown as PluginApi;
  registerBundleCommand(api);
  if (!command) {
    throw new Error('bundle command was not registered');
  }
  return command;
}

function getOption(command: Command, name: string) {
  return command.options?.find((option) => option.name.startsWith(name));
}

describe('rock bundle --unstable-transform-profile', () => {
  let outputDir: string;
  const upstreamFunc = vi.fn();

  beforeEach(() => {
    outputDir = fs.mkdtempSync(path.join(os.tmpdir(), 'rock-bundle-'));
    upstreamFunc.mockReset();
  });

  afterEach(() => {
    fs.rmSync(outputDir, { recursive: true, force: true });
  });

  function mockUpstreamDefault(defaultValue: string) {
    vi.mocked(getReactNativeCommunityCliPlugin).mockResolvedValue({
      bundleCommand: {
        func: upstreamFunc,
        options: [
          {
            name: '--unstable-transform-profile <string>',
            default: defaultValue,
          },
        ],
      },
    });
  }

  async function runBundle(extraArgs: Record<string, unknown> = {}) {
    await getBundleCommand().action({
      entryFile: 'index.js',
      platform: 'ios',
      bundleOutput: path.join(outputDir, 'main.jsbundle'),
      ...extraArgs,
    });
    return upstreamFunc.mock.calls[0][2];
  }

  it('has no hard-coded default, so the project React Native decides', () => {
    expect(
      getOption(getBundleCommand(), '--unstable-transform-profile'),
    ).not.toHaveProperty('default');
  });

  it('uses the default of the project React Native when not set', async () => {
    mockUpstreamDefault('hermes-stable');

    expect(await runBundle()).toMatchObject({
      unstableTransformProfile: 'hermes-stable',
    });
  });

  it('keeps the value passed on the command line', async () => {
    mockUpstreamDefault('hermes-stable');

    expect(
      await runBundle({ unstableTransformProfile: 'default' }),
    ).toMatchObject({ unstableTransformProfile: 'default' });
  });
});
