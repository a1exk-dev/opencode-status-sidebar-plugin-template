import type { Plugin } from '@opencode/plugin/tui';

// A message of a session, as opencode gives it.
export type Message = ReturnType<Plugin.Context['data']['session']['message']['list']>[number];

export type Prompt = { readonly id: string; readonly text: string };

// Makes the list from the data. `messages` goes from old to new.
export function promptsOf(
  messages: ReadonlyArray<Message>,
  newestFirst: boolean,
): ReadonlyArray<Prompt> {
  const prompts = messages
    .filter((message) => message.type === 'user')
    // Each row has 1 line, so a line break changes to a space.
    .map(({ id, text }) => ({ id, text: text.replaceAll(/\s*\n\s*/g, ' ') }));
  return newestFirst ? prompts.toReversed() : prompts;
}
