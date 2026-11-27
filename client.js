window.__ModuleLoader__.load({
  id: '@local/dsh-favorites',
  factory(require) {
    const React = require('react');
    const h = React.createElement;
    const { useSyncExternalStore, useEffect, useState, Fragment } = React;
    // react-dom comes from the shell module table; without it the section falls back to rendering under New session.
    let ReactDOM = null;
    try { ReactDOM = require('react-dom'); } catch (_) { ReactDOM = null; }
    const canPortal = !!(ReactDOM && typeof ReactDOM.createPortal === 'function');
    const SHOW_LIMIT = 8;

    const NS = 'dshFavorites';
    const STORAGE_KEY = 'dsh.favorites.v1';
    const P = 'dshfav';

    const dicts = {
      en: {
        'row.newChat': 'New chat in project',
        'row.showMore': 'Show {n} more',
        'row.showLess': 'Show less',
        'row.empty': 'No chats yet',
        'section.title': 'Favorites',
        'section.collapse': 'Collapse favorites',
        'section.expand': 'Expand favorites',
        'row.untitled': 'Untitled',
        'row.remove': 'Remove from favorites',
        'row.project': 'Project',
        'action.add': 'Add to favorites',
        'action.remove': 'Remove from favorites',
        'menu.addSession': 'Add to favorites',
        'menu.removeSession': 'Remove from favorites',
        'menu.addProject': 'Add project to favorites',
        'menu.removeProject': 'Remove project from favorites',
      },
      zh: {
        'row.newChat': '在项目中新建会话',
        'row.showMore': '显示其余 {n} 个',
        'row.showLess': '收起',
        'row.empty': '暂无会话',
        'section.title': '收藏',
        'section.collapse': '收起收藏',
        'section.expand': '展开收藏',
        'row.untitled': '未命名',
        'row.remove': '从收藏中移除',
        'row.project': '项目',
        'action.add': '添加到收藏',
        'action.remove': '从收藏中移除',
        'menu.addSession': '添加到收藏',
        'menu.removeSession': '从收藏中移除',
        'menu.addProject': '将项目添加到收藏',
        'menu.removeProject': '从收藏中移除项目',
      },
      ja: {
        'row.newChat': 'プロジェクトで新しいチャット',
        'row.showMore': 'さらに {n} 件表示',
        'row.showLess': '折りたたむ',
        'row.empty': 'チャットはまだありません',
        'section.title': 'お気に入り',
        'section.collapse': 'お気に入りを折りたたむ',
        'section.expand': 'お気に入りを展開',
        'row.untitled': '無題',
        'row.remove': 'お気に入りから削除',
        'row.project': 'プロジェクト',
        'action.add': 'お気に入りに追加',
        'action.remove': 'お気に入りから削除',
        'menu.addSession': 'お気に入りに追加',
        'menu.removeSession': 'お気に入りから削除',
        'menu.addProject': 'プロジェクトをお気に入りに追加',
        'menu.removeProject': 'プロジェクトをお気に入りから削除',
      },
      es: {
        'row.newChat': 'Nuevo chat en el proyecto',
        'row.showMore': 'Mostrar {n} más',
        'row.showLess': 'Mostrar menos',
        'row.empty': 'Aún no hay chats',
        'section.title': 'Favoritos',
        'section.collapse': 'Contraer favoritos',
        'section.expand': 'Expandir favoritos',
        'row.untitled': 'Sin título',
        'row.remove': 'Quitar de favoritos',
        'row.project': 'Proyecto',
        'action.add': 'Añadir a favoritos',
        'action.remove': 'Quitar de favoritos',
        'menu.addSession': 'Añadir a favoritos',
        'menu.removeSession': 'Quitar de favoritos',
        'menu.addProject': 'Añadir proyecto a favoritos',
        'menu.removeProject': 'Quitar proyecto de favoritos',
      },
      fr: {
        'row.newChat': 'Nouvelle discussion dans le projet',
        'row.showMore': 'Afficher {n} de plus',
        'row.showLess': 'Afficher moins',
        'row.empty': 'Aucune discussion',
        'section.title': 'Favoris',
        'section.collapse': 'Réduire les favoris',
        'section.expand': 'Développer les favoris',
        'row.untitled': 'Sans titre',
        'row.remove': 'Retirer des favoris',
        'row.project': 'Projet',
        'action.add': 'Ajouter aux favoris',
        'action.remove': 'Retirer des favoris',
        'menu.addSession': 'Ajouter aux favoris',
        'menu.removeSession': 'Retirer des favoris',
        'menu.addProject': 'Ajouter le projet aux favoris',
        'menu.removeProject': 'Retirer le projet des favoris',
      },
      de: {
        'row.newChat': 'Neuer Chat im Projekt',
        'row.showMore': '{n} weitere anzeigen',
        'row.showLess': 'Weniger anzeigen',
        'row.empty': 'Noch keine Chats',
        'section.title': 'Favoriten',
        'section.collapse': 'Favoriten einklappen',
        'section.expand': 'Favoriten ausklappen',
        'row.untitled': 'Ohne Titel',
        'row.remove': 'Aus Favoriten entfernen',
        'row.project': 'Projekt',
        'action.add': 'Zu Favoriten hinzufügen',
        'action.remove': 'Aus Favoriten entfernen',
        'menu.addSession': 'Zu Favoriten hinzufügen',
        'menu.removeSession': 'Aus Favoriten entfernen',
        'menu.addProject': 'Projekt zu Favoriten hinzufügen',
        'menu.removeProject': 'Projekt aus Favoriten entfernen',
      },
      ru: {
        'row.newChat': 'Новый чат в проекте',
        'row.showMore': 'Показать ещё {n}',
        'row.showLess': 'Свернуть',
        'row.empty': 'Чатов пока нет',
        'section.title': 'Избранное',
        'section.collapse': 'Свернуть избранное',
        'section.expand': 'Развернуть избранное',
        'row.untitled': 'Без названия',
        'row.remove': 'Убрать из избранного',
        'row.project': 'Проект',
        'action.add': 'В избранное',
        'action.remove': 'Убрать из избранного',
        'menu.addSession': 'Добавить в избранное',
        'menu.removeSession': 'Убрать из избранного',
        'menu.addProject': 'Добавить проект в избранное',
        'menu.removeProject': 'Убрать проект из избранного',
      },
      pt: {
        'row.newChat': 'Novo chat no projeto',
        'row.showMore': 'Mostrar mais {n}',
        'row.showLess': 'Mostrar menos',
        'row.empty': 'Nenhum chat ainda',
        'section.title': 'Favoritos',
        'section.collapse': 'Recolher favoritos',
        'section.expand': 'Expandir favoritos',
        'row.untitled': 'Sem título',
        'row.remove': 'Remover dos favoritos',
        'row.project': 'Projeto',
        'action.add': 'Adicionar aos favoritos',
        'action.remove': 'Remover dos favoritos',
        'menu.addSession': 'Adicionar aos favoritos',
        'menu.removeSession': 'Remover dos favoritos',
        'menu.addProject': 'Adicionar projeto aos favoritos',
        'menu.removeProject': 'Remover projeto dos favoritos',
      },
    };

    // ---- storage: one localStorage record, shared by every component ----
    function validItem(x) {
      return x !== null && typeof x === 'object'
        && (x.kind === 'session' || x.kind === 'project') && typeof x.id === 'string';
    }
    function readState() {
      try {
        const raw = JSON.parse(window.localStorage.getItem(STORAGE_KEY) || 'null');
        if (raw && Array.isArray(raw.items)) {
          return {
            items: raw.items.filter(validItem).map(i => ({ kind: i.kind, id: i.id })),
            collapsed: raw.collapsed === true,
            expanded: Array.isArray(raw.expanded) ? raw.expanded.filter(x => typeof x === 'string') : [],
          };
        }
      } catch (_) { /* corrupt record: start empty */ }
      return { items: [], collapsed: false, expanded: [] };
    }
    function createStore() {
      let state = readState();
      const listeners = new Set();
      const emit = () => { for (const fn of Array.from(listeners)) fn(); };
      const write = (next) => {
        state = next;
        try { window.localStorage.setItem(STORAGE_KEY, JSON.stringify({ version: 1, ...state })); } catch (_) { /* quota */ }
        emit();
      };
      const has = (kind, id) => state.items.some(i => i.kind === kind && i.id === id);
      const add = (kind, id) => { if (!has(kind, id)) write({ ...state, items: [...state.items, { kind, id }] }); };
      const remove = (kind, id) => {
        if (!has(kind, id)) return;
        write({
          ...state,
          items: state.items.filter(i => !(i.kind === kind && i.id === id)),
          expanded: kind === 'project' ? state.expanded.filter(x => x !== id) : state.expanded,
        });
      };
      return {
        getSnapshot: () => state,
        subscribe: (fn) => { listeners.add(fn); return () => { listeners.delete(fn); }; },
        has,
        add,
        remove,
        toggle: (kind, id) => { if (has(kind, id)) remove(kind, id); else add(kind, id); },
        setCollapsed: (collapsed) => { if (state.collapsed !== collapsed) write({ ...state, collapsed }); },
        toggleExpanded: (id) => {
          const open = state.expanded.includes(id);
          write({ ...state, expanded: open ? state.expanded.filter(x => x !== id) : [...state.expanded, id] });
        },
        reload: () => {
          const next = readState();
          if (JSON.stringify(next) !== JSON.stringify(state)) { state = next; emit(); }
        },
      };
    }
    const store = createStore();
    const useFavState = () => useSyncExternalStore(store.subscribe, store.getSnapshot);
    const useIsFav = (kind, id) => useSyncExternalStore(store.subscribe, () => store.has(kind, id));

    // service lookup at action time; set in apply
    let rootCtx = null;
    const ui = () => (rootCtx ? rootCtx.get('uiWorkspace') : undefined);

    // ---- icons ----
    function svg(size, children, extra) {
      return h('svg', {
        width: size, height: size, viewBox: '0 0 16 16', fill: 'none', 'aria-hidden': true,
        style: { flex: 'none' }, ...extra,
      }, children);
    }
    const STAR = 'M8 1.9l1.85 3.86 4.2.57-3.06 2.94.76 4.18L8 11.43l-3.75 2.02.76-4.18L1.95 6.33l4.2-.57L8 1.9z';
    function StarIcon({ size = 16, filled = false }) {
      return svg(size, h('path', {
        d: STAR, stroke: 'currentColor', strokeWidth: 1.2, strokeLinejoin: 'round',
        fill: filled ? 'currentColor' : 'none',
      }));
    }
    function FolderIcon({ size = 16 }) {
      return svg(size, h('path', {
        d: 'M2.2 4.6c0-.8.6-1.4 1.4-1.4h2.6l1.4 1.5h4.8c.8 0 1.4.6 1.4 1.4v5.4c0 .8-.6 1.4-1.4 1.4H3.6c-.8 0-1.4-.6-1.4-1.4V4.6z',
        stroke: 'currentColor', strokeWidth: 1.2, strokeLinejoin: 'round',
      }));
    }
    function ChatIcon({ size = 16 }) {
      return svg(size, h('path', {
        d: 'M3.4 3h9.2c.8 0 1.4.6 1.4 1.4v5.6c0 .8-.6 1.4-1.4 1.4H7.4L4.6 13.6v-2.2H3.4c-.8 0-1.4-.6-1.4-1.4V4.4C2 3.6 2.6 3 3.4 3z',
        stroke: 'currentColor', strokeWidth: 1.2, strokeLinejoin: 'round',
      }));
    }
    function CloseIcon({ size = 14 }) {
      return svg(size, h('path', { d: 'M4.5 4.5l7 7m0-7l-7 7', stroke: 'currentColor', strokeWidth: 1.3, strokeLinecap: 'round' }));
    }
    function ChevronIcon({ size = 12, open }) {
      return svg(size, h('path', { d: 'M6 3.5L10.5 8 6 12.5', stroke: 'currentColor', strokeWidth: 1.4, strokeLinecap: 'round', strokeLinejoin: 'round' }),
        { className: `${P}-chevron${open ? ` ${P}-chevron-open` : ''}` });
    }
    const MenuStar = (props) => h(StarIcon, { size: props.size || 16 });
    const MenuStarFilled = (props) => h(StarIcon, { size: props.size || 16, filled: true });
    const MenuFolder = (props) => h(FolderIcon, { size: props.size || 16 });

    function PlusChatIcon({ size = 14 }) {
      return svg(size, [
        h('path', { key: 'a', d: 'M8 3.5v9M3.5 8h9', stroke: 'currentColor', strokeWidth: 1.4, strokeLinecap: 'round' }),
      ]);
    }

    // ---- styles ----
    // Base metrics copy the shipped sidebar rows. Elements also carry `_name_dshfav`
    // alias classes so sidebar themes that restyle `sessionRow`, `projectRow`,
    // `sectionHeader`, `title` etc. by CSS-module name apply here too.
    const CSS = `
.${P}-host { display: flex; flex-direction: column; flex: none; min-width: 0; margin-bottom: 4px; }
.${P}-inline { flex: 1 1 auto; min-width: 0; display: flex; flex-direction: column; gap: 6px; }
.${P}-inline.${P}-rail { display: contents; }
.${P}-section { display: flex; flex-direction: column; min-width: 0; }
.${P}-header { display: flex; align-items: center; justify-content: flex-start; gap: 4px; height: 36px; width: 100%;
  padding: 0 8px 0 var(--dsh-sidebar-row-padding, 12px); box-sizing: border-box; border: none;
  border-radius: var(--dsw-radius-md); background: transparent; color: var(--dsw-alias-label-tertiary);
  font: inherit; line-height: 20px; cursor: pointer; text-align: left; overflow: hidden; }
.${P}-header:focus-visible { outline: var(--dsw-focus-ring-width, 2px) solid var(--dsw-focus-ring-color, var(--dsw-alias-state-business-primary)); outline-offset: -2px; }
.${P}-label { position: relative; left: -1px; flex: 0 1 auto; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; line-height: 20px; }
.${P}-count { flex: none; font-size: 11px; color: var(--dsw-alias-label-caption); }
.${P}-chevron { flex: none; color: var(--dsw-alias-label-caption); transition: transform 150ms var(--ds-ease-in-out, ease), opacity 120ms; }
.${P}-chevron-open { transform: rotate(90deg); }
.${P}-header .${P}-chevron { opacity: 0; }
.${P}-header:hover .${P}-chevron, .${P}-header:focus-visible .${P}-chevron { opacity: 1; }
@media (hover: none) { .${P}-header .${P}-chevron { opacity: 1; } }
.${P}-list { display: flex; flex-direction: column; }
.${P}-row { position: relative; display: flex; align-items: center; gap: 0; height: 32px; flex: none;
  border-radius: var(--dsw-radius-md); border-inline: var(--dsh-sidebar-paint-inset, 3px) solid transparent;
  background-clip: padding-box; box-sizing: border-box;
  padding: 0 8px 0 calc(var(--dsh-sidebar-row-padding, 12px) - var(--dsh-sidebar-paint-inset, 3px));
  color: var(--dsw-alias-label-primary); cursor: pointer; user-select: none; -webkit-user-select: none; outline: none; }
.${P}-row:focus-visible { box-shadow: inset 0 0 0 2px var(--dsw-focus-ring-color, var(--dsw-alias-state-business-primary)); }
.${P}-row.${P}-selected { background-color: var(--dsw-alias-interactive-bg-hover); }
@media (hover: hover) { .${P}-row:hover { background-color: var(--dsw-alias-interactive-bg-hover); } }
.${P}-glyph { flex: none; width: 16px; height: 20px; display: inline-flex; align-items: center; justify-content: center; color: var(--dsw-alias-label-tertiary); }
.${P}-glyph svg, .${P}-chevron { display: block; }
.${P}-folder-glyph { display: inline-flex; align-items: center; justify-content: center; }
.${P}-glyph .${P}-chevron { display: none; }
@media (hover: hover) {
  .${P}-project:hover .${P}-glyph .${P}-chevron { display: block; }
  .${P}-project:hover .${P}-glyph .${P}-folder-glyph { display: none; }
}
.${P}-title { flex: 1; min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-size: 14px; line-height: 20px;
  margin: 0 6px 0 var(--dsh-sidebar-label-gap, 6px); }
.${P}-dot { width: 6px; height: 6px; border-radius: 50%; background: var(--dsw-alias-state-business-primary); }
.${P}-actions { flex: none; display: none; align-items: center; gap: 13px; }
@media (hover: hover) { .${P}-row:hover .${P}-actions, .${P}-row:focus-within .${P}-actions { display: inline-flex; } }
@media (hover: none) { .${P}-actions { display: inline-flex; } }
.${P}-icon-btn { flex: none; display: inline-flex; align-items: center; justify-content: center; width: 24px; height: 24px; margin: -4px;
  border: none; border-radius: var(--dsw-radius-xs); padding: 0; background: transparent; cursor: pointer; color: var(--dsw-alias-label-tertiary); }
.${P}-icon-btn:focus-visible { outline-offset: -2px; }
@media (hover: hover) { .${P}-icon-btn:hover { color: var(--dsw-alias-label-primary); } }
.${P}-more { color: var(--dsw-alias-label-tertiary); }
.${P}-more .${P}-title { font-size: 13px; }
.${P}-empty { cursor: default; color: var(--dsw-alias-label-caption); }
@media (hover: hover) { .${P}-empty:hover { background-color: transparent; } }
.${P}-empty .${P}-title { font-size: 13px; }
.${P}-active { color: var(--dsw-alias-label-secondary); }
.${P}-trailing { display: inline-flex; flex: none; width: 16px; height: 20px; align-items: center; justify-content: center;
  margin-left: 6px; color: var(--dsw-alias-label-caption); }
`;

    // ---- data helpers ----
    function basename(path) {
      const parts = String(path || '').split(/[\\/]+/).filter(Boolean);
      return parts.length ? parts[parts.length - 1] : String(path || '');
    }
    function currentSessionOf(list) {
      for (const id in list.byId) {
        const row = list.byId[id];
        if (row && row.retainedBy && (row.retainedBy.mainView || 0) > 0) return id;
      }
      return undefined;
    }
    const cx = (...names) => names.filter(Boolean).join(' ');

    // ---- rows ----
    function onActivateKey(event, run) {
      if (event.target !== event.currentTarget) return;
      if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); run(); }
    }

    function SessionRow({ id, title, running, selected, nested, glyph, t, getTriggerProps, removable }) {
      const open = () => { const s = ui(); if (s) s.openSession(id); };
      const menu = getTriggerProps ? getTriggerProps({ kind: 'session', value: { sessionId: id, displayTitle: title } }) : {};
      return h('div', {
        ...menu,
        className: cx(`${P}-row`, '_sessionRow_dshfav', selected && `${P}-selected`, selected && '_selected_dshfav'),
        style: nested ? { paddingInlineStart: 'calc(var(--dsh-sidebar-row-padding, 12px) - var(--dsh-sidebar-paint-inset, 3px) + 22px)' } : undefined,
        role: 'listitem', tabIndex: 0, 'aria-current': selected ? 'page' : undefined,
        onClick: open,
        onKeyDown: (event) => { if (menu.onKeyDown) menu.onKeyDown(event); if (!event.defaultPrevented) onActivateKey(event, open); },
      },
        h('span', { className: `${P}-glyph` }, glyph),
        h('span', { className: cx(`${P}-title`, '_title_dshfav') }, title),
        removable ? h('span', { className: `${P}-actions`, onClick: e => e.stopPropagation() },
          h('button', {
            type: 'button', className: `${P}-icon-btn`, 'aria-label': t('row.remove'), title: t('row.remove'),
            onClick: () => store.remove('session', id),
          }, h(CloseIcon))) : null,
        );
    }

    function ProjectBlock({ ws, expanded, byId, archived, currentId, t, getTriggerProps }) {
      const [showAll, setShowAll] = useState(false);
      const title = ws.title || basename(ws.path);
      const toggle = () => store.toggleExpanded(ws.workspaceId);
      const menu = getTriggerProps ? getTriggerProps({ kind: 'workspace', value: { workspaceId: ws.workspaceId, displayTitle: title } }) : {};
      const header = h('div', {
        ...menu,
        className: cx(`${P}-row`, `${P}-project`, '_projectRow_dshfav'),
        role: 'treeitem', tabIndex: 0, 'aria-expanded': expanded, title: ws.path,
        onClick: toggle,
        onKeyDown: (event) => { if (menu.onKeyDown) menu.onKeyDown(event); if (!event.defaultPrevented) onActivateKey(event, toggle); },
      },
        h('span', { className: `${P}-glyph` },
          h('span', { className: cx(`${P}-folder-glyph`, '_folder_dshfav') }, h(FolderIcon)),
          h(ChevronIcon, { open: expanded })),
        h('span', { className: cx(`${P}-title`, '_title_dshfav') }, title),
        h('span', { className: `${P}-actions`, onClick: e => e.stopPropagation() },
          h('button', {
            type: 'button', className: `${P}-icon-btn`, 'aria-label': t('row.newChat'), title: t('row.newChat'),
            onClick: () => { const s = ui(); if (s) s.startSession(ws.workspaceId); },
          }, h(PlusChatIcon)),
          h('button', {
            type: 'button', className: `${P}-icon-btn`, 'aria-label': t('row.remove'), title: t('row.remove'),
            onClick: () => store.remove('project', ws.workspaceId),
          }, h(CloseIcon))));
      if (!expanded) return header;

      const chats = [];
      for (const sid of ws.sessionIds) {
        const row = byId[sid];
        if (!row || archived.includes(sid)) continue;
        if (row.blank && sid !== currentId) continue;
        chats.push(row);
      }
      chats.sort((a, b) => (b.updatedAt || 0) - (a.updatedAt || 0));
      const visible = showAll ? chats : chats.slice(0, SHOW_LIMIT);
      const hidden = chats.length - visible.length;
      return h(Fragment, null,
        header,
        h('div', { role: 'group', className: `${P}-list` },
          chats.length === 0
            ? h('div', { className: cx(`${P}-row`, `${P}-empty`), style: { paddingInlineStart: 'calc(var(--dsh-sidebar-row-padding, 12px) - var(--dsh-sidebar-paint-inset, 3px) + 22px)' } },
              h('span', { className: `${P}-title` }, t('row.empty')))
            : visible.map(row => h(SessionRow, {
              key: row.id, id: row.id, title: row.displayTitle || row.title || t('row.untitled'),
              selected: row.id === currentId, nested: true, t, getTriggerProps,
              glyph: row.running ? h('span', { className: `${P}-dot`, 'aria-hidden': true }) : null,
            })),
          chats.length > SHOW_LIMIT ? h('div', {
            className: cx(`${P}-row`, `${P}-more`), role: 'button', tabIndex: 0,
            style: { paddingInlineStart: 'calc(var(--dsh-sidebar-row-padding, 12px) - var(--dsh-sidebar-paint-inset, 3px) + 22px)' },
            onClick: () => setShowAll(v => !v),
            onKeyDown: e => onActivateKey(e, () => setShowAll(v => !v)),
          }, h('span', { className: `${P}-title` }, showAll ? t('row.showLess') : t('row.showMore', { n: hidden }))) : null));
    }

    function FavoritesSection({ t, useSessions, useWorkspaces, useContextMenu }) {
      const state = useFavState();
      const byId = useSessions(list => list.byId);
      const currentId = useSessions(currentSessionOf);
      const workspaces = useWorkspaces(snapshot => snapshot.items);
      const archived = useWorkspaces(snapshot => snapshot.archivedSessionIds);
      const bindings = typeof useContextMenu === 'function' ? useContextMenu() : undefined;
      const getTriggerProps = bindings ? bindings.getTriggerProps : undefined;

      const blocks = [];
      for (const item of state.items) {
        if (item.kind === 'session') {
          const row = byId[item.id];
          if (!row || archived.includes(item.id)) continue;
          blocks.push(h(SessionRow, {
            key: `s:${item.id}`, id: item.id, title: row.displayTitle || row.title || t('row.untitled'),
            selected: item.id === currentId, t, getTriggerProps, removable: true,
            glyph: row.running ? h('span', { className: `${P}-dot`, 'aria-hidden': true }) : h(ChatIcon),
          }));
        } else {
          const ws = workspaces.find(w => w.workspaceId === item.id);
          if (!ws) continue;
          blocks.push(h(ProjectBlock, {
            key: `p:${item.id}`, ws, expanded: state.expanded.includes(item.id),
            byId, archived, currentId, t, getTriggerProps,
          }));
        }
      }
      if (blocks.length === 0) return null;

      const collapsed = state.collapsed;
      return h('section', { className: `${P}-section`, 'aria-label': t('section.title') },
        h('button', {
          type: 'button', className: cx(`${P}-header`, '_sectionHeader_dshfav'), 'aria-expanded': !collapsed,
          'aria-label': collapsed ? t('section.expand') : t('section.collapse'),
          onClick: () => store.setCollapsed(!collapsed),
        },
          h('span', { className: cx(`${P}-label`, '_sectionLabel_dshfav') }, t('section.title')),
          collapsed ? h('span', { className: `${P}-count` }, String(blocks.length)) : null,
          h(ChevronIcon, { open: !collapsed })),
        collapsed ? null : h('div', { className: `${P}-list`, role: 'list' }, blocks));
    }

    // ---- placement: a host element at the top of the sidebar's sessions region ----
    function findRegion() {
      const header = document.querySelector('[data-sidebar-workspace-header]');
      const port = document.querySelector('[data-sidebar-scrollport]');
      if (!header || !port) return null;
      for (const child of Array.from(port.children)) if (child.contains(header)) return child;
      return null;
    }
    function useRegionHost(active) {
      const [host, setHost] = useState(null);
      useEffect(() => {
        if (!active || !canPortal) return undefined;
        const el = document.createElement('div');
        el.className = `${P}-host`;
        el.setAttribute('data-plugin', '@local/dsh-favorites');
        const place = () => {
          const region = findRegion();
          if (!region) return;
          if (el.parentNode !== region || region.firstChild !== el) region.insertBefore(el, region.firstChild);
        };
        place();
        const scope = document.querySelector('[data-slot="sidebar"]') || document.body;
        const observer = new MutationObserver(place);
        observer.observe(scope, { childList: true, subtree: true });
        setHost(el);
        return () => { observer.disconnect(); el.remove(); setHost(null); };
      }, [active]);
      return host;
    }

    /** HOC layer around the New session row: keeps the row untouched and portals the section above Sessions. */
    function FavoritesLayer(props) {
      const { wide, children } = props;
      const host = useRegionHost(wide);
      if (!canPortal) {
        return h('div', { className: wide ? `${P}-inline` : `${P}-inline ${P}-rail` },
          children, wide ? h(FavoritesSection, props) : null);
      }
      return h(Fragment, null,
        children,
        wide && host ? ReactDOM.createPortal(h(FavoritesSection, props), host) : null);
    }

    /** Hover button on a Session row in the sidebar list. */
    function StarRowButton({ sessionId, t, useWorkspaces }) {
      const fav = useIsFav('session', sessionId);
      const archived = useWorkspaces(snapshot => snapshot.archivedSessionIds.includes(sessionId));
      if (archived) return null;
      const label = fav ? t('action.remove') : t('action.add');
      return h('button', {
        type: 'button', className: `${P}-icon-btn${fav ? ` ${P}-active` : ''}`, 'aria-label': label, title: label,
        'aria-pressed': fav,
        onClick: () => store.toggle('session', sessionId),
      }, h(StarIcon, { size: 14, filled: fav }));
    }

    /** Resting marker after the row's time label for a favorited Session. */
    function StarTrailing({ sessionId, t }) {
      const fav = useIsFav('session', sessionId);
      if (!fav) return null;
      return h('span', { className: `${P}-trailing`, title: t('section.title') }, h(StarIcon, { size: 12, filled: true }));
    }

    return {
      inject: ['slots', 'locale'],
      apply(ctx) {
        rootCtx = ctx;
        ctx.effect(() => () => { if (rootCtx === ctx) rootCtx = null; }, 'dsh-favorites: context');
        ctx.effect(() => ctx.locale.register(NS, dicts), 'dsh-favorites: dictionaries');
        ctx.effect(() => {
          const el = document.createElement('style');
          el.setAttribute('data-plugin', '@local/dsh-favorites');
          el.textContent = CSS;
          document.head.appendChild(el);
          return () => { el.remove(); };
        }, 'dsh-favorites: styles');
        ctx.effect(() => {
          const onStorage = (event) => { if (event.key === STORAGE_KEY) store.reload(); };
          window.addEventListener('storage', onStorage);
          return () => { window.removeEventListener('storage', onStorage); };
        }, 'dsh-favorites: cross-tab sync');

        ctx.slots.inject('sidebar.session.action', () => ctx.slots.register({
          name: 'sidebar.session.action', id: 'dsh-favorites', order: -100, locale: NS,
        }, FavoritesLayer));

        ctx.slots.inject('sidebar.workspaces.session.row.action', () => ctx.slots.register({
          name: 'sidebar.workspaces.session.row.action', id: 'dsh-favorites', order: 150, locale: NS,
        }, StarRowButton));

        ctx.slots.inject('sidebar.session.row.trailing', () => ctx.slots.register({
          name: 'sidebar.session.row.trailing', id: 'dsh-favorites', order: 100, locale: NS,
        }, StarTrailing));

        ctx.slots.inject('contextMenu.icon', function* () {
          yield ctx.slots.register({ name: 'contextMenu.icon', key: 'dsh-favorites.star' }, MenuStar);
          yield ctx.slots.register({ name: 'contextMenu.icon', key: 'dsh-favorites.unstar' }, MenuStarFilled);
          yield ctx.slots.register({ name: 'contextMenu.icon', key: 'dsh-favorites.folder' }, MenuFolder);
        });

        ctx.inject(['contextMenus', 'workspaces'], (c) => {
          const t = ctx.locale.bind(NS);
          const archivedOf = id => c.workspaces.list.getSnapshot().archivedSessionIds.includes(id);
          c.effect(() => c.contextMenus.register({
            id: 'dsh-favorites.session', target: 'session', order: 150,
            observe: () => [store, ctx.locale, c.workspaces.list],
            resolve: (target) => {
              if (archivedOf(target.sessionId)) return [];
              const fav = store.has('session', target.sessionId);
              const actions = [{
                id: 'toggle', label: t(fav ? 'menu.removeSession' : 'menu.addSession'),
                icon: { key: fav ? 'dsh-favorites.unstar' : 'dsh-favorites.star' },
                run: () => { store.toggle('session', target.sessionId); },
              }];
              const owner = c.workspaces.list.getSnapshot().items.find(w => w.sessionIds.includes(target.sessionId));
              if (owner) {
                const projectFav = store.has('project', owner.workspaceId);
                actions.push({
                  id: 'project', label: t(projectFav ? 'menu.removeProject' : 'menu.addProject'),
                  icon: { key: 'dsh-favorites.folder' },
                  run: () => { store.toggle('project', owner.workspaceId); },
                });
              }
              return actions;
            },
          }), 'dsh-favorites: session menu');
          c.effect(() => c.contextMenus.register({
            id: 'dsh-favorites.workspace', target: 'workspace', order: 150,
            observe: () => [store, ctx.locale],
            resolve: (target) => {
              const fav = store.has('project', target.workspaceId);
              return [{
                id: 'toggle', label: t(fav ? 'menu.removeProject' : 'menu.addProject'),
                icon: { key: fav ? 'dsh-favorites.unstar' : 'dsh-favorites.star' },
                run: () => { store.toggle('project', target.workspaceId); },
              }];
            },
          }), 'dsh-favorites: workspace menu');
        });
      },
    };
  },
});
