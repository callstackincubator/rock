import { expect, test, vi } from 'vitest';
import { createRun } from '../createRun.js';

const { events } = vi.hoisted(() => ({ events: [] as string[] }));

vi.mock('../../../utils/listDevices.js', () => ({
  listDevicesAndSimulators: async () =>
    ['one', 'two'].map((udid) => ({
      udid,
      type: 'simulator',
      state: 'Booted',
    })),
}));
vi.mock('../../../utils/buildApp.js', () => ({
  buildApp: async ({ beforeBuild }: { beforeBuild?: () => Promise<void> }) => {
    await beforeBuild?.();
    events.push('build');
    return { appPath: 'Test.app', infoPlistPath: 'Info.plist' };
  },
}));
vi.mock('../runOnSimulator.js', () => ({
  launchSimulator: async () => {},
  runOnSimulator: async () => {
    events.push('launch');
  },
}));

test('warms the selected platform once before building for two iOS simulators', async () => {
  const startDevServer = vi.fn();
  const startForNativeRun = vi.fn(async () => {
    events.push('warmup');
    return {
      port: '8081',
      startupSettled: Promise.resolve(),
      finishStartup: async () => {
        events.push('finish');
      },
    };
  });

  await createRun({
    platformName: 'ios',
    projectConfig: {
      sourceDir: '/ios',
      xcodeProject: { name: 'Test.xcworkspace', isWorkspace: true },
    },
    args: { devServer: true, local: true, port: '8081' },
    projectRoot: '/',
    remoteCacheProvider: undefined,
    fingerprintOptions: {
      extraSources: [],
      ignorePaths: [],
      env: [],
      platform: 'ios',
    },
    reactNativePath: '/node_modules/react-native',
    reactNativeVersion: '0.79.0',
    platforms: { ios: {}, android: {} },
    startDevServer,
    startForNativeRun,
  });

  expect(startForNativeRun).toHaveBeenCalledExactlyOnceWith(
    expect.objectContaining({ platform: 'ios' }),
  );
  expect(startDevServer).not.toHaveBeenCalled();
  expect(events).toEqual([
    'warmup',
    'build',
    'launch',
    'build',
    'launch',
    'finish',
  ]);
});
