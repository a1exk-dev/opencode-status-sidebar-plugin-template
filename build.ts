import { runtimeModuleIdForSpecifier } from '@opentui/core/runtime-plugin';
import { createSolidTransformPlugin } from '@opentui/solid/bun-plugin';

// opencode gives these modules at run time. The build changes their imports to the ids that opencode knows. With the default
// options of the Solid plugin, opencode draws nothing.
const host = new Set([
  'solid-js',
  'solid-js/store',
  '@opentui/solid',
  '@opentui/solid/components',
  '@opentui/core',
  '@opencode/plugin/tui',
]);

const result = await Bun.build({
  entrypoints: ['src/tui.tsx'],
  outdir: 'dist',
  target: 'bun',
  format: 'esm',
  external: ['opentui:runtime-module:*'],
  plugins: [
    createSolidTransformPlugin({
      moduleName: runtimeModuleIdForSpecifier('@opentui/solid'),
      resolvePath: (specifier) =>
        host.has(specifier) ? runtimeModuleIdForSpecifier(specifier) : null,
    }),
  ],
});
if (!result.success) throw new AggregateError(result.logs, 'The build failed.');
