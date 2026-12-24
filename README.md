# Template for an External Sidebar plugin

This template is an npm package for opencode 2. It adds one External Sidebar plugin to the Sidebar of [opencode-status-sidebar](https://github.com/a1exk-dev/opencode-status-sidebar). The sample is `Prompts`, which lists your prompts in the current session:

```text
▼ Prompts:                         3

  add a dark theme
  fix the failing test
  rename the module
```

This README gives the steps from the template to a release. The [author guide](https://github.com/a1exk-dev/opencode-status-sidebar/blob/main/docs/authors/external-sidebar-plugins.md) gives the rules.

You need these items:

- bun
- npm 11.15 or newer, for the publish
- opencode with opencode-status-sidebar. The author guide gives the [requirements](https://github.com/a1exk-dev/opencode-status-sidebar/blob/main/docs/authors/external-sidebar-plugins.md#requirements).

## Files

| File                                | Contents                                                  |
| ----------------------------------- | --------------------------------------------------------- |
| `src/prompts.ts`                    | Makes the list from the data of opencode.                 |
| `src/tui.tsx`                       | Registers the External Sidebar plugin and draws the list. |
| `test/prompts.test.ts`              | The unit tests of `src/prompts.ts`.                       |
| `.opencode/plugins/prompts/tui.tsx` | Loads `src/tui.tsx` into opencode with no build.          |
| `build.ts`                          | Writes `dist/tui.js`, the file that the package ships.    |

## 1. Rename

On GitHub, select **Use this template** to make your repo. Clone your repo. Then change these items:

1. In `package.json`, change `name`, `description`, and `repository.url`. `repository.url` must be the URL of your GitHub repo, or npm refuses the release.
2. In `src/tui.tsx`, change `example.prompts-plugin`, the id of your Plugin.
3. In `src/tui.tsx`, change `example.prompts`, the id of your External Sidebar plugin, and `title`. Obey the [rules for ids](https://github.com/a1exk-dev/opencode-status-sidebar/blob/main/docs/authors/external-sidebar-plugins.md#ids).
4. Rename the folder `.opencode/plugins/prompts`.
5. In `LICENSE`, change the name.
6. Replace this README with a README for your users. State the versions of opencode and opencode-status-sidebar that they need. The author guide gives the [minimum version of opencode](https://github.com/a1exk-dev/opencode-status-sidebar/blob/main/docs/authors/external-sidebar-plugins.md#requirements) and the [contract versions](https://github.com/a1exk-dev/opencode-status-sidebar/blob/main/docs/authors/external-sidebar-plugins.md#contract-versions).

## 2. Install

```sh
bun install
```

When this command changes `bun.lock`, commit the file.

## 3. Run with hot reload

Start opencode in the folder of your repo:

```sh
opencode
```

Then send a prompt.

`.opencode/plugins/prompts/tui.tsx` loads the source. When you save a file in `src/`, opencode shows the change with no build and no restart.

The author guide has the reference for your code:

- [Contract](https://github.com/a1exk-dev/opencode-status-sidebar/blob/main/docs/authors/external-sidebar-plugins.md#contract)
- [Settings](https://github.com/a1exk-dev/opencode-status-sidebar/blob/main/docs/authors/external-sidebar-plugins.md#settings)
- [Shared parts](https://github.com/a1exk-dev/opencode-status-sidebar/blob/main/docs/authors/external-sidebar-plugins.md#shared-parts)
- [Rules of the look](https://github.com/a1exk-dev/opencode-status-sidebar/blob/main/docs/authors/external-sidebar-plugins.md#rules-of-the-look)

## 4. Build

```sh
bun run check
```

This command examines the types, runs the unit tests, and writes `dist/tui.js`. CI runs the same command on each push and each pull request. To only build, run `bun run build`.

The unit tests examine only the data. Examine the drawing in opencode. The author guide tells where the [shared parts](https://github.com/a1exk-dev/opencode-status-sidebar/blob/main/docs/authors/external-sidebar-plugins.md#shared-parts) work.

## 5. Test the tarball

The tarball is the package that your users get. Test it before each release, because hot reload does not use the build:

1. Make the tarball:

   ```sh
   bun run check && npm pack
   ```

2. Go to a folder outside your repo. In your repo, opencode also loads the source.
3. Start opencode with the absolute path of the tarball:

   ```sh
   OPENCODE_CLI_CONFIG_CONTENT='{"plugins":["@a1exk-dev/opencode-status-sidebar","file:/absolute/path/to/your-package-0.0.0.tgz"]}' opencode --standalone
   ```

4. Send a prompt. Your External Sidebar plugin must draw.

Also do this test with each new version of opencode. The build uses module ids that are internal to opencode, and a new version can change them.

## 6. Publish the first version

npm accepts a trusted publisher only for a package that exists. Thus you publish the first version by hand:

1. In `package.json`, set `version` to your first version, for example `0.1.0`. Commit the change. Push the commit. Do not push a tag for this version.
2. Log in to npm:

   ```sh
   npm login
   ```

CAUTION: Examine the name and the version before you run the next command. npm does not let you publish the same version again.

3. Publish:

   ```sh
   bun run check && npm publish
   ```

## 7. Add the trusted publisher

A trusted publisher lets `.github/workflows/release.yml` publish with no npm token. Your npm account needs two-factor authentication. Run this command with the name of your GitHub repo:

```sh
npm trust github --file release.yml --repo your-name/your-repo --allow-publish
```

Then make a release in the next 2 days. Without a release in this time, the trusted publisher expires, and you must add it again. The npm docs give the details of [trusted publishers](https://docs.npmjs.com/trusted-publishers).

## 8. Release

Commit your changes. Then make the new version:

```sh
npm version minor
```

This command changes the version in `package.json`, and makes a commit and a tag, for example `v0.2.0`.

CAUTION: Examine the version before you run the next command. The command starts `npm publish`, and npm does not let you publish the same version again.

```sh
git push --follow-tags
```

The push of the tag starts the `release` workflow. The workflow runs `bun run check` and then `npm publish`.
