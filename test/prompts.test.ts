import { expect, test } from 'bun:test';
import type { Message } from '../src/prompts.ts';
import { promptsOf } from '../src/prompts.ts';

const prompt = (id: string, text: string): Message => ({
  id,
  type: 'user',
  time: { created: 0 },
  text,
});

// opencode gives the messages from old to new.
const messages = [prompt('1', 'fix the failing test'), prompt('2', 'add a dark theme')];

const texts = (newestFirst: boolean) => promptsOf(messages, newestFirst).map((item) => item.text);

test('gives no prompt when the session has no message', () => {
  expect(promptsOf([], true)).toEqual([]);
});

test('gives the newest prompt first when newestFirst is on', () => {
  expect(texts(true)).toEqual(['add a dark theme', 'fix the failing test']);
});

test('gives the oldest prompt first when newestFirst is off', () => {
  expect(texts(false)).toEqual(['fix the failing test', 'add a dark theme']);
});

test('ignores the messages that are not prompts of the user', () => {
  const others: ReadonlyArray<Message> = [
    {
      id: '3',
      type: 'assistant',
      time: { created: 0 },
      agent: 'build',
      model: { id: 'opus', providerID: 'anthropic' },
      content: [{ type: 'text', text: 'The test passes now.' }],
    },
    // A text that opencode adds for the model.
    { id: '4', type: 'synthetic', time: { created: 0 }, text: 'The file changed.' },
    // A `!command` of the user.
    {
      id: '5',
      type: 'shell',
      time: { created: 0 },
      shellID: 'shell-1',
      command: 'bun test',
      status: 'exited',
    },
  ];
  expect(promptsOf([...others, prompt('6', 'add a dark theme')], true)).toEqual([
    { id: '6', text: 'add a dark theme' },
  ]);
});

test('puts a prompt with more than 1 line on 1 line', () => {
  expect(promptsOf([prompt('1', 'fix this:\n\n  the test')], true)).toEqual([
    { id: '1', text: 'fix this: the test' },
  ]);
});
