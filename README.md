# LOTO Reminder

A simple, offline-first app for learning and remembering lockout/tagout (LOTO) steps.

> **Safety notice: this is a learning and reminder aid only.**
> It is never a substitute for site-specific procedures, machine-specific
> instructions, or authorized training. A completed checklist in this app does
> not mean that any equipment is safe to work on.

## What it does

- Shows six learning steps, one at a time, with large buttons
- Lets you check off each step, see your progress, and reset it
- Lets you edit any step, and bring back the original wording
- Offers optional, gentle reminders, with no countdown
- Vibrates with a reminder, if you choose it and the browser supports it
- Works offline after the first visit

It has no accounts, ads, tracking, backend, or database. Your edits and
progress stay in your browser on your device.

## Run it

You need Python 3, or any other simple web server. In the project folder, run:

```
python3 -m http.server 8000 --bind 127.0.0.1
```

Then open <http://localhost:8000>.

You can also open `index.html` directly, but offline setup will not work that way.

To use it on a phone, host the files on any static web host with **HTTPS**, such
as GitHub Pages. Browsers require HTTPS for offline use. Open the app once while
connected, and wait for "Ready to use offline."

## Files

| File | What it does |
| --- | --- |
| `index.html` | The page |
| `styles.css` | Colors and layout |
| `app.js` | Steps, saving, editing, and reminders |
| `sw.js` | Keeps an offline copy of the app |
| `manifest.webmanifest`, `icons/` | Let the app be added to a home screen |
| `HANDOFF.md` | Project status, decisions, and next steps |

**When you change any app file, also change `VERSION` in `sw.js`.** Otherwise,
people who already use the app will keep seeing the old copy.

## Limitations

- Reminders only work while the app is open on screen. A locked phone or a
  background tab can pause them. Do not use them for safety-critical timing.
- Vibration depends on the browser and device. iPhone browsers generally do not
  support it. The on-screen reminder still appears.
- Clearing browser data erases your edits and progress. There is no backup or
  sync between devices.
- If the app is open in two tabs, the last change saved wins.
- After an update, the new version appears once all of the app's tabs have been
  closed and it is opened again.
- The six steps are a general summary. They do not cover removing locks,
  restarting equipment, shift changes, or group lockout.

## About the steps

The starting wording is a plain-language summary based on the general order in
OSHA's lockout/tagout standard,
[29 CFR 1910.147](https://www.osha.gov/laws-regs/regulations/standardnumber/1910/1910.147).
Rules differ by country and site.

**Not yet reviewed by a qualified safety person. That review is required before
any workplace use**, and again whenever the wording changes.

## Contributing

Open an issue first, then a small pull request. Read `HANDOFF.md` before you
start. Never add passwords, keys, or confidential site procedures.

## License

[MIT](LICENSE)
