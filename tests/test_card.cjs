const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs'); const vm = require('node:vm'); const path = require('node:path');
const elements = new Map();
const ctx = vm.createContext({
  HTMLElement: class { attachShadow() { return { innerHTML: '', addEventListener() {}, querySelector() { return null; } }; } dispatchEvent() {} appendChild() {} },
  customElements: { get: (n) => elements.get(n), define: (n, v) => elements.set(n, v), whenDefined: () => Promise.resolve() },
  window: {}, console: { info() {} }, setTimeout: () => 0, clearTimeout() {}, document: { createElement: () => ({ style: {} }), querySelector: () => null },
  CustomEvent: class {}, location: { search: '' }, URLSearchParams, crypto: globalThis.crypto,
});
ctx.window.customElements = ctx.customElements;
vm.runInContext(fs.readFileSync(path.join(__dirname, '../dist/smart-lock-card.js'), 'utf8'), ctx);
const Card = elements.get('smart-lock-card');

test('the card and its editor are defined', () => {
  assert.ok(Card);
  assert.ok(elements.get('smart-lock-card-editor'));
});

test('who: a person by name, otherwise the method', () => {
  assert.equal(Card.whoText('Face Aviya', 'unlock_face'), 'Face Aviya');
  assert.equal(Card.whoText('unlock_phone_remote', 'unlock_phone_remote'), 'App (remote)');
  assert.equal(Card.whoText('', 'fingerprint'), Card.methodText('fingerprint'));
});

const map = { lock: 'lock.x_door', unlock: 'event.x_unlock', ring: 'event.x_doorbell', alarm: 'event.x_alarm' };

test('automation: triggers, one branch per event, entities and services as targets', () => {
  const a = Card.buildNotifyAutomation(map, { notify: ['notify.phone', 'notify.mobile_app_b'], maintenance: ['notify.phone'] }, 'Front Door', (t) => t === 'notify.phone');
  assert.equal(a.alias, 'Front Door - Notifications');
  assert.deepEqual([...a.triggers.map((t) => t.id)], ['unlock', 'ring', 'alarm']);
  const choose = a.actions[1].choose;
  assert.equal(choose.length, 5);
  const [ent, svc] = choose[1].sequence;
  assert.equal(ent.action, 'notify.send_message');
  assert.deepEqual({ ...ent.target }, { entity_id: 'notify.phone' });
  assert.equal(svc.action, 'notify.mobile_app_b');
  assert.ok(ent.continue_on_error && svc.continue_on_error);
  assert.ok(JSON.stringify(a).includes('Made by the Smart Lock card.'));
});

test('messages: a sentence, then the details on one line; unknown openings apart', () => {
  const a = Card.buildNotifyAutomation(map, { notify: ['notify.p'], maintenance: ['notify.p'] }, 'Front Door');
  const unknown = a.actions[1].choose[0].sequence[0].data.message.split('\n');
  assert.equal(unknown[0], 'Front Door was opened by someone the lock does not know.');
  const lines = a.actions[1].choose[1].sequence[0].data.message.split('\n');
  assert.equal(lines.length, 2);
  assert.equal(lines[0], 'Front Door was opened.');
  assert.match(lines[1], /^\{\{ who \}\} · \{\{ method_name \}\} · \{\{ now\(\)\.strftime/);
});

test('only the chosen events', () => {
  const a = Card.buildNotifyAutomation(map, { notify: ['notify.p'], events: ['ring'] });
  assert.deepEqual([...a.triggers.map((t) => t.id)], ['ring']);
  assert.equal(a.actions[1].choose.length, 1);
});

test('messages are titled with the name; maintenance to its own targets; a clip script for the important ones', () => {
  const a = Card.buildNotifyAutomation(map, { notify: ['notify.p'], maintenance: ['notify.m', 'persistent_notification'] }, 'Front Door');
  const titles = new Set([...JSON.stringify(a).matchAll(/"title":"([^"]*)"/g)].map((m) => m[1]));
  assert.deepEqual([...titles].sort(), ['🔧 Front Door - Maintenance', '🚪 Front Door - Notification']);
  const battery = a.actions[1].choose.find((c) => JSON.stringify(c.conditions).includes('low_battery') && !JSON.stringify(c.conditions).includes('!='));
  assert.deepEqual([...battery.sequence.map((x) => x.action)], ['notify.m', 'persistent_notification.create']);
  const b = Card.buildNotifyAutomation(map, { notify: ['notify.p'], clip_script: 'script.clip' }, 'Front Door');
  const ring = b.actions[1].choose.find((c) => c.conditions[0].id === 'ring');
  assert.equal(ring.sequence[0].action, 'script.clip');
  assert.match(ring.sequence[0].data.body, /^Front Door\nSomeone is at the front door\./);
  const c = Card.buildNotifyAutomation(map, { notify: ['notify.mobile_app_p'], camera: 'camera.door', url: '/d#door' }, 'Front Door');
  const r2 = c.actions[1].choose.find((x) => x.conditions[0].id === 'ring').sequence[0].data.data;
  assert.equal(r2.image, '/api/camera_proxy/camera.door'); assert.equal(r2.url, '/d#door');
});

test('battery: a whole percentage, nothing when the lock does not report one', () => {
  assert.equal(Card.batteryLevel({ state: '86.6' }), 87);
  assert.equal(Card.batteryLevel({ state: '100' }), 100);
  assert.equal(Card.batteryLevel({ state: 'unknown' }), undefined);
  assert.equal(Card.batteryLevel(undefined), undefined);
});

test('new code: the validity presets count from now', () => {
  const now = new Date(2026, 11, 7, 13, 40, 25);
  assert.deepEqual([...Card.presetWindow('2h', now)], ['2026-12-07T13:40', '2026-12-07T15:40']);
  assert.deepEqual([...Card.presetWindow('today', now)], ['2026-12-07T13:40', '2026-12-07T23:59']);
  assert.deepEqual([...Card.presetWindow('24h', now)], ['2026-12-07T13:40', '2026-12-08T13:40']);
  assert.deepEqual([...Card.presetWindow('week', now)], ['2026-12-07T13:40', '2026-12-14T13:40']);
});

test('new code: a random six-digit PIN', () => {
  const pin = Card.randomPin();
  assert.match(pin, /^\d{6}$/);
});

test('codes: only the ones still in use, each with a cancel button', () => {
  const card = Object.create(Card.prototype);
  card._hass = { services: { tuya_lock_bridge: { revoke_code: {} } } };
  card._dev = { id: 'd' };
  const rows = card._codeLines([
    { id: 1, name: 'Cleaner', status: 'active', from: '2026-12-07T10:00', until: '2026-12-07T18:00' },
    { id: 2, name: 'Old', status: 'expired', from: '2026-12-01T10:00', until: '2026-12-02T10:00' },
    { id: 3, name: 'Guest', status: 'scheduled', from: '2026-12-09T10:00', until: '2026-12-10T10:00' },
  ]);
  assert.equal(rows.length, 2);
  assert.match(rows[0], /Cleaner/);
  assert.match(rows[0], /data-revoke="1"/);
  assert.match(rows[1], /Starts/);
});
