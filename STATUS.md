# STATUS — Director's Desk

Read this first. Update it with every change. Keep it under one screen.

**Last updated:** 2026-12-09
**Live:** https://ovidemetrian.github.io/directors-desk/
**Version:** cache `desk-v96` (sw.js)

## Where it stands
- **Desk** (`index.html`, tablet 10"+ / PC): working simulation. No real gear connected yet.
- **Crew Radio** (`radio.html`, phone): works in the browser. The Android APK installs (needs developer mode) and is waiting for a show box to connect to.
- **Show box** (`showbox/`): local server with relay, QR join and Q-SYS QRC bridge. Runs against a mock Core only.
- **Splash** (`showcase.js`): approved by Ovi on Nov 30 and live. Black with the horizon from the first frame (sw.js adds the cover), the scene fades up, DIRECTOR / DESK flies in from the horizon (3 s) in the app's own font (`splash-font.css`, no Google), then dissolves over 2.5 s into the story. The story ends on the same DIRECTOR / DESK frame (dissolve in), with 60s show / Open desk. Each loop opens with the title flying in again. Yellow middle key. Business-brochure tone, no AI lead, no HUSH, EpicOS (never Ubuntu), credits only on the last page.

## How changes go out
- Test first, then live: changes go behind a test link (`?new`) until Ovi checks them on his phone and says "make it live".
- My test browser is not his phone: never call a visual change done until he has seen it.

## Next milestone (the only one)
Desk drives a Q-SYS Core in **Q-SYS Designer, Emulate mode**, through the show box.

## Open bugs
1. Read-back: FIXED on the `?new` link (Dec 9), waiting for Ovi's "make it live". ✓ now comes only from the Core's answer via the show box. No box: "sent · not verified: no Core". Lights, camera, stream: "not verified: no gear link" (no box reads them yet). Core refuses: ✗ "at the Core". Live link keeps the old check until approved (flag `CORE_RB` in desk.js).

## Next after the milestone
- Video (Dec 9, `?new` only): `video.js` adds a **Video** screen: switcher (PVW/PGM, CUT, AUTO, mix time, lower thirds, FTB human only), routing of 8 sources to 8 screens/outputs, playback clips, BACKSTAGE backgrounds as GFX, record + stream status. Gear-neutral action map (`VideoDesk.actions`); every key logs "sent · not verified: no video link". Next: pick the first switcher to link (ATEM, vMix, OBS or NDI) and add its connector to the show box; Claude video tools after that.
- SOUND ✦ VIDEO ✦ LIGHTS (Dec 9, `?new` only, `dept.js`): three department keys + ALL under the header, each in Ovi's key colour (SOUND dark blue, VIDEO cherry red, LIGHTS orange-yellow), same colour on its panel. Scenes renamed ACTION: one GO moves sound, video (`VideoDesk.scenePatch`) and lights. First splash frame only: four raised keys, SOUND (red) · LIGHT (yellow) · CAMERA (blue) on one row, ACTION (green) underneath. On `?new` the splash is ONE clean entrance: no story pages, no Back/Pause/Next, no dots; clapperboard (clapper.webp, keyed from Ovi's image) above the title; SOUND/LIGHT/CAMERA/ACTION are flat semi-transparent labels, not keys; tap anywhere or 8 s on screen opens the desk. The "whole show on one desk" page is removed from the splash on `?new`. Later it becomes plain information text on the first page. Only on `?new`; live splash untouched.

## Rules that don't change
- Vendor-neutral: the desk speaks its own actions (sound, video, lights); each brand is one connector on the show box, speaking that gear natively (no adapting, no converting). Any brand can connect, none is built in. No single-vendor code in the desk. The open standard is EPIC LINK (CONNECTORS.md).
- HUSH and Blackout: human only, never in the grammar.
- Claude never suggests or predicts during a show. It verifies and settles the next step with the Director.
- The show runs the same with or without AI. No internet needed at showtime.
- No "small computer", no periods at line ends on the splash.

## How we work (to save tokens)
- One task per chat. Batch all fixes, one push.
- Read STATUS.md, then only the files the task touches.
