import test from 'node:test';
import assert from 'node:assert/strict';
import { setImmediate as tick } from 'node:timers/promises';
import activate, { snapshot, sanitizeQueue, artworkUrl } from '../mod/client.mjs';
import layout from '../mod/layout.cjs';

const {
  variants,
  preferences,
  kind,
  geometry,
  fit,
  restorePosition,
  remember,
  expandsUpward,
  queueExpandsUpward,
  panelBounds,
} = layout;
const song = { id: 1, source: 'local', title: '海风过站', artist: '迟夏 / 凌云', album: '风声' };
const state = { song, state: 'playing', liked: false, canLike: true, position: 65, duration: 190 };
const area = { x: -1440, y: 32, width: 1440, height: 788 };
const display = { workArea: area, id: 17 };

test('five independent styles, optional layouts, and new poster finish pref', () => {
  assert.deepEqual(Object.keys(variants), ['square', 'edge', 'strip', 'remote', 'portrait']);
  assert.deepEqual(
    ['keys', 'capsule'].map((compact) => kind(preferences({ variant: 'remote', compact }))),
    ['keys', 'capsule']
  );
  assert.deepEqual(
    ['depth', 'flat', 'plain'].map((deck) => kind(preferences({ variant: 'portrait', deck }))),
    ['depth', 'flat', 'plain']
  );
  assert.equal(preferences({ variant: '__proto__' }).variant, 'square');
  assert.equal(preferences().finish, 'bleed');
  assert.equal(preferences({ finish: 'matte' }).finish, 'matte');
  assert.equal(preferences({ finish: 'other' }).finish, 'bleed');
  assert.equal(preferences({ scale: 500 }).scale, 140);
  assert.equal(preferences({ scale: NaN }).scale, 100);
});

test('restoring a card across zoom and display changes keeps it onscreen', () => {
  for (const variant of Object.keys(variants))
    for (const scale of [80, 100, 140]) {
      const p = preferences({ variant, scale });
      const g = geometry(p, area);
      const b = fit(area, g, -920, 122);
      assert.deepEqual(restorePosition(display, p, remember(display, b)).bounds, b);
      const small = { id: 4, workArea: { x: 30, y: -300, width: 245, height: 206 } };
      const other = restorePosition(small, p, remember(display, b)).bounds;
      assert(other.x >= 30 && other.y >= -300);
      assert(other.x + other.width <= 275 && other.y + other.height <= -94);
      const moved = fit(area, g, 5000, -500);
      assert.equal(moved.y, area.y);
      assert.equal(moved.x + moved.width, 0);
    }
});

test('elastic square poster expands downward by +84px mid-screen and upward when docked near bottom edge', () => {
  const p = preferences({ variant: 'square', scale: 100 });
  const g = geometry(p, area);
  assert.equal(g.extra, 84);
  assert.equal(g.drawer, 0);

  const topBounds = fit(area, g, -400, 60);
  assert.equal(expandsUpward(g, topBounds, area), false);
  const topRest = panelBounds(g, topBounds, false, area);
  const topOpen = panelBounds(g, topBounds, true, area);
  assert.equal(topRest.y, topOpen.y);
  assert.equal(topOpen.height - topRest.height, 84);

  const botBounds = fit(area, g, -400, 2000);
  assert.equal(botBounds.y + botBounds.height, area.y + area.height);
  assert.equal(expandsUpward(g, botBounds, area), true);
  const botRest = panelBounds(g, botBounds, false, area);
  const botOpen = panelBounds(g, botBounds, true, area);
  assert.equal(botOpen.y, botRest.y - 84);
  assert.equal(botOpen.y + botOpen.height, botRest.y + botRest.height);
  assert(botOpen.y >= area.y);
});

test('flat cards expand downward for queue drawer mid-screen and flip upward near bottom edge', () => {
  for (const opts of [{ variant: 'strip' }, { variant: 'remote', compact: 'keys' }, { variant: 'remote', compact: 'capsule' }]) {
    const p = preferences({ ...opts, scale: 100 });
    const g = geometry(p, area);
    assert(g.drawer > 200);

    // Mid-screen: drawer opens downward, top stays pinned
    const topBounds = fit(area, g, -600, 60);
    assert.equal(queueExpandsUpward(g, topBounds, area), false);
    const closed = panelBounds(g, topBounds, true, area, false);
    const withQueue = panelBounds(g, topBounds, true, area, true);
    assert.equal(closed.y, withQueue.y);
    assert.equal(withQueue.height - closed.height, g.drawer);

    // Near bottom edge: drawer flips upward, bottom stays pinned pixel-for-pixel
    const botBounds = fit(area, g, -600, 2000);
    assert.equal(queueExpandsUpward(g, botBounds, area), true);
    const botOpen = panelBounds(g, botBounds, true, area, false);
    const botQueue = panelBounds(g, botBounds, true, area, true);
    assert.equal(botQueue.y, botOpen.y - g.drawer);
    assert.equal(botQueue.y + botQueue.height, botOpen.y + botOpen.height);
    assert(botQueue.y >= area.y);
  }
});

test('native tray excludes collapsed controls and keeps artwork anchored for all expandable variants', () => {
  for (const scale of [80, 105, 140]) {
    for (const opts of [
      { variant: 'square' },
      { variant: 'remote' },
      { variant: 'remote', compact: 'capsule' },
    ]) {
      const { g, bounds } = restorePosition(display, preferences({ ...opts, scale }));
      const rest = panelBounds(g, bounds, false, area),
        expanded = panelBounds(g, bounds, true, area);
      assert.equal(rest.x, expanded.x);
      assert.equal(rest.y, expanded.y);
      assert.equal(rest.width, expanded.width);
      assert(Math.abs(expanded.height - rest.height - g.extra * g.scale) < 1.01);
      const rail = (14 + g.height + g.extra - 24) * g.scale - g.inset;
      assert(rail > rest.height && rail < expanded.height);
    }
  }
});

test('both edge anchors stay fixed while unused space is physically released', () => {
  for (const side of ['left', 'right'])
    for (const scale of [80, 100, 115, 140]) {
      const { g, bounds } = restorePosition(display, preferences({ variant: 'edge', side, scale }));
      const rest = panelBounds(g, bounds, false, area),
        expanded = panelBounds(g, bounds, true, area);
      assert.equal(rest.y, expanded.y);
      assert.equal(rest.height, expanded.height);
      assert(rest.width >= 81 * g.scale && rest.width <= 86 * g.scale + 1);
      assert(expanded.width > rest.width * 4);
      for (const frame of [rest, expanded]) {
        assert.equal(side === 'left' ? frame.x : frame.x + frame.width, side === 'left' ? area.x : 0);
      }
    }
});

test('portrait and horizontal cards retain their complete hit area at any zoom', () => {
  for (const opts of [
    { variant: 'strip' },
    { variant: 'portrait' },
    { variant: 'portrait', deck: 'flat' },
    { variant: 'portrait', deck: 'plain' },
  ]) {
    for (const scale of [80, 105, 140]) {
      const { g, bounds } = restorePosition(display, preferences({ ...opts, scale }));
      const rest = panelBounds(g, bounds, false, area);
      assert.deepEqual(rest, panelBounds(g, bounds, true, area));
      assert(rest.width >= g.width * g.scale && rest.height >= g.height * g.scale);
    }
  }
});

test('the player snapshot does not expose path, player ref or lyrics and handles loopMode safely', () => {
  const data = snapshot(
    {
      ...state,
      song: { ...song, path: '/private/demo', ref: 'ref', lyrics: 'text' },
      position: -1,
      duration: NaN,
    },
    'one'
  );
  assert.equal(data.duration, 0);
  assert.equal(data.position, 0);
  assert.equal(data.loopMode, 'one');
  assert.equal(snapshot(state, 'invalid').loopMode, 'off');
  assert(!JSON.stringify(data).includes('/private/demo'));
  assert(!Object.hasOwn(data, 'lyrics'));
  assert(!Object.hasOwn(data, 'ref'));
  const empty = snapshot({ ...state, song: null });
  assert.equal(empty.key, '');
  assert(!empty.canLike && !empty.playing);
  assert.notEqual(snapshot(state).key, snapshot({ ...state, song: { ...song, source: 'online' } }).key);
});

test('sanitizeQueue strips sensitive host fields while keeping expectedRef map internal', () => {
  const { payload, refs } = sanitizeQueue({
    version: 'v-42',
    kind: 'queue',
    length: 3,
    currentIndex: 1,
    items: [
      { index: 0, song: { title: '海风过站', artist: '迟夏', duration: 214, ref: 'host-ref-0', path: '/secret/a.flac', lyrics: 'secret' } },
      { index: 1, song: { title: '纸上飞行', album: '白昼', duration: -5, ref: 'host-ref-1' } },
      { index: -1, song: { title: 'bad' } },
    ],
  });
  assert.equal(payload.version, 'v-42');
  assert.equal(payload.currentIndex, 1);
  assert.equal(payload.items.length, 2);
  assert.equal(payload.items[1].artist, '白昼');
  assert.equal(payload.items[1].duration, 0);
  assert(!JSON.stringify(payload).includes('host-ref-0'));
  assert(!JSON.stringify(payload).includes('/secret/a.flac'));
  assert(!JSON.stringify(payload).includes('lyrics'));
  assert.equal(refs.get(0), 'host-ref-0');
  assert.equal(refs.get(1), 'host-ref-1');
});

test('artwork must match the displayed track and use a supported URL', () => {
  const host = { omni: { describeSong: () => ({ coverUrl: 'https://example.org/cover.jpg' }) } };
  const meta = { ...song, artist: '迟夏、凌云', artwork: [{ src: 'blob:local-demo' }] };
  assert.equal(artworkUrl(song, host, meta), 'blob:local-demo');
  assert.equal(artworkUrl(song, host, { ...meta, title: '上一首' }), 'https://example.org/cover.jpg');
  assert.equal(artworkUrl(song, {}, { ...meta, album: '其他版本' }), '');
  assert.equal(artworkUrl(song, {}, { ...meta, artwork: [{ src: 'file:///private.png' }] }), '');
  assert.equal(artworkUrl(null, host, meta), '');
});

function setup(t, { omni, hidden = false, loopMode = 'all', queue = null, shuffleResult = true } = {}) {
  const h = {
    sent: [],
    events: new Map(),
    rpc: new Map(),
    commands: {},
    calls: [],
    state,
    loopMode,
    queue: queue || {
      version: 'q-1',
      kind: 'queue',
      length: 2,
      currentIndex: 0,
      items: [
        { index: 0, song: { ...song, duration: 190, ref: 'ref-a' } },
        { index: 1, song: { id: 2, source: 'local', title: '纸上飞行', artist: '白昼航线', duration: 204, ref: 'ref-b' } },
      ],
    },
    settings: {},
    reads: 0,
  };
  const subscribe = (map) => (name, fn) => {
    map.set(name, fn);
    return () => map.delete(name);
  };
  const playback = {
    getState: () => {
      h.reads++;
      return h.state;
    },
    getLoopMode: () => h.loopMode,
    setLoopMode: (mode) => {
      h.loopMode = mode;
      h.calls.push(['setLoopMode', mode]);
    },
    shuffleQueue: () => {
      h.calls.push(['shuffleQueue']);
      return shuffleResult;
    },
    getQueue: (opts) => {
      h.calls.push(['getQueue', opts]);
      return h.queue;
    },
    playQueueItem: async (index, expectedRef) => {
      h.calls.push(['playQueueItem', index, expectedRef]);
      return true;
    },
    ...Object.fromEntries(
      ['previous', 'next', 'toggle', 'toggleLike', 'seek'].map((k) => [
        k,
        (...args) => h.calls.push([k, ...args]),
      ])
    ),
  };
  const folium = {
    env: { context: 'main' },
    log: { warn: () => {} },
    playback,
    omni,
    events: { on: subscribe(h.events) },
    rpc: {
      on: subscribe(h.rpc),
      call: async (k, v) => {
        h.sent.push([k, v]);
      },
    },
    registries: {
      commands: { register: (def) => (h.commands[def.id] = def.run) },
      settingsSections: {
        register: (def) => {
          const defaults = Object.fromEntries(def.settings.map((f) => [f.key, f.defaultValue]));
          assert.equal(Object.keys(defaults).length, def.settings.length);
          assert.deepEqual(defaults, preferences());
          h.settings = { ...defaults, visible: !hidden };
          return {
            settings: {
              get: () => h.settings,
              set: (patch) => {
                h.settings = { ...h.settings, ...patch };
                h.changed();
              },
              onChange: (fn) => {
                h.changed = fn;
                return () => {
                  h.changed = null;
                };
              },
            },
          };
        },
      },
    },
    onDispose: (fn) => {
      h.stop = fn;
    },
  };
  activate(folium);
  t.after(() => h.stop?.());
  h.control = (name, value, key = snapshot(h.state).key) => h.rpc.get('control')({ name, value, key });
  return h;
}

test('live controls clamp seeks, discard stale commands and skip unsupported likes', async (t) => {
  const h = setup(t);
  assert.equal(h.sent[0][0], 'preferences');
  assert.equal(h.sent[1][0], 'track');
  assert.equal(h.sent[1][1].loopMode, 'all');
  for (const name of ['next', 'previous', 'like', 'toggle']) h.control(name);
  h.control('seek', -15);
  h.control('seek', 991);
  h.control('seek', Infinity);
  h.control('other');
  h.control('toggle', null, 'old-song');
  h.state = { ...state, canLike: false, duration: 0 };
  h.control('like');
  h.control('seek', 15);
  assert.deepEqual(h.calls, [
    ['next'],
    ['previous'],
    ['toggleLike'],
    ['toggle'],
    ['seek', 0],
    ['seek', 190],
  ]);
  await tick();
  assert.equal(h.sent.at(-1)[1].canLike, false);
});

test('loop mode, queue fetch, playQueueItem with expectedRef, shuffle and queueChanged sync', async (t) => {
  const h = setup(t, { loopMode: 'off' });

  // Cycle loop mode off -> all -> one -> off
  h.control('loop');
  assert.equal(h.loopMode, 'all');
  h.control('loop', 'one');
  assert.equal(h.loopMode, 'one');
  h.events.get('playback.loopModeChanged')();
  await tick();
  assert.equal(h.sent.filter(([k]) => k === 'track').at(-1)[1].loopMode, 'one');

  // Open queue -> fetches page and sends sanitized items without ref
  h.rpc.get('queue')({ open: true });
  const queueMsg = h.sent.filter(([k]) => k === 'queue').at(-1)[1];
  assert.equal(queueMsg.length, 2);
  assert.equal(queueMsg.items[1].title, '纸上飞行');
  assert.equal(Object.hasOwn(queueMsg.items[1], 'ref'), false);

  // Clicking item 1 passes internal expectedRef back to Folia playQueueItem!
  h.control('playQueue', { index: 1, version: 'q-1' });
  await tick();
  assert.deepEqual(
    h.calls.find(([c]) => c === 'playQueueItem'),
    ['playQueueItem', 1, 'ref-b']
  );

  // Shuffle emits user notice and refreshes queue
  h.control('shuffle');
  await tick();
  assert(h.calls.some(([c]) => c === 'shuffleQueue'));
  assert(h.sent.some(([k, v]) => k === 'notice' && v.text.includes('随机打乱')));

  // External queueChanged event pushes fresh queue while open, ignored when closed
  h.queue = { ...h.queue, version: 'q-2', currentIndex: 1 };
  h.events.get('playback.queueChanged')();
  await tick();
  assert.equal(h.sent.filter(([k]) => k === 'queue').at(-1)[1].version, 'q-2');

  const countBeforeClose = h.sent.filter(([k]) => k === 'queue').length;
  h.rpc.get('queue')({ open: false });
  h.queue = { ...h.queue, version: 'q-3' };
  h.events.get('playback.queueChanged')();
  await tick();
  assert.equal(h.sent.filter(([k]) => k === 'queue').length, countBeforeClose);
});

test('events coalesce, settings round-trip and hiding suspends the player poll', async (t) => {
  const h = setup(t);
  h.rpc.get('preferences')({ variant: 'edge', finish: 'matte' });
  assert.equal(h.sent.at(-1)[1].variant, 'edge');
  assert.equal(h.sent.at(-1)[1].finish, 'matte');
  h.commands.show();
  const reads = h.reads;
  h.state = { ...state, song: { ...song, id: 2 } };
  h.events.get('playback.songChanged')();
  await tick();
  assert.equal(h.reads, reads);
  h.commands.reset();
  h.events.get('playback.songChanged')();
  h.events.get('playback.likeChanged')();
  await tick();
  assert.equal(h.reads, reads + 1);
  h.stop();
  h.stop = null;
  assert.equal(h.rpc.size + h.events.size, 0);
  assert.equal(h.changed, null);
});

test('a late image decode cannot replace the current cover', async (t) => {
  const pending = [];
  const savedImage = globalThis.Image,
    savedDocument = globalThis.document;
  t.after(() => {
    if (savedImage === undefined) delete globalThis.Image;
    else globalThis.Image = savedImage;
    if (savedDocument === undefined) delete globalThis.document;
    else globalThis.document = savedDocument;
  });
  globalThis.Image = class {
    naturalWidth = 2000;
    naturalHeight = 1000;
    decode() {
      return new Promise((resolve) => pending.push(resolve));
    }
    removeAttribute() {}
  };
  globalThis.document = {
    createElement() {
      return {
        getContext() {
          return { drawImage: (img) => (this.src = img.src) };
        },
        toDataURL() {
          return this.src + '@' + this.width + 'x' + this.height;
        },
      };
    },
  };
  const h = setup(t, { omni: { describeSong: (s) => ({ coverUrl: 'blob:art-' + s.id }) } });
  h.state = { ...state, song: { ...song, id: 2, title: '下一首' } };
  h.events.get('playback.songChanged')();
  await tick();
  assert.equal(pending.length, 2);
  pending[1]();
  await tick();
  pending[0]();
  await tick();
  assert.deepEqual(
    h.sent.filter(([k]) => k === 'artwork'),
    [['artwork', { key: snapshot(h.state).key, src: 'blob:art-2@800x400' }]]
  );
});

test('no windows or timers are created in Folia export context', () => {
  assert.equal(activate({ env: { context: 'export' } }), undefined);
});

test('a stale queue click cannot play the new track at the same index', async (t) => {
  const h = setup(t);
  h.rpc.get('queue')({ open: true });
  h.queue = { ...h.queue, version: 'q-2', items: h.queue.items.map((item) => ({
    ...item, song: { ...item.song, ref: 'replacement-' + item.index },
  })) };
  h.events.get('playback.queueChanged')();
  await tick();
  h.control('playQueue', { index: 1, version: 'q-1' });
  await tick();
  assert(!h.calls.some(([k]) => k === 'playQueueItem'));
  assert(h.sent.some(([k, v]) => k === 'notice' && v.text.includes('队列已更新')));
  h.control('playQueue', { index: 1, version: 'q-2' });
  await tick();
  assert.deepEqual(h.calls.filter(([k]) => k === 'playQueueItem'), [
    ['playQueueItem', 1, 'replacement-1'],
  ]);
});

test('queue playback needs an open list, a version and a ref on the current page', async (t) => {
  const h = setup(t);
  delete h.queue.items[1].song.ref;
  h.rpc.get('queue')({ open: true });
  h.control('playQueue', { index: 0 });
  h.control('playQueue', { index: 1, version: 'q-1' });
  h.control('playQueue', { index: 205, version: 'q-1' });
  h.rpc.get('queue')({ open: false });
  h.control('playQueue', { index: 0, version: 'q-1' });
  await tick();
  assert(!h.calls.some(([k]) => k === 'playQueueItem'));
});
