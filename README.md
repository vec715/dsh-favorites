# dsh-favorites

Favorites for DeepSeek Harness (DSH): keep chats and projects in a **Favorites** section in the left sidebar, under the panel menu (Plugins, Automation tasks, …) and above **Sessions**.

## Usage

- **Add a chat:** hover a chat row in **Sessions** and click ☆, or right-click the chat > **Add to favorites**.
- **Add a project:** right-click a project row > **Add project to favorites**, or right-click any chat in it > **Add project to favorites**.
- **Open a chat:** click it.
- **Show or hide project chats:** click the project. Chats are sorted by last update; after 8, a **Show N more** row shows.
- **New chat in a project:** hover the project and click **+**.
- **Remove:** hover a favorite and click ×, or use the right-click menu.
- **Collapse the section:** click the **Favorites** header.

A favorited chat shows a small ★ in the **Sessions** list. The section shows only when it has items and hides when the sidebar is collapsed. Archived or deleted chats and deleted projects are hidden.

## Install

In DSH, open **Plugins** > **Add plugin** and enter:

```
github:vec715/dsh-favorites
```

Or from the command line:

```sh
dsh plugin add github:vec715/dsh-favorites
```

To pin a version: `github:vec715/dsh-favorites#v0.2.0`.

From a local clone (for development): `git clone https://github.com/vec715/dsh-favorites.git`, then enter the absolute path of the folder in **Plugins** > **Add plugin**.

After installing, reload the window (or restart DSH).

## How it works

This is a DSH client bundle. It does not patch the app.

- An entry in the `sidebar.session.action` HOC slot keeps the **New session** row unchanged and portals the section into the top of the sessions region.
- The ☆ button is an entry in `sidebar.workspaces.session.row.action`; the ★ marker is an entry in `sidebar.session.row.trailing`.
- Menu items come from `ctx.contextMenus` for the `session` and `workspace` targets.
- Chat and project data come from the sidebar's `useSessions` and `useWorkspaces` hooks; opening uses `ctx.uiWorkspace`.
- Favorites are saved in local storage and synced across windows.
- Rows also carry `_sessionRow_` / `_projectRow_` / `_sectionHeader_` style class aliases, so sidebar themes such as [dsh-macos-theme](https://github.com/vec715/dsh-macos-theme) style them like the built-in rows.

## Limitations

- Favorites are stored per browser. The desktop app and a browser tab on the web GUI keep separate lists.
- DSH has no slot between the panel menu and **Sessions**, so the section is placed by finding the sessions region in the page (`[data-sidebar-scrollport]`, `[data-sidebar-workspace-header]`). A DSH update can change these. If `react-dom` is not available, the section falls back to below **New session**.
- No drag to reorder yet. New favorites go to the end.

Tested with DSH 0.2.2-rc.5.
