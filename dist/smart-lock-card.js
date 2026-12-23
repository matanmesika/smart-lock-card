// smart-lock-card.js — the author's smart lock card: the lock itself on the card, its state, who came in, and slide to open.
(() => {
const CARD_VERSION = '1.1.2';
const TAG = 'smart-lock-card';
/** The lock's picture (the user's own product photo): the background taken out, the inside screen left dark so the card
    can show the lock's state on it. Shipped inside the card, nothing is loaded from elsewhere. */
const LOCK_IMG = 'data:image/webp;base64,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';
/** The lock's brand mark (Interlock), shown in the header. */
const LOGO = 'data:image/webp;base64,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';
/* Where things sit on the picture, in % of its width and height. */
const SPOT = { screen: [78.44, 4.92, 15.99, 18.76], keypad: [6.5, 10.5, 17.5, 19], led: [19.3, 3.6] };

const METHOD = { password: 'PIN code', fingerprint: 'Fingerprint', card: 'Card', face: 'Face', temporary: 'Temporary code', app: 'App', remote: 'App', phone_remote: 'App (remote)', key: 'Key' };
const METHOD_ICON = { password: 'mdi:dialpad', fingerprint: 'mdi:fingerprint', card: 'mdi:card-account-details-outline', face: 'mdi:face-recognition', temporary: 'mdi:timer-lock-outline', app: 'mdi:cellphone-key', remote: 'mdi:cellphone-key', phone_remote: 'mdi:cellphone-key', key: 'mdi:key-variant' };
const ALARM = { wrong_password: 'Wrong PIN code', wrong_card: 'Wrong card', wrong_fingerprint: 'Wrong fingerprint', wrong_face: 'Face not recognised', tamper: 'Tamper alarm', hijack: 'Duress alarm', lock_stuck: 'Lock stuck', low_battery: 'Low battery', other: 'Alarm' };
const FRESH = 90e3;      // the keypad stays lit, and the doorbell light blinks, this long after it happened
const ALARM_FOR = 36e5;  // an alarm colours the card for an hour

const esc = (v) => String(v ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

// Update content in place instead of replacing it: a node whose tag is unchanged is kept and only
// its changed attributes and text are written. Replacing a scrolled list (innerHTML) on every new
// value stopped a scroll in progress and could throw it back to the top.
function morphInto(el, html) {
  const tpl = document.createElement('template');
  tpl.innerHTML = html;
  const ours = (parent) => [...parent.childNodes].filter((n) => n.localName !== 'card-mod');
  const isField = (n) => n.localName === 'input' || n.localName === 'select' || n.localName === 'textarea';
  const sync = (have, want) => {
    if (have.nodeType !== want.nodeType || have.localName !== want.localName) { have.replaceWith(want); return; }
    if (have.nodeType !== 1) { if (have.nodeValue !== want.nodeValue) have.nodeValue = want.nodeValue; return; }
    if (isField(have)) { if (have.outerHTML !== want.outerHTML) have.replaceWith(want); return; }
    for (const a of [...have.attributes]) if (!want.hasAttribute(a.name)) have.removeAttribute(a.name);
    for (const a of [...want.attributes]) if (have.getAttribute(a.name) !== a.value) have.setAttribute(a.name, a.value);
    children(have, want);
  };
  const children = (have, want) => {
    const next = ours(want);
    const current = ours(have);
    next.forEach((w, i) => { if (current[i]) sync(current[i], w); else have.append(w); });
    for (const extra of current.slice(next.length)) extra.remove();
  };
  children(el, tpl.content);
}
const methodKey = (m) => String(m ?? '').replace(/^unlock_/, '');
const methodText = (m) => METHOD[methodKey(m)] ?? (methodKey(m).replace(/_/g, ' ').replace(/^\w/, (c) => c.toUpperCase()) || '—');
const methodIcon = (m) => METHOD_ICON[methodKey(m)] ?? 'mdi:key-variant';
/** Who opened: the name the lock gives, or, when it only gives the way it was opened (an app unlock), that way in words. */
const whoText = (who, method) => (!who || who === method || /^unlock_/.test(who) ? methodText(method ?? who) : who);
/** The lock reports local times without a zone. */
const toDate = (t) => { if (!t) return undefined; const d = new Date(/[zZ]|[+-]\d\d:?\d\d$/.test(t) ? t : String(t).replace(' ', 'T')); return Number.isNaN(d.getTime()) ? undefined : d; };
const pad = (n) => String(n).padStart(2, '0');
const hm = (d) => (d ? `${pad(d.getHours())}:${pad(d.getMinutes())}` : '');
const dayOf = (d) => new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime();
/** "Today 19:56", "Yesterday 16:49" or "01/12 19:59". */
const whenText = (t) => {
  const d = toDate(t); if (!d) return '';
  const today = dayOf(new Date());
  if (dayOf(d) === today) return `Today ${hm(d)}`;
  if (dayOf(d) === today - 864e5) return `Yesterday ${hm(d)}`;
  return `${pad(d.getDate())}/${pad(d.getMonth() + 1)} ${hm(d)}`;
};
/** An event entity's state is the time it last fired ("unknown" before the first one). */
const eventTime = (s) => (s && !['unknown', 'unavailable'].includes(s.state) ? s.state : undefined);
const since = (t) => { const d = toDate(t); return d ? Date.now() - d.getTime() : Infinity; };
const initial = (who) => (String(who ?? '').replace(/^(face|left|right)\s+/i, '').trim()[0] ?? '?').toUpperCase();

/* The lock's entities (Tuya Lock Bridge), found on the lock's device by their translation keys. */
const KEYS = { open: ['button', 'open'], lock: ['lock', 'door'], last_unlock: ['sensor', 'last_unlock'], unlock: ['event', 'unlock'], alarm: ['event', 'alarm'], ring: ['event', 'ring'], codes: ['sensor', 'valid_codes'], api: ['sensor', 'api_calls'], battery: ['sensor', 'battery'] };
/** Battery level as a whole percentage, or undefined when the lock doesn't report one. */
const batteryLevel = (s) => { const n = Number(s?.state); return s && !['unknown', 'unavailable', ''].includes(s.state) && Number.isFinite(n) ? Math.round(n) : undefined; };
const BATTERY_LOW = 20;
const batteryIcon = (n) => (n === undefined ? 'mdi:battery-unknown' : n >= 95 ? 'mdi:battery' : n < 10 ? 'mdi:battery-outline' : `mdi:battery-${Math.floor(n / 10) * 10}`);
/* Temporary codes: how long a new one is valid, counted from now. */
const CODE_PRESETS = [['2h', '2 hours'], ['today', 'Today'], ['24h', '24 hours'], ['week', '1 week']];
const localInput = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`;
const presetWindow = (p, now = new Date()) => {
  const start = new Date(now); start.setSeconds(0, 0);
  const end = new Date(start);
  if (p === '2h') end.setHours(end.getHours() + 2);
  else if (p === 'today') end.setHours(23, 59, 0, 0);
  else if (p === 'week') end.setDate(end.getDate() + 7);
  else end.setDate(end.getDate() + 1);
  return [localInput(start), localInput(end)];
};
/** A random PIN for a new code; six digits, which is what most keypads take. */
const randomPin = (len = 6) => { const a = new Uint32Array(len); crypto.getRandomValues(a); return [...a].map((x) => x % 10).join(''); };
const isLockDevice = (hass, id) => Object.values(hass.entities).some((e) => e.device_id === id && e.platform === 'tuya_lock_bridge' && e.translation_key === 'last_unlock');


/* ---------- door notifications automation (made from the card editor) ---------- */
/** What it can tell about: openings (who and how), the doorbell, security alarms and a low battery. */
const NOTIFY_EVENTS = ['unlock', 'ring', 'alarm', 'battery'];
const ALARM_TEXT = { wrong_password: 'Wrong PIN code', wrong_card: 'Unrecognised card', wrong_fingerprint: 'Unrecognised fingerprint', wrong_face: 'Unrecognised face', tamper: 'Tamper attempt', hijack: 'Duress unlock', lock_stuck: 'Lock stuck', other: 'Lock alarm' };
const MARK = 'Made by the Smart Lock card.';
/* Who gets the messages: the targets picked in the card, "All phones" (every phone of the Home Assistant app) or
   "Home Assistant notifications". Nothing picked: the phone of whoever sets up the card, else Home Assistant
   notifications. */
const ALL_PHONES = 'all_phones', HA_NOTIFICATIONS = 'persistent_notification';
const lkObj = (id) => String(id ?? '').split('.')[1] ?? '';
const lkPhones = (hass) => {
  const ents = Object.entries(hass?.entities ?? {}).filter(([id, e]) => id.startsWith('notify.') && e?.platform === 'mobile_app').map(([id]) => id);
  return ents.length ? ents : Object.keys(hass?.services?.notify ?? {}).filter((x) => x.startsWith('mobile_app_')).map((x) => `notify.${x}`);
};
/** The phone of whoever sets up the card, through their person: a tracker on the same device, a phone with the same
    name as a tracker, or the one phone named after them. */
function myPhone(hass) {
  const me = hass?.user?.id; if (!me) return undefined;
  const person = Object.entries(hass.states ?? {}).find(([id, st]) => id.startsWith('person.') && st?.attributes?.user_id === me)?.[1];
  const phones = Object.entries(hass.entities ?? {}).filter(([id, e]) => id.startsWith('notify.') && e?.platform === 'mobile_app');
  const trackers = [].concat(person?.attributes?.device_trackers ?? []);
  for (const tr of trackers) { const dev = hass.entities?.[tr]?.device_id; const n = dev && phones.find(([, e]) => e?.device_id === dev); if (n) return n[0]; }
  for (const tr of trackers) { const n = phones.find(([id]) => lkObj(id) === lkObj(tr)); if (n) return n[0]; }
  const first = String(person?.attributes?.friendly_name ?? hass.user?.name ?? '').trim().split(/\s+/)[0]?.toLowerCase();
  const named = first ? phones.filter(([, e]) => String(hass.devices?.[e?.device_id]?.name_by_user || hass.devices?.[e?.device_id]?.name || '').toLowerCase().startsWith(first)) : [];
  return named.length === 1 ? named[0][0] : undefined;
}
/** The picked targets with "All phones" spelled out; nothing picked: your phone, else Home Assistant notifications. */
function alertTargets(hass, list) {
  const out = [];
  for (const t of [].concat(list ?? []).filter(Boolean)) (t === ALL_PHONES ? lkPhones(hass) : [t]).forEach((x) => { if (!out.includes(x)) out.push(x); });
  if (out.length) return out;
  const p = myPhone(hass); return p ? [p] : [HA_NOTIFICATIONS];
}
/** Where notifications can go: All phones, Home Assistant notifications, the notify entities and services. */
const notifyTargets = (hass) => [
  { value: ALL_PHONES, label: 'All phones (Home Assistant app)' },
  { value: HA_NOTIFICATIONS, label: 'Home Assistant notifications' },
  ...Object.keys(hass?.states ?? {}).filter((id) => id.startsWith('notify.')).map((id) => ({ value: id, label: hass.states[id].attributes.friendly_name || id })),
  ...Object.keys(hass?.services?.notify ?? {}).filter((x) => !['send_message', 'persistent_notification', 'notify'].includes(x)).map((x) => ({ value: `notify.${x}`, label: `notify.${x}` })),
];
/* Message format: the title is "<icon> <name> - Notification" (or "… - Maintenance"); the details line shows the values
   only. A label stays where two values of the same kind sit side by side (two times, two percentages, two temperatures,
   two amounts of litres), or where the value alone says nothing (Password, Cycles, Credentials, Vehicle data, Video). */
const NOTE_KEEP = new Set(['Password', 'Cycles', 'Credentials', 'Vehicle data', 'Video']);
const NOTE_KIND = { time: ['Time', 'שעה', 'Starts', 'Ends', 'Date', 'Time range', 'Work hours', 'כניסת שבת', 'צאת שבת', 'כניסת חג', 'צאת חג', 'תחילת הצום', 'סיום', 'זמן כניסה', 'הדלקת נרות', 'שעת סיום', 'הדלקה בשקיעה', 'Since', 'Until', 'ניתן קודם', 'Scheduled time'], rooms: ['Rooms', 'Skipped'], dur: ['Runtime', 'Duration', 'Remaining', 'Timer'] };
const noteKind = (label, value) => {
  if (/'%'|~ ?'%'|\}\}%|\d%/.test(value)) return 'percent';
  if (/°/.test(value)) return 'temp';
  if (/(\}\}|\d) L\b/.test(value)) return 'liters';
  if (/%H:%M|strftime\(|timestamp_custom/.test(value)) return 'time';
  for (const [k, list] of Object.entries(NOTE_KIND)) if (list.includes(label)) return k;
  return `own:${label}`;
};
const noteSplit = (s) => {
  const out = []; let cur = '', i = 0, depth = 0;
  while (i < s.length) {
    const two = s.slice(i, i + 2);
    if (two === '{{' || two === '{%') { depth++; cur += two; i += 2; continue; }
    if ((two === '}}' || two === '%}') && depth > 0) { depth--; cur += two; i += 2; continue; }
    if (depth === 0 && s.slice(i, i + 3) === ' · ') { out.push(cur); cur = ''; i += 3; continue; }
    cur += s[i]; i++;
  }
  out.push(cur); return out;
};
const NOTE_LABEL = /^((?:\s*\{%-?[^%]*-?%\})*\s*)([A-Za-z][A-Za-z ]{0,18}[A-Za-z]|[A-Za-z]|[\u0590-\u05FF][\u0590-\u05FF ]{0,18}[\u0590-\u05FF]):\s+([\s\S]+)$/;
const noteEsc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const plainMessage = (text) => {
  const lines = String(text).split('\n'); if (lines.length < 2) return text;
  const segs = lines.map((l, i) => (i === 0 ? null : noteSplit(l)));
  const counts = {};
  segs.forEach((ss) => ss && ss.forEach((sg) => { const m = sg.match(NOTE_LABEL); if (m) { const k = noteKind(m[2].trim(), m[3]); counts[k] = (counts[k] || 0) + 1; } }));
  return lines.map((l, i) => (i === 0 ? l : segs[i].map((sg) => {
    const m = sg.match(NOTE_LABEL); if (!m) return sg;
    const label = m[2].trim();
    if (NOTE_KEEP.has(label) || counts[noteKind(label, m[3])] >= 2) return sg;
    return m[1] + m[3].replace(new RegExp(`%\\}${noteEsc(label)}: `, 'g'), '%}');
  }).join(' · '))).join('\n');
};
const noteTitle = (t) => (/Maintenance|Notification|תחזוקה|התראה/.test(String(t)) ? t : `${t} - Notification`);

/** Builds "<name> - Notifications". Every message has a title ("🚪 <name>"), one sentence about what happened, and its
    details on one line ("By: … · Method: … · Time: …"), so it fits a phone notification. An opening by someone the lock
    does not know (or with a temporary code), the doorbell and alarms are "important": they go through the clip script
    when one is set (it gets the text as `body` and sends it with a video), else they carry a camera snapshot when a
    camera is set. A low battery goes to the maintenance targets as "🔧 <name> - Maintenance".
    opts: notify [], maintenance [] (both already worked out), events, camera, clip_script, url. */
const buildNotifyAutomation = (map, opts = {}, name = 'Front Door', isEntity = () => false) => {
  const targets = [].concat(opts.notify ?? []).filter(Boolean);
  const maint = [].concat(opts.maintenance ?? []).filter(Boolean);
  const events = (opts.events?.length ? opts.events : NOTIFY_EVENTS).filter((e) => NOTIFY_EVENTS.includes(e));
  const tag = `lock_${lkObj(map.lock ?? map.unlock)}`;
  // Messages are grouped by the door's name; no tag, so a new message never replaces an older one.
  const group = String(name).toLowerCase().normalize('NFKD').replace(/[^a-z0-9]+/g, '_').replace(/^_|_$/g, '') || tag;
  const extra = (important) => ({ group, ...(opts.url ? { url: opts.url, clickAction: opts.url } : {}), ...(important && opts.camera && !opts.clip_script ? { image: `/api/camera_proxy/${opts.camera}`, entity_id: opts.camera } : {}), ...(important ? { push: { 'interruption-level': 'time-sensitive' } } : {}) });
  const send = (list, heading, sentence, details, important = false) => list.map((t) => {
    const title = noteTitle(heading), message = plainMessage(`${sentence}\n${details}`);
    if (t === HA_NOTIFICATIONS) return { action: 'persistent_notification.create', data: { title, message, notification_id: tag }, continue_on_error: true };
    return isEntity(t)
      ? { action: 'notify.send_message', target: { entity_id: t }, data: { title, message }, continue_on_error: true }
      : { action: t, data: { title, message, data: extra(important) }, continue_on_error: true };
  });
  const title = `🚪 ${name}`, maintTitle = `🔧 ${name} - Maintenance`, time = "Time: {{ now().strftime('%H:%M') }}";
  // Important ones go through the clip script when there is one: it sends the text with a video.
  const important = (sentence, details) => (opts.clip_script
    ? [{ action: opts.clip_script, data: { body: `${name}\n${sentence}\n${details}` }, continue_on_error: true }]
    : send(targets, title, sentence, details, true));
  const triggers = [];
  if (events.includes('unlock') && map.unlock) triggers.push({ trigger: 'state', entity_id: map.unlock, not_from: ['unavailable', 'unknown'], id: 'unlock' });
  if (events.includes('ring') && map.ring) triggers.push({ trigger: 'state', entity_id: map.ring, not_from: ['unavailable'], id: 'ring' });
  if ((events.includes('alarm') || events.includes('battery')) && map.alarm) triggers.push({ trigger: 'state', entity_id: map.alarm, not_from: ['unavailable'], id: 'alarm' });
  const choose = [];
  if (triggers.some((t) => t.id === 'unlock')) {
    choose.push({ conditions: [{ condition: 'trigger', id: 'unlock' }, { condition: 'template', value_template: '{{ not known }}' }],
      sequence: important(`${name} was opened by someone the lock does not know.`, "Method: {{ method_name }}{% if who %} · User: {{ who }}{% endif %} · " + time) });
    choose.push({ conditions: [{ condition: 'trigger', id: 'unlock' }], sequence: send(targets, title, `${name} was opened.`, 'By: {{ who }} · Method: {{ method_name }} · ' + time) });
  }
  if (triggers.some((t) => t.id === 'ring')) choose.push({ conditions: [{ condition: 'trigger', id: 'ring' }], sequence: important(`Someone is at the ${name.toLowerCase()}.`, time) });
  if (events.includes('battery') && map.alarm) choose.push({ conditions: [{ condition: 'trigger', id: 'alarm' }, { condition: 'template', value_template: "{{ kind == 'low_battery' }}" }], sequence: send(maint, maintTitle, 'The lock battery is low. Replace the batteries soon.', time) });
  if (events.includes('alarm') && map.alarm) choose.push({ conditions: [{ condition: 'trigger', id: 'alarm' }, { condition: 'template', value_template: "{{ kind != 'low_battery' }}" }], sequence: important('{{ alarm_name }} at the lock.', time) });
  return {
    alias: `${name} - Notifications`,
    description: `Tells ${targets.join(', ') || 'nobody yet'} about ${events.join(', ')} at ${map.lock ?? map.unlock}: who opened it and how, with ${opts.clip_script ? `a video (${opts.clip_script})` : opts.camera ? `a snapshot (${opts.camera})` : 'a message'} for unknown openings, the doorbell and alarms; a low battery goes to ${maint.join(', ') || 'nobody yet'}. ${MARK}`,
    mode: 'queued',
    max: 5,
    triggers,
    conditions: [{ condition: 'template', value_template: "{{ trigger.to_state is not none and trigger.to_state.state not in ['unavailable', 'unknown'] }}" }],
    actions: [
      { variables: {
        method: "{{ trigger.to_state.attributes.get('method', '') | replace('unlock_', '') }}",
        who: "{% set w = trigger.to_state.attributes.get('who', '') %}{{ w if w and w != '?' and not w.startswith('unlock_') else '' }}",
        kind: "{{ trigger.to_state.attributes.get('event_type', '') }}",
        known: "{{ who != '' and who != method and method != 'temporary' }}",
        method_name: `{{ ${JSON.stringify(METHOD)}.get(method, method | replace('_', ' ') | capitalize) }}`,
        alarm_name: `{{ ${JSON.stringify(ALARM_TEXT)}.get(kind, 'Lock alarm') }}`,
      } },
      { choose },
    ],
  };
};

const STYLE = `
  /* Colours, surfaces, corners and font come from the HA theme. The card's colour follows the lock: the theme's success
     colour while the door is closed, its warning colour while it is open and its error colour after an alarm
     (or one colour set with --lock-accent). */
  :host { --rp-accent: var(--lock-accent, var(--lk-tone, var(--success-color, #4caf50))); --lk-text: var(--primary-text-color); --lk-muted: var(--secondary-text-color); --lk-fill: color-mix(in srgb, var(--primary-text-color) 6%, transparent); --lk-line: var(--ha-card-border-color, var(--divider-color)); --lk-r: calc(var(--ha-card-border-radius, 18px) - 6px); }
  ha-card { position: relative; overflow: hidden; padding: 14px 16px 16px; display: flex; flex-direction: column; gap: 14px; font-family: var(--ha-font-family-body, inherit); container-type: inline-size; }
  /* Header: like the other cards. */
  .head { display: flex; align-items: center; gap: 12px; min-width: 0; }
  .head .badge { flex: none; width: 40px; height: 40px; border-radius: var(--card-badge-radius, 10px); display: grid; place-items: center; background: var(--rp-accent); color: var(--text-primary-color, #fff); box-shadow: 0 2px 10px color-mix(in srgb, var(--rp-accent) 45%, transparent); transition: background .4s; }
  .head .badge.logo { background: #fff; box-shadow: 0 2px 10px rgba(0,0,0,.25); }
  .head .badge img { width: 70%; height: 70%; object-fit: contain; display: block; }
  .ttl { flex: 1; min-width: 0; display: flex; flex-direction: column; }
  .ttl b { font-size: var(--card-title-size, 1.1rem); font-weight: var(--card-title-weight, 500); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  .ttl small { font-size: var(--card-sub-size, .85rem); color: var(--lk-muted); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  .ttl small.off { color: var(--warning-color); }
  /* Each part of the line under the name opens what it shows, like on the other cards. */
  .lnk { cursor: pointer; border-radius: 6px; padding: 0 2px; transition: background-color .15s; }
  .lnk:hover { background: color-mix(in srgb, var(--rp-accent) 16%, transparent); }
  .lnk.low { color: var(--warning-color); }
  .icon-btn { flex: none; width: 36px; height: 36px; border: 0; border-radius: 50%; display: grid; place-items: center; background: var(--lk-fill); color: var(--lk-text); cursor: pointer; }
  .icon-btn ha-icon { --mdc-icon-size: 20px; }
  .head .icon-btn + .icon-btn { margin-inline-start: -6px; }

  /* The stage: the lock on the left, its state beside it. */
  .stage { display: grid; grid-template-columns: minmax(0, 46fr) minmax(0, 54fr); gap: 14px; align-items: stretch; }
  .pic { --h: 236px; position: relative; height: var(--h); display: grid; place-items: center; border-radius: var(--lk-r); cursor: pointer; isolation: isolate; }
  .frame { position: relative; height: var(--h); max-width: 100%; aspect-ratio: 320 / 507; }
  .frame img { display: block; width: 100%; height: 100%; filter: drop-shadow(0 10px 18px rgba(0,0,0,.45)); user-select: none; -webkit-user-drag: none; }
  /* The lock's inside screen shows the door. */
  .scr { position: absolute; left: ${SPOT.screen[0]}%; top: ${SPOT.screen[1]}%; width: ${SPOT.screen[2]}%; height: ${SPOT.screen[3]}%; border-radius: 3px; display: grid; place-items: center; align-content: center; gap: 2px; background: radial-gradient(circle at 50% 40%, color-mix(in srgb, var(--rp-accent) 40%, transparent), transparent 75%); color: var(--rp-accent); transition: background .4s, color .4s; }
  .scr ha-icon { --mdc-icon-size: 15px; }
  .scr span { font-size: 6.5px; font-weight: 700; letter-spacing: .02em; line-height: 1; color: color-mix(in srgb, var(--rp-accent) 70%, #fff); }
  /* The keypad lights up for a while after the door was unlocked; the light by the camera blinks after the doorbell. */
  .keys { position: absolute; left: ${SPOT.keypad[0]}%; top: ${SPOT.keypad[1]}%; width: ${SPOT.keypad[2]}%; height: ${SPOT.keypad[3]}%; border-radius: 4px; background: radial-gradient(closest-side, color-mix(in srgb, var(--rp-accent) 55%, transparent), transparent); mix-blend-mode: screen; opacity: 0; transition: opacity .5s; pointer-events: none; }
  .keys.on { opacity: 1; }
  .led { position: absolute; left: ${SPOT.led[0]}%; top: ${SPOT.led[1]}%; width: 6px; height: 6px; margin: -3px; border-radius: 50%; background: var(--rp-accent); box-shadow: 0 0 8px 2px var(--rp-accent); opacity: 0; pointer-events: none; }
  .led.on { opacity: 1; animation: lk-blink 1.1s ease-in-out infinite; }
  .led.alarm { background: var(--error-color, #e5484d); box-shadow: 0 0 8px 2px var(--error-color, #e5484d); }
  @keyframes lk-blink { 50% { opacity: .25; } }

  .info { display: flex; flex-direction: column; gap: 10px; min-width: 0; justify-content: space-between; }
  .state { display: flex; flex-direction: column; gap: 2px; padding: 6px 8px; margin: -2px -4px; border-radius: var(--lk-r); cursor: pointer; transition: background-color .4s; }
  /* An alert tints the whole tile in its colour (16%), like the alerts on the other cards. */
  .state.warn, .state.alarm { background-image: linear-gradient(color-mix(in srgb, var(--rp-accent) 16%, transparent), color-mix(in srgb, var(--rp-accent) 16%, transparent)); }
  .state .k { font-size: 12px; font-weight: 600; letter-spacing: .08em; text-transform: uppercase; color: var(--lk-muted); }
  .state .v { display: flex; align-items: center; gap: 8px; min-width: 0; }
  .state .v ha-icon { flex: none; --mdc-icon-size: 28px; color: var(--rp-accent); }
  .state .v b { font-size: 28px; font-weight: 700; line-height: 1.1; color: var(--rp-accent); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; transition: color .4s; }
  .state small { font-size: 12px; color: var(--lk-muted); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  .who { display: flex; align-items: center; gap: 10px; min-width: 0; padding: 8px 10px; border-radius: var(--lk-r); background: var(--lk-fill); cursor: pointer; }
  .who .av { flex: none; position: relative; width: 36px; height: 36px; border-radius: 50%; display: grid; place-items: center; font-weight: 700; font-size: 15px; background: color-mix(in srgb, var(--rp-accent) 22%, transparent); color: var(--rp-accent); }
  .who .av ha-icon { position: absolute; right: -4px; bottom: -4px; --mdc-icon-size: 14px; padding: 2px; border-radius: 50%; background: var(--card-background-color, var(--ha-card-background, #1e1e1e)); color: var(--lk-text); }
  .who > span:last-child { display: flex; flex-direction: column; min-width: 0; }
  .who b { font-size: 14px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  .who small { font-size: 12px; color: var(--lk-muted); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }

  /* Slide to open: an outline in the card's colour. The knob follows the finger; let go before the end and it slides
     back, at the end it opens the door and stays there (spinning, then a tick) until the door has been opened. */
  .slide { --p: 0; position: relative; box-sizing: border-box; height: 46px; border-radius: 999px; border: 1.5px solid color-mix(in srgb, var(--rp-accent) 55%, transparent); background: color-mix(in srgb, var(--rp-accent) 8%, transparent); overflow: hidden; touch-action: pan-y; user-select: none; -webkit-user-select: none; transition: background .3s, border-color .3s; }
  /* The fill and the knob share one centre line, so the knob sits in the middle of its halo at any track height. */
  .slide .fill { position: absolute; left: 0; top: calc(50% - 21.5px); height: 43px; width: calc(var(--p) * (100% - 43px) + 43px); border-radius: 999px; background: color-mix(in srgb, var(--rp-accent) 24%, transparent); }
  .slide .txt { position: absolute; inset: 0; display: grid; place-items: center; padding: 0 12px 0 46px; font-size: 13px; font-weight: 600; color: color-mix(in srgb, var(--rp-accent) 65%, var(--lk-text)); opacity: calc(1 - var(--p) * 1.6); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; pointer-events: none; }
  .slide .knob { position: absolute; top: calc(50% - 18.5px); left: calc(3px + var(--p) * (100% - 43px)); width: 37px; height: 37px; padding: 0; border: 0; border-radius: 50%; display: grid; place-items: center; background: var(--rp-accent); color: var(--text-primary-color, #fff); cursor: grab; touch-action: none; box-shadow: 0 2px 8px color-mix(in srgb, var(--rp-accent) 45%, transparent); }
  .slide .knob ha-icon { --mdc-icon-size: 20px; }
  /* Moving on its own (back to the start, or to the end from the keyboard) it glides; under the finger it doesn't. */
  .slide:not(.drag) .knob { transition: left .28s ease, box-shadow .2s ease; }
  .slide:not(.drag) .fill { transition: width .28s ease; }
  .slide.drag .knob { cursor: grabbing; }
  .slide.armed { border-color: var(--rp-accent); }
  .slide.busy, .slide.done { background: var(--rp-accent); border-color: var(--rp-accent); }
  .slide.busy .txt, .slide.done .txt { opacity: 1; padding: 0 46px 0 12px; color: var(--text-primary-color, #fff); }
  .slide.busy .knob, .slide.done .knob { background: var(--text-primary-color, #fff); color: var(--rp-accent); box-shadow: none; cursor: default; }
  .slide.busy .knob ha-icon { animation: lk-spin 1s linear infinite; }
  .slide.busy .fill, .slide.done .fill { opacity: 0; }
  @keyframes lk-spin { to { transform: rotate(360deg); } }
  .slide.off { opacity: .5; pointer-events: none; }

  /* Doorbell, alarm and door alerts. */
  .row3 { display: grid; grid-template-columns: repeat(6, minmax(0, 1fr)); gap: 8px; }
  .row3 > .tile { grid-column: span var(--span, 2); }
  .tile { position: relative; display: flex; flex-direction: column; gap: 4px; min-width: 0; padding: 10px; border-radius: var(--lk-r); background: var(--lk-fill); cursor: pointer; }
  .tile .top { display: flex; align-items: center; justify-content: space-between; gap: 6px; }
  .tile ha-icon { --mdc-icon-size: 20px; color: var(--lk-muted); }
  .tile b { font-size: 13px; font-weight: 600; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  .tile small { font-size: 11.5px; color: var(--lk-muted); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  /* Alerts look the same as on the other cards: the whole tile in a light tint of the alert colour. */
  .tile.danger { background-image: linear-gradient(color-mix(in srgb, var(--error-color, #e5484d) 16%, transparent), color-mix(in srgb, var(--error-color, #e5484d) 16%, transparent)); }
  .tile.danger ha-icon, .tile.danger small { color: var(--error-color, #e5484d); }
  .tile.hot ha-icon { color: var(--rp-accent); }
  .tile[hidden] { display: none; }
  .sw { flex: none; position: relative; width: 34px; height: 20px; border: 0; border-radius: 999px; background: var(--lk-fill); outline: 1px solid var(--lk-line); cursor: pointer; padding: 0; }
  .sw::after { content: ''; position: absolute; top: 3px; left: 3px; width: 14px; height: 14px; border-radius: 50%; background: var(--lk-muted); transition: left .2s, background .2s; }
  .sw[aria-pressed="true"] { background: color-mix(in srgb, var(--rp-accent) 45%, transparent); outline-color: transparent; }
  .sw[aria-pressed="true"]::after { left: 17px; background: var(--rp-accent); }

  /* Pop-ups like the router and access point cards: centred on the card, as tall as what they hold (at most the card),
     with a Back button; the page keeps scrolling behind them. */
  .pop { position: absolute; inset: auto 12px; top: 50%; max-height: calc(100% - 24px); box-sizing: border-box; transform: translateY(-50%); z-index: 3; display: flex; flex-direction: column; gap: 10px; padding: 12px; border: var(--ha-card-border-width, 1px) solid var(--lk-line); border-radius: var(--lk-r); background: var(--card-popup-background, color-mix(in srgb, var(--ha-card-background, var(--card-background-color, #1c1c1c)) 90%, transparent)); -webkit-backdrop-filter: var(--card-popup-backdrop-filter, blur(10px)); backdrop-filter: var(--card-popup-backdrop-filter, blur(10px)); box-shadow: 0 14px 40px rgba(0,0,0,.45); animation: lk-in .22s ease-out; interpolate-size: allow-keywords; transition: height .25s ease, max-height .25s ease; }
  .pop[hidden] { display: none; }
  @keyframes lk-in { from { opacity: 0; } to { opacity: 1; } } /* a fade only: nothing grows or moves after it appears */
  /* Every pop-up sits in the middle of the card, each at its own size, and keeps one size while it is open: New code is just big enough to
     show its whole form without scrolling; the lists (Settings, Recent unlocks, Temporary codes) have one fixed size and
     scroll inside only when they are longer. Never bigger than the card. */
  .pop:is([data-pop="settings"], [data-pop="history"], [data-pop="codes"]) { height: min(calc(100% - 24px), 380px); }
  .pop:is([data-pop="settings"], [data-pop="history"], [data-pop="codes"]) .list { flex: 1 1 auto; }
  .pop-head { display: flex; align-items: center; gap: 10px; }
  .pop-head b { font-size: 15px; }
  .back { display: inline-flex; align-items: center; gap: 2px; min-height: 34px; margin-inline-start: -6px; padding: 4px 12px 4px 4px; border: 0; border-radius: 999px; color: color-mix(in srgb, var(--rp-accent) 55%, var(--primary-text-color)); background: color-mix(in srgb, var(--rp-accent) 13%, transparent); font: inherit; font-weight: 600; cursor: pointer; }
  .back:hover { background: color-mix(in srgb, var(--rp-accent) 22%, transparent); }
  .back ha-icon { --mdc-icon-size: 22px; }
  .list { flex: 0 1 auto; min-height: 0; overflow-y: auto; overscroll-behavior: auto; display: grid; grid-auto-rows: min-content; gap: 6px; padding: 6px; margin: -6px; }
  .line { display: flex; align-items: center; gap: 10px; min-width: 0; padding: 8px 10px; border-radius: var(--lk-r); background: var(--lk-fill); cursor: pointer; }
  .line ha-icon { flex: none; --mdc-icon-size: 20px; color: var(--lk-muted); }
  .line > span { flex: 1; display: flex; flex-direction: column; min-width: 0; }
  .line b { font-size: 13.5px; font-weight: 600; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  .line small { font-size: 12px; color: var(--lk-muted); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  .line.warn small { color: var(--warning-color); }
  .grp { margin: 4px 2px -2px; font-size: 11px; font-weight: 700; letter-spacing: .06em; text-transform: uppercase; color: var(--lk-muted); }
  .msg { padding: 10px 12px; border-radius: var(--lk-r); font-size: 13px; background: color-mix(in srgb, var(--error-color, #e5484d) 12%, transparent); color: var(--error-color, #e5484d); }
  .msg[hidden] { display: none; }
  .line.plain { cursor: default; }
  .line > span.meth { display: flex; flex-direction: row; gap: 4px; flex: none; }
  .line .meth ha-icon { --mdc-icon-size: 16px; color: var(--lk-muted); }
  .line .go { flex: none; border: 0; border-radius: 999px; padding: 5px 12px; font: inherit; font-size: 12px; font-weight: 600; cursor: pointer; background: color-mix(in srgb, var(--rp-accent) 13%, transparent); color: color-mix(in srgb, var(--rp-accent) 60%, var(--lk-text)); }
  .empty { padding: 18px 6px; text-align: center; color: var(--lk-muted); font-size: 13px; }
  /* New temporary code. */
  .form { display: grid; gap: 10px; padding: 2px; }
  .form label { display: grid; gap: 4px; font-size: 12px; font-weight: 600; color: var(--lk-muted); }
  .form input[type="text"], .form input[type="datetime-local"] { box-sizing: border-box; width: 100%; min-height: 38px; padding: 6px 10px; border: 1px solid var(--lk-line); border-radius: calc(var(--lk-r) - 2px); background: var(--lk-fill); color: var(--lk-text); font: inherit; font-size: 14px; color-scheme: light dark; }
  .form input:focus { outline: 2px solid color-mix(in srgb, var(--rp-accent) 60%, transparent); outline-offset: 0; }
  .form input[name="pin"] { letter-spacing: .18em; font-variant-numeric: tabular-nums; }
  .pinrow { display: flex; gap: 8px; align-items: center; }
  .pinrow input { flex: 1; min-width: 0; }
  .form .go, .line .go { flex: none; border: 0; border-radius: 999px; padding: 5px 12px; font: inherit; font-size: 12px; font-weight: 600; cursor: pointer; background: color-mix(in srgb, var(--rp-accent) 13%, transparent); color: color-mix(in srgb, var(--rp-accent) 60%, var(--lk-text)); }
  .go[disabled], .cta[disabled] { opacity: .6; cursor: default; }
  .presets { display: flex; flex-wrap: wrap; gap: 6px; }
  .chip { border: 1px solid var(--lk-line); border-radius: 999px; padding: 5px 12px; background: transparent; color: var(--lk-text); font: inherit; font-size: 12.5px; cursor: pointer; }
  .chip.on { border-color: transparent; background: color-mix(in srgb, var(--rp-accent) 22%, transparent); color: color-mix(in srgb, var(--rp-accent) 55%, var(--lk-text)); font-weight: 600; }
  .form label.chk { display: flex; align-items: center; gap: 8px; font-weight: 500; color: var(--lk-text); font-size: 13px; cursor: pointer; }
  .form label.chk input { width: 18px; height: 18px; margin: 0; accent-color: var(--rp-accent); }
  .cta { min-height: 40px; border: 0; border-radius: 999px; background: var(--rp-accent); color: var(--text-primary-color, #fff); font: inherit; font-weight: 600; font-size: 14px; cursor: pointer; }
  .note { padding: 8px 10px; border-radius: var(--lk-r); font-size: 13px; }
  .note.ok { background: color-mix(in srgb, var(--success-color, #4caf50) 14%, transparent); }
  .note.err { background: color-mix(in srgb, var(--error-color, #e5484d) 12%, transparent); color: var(--error-color, #e5484d); }

  /* A narrow card: the lock above, its state below. */
  @container (max-width: 300px) {
    .stage { grid-template-columns: 1fr; }
    .pic { --h: 200px; }
    .row3 > .tile { grid-column: span 3; }
  }
  :where(button, [role="button"], input, a[href]):focus-visible { outline-color: var(--rp-accent) !important; }
  @media (prefers-reduced-motion: reduce) { .led.on, .pop { animation: none; } }
`;

class SmartLockCard extends HTMLElement {
  static getConfigElement() { return document.createElement(`${TAG}-editor`); }
  static getStubConfig() { return {}; }

  setConfig(config) {
    if (!config) throw new Error('Invalid configuration');
    this._config = { ...config };
    this._map = undefined;
    if (this._hass) this._render();
  }

  set hass(hass) {
    this._hass = hass;
    if (!this.shadowRoot) this._build();
    this._find();
    // Home Assistant hands every card a new hass on each state change in the house (several times a second);
    // draw again only when one of the lock's own entities, the language or the theme changed.
    const sig = [...Object.values(this._map ?? {}).map((id) => hass.states[id]), this._dev, hass.locale?.language, hass.themes?.darkMode];
    const same = this._sig?.length === sig.length && sig.every((v, i) => v === this._sig[i]);
    this._sig = sig;
    if (same) return;
    this._render();
  }

  getCardSize() { return 7; }
  getGridOptions() { return { columns: 12, min_columns: 6, rows: 'auto' }; }

  connectedCallback() {
    // Times shown as "Today 07:44" and the lights that follow the last events change by the clock too.
    this._tick = setInterval(() => this._hass && !document.hidden && this._render(), 15000);
  }
  disconnectedCallback() { clearInterval(this._tick); }

  /** The lock's device and its entities: the one set in the card, or the first lock of the integration. */
  _find() {
    const hass = this._hass, cfg = this._config ?? {};
    const sig = `${cfg.device_id ?? ''}|${Object.keys(hass.entities ?? {}).length}`;
    if (this._map && this._sig === sig) return;
    this._sig = sig;
    const devId = cfg.device_id && hass.devices?.[cfg.device_id] ? cfg.device_id : Object.keys(hass.devices ?? {}).find((id) => isLockDevice(hass, id));
    this._dev = devId ? hass.devices[devId] : undefined;
    const map = {};
    if (devId) {
      for (const e of Object.values(hass.entities)) {
        if (e.device_id !== devId || e.platform !== 'tuya_lock_bridge') continue;
        for (const [role, [domain, key]] of Object.entries(KEYS)) if (e.translation_key === key && e.entity_id.startsWith(`${domain}.`)) map[role] = e.entity_id;
        // The battery sensor is named by its device class rather than a translation key.
        if (!map.battery && e.entity_id.startsWith('sensor.') && hass.states[e.entity_id]?.attributes?.device_class === 'battery') map.battery = e.entity_id;
      }
    }
    Object.assign(map, cfg.entities ?? {});
    this._map = map;
  }

  _s(role) { const id = this._map?.[role]; return id ? this._hass.states[id] : undefined; }
  _more(entityId) {
    if (!entityId) return;
    this.dispatchEvent(new CustomEvent('hass-more-info', { detail: { entityId }, bubbles: true, composed: true }));
  }

  _build() {
    const root = this.attachShadow({ mode: 'open' });
    root.innerHTML = `<style>${STYLE}</style>
      <ha-card>
        <div class="head">
          <div class="badge logo" role="button" tabindex="0" title="Open the device"><img src="${LOGO}" alt="Interlock"></div>
          <div class="ttl"><b class="title"></b><small class="sub"></small></div>
          <button type="button" class="icon-btn" data-pop="history" aria-label="Unlock history" title="Unlock history"><ha-icon icon="mdi:history"></ha-icon></button>
          <button type="button" class="icon-btn" data-pop="settings" aria-label="Settings" title="Settings"><ha-icon icon="mdi:cog-outline"></ha-icon></button>
        </div>
        <div class="msg" hidden></div>
        <div class="stage">
          <div class="pic" role="button" tabindex="0" title="Open the lock">
            <div class="frame">
              <img src="${LOCK_IMG}" alt="Smart lock" draggable="false">
              <div class="keys"></div><div class="led"></div>
              <div class="scr"><ha-icon></ha-icon><span></span></div>
            </div>
          </div>
          <div class="info">
            <div class="state" role="button" tabindex="0"><span class="k">Door</span><span class="v"><ha-icon></ha-icon><b></b></span><small></small></div>
            <div class="who" role="button" tabindex="0"><span class="av"><span class="ini"></span><ha-icon></ha-icon></span><span><b></b><small></small></span></div>
            <div class="slide" aria-label="Slide to open the door">
              <div class="fill"></div><span class="txt"></span>
              <button type="button" class="knob" aria-label="Open the door: slide, or press Enter twice"><ha-icon icon="mdi:chevron-double-right"></ha-icon></button>
            </div>
          </div>
        </div>
        <div class="row3">
          <div class="tile" data-role="ring" role="button" tabindex="0"><div class="top"><ha-icon icon="mdi:bell-ring-outline"></ha-icon></div><b>Doorbell</b><small></small></div>
          <div class="tile" data-role="alarm" role="button" tabindex="0"><div class="top"><ha-icon></ha-icon></div><b>Alarm</b><small></small></div>
          <div class="tile" data-role="alerts" role="button" tabindex="0"><div class="top"><ha-icon icon="mdi:bell-badge-outline"></ha-icon><button type="button" class="sw" aria-label="Door alerts"></button></div><b>Alerts</b><small></small></div>
          <div class="tile" data-act="codes" role="button" tabindex="0" hidden><div class="top"><ha-icon icon="mdi:form-textbox-password"></ha-icon></div><b>Codes</b><small></small></div>
          <div class="tile" data-act="newcode" role="button" tabindex="0" hidden><div class="top"><ha-icon icon="mdi:plus-circle-outline"></ha-icon></div><b>New code</b><small>One-time or timed</small></div>
        </div>
        <div class="pop" hidden></div>
      </ha-card>`;
    const $ = (q) => root.querySelector(q);
    const key = (el, fn) => el.addEventListener('keydown', (ev) => { if ((ev.key === 'Enter' || ev.key === ' ') && ev.target === el) { ev.preventDefault(); fn(ev); } });
    const sub = $('.sub');
    sub.addEventListener('click', (ev) => this._more(ev.target.closest('[data-entity]')?.dataset.entity));
    sub.addEventListener('keydown', (ev) => { const el = ev.target.closest?.('[data-entity]'); if (el && (ev.key === 'Enter' || ev.key === ' ')) { ev.preventDefault(); this._more(el.dataset.entity); } });
    const pic = $('.pic'), state = $('.state'), who = $('.who');
    const openLock = () => this._more(this._map.lock ?? this._map.door);
    pic.addEventListener('click', openLock); key(pic, openLock);
    const openDoor = () => this._more(this._map.door ?? this._map.lock);
    state.addEventListener('click', openDoor); key(state, openDoor);
    const openWho = () => this._more(this._map.last_unlock);
    who.addEventListener('click', openWho); key(who, openWho);
    root.querySelectorAll('.tile').forEach((t) => {
      const go = (ev) => {
        if (ev.target.closest('.sw')) return this._toggleAlerts();
        // Codes and New code open their window on the card; the other tiles open their entity.
        const act = t.dataset.act;
        if (act) { this._pop = act; this._popFrom = null; return act === 'newcode' ? this._openCodeForm() : this._renderPop(); }
        this._more(this._map[t.dataset.role]);
      };
      t.addEventListener('click', go); key(t, go);
    });
    root.querySelectorAll('[data-pop]').forEach((b) => b.addEventListener('click', () => { this._pop = b.dataset.pop; this._popFrom = null; this._renderPop(); }));
    // While a pop-up is open, a tap anywhere else on the card closes it (and does nothing else).
    root.addEventListener('click', (ev) => {
      if (!this._pop) return;
      if (!ev.composedPath().includes($('.pop'))) { ev.stopPropagation(); ev.preventDefault(); this._pop = null; this._popFrom = null; this._renderPop(); }
    }, true);
    $('.pop').addEventListener('click', (ev) => {
      if (ev.target.closest('[data-back]')) { this._pop = this._popFrom ?? null; this._popFrom = null; return this._renderPop(); }
      const go = ev.target.closest('[data-goto]')?.dataset.goto;
      if (go) { this._popFrom = this._pop; this._pop = go; return go === 'newcode' ? this._openCodeForm() : this._renderPop(); }
      if (ev.target.closest('[data-gen]')) { const pin = this._field('pin'); if (pin) pin.value = randomPin(); return; }
      const preset = ev.target.closest('[data-preset]')?.dataset.preset;
      if (preset) return this._setPreset(preset);
      if (ev.target.closest('[data-create]')) return this._createCode();
      const revoke = ev.target.closest('[data-revoke]');
      if (revoke) return this._revokeCode(revoke.dataset.revoke, revoke.dataset.name);
      if (ev.target.closest('.form')) return;
      if (ev.target.closest('.sw')) return this._toggleAlerts();
      if (ev.target.closest('[data-refresh]')) return this._loadPeople(true);
      const ent = ev.target.closest('[data-entity]')?.dataset.entity;
      if (ent) this._more(ent);
    });
    this._slider($('.slide'));
  }

  /** Slide to open. Drag the knob to the end and let go: the door opens. Let go before the end, or drag back, and it
      slides back without doing anything. From the keyboard: Enter (or Space) arms it, a second press within 4 s
      opens, Escape cancels. While the door is being opened the knob stays at the end and can't be dragged. */
  _slider(track) {
    const knob = track.querySelector('.knob');
    let drag = null;
    const span = () => Math.max(1, track.clientWidth - knob.offsetWidth - 6);
    const set = (p) => { this._p = Math.max(0, Math.min(1, p)); track.style.setProperty('--p', this._p.toFixed(3)); };
    this._slideBack = () => { track.classList.remove('drag'); set(0); };
    const locked = () => this._busy || this._doneAt || !this._canOpen();
    knob.addEventListener('pointerdown', (ev) => {
      if (locked() || ev.button > 0) return;
      ev.preventDefault();
      this._disarm();
      drag = { x: ev.clientX, p: this._p ?? 0, dir: getComputedStyle(track).direction === 'rtl' ? -1 : 1, id: ev.pointerId };
      track.classList.add('drag');
      try { knob.setPointerCapture(ev.pointerId); } catch (e) { /* the pointer is gone already */ }
    });
    knob.addEventListener('pointermove', (ev) => { if (drag && ev.pointerId === drag.id) set(drag.p + ((ev.clientX - drag.x) * drag.dir) / span()); });
    const end = (ev, cancel) => {
      if (!drag || ev.pointerId !== drag.id) return;
      drag = null;
      track.classList.remove('drag');
      if (!cancel && this._p >= 0.9) { set(1); this._open(); } else set(0);
    };
    knob.addEventListener('pointerup', (ev) => end(ev, false));
    knob.addEventListener('pointercancel', (ev) => end(ev, true));
    knob.addEventListener('lostpointercapture', (ev) => end(ev, true));
    knob.addEventListener('keydown', (ev) => {
      if (ev.key === 'Escape') { this._disarm(); return; }
      if (ev.key !== 'Enter' && ev.key !== ' ') return;
      ev.preventDefault();
      if (locked()) return;
      if (this._armed) { this._disarm(true); set(1); this._open(); }
      else { this._armed = true; set(0.12); this._armTimer = setTimeout(() => this._disarm(), 4000); this._render(); }
    });
    knob.addEventListener('click', (ev) => ev.preventDefault());
  }

  _disarm(keep) {
    clearTimeout(this._armTimer);
    if (!this._armed) return;
    this._armed = false;
    if (!keep) this._slideBack?.();
    this._render();
  }

  _canOpen() { const b = this._s('open'); return !!b && b.state !== 'unavailable'; }

  async _open() {
    if (this._busy) return;
    this._busy = true; this._msg = ''; this._render();
    try {
      await this._hass.callService('button', 'press', { entity_id: this._map.open });
      this._busy = false; this._doneAt = Date.now(); this._render();
      // The tick stays a moment, then the knob glides back to the start.
      clearTimeout(this._doneTimer);
      this._doneTimer = setTimeout(() => { this._doneAt = 0; this._slideBack?.(); this._render(); }, 3000);
    } catch (e) {
      this._busy = false; this._msg = `Couldn't open the door: ${e?.message ?? e}`;
      this._slideBack?.(); this._render();
    }
  }

  async _toggleAlerts() {
    const id = this._map.alerts, st = this._s('alerts');
    if (!id || !st || st.state === 'unavailable') return;
    const domain = id.split('.')[0];
    try { await this._hass.callService(domain === 'automation' ? 'automation' : 'homeassistant', st.state === 'on' ? 'turn_off' : 'turn_on', { entity_id: id }); }
    catch (e) { this._msg = `${id}: ${e?.message ?? e}`; this._render(); }
  }

  /** Everything the card shows, worked out once per draw. */
  _view() {
    const door = this._s('door'), lock = this._s('lock');
    const ds = String(door?.state ?? lock?.state ?? '');
    const offline = /^(offline|unavailable)$/i.test(ds) || lock?.state === 'unavailable';
    const known = !!ds && !['unknown'].includes(ds.toLowerCase()) && !offline;
    const shut = /closed|locked|off/i.test(ds) && !/unlock/i.test(ds), open = known && !shut && /open|unlock|on/i.test(ds);
    const u = this._s('last_unlock'), seen = u && !['unknown', 'unavailable'].includes(u.state);
    const recent = Array.isArray(u?.attributes?.recent) ? u.attributes.recent : [];
    const alarm = this._s('alarm'), at = eventTime(alarm), alarmOn = since(at) < ALARM_FOR;
    const ring = eventTime(this._s('ring'));
    const push = (this._s('api') ?? alarm)?.attributes?.push;
    const fresh = since(eventTime(this._s('unlock'))) < FRESH || since(u?.attributes?.time) < FRESH;
    // The lock doesn't report whether the door itself is open, so the card goes by what it does report: an alarm (red),
    // the door open or just unlocked, or the lock offline (the warning colour), otherwise closed (green).
    const level = alarmOn ? 'alarm' : open || fresh || offline ? 'warn' : known ? 'ok' : '';
    const battery = batteryLevel(this._s('battery'));
    return {
      door, ds, known, open, shut, offline, u, seen, recent, alarm, at, alarmOn, ring, push, fresh, level, battery,
      rang: since(ring) < FRESH,
      tone: { alarm: 'var(--error-color, #e5484d)', warn: 'var(--warning-color, #f0a530)', ok: 'var(--success-color, #4caf50)' }[level] ?? 'var(--secondary-text-color)',
    };
  }

  _render() {
    const root = this.shadowRoot;
    if (!root || !this._hass || !this._config) return;
    const $ = (q) => root.querySelector(q);
    const txt = (el, t) => { if (el.textContent !== t) el.textContent = t; };
    const icon = (el, i) => { if (el.getAttribute('icon') !== i) el.setAttribute('icon', i); };
    const v = this._view();
    this.style.setProperty('--lk-tone', v.tone);

    txt($('.title'), this._config.name ?? this._dev?.name_by_user ?? this._dev?.name ?? 'Smart Lock');
    const sub = $('.sub');
    const offline = v.push && v.push !== 'connected';
    // The connection opens its live-updates sensor, the battery its sensor.
    const part = (text, id, cls = '') => (id ? `<span class="lnk ${cls}" role="button" tabindex="0" data-entity="${esc(id)}">${esc(text)}</span>` : esc(text));
    const bat = v.battery !== undefined ? ` · ${part(`Battery ${v.battery}%`, this._map.battery, v.battery <= BATTERY_LOW ? 'low' : '')}` : '';
    const subHtml = !this._dev ? 'No lock found: add Tuya Lock Bridge or pick the lock in the editor'
      : `${part(offline ? 'Offline, live updates stopped' : 'Online', this._map.api ?? this._map.alarm)}${bat}`;
    if (sub._html !== subHtml) { sub._html = subHtml; sub.innerHTML = subHtml; }
    sub.classList.toggle('off', !this._dev || !!offline);
    const msg = $('.msg'); msg.hidden = !this._msg; txt(msg, this._msg ?? '');

    // The lock picture: the inside screen, the keypad and the light.
    icon($('.scr ha-icon'), v.alarmOn ? 'mdi:shield-alert' : v.offline ? 'mdi:wifi-off' : v.open || v.fresh ? 'mdi:lock-open-variant' : 'mdi:lock');
    txt($('.scr span'), v.alarmOn ? 'ALARM' : v.offline ? 'OFFLINE' : v.open ? 'OPEN' : v.fresh ? 'UNLOCKED' : v.known ? 'LOCKED' : '');
    $('.keys').classList.toggle('on', v.fresh);
    const led = $('.led'); led.classList.toggle('on', v.rang || v.alarmOn); led.classList.toggle('alarm', v.alarmOn && !v.rang);

    // The door, large; an alert tints the whole tile, like on the other cards.
    const state = $('.state');
    state.classList.toggle('warn', v.level === 'warn'); state.classList.toggle('alarm', v.level === 'alarm');
    icon($('.state .v ha-icon'), v.alarmOn ? 'mdi:shield-alert' : v.offline ? 'mdi:lan-disconnect' : v.open || v.fresh ? 'mdi:door-open' : 'mdi:door-closed-lock');
    txt($('.state .v b'), v.alarmOn ? 'Alarm' : v.offline ? 'Offline' : v.open ? v.ds.replace(/^\w/, (c) => c.toUpperCase()) : v.fresh ? 'Unlocked' : v.known ? v.ds.replace(/^\w/, (c) => c.toUpperCase()) : 'Unknown');
    txt($('.state small'), v.alarmOn ? `${ALARM[v.alarm.attributes.event_type] ?? 'Alarm'} · ${whenText(v.at)}` : v.offline ? 'The lock can\'t be reached' : v.fresh ? `${v.seen ? whoText(v.u.state, v.u.attributes.method) : 'Someone'} · ${whenText(v.u?.attributes?.time) || 'just now'}` : v.open ? 'The door is open' : v.rang ? 'Someone rang the bell' : v.known ? 'Closed and locked' : '');
    state.title = this._map.door ? 'Open the door sensor' : '';

    // Who came in last.
    const whoName = v.seen ? whoText(v.u.state, v.u.attributes.method) : '';
    txt($('.who .ini'), v.seen ? initial(whoName) : '?');
    icon($('.who .av ha-icon'), methodIcon(v.u?.attributes?.method));
    txt($('.who b'), v.seen ? whoName : 'No one yet');
    txt($('.who small'), v.seen ? `${methodText(v.u.attributes.method)} · ${whenText(v.u.attributes.time)}` : 'Last in');

    // Slide to open.
    const slide = $('.slide'), done = !!this._doneAt, can = this._canOpen();
    slide.classList.toggle('busy', !!this._busy); slide.classList.toggle('done', done && !this._busy);
    slide.classList.toggle('armed', !!this._armed); slide.classList.toggle('off', !can && !this._busy && !done);
    icon($('.slide .knob ha-icon'), this._busy ? 'mdi:loading' : done ? 'mdi:check' : 'mdi:chevron-double-right');
    txt($('.slide .txt'), this._busy ? 'Opening…' : done ? 'Opened · relocks by itself' : !can ? 'Open not available' : this._armed ? 'Press Enter again to open' : 'Slide to open');

    // Doorbell, alarm, alerts.
    const ringT = $('[data-role="ring"]');
    ringT.classList.toggle('hot', v.rang);
    txt(ringT.querySelector('small'), v.ring ? whenText(v.ring) : 'No rings yet');
    const alT = $('[data-role="alarm"]');
    alT.classList.toggle('danger', v.alarmOn);
    icon(alT.querySelector('ha-icon'), v.alarmOn ? 'mdi:shield-alert' : 'mdi:shield-check-outline');
    txt(alT.querySelector('small'), v.at ? `${ALARM[v.alarm.attributes.event_type] ?? 'Alarm'} · ${whenText(v.at)}` : 'None');
    const aT = $('[data-role="alerts"]'), as = this._s('alerts');
    aT.hidden = !this._map.alerts;
    // The temporary codes, on the card itself.
    const codesS = this._s('codes'), canCreate = !!(this._dev && this._hass.services?.tuya_lock_bridge?.create_code);
    const cT = $('[data-act="codes"]');
    cT.hidden = !codesS && !canCreate;
    const nValid = Number(codesS?.state) || 0, nLater = Number(codesS?.attributes?.scheduled) || 0;
    txt(cT.querySelector('small'), codesS ? (nValid || nLater ? `${nValid} valid${nLater ? ` · ${nLater} later` : ''}` : 'None in use') : '—');
    cT.classList.toggle('hot', nValid > 0);
    $('[data-act="newcode"]').hidden = !canCreate;
    // Two rows that each fill the width: the doorbell, alarm and alerts, then the codes.
    const tiles = [...$('.row3').children].filter((x) => !x.hidden);
    const top = tiles.filter((x) => !x.dataset.act), low = tiles.filter((x) => x.dataset.act);
    for (const [row, list] of [[top, top], [low, low]]) for (const x of row) x.style.setProperty('--span', String(6 / Math.max(1, list.length)));
    const sw = aT.querySelector('.sw'); sw.setAttribute('aria-pressed', String(as?.state === 'on')); sw.disabled = !as || as.state === 'unavailable';
    txt(aT.querySelector('small'), as ? (as.state === 'on' ? 'On' : 'Off') : '—');

    if (this._pop) this._renderPop(true);
  }

  /** The lock's users (profiles and how each one opens: card, face, PIN, fingerprint) and its temporary codes, read from
      the lock through Tuya Lock Bridge when Settings opens. Reading changes nothing on the lock. */
  async _loadPeople(refresh) {
    if (this._peopleBusy || !this._dev) return;
    this._peopleBusy = true; this._renderPop(true);
    const ask = (service) => this._hass.connection.sendMessagePromise({ type: 'call_service', domain: 'tuya_lock_bridge', service, service_data: { device_id: this._dev.id }, return_response: true }).then((r) => r.response);
    try {
      if (refresh) await this._hass.callService('tuya_lock_bridge', 'refresh', { device_id: this._dev.id });
      const [p, c] = await Promise.all([ask('list_profiles'), ask('list_codes')]);
      this._people = { profiles: p?.profiles ?? [], codes: c?.codes ?? [], at: Date.now() };
    } catch (e) {
      this._people = { error: e?.message ?? String(e), at: Date.now() };
    }
    this._peopleBusy = false; this._renderPop(true);
  }

  _renderPop(quiet) {
    const box = this.shadowRoot.querySelector('.pop');
    if (!this._pop) { box.hidden = true; box._html = ''; return; }
    const v = this._view();
    const line = (icon, k, val, role, cls = '') => `<div class="line ${cls}" ${role && this._map[role] ? `data-entity="${esc(this._map[role])}"` : ''}><ha-icon icon="${icon}"></ha-icon><span><b>${esc(k)}</b><small>${esc(val)}</small></span></div>`;
    let title, body;
    if (this._pop === 'settings' && !this._peopleBusy && (!this._people || Date.now() - this._people.at > 60000)) setTimeout(() => this._loadPeople(), 0);
    if (this._pop === 'history') {
      title = 'Recent unlocks';
      body = v.recent.length ? v.recent.map((r) => line(methodIcon(r.method), whoText(r.who, r.method) || 'Unknown', `${methodText(r.method)} · ${whenText(r.time)}`, 'last_unlock')).join('') : '<div class="empty">No unlocks recorded yet.</div>';
    } else if (this._pop === 'newcode') {
      title = 'New temporary code';
      body = this._codeForm();
    } else if (this._pop === 'codes') {
      title = 'Temporary codes';
      const rows = this._codeLines(this._s('codes')?.attributes?.codes);
      body = [
        ...(rows.length ? rows : ['<div class="empty">No codes in use.</div>']),
        this._dev && this._hass.services?.tuya_lock_bridge?.create_code && `<div class="line" data-goto="newcode"><ha-icon icon="mdi:plus-circle-outline"></ha-icon><span><b>New code</b><small>One-time or for a few hours or days</small></span><ha-icon icon="mdi:chevron-right"></ha-icon></div>`,
      ].filter(Boolean).join('');
    } else {
      title = 'Settings';
      const codes = this._s('codes'), a = codes?.attributes ?? {}, api = this._s('api'), as = this._s('alerts');
      body = [
        this._map.alerts && '<div class="grp">Notifications</div>',
        this._map.alerts && `<div class="line" data-entity="${esc(this._map.alerts)}"><ha-icon icon="mdi:bell-badge-outline"></ha-icon><span><b>Door alerts</b><small>${as?.state === 'on' ? 'On' : 'Off'}</small></span><button type="button" class="sw" aria-label="Door alerts" aria-pressed="${as?.state === 'on'}"></button></div>`,
        '<div class="grp">Activity</div>',
        `<div class="line" data-goto="history"><ha-icon icon="mdi:history"></ha-icon><span><b>Unlock history</b><small>${v.recent.length ? `${v.recent.length} recent · last ${whenText(v.recent[0].time)}` : 'None yet'}</small></span><ha-icon icon="mdi:chevron-right"></ha-icon></div>`,
        '<div class="grp">Users</div>',
        ...this._peopleLines(),
        '<div class="grp">Temporary codes</div>',
        line('mdi:form-textbox-password', 'Temporary codes', codes ? `${codes.state} valid${Number(a.scheduled) ? ` · ${a.scheduled} scheduled` : ''}${Number(a.expired) ? ` · ${a.expired} expired` : ''}` : '—', 'codes'),
        ...this._codeLines(a.codes),
        this._dev && this._hass.services?.tuya_lock_bridge?.create_code && `<div class="line" data-goto="newcode"><ha-icon icon="mdi:plus-circle-outline"></ha-icon><span><b>New code</b><small>One-time or for a few hours or days</small></span><ha-icon icon="mdi:chevron-right"></ha-icon></div>`,
        this._map.battery && '<div class="grp">Lock</div>',
        this._map.battery && line(batteryIcon(v.battery), 'Battery', v.battery !== undefined ? `${v.battery}%${v.battery <= BATTERY_LOW ? ' · replace the batteries soon' : ''}` : '—', 'battery', v.battery !== undefined && v.battery <= BATTERY_LOW ? 'warn' : ''),
        '<div class="grp">Connection</div>',
        line(v.push === 'connected' ? 'mdi:cloud-check-outline' : 'mdi:cloud-off-outline', 'Live updates', v.push ? (v.push === 'connected' ? 'Connected' : v.push) : '—', 'api', v.push && v.push !== 'connected' ? 'warn' : ''),
        line('mdi:cloud-sync', 'Cloud calls this month', api ? Math.round(Number(api.state) || 0).toLocaleString() : '—', 'api'),
        line('mdi:lock-smart', 'Lock', this._s('lock') ? (this._s('lock').attributes.friendly_name ?? this._map.lock) : '—', 'lock'),
      ].filter(Boolean).join('');
    }
    const html = `<div class="pop-head"><button type="button" class="back" data-back><ha-icon icon="mdi:chevron-left"></ha-icon><span>Back</span></button><b>${esc(title)}</b></div><div class="list">${body}</div>`;
    if (box._html !== html) { const same = quiet && box._html; box._html = html; if (same) morphInto(box, html); else box.innerHTML = html; }
    box.dataset.pop = this._pop;
    box.hidden = false;
  }
}

/** The temporary codes still in use (valid now or later), from the codes sensor, each with a button to cancel it. */
SmartLockCard.prototype._codeLines = function (rows) {
  const live = (Array.isArray(rows) ? rows : []).filter((c) => c && ['active', 'scheduled'].includes(c.status));
  const canRevoke = !!this._hass.services?.tuya_lock_bridge?.revoke_code && this._dev;
  return live.map((c) => {
    const when = c.status === 'scheduled' ? `Starts ${whenText(c.from)} · until ${whenText(c.until)}` : `Valid until ${whenText(c.until)}`;
    const busy = this._revoking === String(c.id);
    return `<div class="line plain"><ha-icon icon="${c.status === 'scheduled' ? 'mdi:timer-sand' : 'mdi:timer-lock-outline'}"></ha-icon><span><b>${esc(c.name || `Code ${c.id}`)}</b><small>${esc(`${when}${c.repeats ? ' · repeats' : ''}`)}</small></span>${canRevoke && c.id != null ? `<button type="button" class="go" data-revoke="${esc(c.id)}" data-name="${esc(c.name || `Code ${c.id}`)}" ${busy ? 'disabled' : ''}>${busy ? 'Cancelling…' : 'Cancel'}</button>` : ''}</div>`;
  });
};

/** The form for a new temporary code. The fields keep what was typed across redraws: only the buttons and the
    message below them change. */
SmartLockCard.prototype._codeForm = function () {
  const m = this._codeMsg;
  return `<div class="form">
    <label><span>Name</span><input name="name" type="text" maxlength="20" placeholder="Guest" autocomplete="off"></label>
    <label><span>PIN</span><span class="pinrow"><input name="pin" type="text" inputmode="numeric" maxlength="10" autocomplete="off"><button type="button" class="go" data-gen>New PIN</button></span></label>
    <div class="presets">${CODE_PRESETS.map(([k, t]) => `<button type="button" class="chip${this._codePreset === k ? ' on' : ''}" data-preset="${k}">${t}</button>`).join('')}</div>
    <label><span>From</span><input name="start" type="datetime-local"></label>
    <label><span>Until</span><input name="end" type="datetime-local"></label>
    <label class="chk"><input name="once" type="checkbox"><span>One use only: stops working after the first opening</span></label>
    <button type="button" class="cta" data-create ${this._codeBusy ? 'disabled' : ''}>${this._codeBusy ? 'Creating…' : 'Create code'}</button>
    ${m ? `<div class="note ${m.ok ? 'ok' : 'err'}">${esc(m.ok ?? m.err)}</div>` : ''}
  </div>`;
};

SmartLockCard.prototype._field = function (name) { return this.shadowRoot.querySelector(`.pop [name="${name}"]`); };

SmartLockCard.prototype._setPreset = function (p) {
  const [s, e] = presetWindow(p);
  const start = this._field('start'), end = this._field('end');
  if (start) start.value = s;
  if (end) end.value = e;
  this._codePreset = p;
  this._renderPop(true);
};

/** Opens the form with a fresh PIN and a 24-hour window. */
SmartLockCard.prototype._openCodeForm = function () {
  this._codeMsg = null; this._codeBusy = false; this._codePreset = '24h';
  this._renderPop();
  const pin = this._field('pin');
  if (pin) pin.value = randomPin();
  this._setPreset('24h');
};

SmartLockCard.prototype._createCode = async function () {
  if (this._codeBusy || !this._dev) return;
  const val = (n) => this._field(n)?.value?.trim() ?? '';
  const name = val('name'), pin = val('pin'), start = val('start'), end = val('end'), once = !!this._field('once')?.checked;
  const fail = (err) => { this._codeMsg = { err }; this._renderPop(true); };
  if (!/^\d{4,10}$/.test(pin)) return fail('The PIN must be 4 to 10 digits.');
  if (!start || !end) return fail('Choose when the code starts and when it ends.');
  if (new Date(end) <= new Date(start)) return fail('The end must be after the start.');
  if (new Date(end) <= new Date()) return fail('That time has already passed.');
  this._codeBusy = true; this._codeMsg = null; this._renderPop(true);
  const at = (t) => `${t.replace('T', ' ')}:00`;
  try {
    const r = await this._hass.connection.sendMessagePromise({
      type: 'call_service', domain: 'tuya_lock_bridge', service: 'create_code', return_response: true,
      service_data: { device_id: this._dev.id, password: pin, start: at(start), end: at(end), one_time: once, ...(name ? { name } : {}) },
    });
    const made = r?.response?.name || name || 'The code';
    this._codeMsg = { ok: `${made} is ready: PIN ${pin}${once ? ', one use' : ''}, from ${whenText(start)} until ${whenText(end)}.` };
  } catch (e) {
    this._codeMsg = { err: `Couldn't create the code: ${e?.message ?? e}` };
  }
  this._codeBusy = false; this._renderPop(true);
};

SmartLockCard.prototype._revokeCode = async function (id, name) {
  if (!this._dev || this._revoking) return;
  if (!window.confirm(`Cancel "${name}"? The code stops working straight away.`)) return;
  this._revoking = String(id); this._renderPop(true);
  try {
    await this._hass.connection.sendMessagePromise({ type: 'call_service', domain: 'tuya_lock_bridge', service: 'revoke_code', service_data: { device_id: this._dev.id, code_id: Number(id) }, return_response: true });
  } catch (e) {
    this._msg = `Couldn't cancel ${name}: ${e?.message ?? e}`; this._render();
  }
  this._revoking = null; this._renderPop(true);
};

SmartLockCard.prototype._peopleLines = function () {
  const P = this._people, MI = { card: 'mdi:card-account-details-outline', face: 'mdi:face-recognition', password: 'mdi:dialpad', fingerprint: 'mdi:fingerprint' };
  const MT = { card: 'Card', face: 'Face', password: 'PIN', fingerprint: 'Fingerprint' };
  if (!P) return [`<div class="line plain"><ha-icon icon="mdi:timer-sand"></ha-icon><span><b>Reading the lock…</b><small>Users and how they open</small></span></div>`];
  if (P.error) return [`<div class="line plain warn"><ha-icon icon="mdi:alert-circle-outline"></ha-icon><span><b>Couldn't read the users</b><small>${esc(P.error)}</small></span><button type="button" class="go" data-refresh>Retry</button></div>`];
  const rows = P.profiles.map((p) => {
    const ms = p.methods ?? [];
    const kinds = [...new Set(ms.map((m) => m.type))];
    return `<div class="line plain"><ha-icon icon="${p.home_user ? 'mdi:account-star-outline' : 'mdi:account-outline'}"></ha-icon><span><b>${esc(p.name ?? 'User')}${p.active === false ? ' (off)' : ''}</b><small>${esc(ms.length ? ms.map((m) => m.name || MT[m.type] || m.type).join(' · ') : 'No way to open yet')}</small></span><span class="meth">${kinds.map((k) => `<ha-icon icon="${MI[k] ?? 'mdi:key-variant'}" title="${esc(MT[k] ?? k)}"></ha-icon>`).join('')}</span></div>`;
  });
  if (!rows.length) rows.push('<div class="line plain"><ha-icon icon="mdi:account-off-outline"></ha-icon><span><b>No users</b><small>Add them in the lock\'s app</small></span></div>');
  rows.push(`<div class="line plain"><ha-icon icon="mdi:refresh"></ha-icon><span><b>Read again from the lock</b><small>${this._peopleBusy ? 'Reading…' : `Read ${whenText(new Date(P.at).toISOString()) || 'just now'}`}</small></span><button type="button" class="go" data-refresh ${this._peopleBusy ? 'disabled' : ''}>Refresh</button></div>`);
  return rows;
};

SmartLockCard.buildNotifyAutomation = buildNotifyAutomation;
SmartLockCard.whoText = whoText;
SmartLockCard.methodText = methodText;
SmartLockCard.batteryLevel = batteryLevel;
SmartLockCard.presetWindow = presetWindow;
SmartLockCard.randomPin = randomPin;

class SmartLockCardEditor extends HTMLElement {
  setConfig(config) { this._config = { ...config }; this._render(); }
  set hass(hass) { this._hass = hass; if (this._form) this._form.hass = hass; else this._render(); }
  _render() {
    if (!this._hass || !this._config) return;
    const labels = {
      device_id: 'Lock', name: 'Name (default: the lock name)', ent_door: 'Door state (a door sensor or template sensor)', ent_alerts: 'Door notifications on/off (the automation that sends them)',
      notify: 'Send notifications to (default: your phone)', maintenance: 'Maintenance notices to (default: the same)', events: 'Tell about', camera: 'Camera for a snapshot (optional)', clip_script: 'Video script (optional; gets the text as body)', url: 'Open when tapped (optional, e.g. /dashboard#door)', make: 'Create the notifications automation now',
    };
    if (!this._form) {
      this._form = document.createElement('ha-form');
      this._form.computeLabel = (s) => labels[s.name] ?? s.name;
      this._form.addEventListener('value-changed', (ev) => {
        const v = { ...ev.detail.value };
        const make = v.notifications?.make && !this._make;
        const ents = {};
        for (const k of ['door', 'alerts']) { if (v[`ent_${k}`]) ents[k] = v[`ent_${k}`]; delete v[`ent_${k}`]; }
        if (v.notifications) {
          const n = Object.fromEntries(Object.entries(v.notifications).filter(([k, x]) => k !== 'make' && !(Array.isArray(x) ? !x.length : x === '' || x == null)));
          if (Object.keys(n).length) v.notifications = n; else delete v.notifications;
        }
        Object.keys(v).forEach((k) => (v[k] === '' || v[k] === undefined) && delete v[k]);
        this._config = { type: this._config.type, ...v, ...(Object.keys(ents).length ? { entities: ents } : {}) };
        this._fire();
        if (make) this._makeAutomation();
      });
      this.appendChild(this._form);
      this._status = document.createElement('div');
      this._status.style.cssText = 'white-space:pre-line;font-size:13px;opacity:.85;margin-top:8px';
      this.appendChild(this._status);
    }
    this._form.hass = this._hass;
    this._form.data = { ...this._config, ent_door: this._config.entities?.door, ent_alerts: this._config.entities?.alerts, notifications: { events: NOTIFY_EVENTS, ...(this._config.notifications ?? {}), make: false } };
    this._form.schema = [
      { name: 'device_id', selector: { device: { integration: 'tuya_lock_bridge' } } },
      { name: 'name', selector: { text: {} } },
      { name: 'ent_door', selector: { entity: { domain: ['sensor', 'binary_sensor'] } } },
      { name: 'ent_alerts', selector: { entity: { domain: ['automation', 'switch', 'input_boolean'] } } },
      { type: 'expandable', name: 'notifications', title: 'Door notifications', icon: 'mdi:bell-badge-outline', schema: [
        { name: 'notify', selector: { select: { multiple: true, mode: 'dropdown', custom_value: true, options: notifyTargets(this._hass) } } },
        { name: 'maintenance', selector: { select: { multiple: true, mode: 'dropdown', custom_value: true, options: notifyTargets(this._hass) } } },
        { name: 'events', selector: { select: { multiple: true, mode: 'list', options: [
          { value: 'unlock', label: 'Openings (who and how)' }, { value: 'ring', label: 'Doorbell' }, { value: 'alarm', label: 'Security alarms' }, { value: 'battery', label: 'Low battery' },
        ] } } },
        { name: 'camera', selector: { entity: { domain: 'camera' } } },
        { name: 'clip_script', selector: { entity: { domain: 'script' } } },
        { name: 'url', selector: { text: {} } },
        { name: 'make', selector: { boolean: {} } },
      ] },
    ];
  }
  _fire() { this.dispatchEvent(new CustomEvent('config-changed', { detail: { config: this._config }, bubbles: true, composed: true })); }
  /** Creates (or updates its own) notifications automation; never a second one next to one the user already has. */
  async _makeAutomation() {
    this._make = true;
    const say = (t) => { this._status.textContent = t; };
    try {
      const hass = this._hass, cfg = this._config;
      if (!hass.user?.is_admin) return say('Only an administrator can create automations.');
      const card = document.createElement(TAG);
      card._config = cfg; card._hass = hass; card._find();
      const map = card._map, dev = card._dev;
      if (!dev || !map.unlock) return say('No lock found: pick the lock first.');
      const id = `smart_lock_card_${(map.lock ?? map.unlock).split('.')[1]}`;
      const linked = map.alerts, mine = linked && hass.states[linked]?.attributes?.id === id;
      if (linked && !mine) return say(`This lock already has notifications: ${hass.states[linked]?.attributes?.friendly_name ?? linked}. Nothing was created.`);
      const n = cfg.notifications ?? {};
      // Nothing picked: your own phone. Maintenance notices go to the same people unless picked apart.
      const notify = [].concat(n.notify ?? []).filter(Boolean).length ? [].concat(n.notify) : alertTargets(hass, []);
      const maintenance = [].concat(n.maintenance ?? []).filter(Boolean).length ? [].concat(n.maintenance) : notify;
      say('Creating the automation…');
      // A phone's notify entity is sent through its Mobile App service, which can also open a page and show a picture.
      const viaApp = (list) => alertTargets(hass, list).map((t) => (t.startsWith('notify.') && hass.services?.notify?.[`mobile_app_${lkObj(t)}`] ? `notify.mobile_app_${lkObj(t)}` : t));
      const auto = buildNotifyAutomation(map, { ...n, notify: viaApp(notify), maintenance: viaApp(maintenance) }, n.name || cfg.name || 'Front Door', (t) => !!hass.states[t]);
      await hass.callApi('POST', `config/automation/config/${id}`, auto);
      let ent;
      for (let i = 0; i < 20 && !ent; i++) { ent = Object.values(hass.states).find((x) => x.entity_id.startsWith('automation.') && x.attributes.id === id)?.entity_id; if (!ent) await new Promise((r) => setTimeout(r, 300)); }
      if (ent) { this._config = { ...cfg, entities: { ...(cfg.entities ?? {}), alerts: ent }, notifications: { ...n, notify } }; this._fire(); }
      say(`Done: ${auto.alias}${ent ? ` (${ent})` : ''}. The card's Alerts switch now turns it on and off.`);
    } catch (e) {
      say(`Couldn't create it: ${e?.message ?? e}`);
    } finally {
      this._make = false;
      this._form.data = { ...this._form.data, notifications: { ...(this._form.data.notifications ?? {}), make: false } };
    }
  }
}

customElements.get(TAG) || customElements.define(TAG, SmartLockCard);
customElements.get(`${TAG}-editor`) || customElements.define(`${TAG}-editor`, SmartLockCardEditor);
window.customCards = window.customCards || [];
if (!window.customCards.some((c) => c.type === TAG)) window.customCards.push({ type: TAG, name: 'Smart Lock Card', description: 'A smart lock (Tuya Lock Bridge): the lock itself showing its state, who came in and how, slide to open, recent unlocks, doorbell, alarms and alerts.', preview: true });
console.info(`%c SMART LOCK CARD %c v${CARD_VERSION} `, 'color:#fff;background:#3a8f5c;font-weight:700;padding:2px 4px;border-radius:3px 0 0 3px', 'color:#fff;background:#333;padding:2px 4px;border-radius:0 3px 3px 0');
})();

/* ---- Shared look (hover glow, labels that fit) ---- */
(() => {
  const TAG = 'smart-lock-card';
  // Hover: anything you can tap gets a soft shadow and a ring in the card's own accent; tabs too.
  const CSS = `
    /* The shared design rules of these cards (one template for all of them):
       hover: --card-hover (a glow in the card's colour, a ring and a light fill); keyboard focus: the same ring;
       selected (a chosen tab, mode, option or day): --pick-bg / --pick-fg / --pick-ring, a light tint and ring in the card's colour;
       header: the logo 40px with --card-badge-radius corners, the title --card-title-size / --card-title-weight, the line under it --card-sub-size. */
    /* The logo in the header opens the device's page in Settings. */
    :is(.head, header) .badge { cursor: pointer; transition: box-shadow .2s ease; }
    /* The header logo and the device picture stay tappable but do not light up under the mouse. */
    /* An icon keeps its place while it loads, so the text beside it never gets narrower afterwards. */
    ha-icon:not([hidden]) { min-width: var(--mdc-icon-size, 24px); min-height: var(--mdc-icon-size, 24px); }
    :host { --card-glow: 0 4px 14px color-mix(in srgb, var(--rp-accent) 30%, transparent), 0 0 0 1px color-mix(in srgb, var(--rp-accent) 45%, transparent); --card-hover: var(--card-glow), inset 0 0 0 999px color-mix(in srgb, var(--primary-text-color) 6%, transparent); --pick-bg: color-mix(in srgb, var(--rp-accent) 20%, transparent); --pick-fg: color-mix(in srgb, var(--rp-accent) 65%, var(--primary-text-color)); --pick-ring: inset 0 0 0 1px color-mix(in srgb, var(--rp-accent) 45%, transparent); --card-title-size: 1.1rem; --card-title-weight: 500; --card-sub-size: .85rem; --card-badge-radius: 10px; }
    :where(button, [role="button"], [role="tab"], select, a[href], .tile.link, .act, .board.link) { -webkit-tap-highlight-color: transparent; transition: box-shadow .2s ease, background-color .2s ease, border-color .2s ease; }
    :where(button, [role="button"], [role="tab"], select, a[href], .tile.link, .act, .board.link):not(:disabled):not([disabled]):not(:where(.badge, .pic)):hover { box-shadow: var(--card-hover); }
    /* Keyboard focus: the same ring on every card. */
    :where(button, [role="button"], [role="tab"], select, input, summary, a[href]):focus-visible { outline: 2px solid var(--primary-color); outline-offset: 2px; }
  `;
  let sheet;
  const style = () => {
    if (!sheet && typeof CSSStyleSheet === 'function' && 'replaceSync' in CSSStyleSheet.prototype) {
      sheet = new CSSStyleSheet();
      sheet.replaceSync(CSS);
    }
    return sheet;
  };
  // Labels that would be cut with "…" shrink instead (down to 75%). Labels of the same kind in the same place
  // (every title in a tile, every value in a wide row, every tab name) share one size, so they never differ,
  // and that size only goes down while the card keeps its width, so changing values don't make it jump.
  const STATE = /^(off|on|link|active|armed|running|ok|warn|danger|more|end|hidden)$/;
  const kind = (el) => {
    const own = [...el.classList].filter((c) => !STATE.test(c)).sort().join('.');
    const box = el.parentElement?.closest('[class]');
    const where = box ? [...box.classList].filter((c) => !STATE.test(c)).sort().join('.') : '';
    // Labels share a size within one section (tab) of a card, not across sections.
    return `${el.closest('[data-section]')?.dataset.section ?? ''}|${el.localName}.${own}<${box?.localName ?? ''}.${where}`;
  };
  // Whether an element is a label that can be cut with "…" is looked up once per element.
  const LABEL = new WeakMap();
  const isLabel = (el) => {
    let v = LABEL.get(el);
    if (v === undefined) { const t = getComputedStyle(el).textOverflow; v = t === 'ellipsis'; if (t) LABEL.set(el, v); } // not kept while the card is off the page (no style yet)
    return v;
  };
  // s: { sizes, bases, outliers } per card. Only groups that are new or have a label cut are measured again,
  // so a redraw that changes a few values costs one layout, not a few per group.
  const fit = (root, s) => {
    if (!root.host?.isConnected) return; // a late frame after the card left the page measures nothing
    const groups = new Map();
    for (const el of root.querySelectorAll('*')) {
      if (el.style.fontSize && el.dataset.fit === undefined) continue;
      if (!isLabel(el) || !el.clientWidth) continue; // the cached style check first: only labels are measured
      const key = kind(el);
      if (!groups.has(key)) groups.set(key, []);
      groups.get(key).push(el);
    }
    // 1) Writes only: a new label in a group that already has its size takes it straight away.
    for (const [key, els] of groups) {
      const size = s.sizes.get(key), base = s.bases.get(key);
      if (size === undefined || base === undefined) continue;
      for (const el of els) if (el.dataset.fit === undefined) { el.style.fontSize = size < base ? `${size}px` : ''; el.dataset.fit = ''; }
    }
    // 2) Reads only: which groups are new, or have a label that is cut now (other than one too long at any size).
    const todo = [...groups].filter(([key, els]) => !s.sizes.has(key)
      || els.some((el) => el.scrollWidth > el.clientWidth && !s.outliers.get(key)?.has(el.textContent)));
    // 3) Only those are fitted again.
    for (const [key, els] of todo) {
      els.forEach((el) => { el.style.fontSize = ''; });
      const base = parseFloat(getComputedStyle(els[0]).fontSize);
      let size = Math.min(s.sizes.get(key) ?? base, base);
      const set = () => els.forEach((el) => { el.style.fontSize = size < base ? `${size}px` : ''; el.dataset.fit = ''; });
      // A label too long to fit even at the smallest size is cut with "…" instead, and doesn't make the others smaller.
      const keep = size;
      size = base * 0.75; set();
      const fitting = els.filter((el) => el.scrollWidth <= el.clientWidth);
      s.outliers.set(key, new Set(els.filter((el) => !fitting.includes(el)).map((el) => el.textContent)));
      size = keep; set();
      while (fitting.some((el) => el.scrollWidth > el.clientWidth) && size > base * 0.75) { size -= 0.5; set(); }
      s.sizes.set(key, size); s.bases.set(key, base);
    }
  };
  // A link to this card (…?card=<tag>, and &entity=<id> when the page has more than one) scrolls to it and
  // makes it glow once; the dashboard's pop-ups use it to jump to a device's own page.
  const focus = (card) => {
    const q = new URLSearchParams(location.search);
    if (q.get('card') !== TAG) return;
    const want = q.get('entity');
    if (want && card._config?.entity !== want) return;
    setTimeout(() => {
      if (!card.isConnected) return;
      card.scrollIntoView({ behavior: 'smooth', block: 'center' });
      // Cards above it can still be loading and grow, which pushes this one away: keep it in the middle while the
      // page settles (about 3 seconds), and stop as soon as the user scrolls, taps or types.
      let held = true;
      const release = () => { held = false; };
      for (const ev of ['wheel', 'touchstart', 'pointerdown', 'keydown']) addEventListener(ev, release, { once: true, passive: true });
      for (const t of [700, 1300, 2000, 3000]) setTimeout(() => {
        if (!held || !card.isConnected) return;
        const r = card.getBoundingClientRect();
        if (Math.abs(r.top + r.height / 2 - innerHeight / 2) > 80) card.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }, t);
      const ring = 'color-mix(in srgb, var(--primary-color) 70%, transparent)';
      card.animate([{ boxShadow: '0 0 0 0 transparent' }, { boxShadow: `0 0 0 3px ${ring}`, offset: 0.25 }, { boxShadow: `0 0 0 3px ${ring}`, offset: 0.7 }, { boxShadow: '0 0 0 0 transparent' }], { duration: 2200, easing: 'ease-out' });
      q.delete('card'); q.delete('entity');
      history.replaceState(history.state, '', `${location.pathname}${q.toString() ? `?${q}` : ''}${location.hash}`);
    }, 450);
  };
  // Tapping the logo in the header opens the device's page in Settings (its integration, entities and logs).
  const deviceOf = (card) => {
    const direct = card._dev?.id ?? card._device?.id;
    if (direct) return direct;
    const entities = (card._hass ?? card.hass)?.entities ?? {};
    const ids = [];
    const take = (v) => { if (typeof v === 'string' && /^[a-z_]+\.[a-z0-9_]+$/.test(v) && !ids.includes(v)) ids.push(v); };
    for (const src of [card._entity, card._config?.entity, card._config, card._c, card._roles, card._map, card._entities]) {
      if (src && typeof src === 'object') Object.values(src).forEach(take); else take(src);
    }
    return ids.map((id) => entities[id]?.device_id).find(Boolean);
  };
  const openDevice = (card, ev) => {
    const badge = ev.composedPath().find((el) => el instanceof Element && el.classList.contains('badge') && el.closest('.head, header'));
    // A card can name its own page (the Raspberry Pi card opens the hardware page); otherwise the device's page.
    const id = badge && !card._logoPath && deviceOf(card);
    const path = badge && (card._logoPath ?? (id ? `/config/devices/device/${id}` : undefined));
    if (!path) return;
    ev.stopPropagation();
    history.pushState(null, '', path);
    window.dispatchEvent(new CustomEvent('location-changed', { detail: { replace: false } }));
  };
  const setup = (card) => {
    const root = card.shadowRoot;
    if (!root || card.__shared) return !!card.__shared;
    card.__shared = true;
    const s = style();
    if (s && !root.adoptedStyleSheets.includes(s)) root.adoptedStyleSheets = [...root.adoptedStyleSheets, s];
    // New text is fitted before the browser draws it, so a label never shows big and then shrinks.
    // A new card width (the dashboard laying itself out while it loads, a turned phone) starts the sizes over
    // straight away, also before the browser draws, and so does the font finishing loading.
    const sizes = { sizes: new Map(), bases: new Map(), outliers: new Map() };
    const later = () => { sizes.sizes.clear(); sizes.bases.clear(); sizes.outliers.clear(); fit(root, sizes); };
    // The second look, a frame later, catches an icon or font that finished loading; it only measures what changed.
    let next = 0;
    card.__sharedObs = [new MutationObserver(() => { fit(root, sizes); cancelAnimationFrame(next); next = requestAnimationFrame(() => fit(root, sizes)); }), new ResizeObserver(later)];
    card.__sharedObs[0].observe(root, { childList: true, subtree: true, characterData: true });
    card.__sharedObs[1].observe(card);
    later();
    document.fonts?.ready?.then(() => { if (card.isConnected) later(); });
    card.__focus = () => focus(card);
    window.addEventListener('location-changed', card.__focus);
    focus(card);
    if (!root.__deviceLink) { root.__deviceLink = true; root.addEventListener('click', (ev) => openDevice(card, ev)); }
    return true;
  };
  // The browser reads a card's connectedCallback once, when the card is defined, so the wrap below does not reach
  // cards on the dashboard; the first hass does. Home Assistant hands it over before the card is on the page, so
  // the card is looked at again every frame until it is (at most ~2 s): the labels are fitted before the first draw.
  const whenOn = (card, n = 0) => {
    if (card.__shared || card.__sharedWait && n === 0) return;
    card.__sharedWait = true;
    if ((card.isConnected && setup(card)) || n > 120 || typeof requestAnimationFrame !== 'function') { card.__sharedWait = false; return; }
    requestAnimationFrame(() => { card.__sharedWait = false; whenOn(card, n + 1); });
  };
  const patch = (C) => {
    if (!C || C.prototype.__sharedLook) return;
    C.prototype.__sharedLook = true;
    const connected = C.prototype.connectedCallback;
    const disconnected = C.prototype.disconnectedCallback;
    C.prototype.connectedCallback = function (...args) {
      const result = connected?.apply(this, args);
      if (!setup(this)) requestAnimationFrame(() => setup(this));
      return result;
    };
    C.prototype.disconnectedCallback = function (...args) {
      this.__sharedObs?.forEach((o) => o.disconnect());
      if (this.__focus) window.removeEventListener('location-changed', this.__focus);
      this.__shared = false;
      return disconnected?.apply(this, args);
    };
    // A card whose shadow root is made after it's attached (on the first hass) is picked up here.
    const hassDesc = Object.getOwnPropertyDescriptor(C.prototype, 'hass');
    if (hassDesc?.set) {
      Object.defineProperty(C.prototype, 'hass', {
        ...hassDesc,
        set(value) { hassDesc.set.call(this, value); if (!this.__shared) whenOn(this); },
      });
    }
  };
  if (customElements.get(TAG)) patch(customElements.get(TAG));
  else customElements.whenDefined(TAG).then(() => patch(customElements.get(TAG)));
})();
/* ---- end shared look ---- */
