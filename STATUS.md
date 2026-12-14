# STATUS — Director's Desk

Read this first. Update it with every change. Keep it under one screen.

**Last updated:** 2026-12-13
**Live:** https://ovidemetrian.github.io/directors-desk/
**Version:** cache `desk-v100` (sw.js)

## Where it stands
- **Desk** (`index.html`, tablet 10"+ / PC): working simulation. No real gear connected yet.
- **Crew Radio** (`radio.html`, phone): works in the browser. The Android APK installs (needs developer mode) and is waiting for a show box to connect to.
- **Show box** (`showbox/`): local server with relay, QR join and Q-SYS QRC bridge. Runs against a mock Core only.
- **Splash** (`showcase.js`): approved by Ovi on Nov 30 and live. Black with the horizon from the first frame (sw.js adds the cover), the scene fades up, DIRECTOR / DESK flies in from the horizon (3 s) in the app's own font (`splash-font.css`, no Google), then dissolves over 2.5 s into the story. The story ends on the same DIRECTOR / DESK frame (dissolve in), with 60s show / Open desk. Each loop opens with the title flying in again. Yellow middle key. Business-brochure tone, no AI lead, no HUSH, EpicOS (never Ubuntu), credits only on the last page.
- **Connector test bench** (`connector/`, Dec 10): see below.

## How changes go out
- Test first, then live: changes go behind a test link (`?new`) until Ovi checks them on his phone and says "make it live".
- My test browser is not his phone: never call a visual change done until he has seen it.

## Next milestone (the only one)
Desk drives a Q-SYS Core in **Q-SYS Designer, Emulate mode**, through the show box.

## Open bugs
1. Read-back: FIXED and LIVE (Dec 9). ✓ now comes only from the Core's answer via the show box. No box: "sent · not verified: no Core". Lights, camera, stream: "not verified: no gear link" (no box reads them yet). Core refuses: ✗ "at the Core". Live link keeps the old check until approved (flag `CORE_RB` in desk.js).

## Next after the milestone
- Video (Dec 9, live): `video.js` adds a **Video** screen: switcher (PVW/PGM, CUT, AUTO, mix time, lower thirds, FTB human only), routing of 8 sources to 8 screens/outputs, playback clips, BACKSTAGE backgrounds as GFX, record + stream status. Gear-neutral action map (`VideoDesk.actions`); every key logs "sent · not verified: no video link". Next: pick the first switcher to link (ATEM, vMix, OBS or NDI) and add its connector to the show box; Claude video tools after that.
- SOUND ✦ VIDEO ✦ LIGHTS (Dec 9, live, `dept.js`): three department keys + ALL under the header, each in Ovi's key colour (SOUND dark blue, VIDEO cherry red, LIGHTS orange-yellow), same colour on its panel. Scenes renamed ACTION: one GO moves sound, video (`VideoDesk.scenePatch`) and lights. First splash frame only: four raised keys, SOUND (red) · LIGHT (yellow) · CAMERA (blue) on one row, ACTION (green) underneath. The splash is ONE clean entrance: no story pages, no Back/Pause/Next, no dots; clapperboard (clapper.webp, keyed from Ovi's image) above the title; SOUND/LIGHT/CAMERA/ACTION are flat semi-transparent labels, not keys; tap anywhere or 8 s on screen opens the desk. The "whole show on one desk" page is removed from the splash on `?new`. Later it becomes plain information text on the first page. 

## Connector test bench (Dec 10, new page, test link)
- `connector/` (own PWA): `index.html` test bench, `spec.html` spec v0.1 (square stage, Back / Test bench / Next), `manifest.json`, `sw.js` (cache `connector-v2`, never caches `/box/`).
- Split view: left SIMULATION (what the Desk ordered, answered by simulated gear, tag "simulated", never a green ✓), right REAL GEAR (only the gear's own answer turns green). Rows differ → amber outline on both sides.
- Under 640 px (phone, folded fold): one side at a time, SIMULATION / REAL GEAR keys. 640 px and up (tablet, open fold): both sides.
- Keys: SOUND red (presenter mic), LIGHT yellow (stage wash), CAMERA blue (next camera), ACTION green (GO: mic live, wash 80%, Cam 2).
- Real side: from a show box, SOUND sends `mute:pres` / `live:pres` to `/box/action`; ✓ only when the Core reads back. LIGHT and CAMERA: "no connector on the box yet". On GitHub Pages: "not sent · no box".
- MADE BY OVI badge (own, draggable) opens the spec. Name of the standard: **IUDC** (locked by Ovi Dec 13; domain iudc.io, bought Dec 10 at Cloudflare, redirects to mediacontentdelivery.com for now).
- Open question: department colours differ between the splash (SOUND red, CAMERA blue) and `dept.js` (SOUND dark blue, VIDEO cherry red). The bench follows the splash. Ovi to decide.

## Rules that don't change
- Dec 13: IUDC spec v0.2 (`connector/spec.html`, 14 pages) and CONNECTORS.md: HUSH protocol (sound silent, screens and stream slate "Technical difficulties · Please stand by", lights to a safe hold look, human release; both ways through every connector; per-device proof; priority over cues) and the physical HUSH key (USB, flip cover, one keyboard key; wired backup). Next: the Desk listens for that key (desk.js, too big for the connector push: needs another route).
- Dec 13: `connector/preshow.html` pre-show test, same split as the bench: 7 steps (crew COPY, connectors introduce, sound / light+video read-back, HUSH and RELEASE by hand only, one clock). READY TO GO only when every real row is confirmed; rehearsal-only shows REHEARSAL PASSED. Spec page 13. Real side today: sound and HUSH via `/box/action` and `/box/hush`, clock from the box; crew, connectors, lights and video wait for their connectors.
- Vendor-neutral: the desk speaks its own actions (sound, video, lights); each brand is one connector on the show box, speaking that gear natively (no adapting, no converting). Any brand can connect, none is built in. No single-vendor code in the desk. The open standard: CONNECTORS.md (name: IUDC, iudc.io) and `connector/spec.html`.
- HUSH and Blackout: human only, never in the grammar.
- Claude never suggests or predicts during a show. It verifies and settles the next step with the Director.
- The show runs the same with or without AI. No internet needed at showtime.
- No "small computer", no periods at line ends on the splash.

## How we work (to save tokens)
- One task per chat. Batch all fixes, one push.
- Read STATUS.md, then only the files the task touches.

- Dec 10: floating badge now reads MADE BY OVI (twice round the rim), aria label too; small credits keep "built with Claude" (the small credit line in desk.js still says "Made by Ovi with Claude": desk.js is too big for the connector push, left as is). Ovi's reason: not too much cloth around the human element.
- Dec 9: Ovi said "just make it work": everything from the `?new` link is now live on the plain link.
