import {
  ListRow,
  LongList,
  registerSidebarPlugin,
  rowLimitSetting,
  toggleSetting,
  useTheme,
} from '@a1exk-dev/opencode-status-sidebar/sdk';
import { Plugin } from '@opencode/plugin/tui';
import { createMemo, Show } from 'solid-js';
import { promptsOf } from './prompts.ts';

export default Plugin.define({
  id: 'example.prompts-plugin',
  setup: (context) => {
    registerSidebarPlugin(context, {
      id: 'example.prompts',
      title: 'Prompts',
      settings: {
        rowLimit: rowLimitSetting(),
        newestFirst: toggleSetting({
          label: 'Newest first',
          help: 'Shows the newest prompt at the top.',
          default: true,
        }),
      },
      create: ({ sessionID, settings }) => {
        const theme = useTheme();
        const prompts = createMemo(() =>
          promptsOf(context.data.session.message.list(sessionID()), settings.newestFirst()),
        );
        return {
          render: () => (
            <Show
              when={prompts().length > 0}
              fallback={<text fg={theme.text.muted}>no prompts yet</text>}
            >
              <LongList each={prompts()} idOf={(prompt) => prompt.id} limit={settings.rowLimit()}>
                {(prompt) => <ListRow name={prompt().text} />}
              </LongList>
            </Show>
          ),
          count: () => String(prompts().length),
        };
      },
    });
  },
});
