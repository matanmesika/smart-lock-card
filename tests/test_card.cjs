const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs'); const vm = require('node:vm'); const path = require('node:path');
const elements = new Map();
const ctx = vm.createContext({
  HTMLElement: class { attachShadow() { return { innerHTML: '', addEventListener() {}, querySelector() { return null; } }; } dispatchEvent() {} appendChild() {} },
  customElements: { get: (n) => elements.get(n), define: (n, v) => elements.set(n, v), whenDefined: () => Promise.resolve() },
  window: {}, console: { info() {} }, setTimeout: () => 0, clearTimeout() {}, document: { createElement: () => ({ style: {} }), querySelector: () => null },
  CustomEvent: class {}, location: { search: '' }, URLSearchParams,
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
  const a = Card.buildNotifyAutomation(map, { notify: ['notify.phone', 'notify.mobile_app_b'] }, 'Front door', (t) => t === 'notify.phone');
  assert.equal(a.alias, 'Front door - Lock notifications');
  assert.deepEqual([...a.triggers.map((t) => t.id)], ['unlock', 'ring', 'alarm']);
  const choose = a.actions[1].choose;
  assert.equal(choose.length, 4);
  const [ent, svc] = choose[0].sequence;
  assert.equal(ent.action, 'notify.send_message');
  assert.deepEqual({ ...ent.target }, { entity_id: 'notify.phone' });
  assert.equal(svc.action, 'notify.mobile_app_b');
  assert.ok(ent.continue_on_error && svc.continue_on_error);
});

test('messages: a sentence, then the details on one line', () => {
  const a = Card.buildNotifyAutomation(map, { notify: ['notify.p'] }, 'Front door');
  const lines = a.actions[1].choose[0].sequence[0].data.message.split('\n');
  assert.equal(lines.length, 2);
  assert.equal(lines[0], 'Front door was opened.');
  assert.match(lines[1], /Method: \{\{ method_name \}\} · Time:/);
});

test('only the chosen events', () => {
  const a = Card.buildNotifyAutomation(map, { notify: ['notify.p'], events: ['ring'] });
  assert.deepEqual([...a.triggers.map((t) => t.id)], ['ring']);
  assert.equal(a.actions[1].choose.length, 1);
});

test('messages use the house titles', () => {
  const a = Card.buildNotifyAutomation(map, { notify: ['notify.p'] }, 'Front door');
  const titles = new Set([...JSON.stringify(a).matchAll(/"title":"([^"]*)"/g)].map((m) => m[1]));
  assert.deepEqual([...titles].sort(), ['🔧 Front Door Maintenance', '🚪 Front Door Notification']);
});
