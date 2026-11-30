# STATUS — Director's Desk

Read this first. Update it with every change. Keep it under one screen.

**Last updated:** 2026-11-30
**Live:** https://ovidemetrian.github.io/directors-desk/
**Version:** cache `desk-v64` (sw.js)

## Where it stands
- **Desk** (`index.html`, tablet 10"+ / PC): working simulation. No real gear connected yet.
- **Crew Radio** (`radio.html`, phone): works in the browser. The Android APK installs (needs developer mode) and is waiting for a show box to connect to.
- **Show box** (`showbox/`): local server with relay, QR join and Q-SYS QRC bridge. Runs against a mock Core only.
- **Splash** (`showcase.js`): FROZEN until the Q-SYS test. Three pages, business-brochure tone, no AI lead, no HUSH, EpicOS (never Ubuntu), credits only on the last page.

## Next milestone (the only one)
Desk drives a Q-SYS Core in **Q-SYS Designer, Emulate mode**, through the show box.

## Open bugs
1. Claude's "read back ✓" reads the desk's own state, not the Core's answer. It must wait for the show box's Core read-back, or say "not verified: no Core".

## Rules that don't change
- HUSH and Blackout: human only, never in the grammar.
- Claude never suggests or predicts during a show. It verifies and settles the next step with the Director.
- The show runs the same with or without AI. No internet needed at showtime.
- No "small computer", no periods at line ends on the splash.

## How we work (to save tokens)
- One task per chat. Batch all fixes, one push.
- Read STATUS.md, then only the files the task touches.
