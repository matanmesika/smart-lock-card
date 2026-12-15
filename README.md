# Smart Lock Card

[![HACS Custom](https://img.shields.io/badge/HACS-Custom-41BDF5.svg)](https://my.home-assistant.io/redirect/hacs_repository/?owner=matanmesika&repository=smart-lock-card&category=plugin)
[![Release](https://img.shields.io/github/v/release/matanmesika/smart-lock-card)](https://github.com/matanmesika/smart-lock-card/releases/latest)

A Home Assistant dashboard card for a smart door lock through **Tuya Lock Bridge**, made for the Interlock Mercury X6. The lock itself is drawn on the card and its screen, keypad and light show what is happening: who came in and how, slide to open, the doorbell, alarms and the door notifications, with no video inside the card (keep the camera in its own card next to it).

## Features

- **The lock as the picture:** the screen lights up on a fresh unlock, the keypad on a ring, the light shows the connection.
- **Who and how:** the last person who opened the door and the method (face, fingerprint, card, PIN code, temporary code, app), with the time.
- **Slide to open:** drag the knob to the end (or press Enter twice). Let go early and it slides back; it locks while opening and then returns by itself. There is no slide to lock, because the strike locks again on its own and the lock cannot be locked remotely.
- **Warning colours:** the card takes the warning colour while the door is open, right after an unlock or when the lock is offline, and the error colour for an alarm (wrong code or card, tamper, duress, stuck lock) in the last hour.
- **Doorbell, Alarm and Alerts** tiles; Alerts turns the notifications automation on and off.
- **Codes and New code** tiles on the card itself: the temporary codes in use (tap to see or cancel them) and a quick way to make a new one.
- **History and Settings** in a window centred on the card, as tall as what it holds, with a Back button: the unlock history, users and their methods, temporary codes, the battery, the connection and the lock.
- **Battery:** the lock's battery level on the line under the name and in Settings, in the warning colour at 20% or less.
- **Temporary codes:** create one from Settings → New code: a name, a PIN (a random one is filled in), how long it is valid (2 hours, today, 24 hours, a week, or your own dates) and, if you like, one use only. The codes still in use are listed with a Cancel button.
- **Notifications automation from the editor, named `<name> - Notifications`** (the card's name, else *Front Door*): choose what to tell about (openings, the doorbell, security alarms, low battery) and the card writes the automation. Messages go to your own phone by default; you can pick other phones, **All phones** or **Home Assistant notifications**, and send the battery notice to other people (**Maintenance notices to**). Each message has a title (`🚪 <name>`, `🔧 <name> - Maintenance`), one sentence and its details on one line (`By: … · Method: … · Time: …`). An opening by someone the lock does not know (or with a temporary code), the doorbell and alarms are sent with a camera snapshot when you pick a camera, or through your own video script when you pick one (it gets the text as `body`). The card never adds a second automation next to one you already linked.
- Every part opens its entity; the logo opens the device page. Theme colours, light and dark themes.

## Requirements

[Tuya Lock Bridge](https://github.com/leanderdl2/hass-tuya-lock-bridge) with a lock device (its `open`, `last_unlock`, `unlock`, `alarm` and `doorbell` entities). A door sensor is optional. The battery shows when the integration has a battery sensor for the lock, and creating or cancelling codes uses its `create_code` and `revoke_code` actions.

## Installation

### HACS (recommended)

[![Open your Home Assistant instance and open a repository inside HACS.](https://my.home-assistant.io/badges/hacs_repository.svg)](https://my.home-assistant.io/redirect/hacs_repository/?owner=matanmesika&repository=smart-lock-card&category=plugin)

1. In **HACS**, search for **Smart Lock Card** and choose **Download**.
2. If it is not visible yet, use the button above or add `https://github.com/matanmesika/smart-lock-card` under **HACS → ⋮ → Custom repositories** with type **Dashboard**.
3. Reload the browser (on the phone app: close and reopen it).

### Manual

Copy `dist/smart-lock-card.js` to `config/www/`, then add it under **Settings → Dashboards → ⋮ → Resources** as `/local/smart-lock-card.js` (JavaScript module).

## Configuration

Add the card from the card picker. Everything is optional and set in the visual editor:

| Option | What it does |
| --- | --- |
| `device_id` | The lock; found by itself when there is only one. |
| `name` | The title; the lock's name by default. |
| `entities.door` | A door sensor or template sensor for the door state. |
| `entities.alerts` | The automation that the Alerts tile turns on and off. |
| `notifications.notify` | Where the editor's automation sends notifications (default: your phone; `all_phones` and `persistent_notification` work too). |
| `notifications.maintenance` | Where the low-battery notice goes (default: the same). |
| `notifications.camera` / `notifications.clip_script` / `notifications.url` | A camera for a snapshot, a script that sends a video (gets `body`), and a page to open when the notification is tapped. |
| `notifications.events` | `unlock`, `ring`, `alarm`, `battery`. |

The card's colour can be changed with the `--lock-accent` CSS variable (card-mod or a theme).

See [`examples/card.yaml`](examples/card.yaml).

## License

MIT. The lock picture and the Interlock logo belong to their owner and are included only to draw the card.
