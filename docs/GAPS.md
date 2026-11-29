# Gaps register

What the studio, its tutorials, its documents and its tests do **not** cover yet, kept in one place so each release can close some and say so. Started in **2.47.0** with an audit of everything since 2.39.

How to use it: before a release, move what the release closed into *Closed* with the version, and add what it opened. [RELEASE.md](RELEASE.md) has this as a checklist item. Items marked **(maintainer)** are decisions or facts only the project's owner can settle; nothing here blocks a build.

## Open (as of 2.87): what is next, in order

**Held fixed until these are done: no new looks and no new agent tools.** The Visuals have 40 looks and the agent has 30 tools; what is missing now is proof and the parts of the product that were ranked and never started.

*Next, from the Record-first direction (2.88)*
- **Rooms** (named spaces for a sample: Dry booth, Tavern, Tiled bathroom, Stairwell, Subway platform, Concert hall, Opera house, Canyon amphitheater, Stone cathedral; modelled in the browser, never a real venue name such as Red Rocks) with a room dial, then **the Booth** (Shower mode's engine without the hidden door, fog and joke titles; its own song list becomes the Setlist).
- **Samples are in the backup zip and in folder sync (2.88)**; GitHub sync keeps skipping audio, as it does for every recording. A crash during a long recording still loses it (no recovery chunks yet): that comes before the Booth. A sample deleted on one computer is put back by another that still has it until it is deleted there too (no tombstones yet).
- The start card still leads with the song-shaped ways in below Record; the start card's Rooms are named as rooms (Writing room, Stage, Practice room, Control room) and say which workspace each opens; renaming the workspaces on the studio bar itself (Songwriter, Studio, Practice, Full Rig) is a later, optional step.

*Needs you (maintainer)*
- **Legal** (docs/LEGAL_SETUP.md; the email addresses are set up and the DMCA agent is registered, renew by late 2029; governing law is named: Kansas): a lawyer's read before the audience grows. The pages are honest about each of these being unset.
- **Repository settings** (docs/REPO_SECURITY.md): protect `main` with a ruleset, turn on secret scanning and push protection and private vulnerability reporting, set the Actions fork-approval rule, check Cloudflare Workers Builds, and keep your email private for new commits. None of these can be set from a commit.
- **Markdown for agents: add the Transform Rule** (CLOUDFLARE_SETUP.md, Part K, two minutes), then press Rescan in Agent Readiness. The Markdown files ship with 2.87.1; the rule is what sends `Accept: text/markdown` to them.
- **Network Error Logging is on at Cloudflare.** The live site sends `nel` and `report-to` headers (Cloudflare ▸ Speed ▸ Network Error Logging). PRIVACY.md and CLOUDFLARE_SETUP.md say it is off; switch it off, or say so in PRIVACY.md.
- **Bing Webmaster Tools:** press Verify (the tag is live) and submit the sitemap. Google Search Console steps are in SEARCH_IDENTITY.md.
- **Scan guard** (scripts/scan-guard.mjs) has never run against the real zone: a dry run first (CLOUDFLARE_SETUP.md, Part J).
- **MCP bridge** is verified with the official MCP TypeScript SDK client (tools list, a song made and mixed, a WAV saved); try it once in Claude Desktop or Claude Code (AGENT_API.md).
- **Hardware pass** for WebXR and WebGPU (HARDWARE_CHECKLIST.md).

*Product, from the assessment below (each closes an item, none adds a surface)*
1. **Setlist and rehearsal**: order songs, carry tempo, key and capo per song into Showtime, rehearse the transitions.
2. **Takes by section**: alternate takes kept per section, chosen without cutting audio by hand; and the take figures on the lanes.
3. **An artist page**: a portable page of finished songs with credits (Drops expire; the share page is one song).

*Engineering*
- Next rooms, by size: the guide (60-guide, 53 kB), the agent tools (72-agent, 50 kB), the neural pane (14-neural, 40 kB), the looks (66-looks, 36 kB). The compressed budget is 720 kB; the page is about 677 kB.
- The full e2e suite is 100 files and about 35 minutes; CI runs it twice per push. Splitting it into a fast set (every push) and the full set (before merge) would halve that.
- Per-section looks and the Stage scenes are separate systems (Auto look maps three section types to three looks); joining them is a design decision, not a bug.

## Closed in 2.88.0

- **Nothing on the start screen said "record something".** Record is the first button, and a recording is a sample on a shelf, usable in any song.

## Closed in 2.87.2

- **CI actions were pinned by tag, and the repository had no code scanning or owners file.** Pinned to commits, CodeQL added, CODEOWNERS added, and `npm run audit` holds all three.

## Closed in 2.87.1

- **Crawlers hit 404s on `/favicon.ico`, `/apple-touch-icon.png` and `/llms-full.txt`, and the Agent Readiness scan found no Content Signals or Markdown.** The Markdown, the signals, the root icons and an API catalog for the in-page tools now exist and are held by `verify:site`.

## Closed in 2.87.0

- **The README pictures, the Visuals guide text and `set_visuals` had fallen behind.** The 75 screenshots are regenerated from the current build; the user guide starts with an index by task and describes the Visuals as they are now (the old Visual Instrument paragraph is gone); `set_visuals` reports each look's group and its own dials and sets them (`options`). The release gate now checks the `no-transform` header that keeps Cloudflare from injecting scripts. Tested in `e2e-agent-music`.
- **The MCP bridge had only been tried by our own test.** It now has also been run by the official MCP SDK client: 33 tools listed, a song written, mixed and saved as a WAV.

## Closed in 2.86.0

- **The layout wasted space.** Empty boxes beside the Visuals controls, a blank reserved column, a clipped transport and a blank block on the phone are gone. Tested in `e2e-space`.

## Closed in 2.85.0

- **The hosted page kept growing past its size limits.** The look worlds and Backstage are now rooms (about 100 kB minified, 34 kB compressed, off the first load) and the compressed limit is back at 720 kB. Tested in `e2e-lazy-rooms`.

## Closed in 2.84.0

- **An agent could chord a song but not make music.** Now it can write drums, keys, bass and lead notes, arrange sections, hear the result as numbers, and (through the bridge) save a WAV. Tested in `e2e-agent-music` and `mcp-bridge.test.mjs`.
- **Backstage was a room, not part of the studio.** Now a palette, a drawer and a console toolkit, switchable in Settings ▸ Backstage. Tested in `e2e-backstage-everywhere`.

## Closed in 2.83.0

- **There was no look about how music moves between chords.** The Voice-Leading Web places chords by the fewest semitones their notes travel, walks the song through it, draws the voices of each change and offers smooth ideas. Tested in `e2e-voiceleading`.

## Closed in 2.82.0

- **The Neural Map had one control in the Visuals (Glow).** Now its own Settings (layout, colour, layers, what to show, sizes, camera with Follow the chord, how many notes stay on screen, Pre-train / Forget), and three more looks on the same network (Fifths Tower, Chord Web, Song Journey). Tested in `e2e-neuralx`.

## Closed in 2.81.0

- **The Visuals were a wall of thirty-five looks, with controls that did not all apply.** Now four purpose groups of the looks you chose to keep, the rest under More looks, one Settings panel that shows only what applies (and only applies what suits), and a Saved menu. Added Chladni Plate and Pitch Trace. Still open: the seventeen looks under More looks could be removed outright (it would slim the page and win back the size budget); a Stage scene cannot yet be made from a look in one click (the Stage designer has its own scenes with their own trails, kaleidoscope and glow); looks do not yet change by song section from here (the Stage's per-section scenes do); the agent tool `set_visuals` does not know the new groups or per-look options.

## Closed in 2.80.0

- **More geometric, theory-and-physics worlds, with dials of their own.** Pitch Spiral, Rhythm Polygons and Overtone Series, a per-world options panel, and a spiral layout for the hexagon field. Still open: the other worlds have no per-world options yet (only these three and Soundprint), the agent tool `set_visuals` cannot set a world's options, Rhythm Polygons shows only the song's drum pattern (not a recorded drum take), and the cents offsets in Overtone Series are hidden below the frequency where the analyser's bins are too wide to tell. The page is 687 kB compressed against a 720 kB limit (raised from 700 in 2.80): moving the visual worlds into rooms, loaded on first use, would win it back. Ideas not yet built: Pitch Trace for singers, Song Arcs, Chladni plates, Consonance Web, Voice-Leading Braid, and a modulation matrix.

## Closed in 2.77.0

- **The Visuals were thirty looks with no shared idea, two rows of controls and no way to reshape them.** Now five families, one design drawer, a hexagon field with its own dials (shape, layout of pitch, how it listens) and glow, trails and mirror on every world. Still open: the other worlds have no dials of their own beyond Finish (each draws its own geometry), the agent tool `set_visuals` does not yet take a design, and a design is not yet carried inside a song or a share link.

## Closed in 2.76.0

- **What the studio hears** gathers the key, range, tempo and structure of the open song into one labelled page with apply and undo. Still open from the assessment: show take figures on the lanes and per section, setlist and rehearsal, takes by section, an artist page. Not yet: chord recognition from recorded audio into the chart (the chart import and stem analysis do it for imports), melody extraction, automatic section identification from audio.

## Closed in 2.75.0

- **Nothing helped you choose between takes.** The coach grades live playing, but recorded takes were never measured against the song. **Compare takes** reads each take's timing against the grid, a voice's pitch against the key, level and noise, side by side, labelled measured or estimated, and changes nothing.

## Product assessment (2.75, updated 2.76): the next opportunities, in order

The song is already one shared project (sections, words, chords, tab, band, mix, takes, versions, credits, soundprint), so the gaps are in what the studio *tells you* about it and in getting to the stage:
1. **Compare takes** — done in 2.75. Next step: show the figures on the lanes, and per section, so the best chorus and the best verse can come from different takes.
2. **What the studio hears** — done in 2.76. The page for the open song: key, tempo steadiness, range, structure, each labelled measured / estimated / suggestion, each with one-tap apply and undo. The detectors exist in six places; nothing gathers them.
3. **Setlist and rehearsal** — there is no setlist. Order songs, rehearse the transitions, carry tempo, key and capo per song into Showtime.
4. **Takes by section** — alternate takes kept per section, chosen without cutting audio by hand.
5. **An artist page** — a portable, self-contained page of finished songs with credits; Drops expire after 7 days and the share page is one song.

## Closed in 2.74.0

- **The sound was stereo-only, and there was no way into VR.** Added **spatial audio** (the band placed in a circle around you on headphones, with a Spin; HRTF panners re-routing only the live mix, so takes and bounces are unchanged) and an **experimental WebXR** mode that shows your live visuals in a headset (its own WebGL context, feature-detected, absent where unsupported). Spatial audio is fully tested; the VR render path is device-only and cannot be verified here, so it is gated and fails safe.

## Open (toward rivalling a game)

- **Verify WebXR on a real headset** and deepen it (per-eye scene rendering rather than a head-locked panel; place the Arena stage around the viewer; controllers). Needs hardware.
- **WebGPU fast-path** (compute shaders) on the GPU engine — needs hardware with WebGPU to test.
- **Light-spill onto the performer** (tint the camera cut-out from the scene), an **OffscreenCanvas + Worker** render loop, and more GPU looks.

## Closed in 2.73.0

- **No 3D set to perform inside.** Added **Arena**, a GPU look that renders a perspective 3D stage (a reflective floor to a lit horizon, reactive light columns, a starry sky in the chord's colour). With the green-screen camera look you stand inside it — the music-video stage. No raymarching, so it stays fast; falls back to 2D with no WebGL2.

## Closed in 2.72.0

- **The GPU engine had one look and no simulation layer.** Added a reusable ping-pong simulation layer (float render targets where available) and two living looks on it: **Ripple** (a wave-field / cymatic plate driven by the bands and the beat) and **Life** (a Gray-Scott reaction-diffusion of glowing organisms fed by how loud you play). Sound made into physics and into life. Both obey the Calm/no-flash rules and fall back to 2D with no float support.

## Closed in 2.71.0

- **The visuals were 2D-canvas only — the ceiling on how cinematic they could look.** Added an inline **WebGL2 GPU engine** (particles + a real bloom glow, reused by future looks) with a first GPU look, **Stardust**, in the Behind-you group. It blits onto the 2D visuals so overlays still work, falls back to 2D with no WebGL2, and obeys the Calm/no-flash rules. First step toward GPU cymatics, a 3D stage and WebXR.

## Closed in 2.70.0

- **The vocal board had no pitch correction, no standalone compressor, and no tone/warmth control**, and a few pedals could run the output hot. Added **Tune** (pitch-correct to the key or chord, gentle to hard), **Leveler** (a compressor), **Warmth & Air** (a tone tilt with tape-style saturation) and an always-on safety limiter + hard clamp so the board can't clip. A **Crooner** preset and a **Spring** reverb give the nostalgic jazz/oldies voice.
- **The “Behind you” backdrops didn't show the sound itself.** Added **Cymatics**, **Spectrum** and **Waveform** — standing waves, the live spectrum, and the waveform as oscilloscope traces — made for music-video takes that make what you hear visible.

## Closed in 2.69.1

- **The honeypot taxed every scanner the same, with no way to actually stop a persistent one.** Past 3 hits from the same IP in an hour, the Worker now blocks it outright via Cloudflare's own API (`worker/honeypot.mjs`), and the WAF Custom Rule alternative (edge-level, before the Worker runs) has exact paste-in syntax rather than a vague mention. Both are opt-in setup steps (`CLOUDFLARE_SETUP.md`, Parts C and I); nothing changes until the site owner does them.

## Closed in 2.69.0

- **A handful of Practice lesson steps that described a shape drew nothing** — an empty box between the text and the tempo row. The five that describe a shape (open strings, the pentatonic box, a bend, vibrato, landing on a chord tone) now draw it.
- **Practice taught technique but not harmony or genre.** Two new paths: **Progressions** (six named chord progressions — the three-chord song, the pop progression, 12-bar blues, the jazz cadence, the Andalusian cadence, the minor loop — each played through with the band) and **Styles** (what makes Blues, Rock, Funk, Country, Pop and Reggae sound like themselves, each with a representative riff).
- **Scanner/bot probes for `/.env`, `/wp-login.php` and the like weren't addressed anywhere.** A short, well-known list of them is now deliberately routed into the Worker and taxed: the same empty 404 they'd always have gotten, trickled out over a few seconds instead of answered at once (`worker/honeypot.mjs`). A decompression/zip bomb was asked for and refused — a denial-of-service payload is a risk to everyone near it, including the site itself, whoever it's aimed at; an optional Cloudflare WAF Custom Rule (`CLOUDFLARE_SETUP.md`) is offered alongside it for anyone who'd rather block the same list at the edge instead.

## Closed in 2.68.0

- **“I’m mostly a” shaped only the ways in.** Songwriter, Studio and Practice adapt to it now, and a chip beside the workspaces changes it.
- **Practice was thin for singers.** 🎤 Singing: four lessons the coach follows by ear, on a keyboard, in the singer's own range; a singer's Today is sung.
- **On a phone the ways in led to older, shorter sessions.** They have journeys on the phone's own screens.
- **The headline described features** (“Record it. Split it. Write it down.”). It's “Your song, start to finish.”

## Closed in 2.67.0

- **The start page's buttons did and didn't lead somewhere.** Three of six landed outside the four workspaces (the old Record and Show layouts, or a panel missing from the tab strip), and for a returning visitor all six just opened the last song. Four ways in now, one per workspace, each with a journey; the six tasks land in a workspace; returning visitors are routed.
- **No journey for a whole song.** *A song, start to finish* goes from an idea to sending it.
- **Guided sessions assumed a guitarist.** The ways in ask what you mostly do and lead a singer, a guitarist and a newcomer differently.

## Closed in 2.66.0

- **Learn was a window over Practice:** the band, the tempo, the tuner and the fretboard were behind it while you played. It's Practice's own panel now, and a lesson opens in it.
- **The Rig showed all sixteen units, open, all the time** (a wall of knobs). The board shows the pedals on it, and the one you pick, large.
- **⚙ ▸ Earlier / Later** could swap a pedal with an unused unit, so nothing visibly moved.

## Closed in 2.65.2

- **Soundprints were kept in this browser only.** They travel with backups, folder sync and GitHub sync, merged so neither device loses one.
- **CI on main ended "cancelled"** every time: the Firefox pass hung until GitHub's six-hour limit. It stops after 20 minutes now, and names the step it hung in after 8.

## Closed in 2.65.1

- **A song's soundprint was kept as it came.** A song from someone else (a link, a backup, sync) keeps its print only in the print's own shape, capped at 4,000 characters; a sound file over 400 MB is refused before it is read; an unknown Soundprint world in the settings draws Print.
- **The small pages and the site's service worker shipped unminified.** The Drops pages, the journal move pages and `sw.js` are minified by the site build, with the same token check as the app.
- **ARCHITECTURE.md had no entry for fourteen parts** (09e, 13b, 16b, 24b, 25b, 39a–d, 46b, 63c, 63d, 92, 93). Every part is listed now.
- **Documents still described six workspaces** (TESTING, SECURITY_MODEL, PRIVACY, the user guide, the public guide's Showtime page).

## Closed in 2.65.0

- **The workspace and Visuals bars took up to six rows.** One row each, with ⋯ More; the collapsed arrangement is an edge rail like the sidebars.
- **A stray vertical scroll bar on the panel tab strip** (a 1 px overflow).

## Closed in 2.64.0

- **Six workspaces, two pairs of them alike** (Performer and Creator Studio, Practice and Teacher). Four now, and one ★ Showtime.

## Closed in 2.63.0

- **Two switches for how much shows** (Tools and Simple). Simple is the only one.
- **Panel tabs squeezed out of sight** on desktop by the band strip.

## Closed in 2.62.0

- **Soundprint was hard to find.** It's a look in the Visuals now, with doors in the drop strip and the Studio workspace (then Creator Studio).

## Closed in 2.61.0

- **Sound as art.** Soundprint turns any sound into a print, four moving worlds, a reading and an ambient piece, shared as a 1 kB link that never carries the sound.

## Closed in 2.60.0

- **No community page.** Drops is a public showcase, reviewed first and gone after 7 days. It's switched on by the owner (CLOUDFLARE_SETUP.md, Part H).

## Closed in 2.59.0

- **Two people working over the same famous song** had no way to line up their own copies. Load your copy does, from a 400-byte fingerprint.
- **Covers couldn't become your own songs.** Make it ours swaps the record for the band.

## Closed in 2.58.0

- **No way to say "this bit" while writing together.** Comments are pinned to a moment and travel with the song.
- **No help with rhymes or syllables beyond guesses from spelling.** The lyric helper has a 31,000-word pronouncing dictionary.

## Closed in 2.57.0

- **Finishing a song happened elsewhere.** Finish it masters to a streaming target with a real limiter, a fair Before / After and reference matching, and makes the release package with credits and splits.
- **"Nothing is uploaded" claims** that stopped being the whole truth with GitHub sync and Send with recordings are corrected across the app, the guide and the README.

## Closed in 2.56.0

- **Each round of Writing together opened as a new song** (opened by 2.51). It can now be added as a new version of the song you have.
- **Nothing showed where songs were kept.** The 🛡 chip does, with a weekly reminder when they're only in this browser.
- **No named versions.** ✓ Versions keeps them, with their recordings, and they travel with sync.

## Closed in 2.55.0

- **Lanes couldn't be taken to another app lined up.** Band parts went through the master limiter, stems started where the track did, and takes were bare clips. Now every lane saves from the first beat, without the master section, and 📦 Export makes the whole set with a premaster and a README.
- **Relative links could pile up** when the offline copy served the studio at another address. Fixed in the service worker and in the page.

## Closed in 2.54.0

- **Song links couldn't carry audio:** they now can, sealed in the browser and kept 7 days (Send with recordings).
- **There was no takedown route:** recordings in links have **⚑ Report**, and the owner can remove them (CLOUDFLARE_SETUP.md, Part G).

## Closed in 2.53.1

- The site had a second copy at its `workers.dev` address. That address and the preview addresses are off; `verify:site` keeps them off and fails a release if a private file (`.env`, `.dev.vars`, a key, a Wrangler file) is committed or deployed.

## Closed in 2.53.0

- The story behind the studio was only at the end of Help. It now has its own page, a line on the first page, and structured data linking the author's profiles.

## Closed in 2.52.0

- Since 2.50, every request went through the Worker and counted against the free plan; now only the pages that need it do.
- The service worker saved the page twice and re-fetched saved files on every visit, and the sample shelf was fetched four times a visit. A later visit is now one request.

## Closed in 2.50.0

- The Daily has its own address, `journal.the-daily.studio`; the old `/journal/` address forwards to it (the page that moved a journal between them was removed in 2.88).

## Closed in 2.49.2

- From the live-site evaluation (SECURITY_MODEL.md):
  - jsDelivr is narrowed to the camera library's folder;
  - the 404 page has a policy;
  - there's a `security.txt`;
  - CI's token is read-only, and Dependabot is on.

## Closed in 2.49.1

- The first page flashed the first-visit card, in the default colours, before Welcome back. The card now waits until it's laid out, and the saved theme is set first.
- People coming back had no way to the goals. They now sit under Pick up where I left off.

## Closed in 2.49.0

- The phone's Words screen showed one section at a time, and its ＋ offered five kinds and always added at the end. It now has the song map, a 📄 Song sheet, every section kind placed after the current one, and a ⋯ menu for each section.
- Writing had no next step from the sheet. Perform, Send and Print are now at its foot.

## Closed in 2.48.1

- Whole song needed a lot of scrolling and left most of the screen unused. It now opens as a chord sheet in columns, with repeats shortened, editing in place and a full-screen mode.
- Nothing stopped two parts declaring the same function; the build now refuses it.

## Closed in 2.48.0

- Seeing the whole song in Write: Write showed one section at a time, and ＋ could only add a Verse or a Chorus. Now there's **☰ Whole song**, a song map, and a menu of every section kind with names and chords filled in.
- Perform had one layout: controls at the bottom and the words in the middle. **⚙ Layout** now offers controls top right, at the bottom or hidden, the words at the bottom like a sing-along or in the middle, four text sizes, the song map, and a Sing-along view.

## Closed in 2.47.1

- **Neutral names** for the drum machines and the sub bass: Deep Machine (was 808), Club Machine (was 909) and Glide Sub (was 808 Sub). Saved songs, song links, backups and snapshots that use the old names open with the new ones (`bandRename`). The Afrobeats beat is now **Golden Hour** (was Afro Sunset).

## Closed in 2.47.0

**Tutorials**
- The **guided tour** told the 2.13 studio: a guitar rig first, a "latency chip" that moved to the status line in 2.38.1, a brand name in the first step, nothing on workspaces, ✦ Simple, the beats, Song build, vocal tuning or song links. Rewritten (`src/parts/17-tour.js`); in ✦ Simple it keeps to the essentials (14 cards), the Full Rig adds the full studio (21).
- The **phone tour** still taught the pre-2.41 sections (Play, Write, See, Stems). It now follows Words, Sing, Beats, Tracks and More (11 cards).
- The **public guide** (`/guide/`) had no page for the songwriting and singing work of 2.39–2.46. Two new pages: *Write a song over a beat* and *Sing, record and tune your voice*; *Getting started* explains workspaces, ✦ Simple, connecting first and the tour; *New lately* lists 2.40–2.46.
- `test/e2e-tour.cjs`: every tour step must find what it points at, with the card on screen, in Simple, the Full Rig and on a phone, so a moved control fails a test instead of silently pointing at nothing.

**User documents**
- USER_GUIDE.md still said "Simple is the Songwriter" and "a first visit opens the Performer" (both changed in 2.39 and 2.46), listed the essentials-only panel tabs of 2.38, told phone users to record "in *Play*", and its contents line stopped at 2.44. Fixed, with a table of each workspace's panels and tools in Simple and a section on the tour.
- README.md: highlights stopped at 2.41 and the Simple row was out of date; the roadmap still listed sidechain ducking, a groove picker, song links, pitch correction and a community gallery, all shipped. *Your first five minutes* and the panel table described the old guitar-first start and layout presets removed in 2.12.
- docs/README.md (the index) was stamped 2.13 and did not list LICENSING.md, GITHUB.md or TERMS.md.

**Licensing and legal**
- LICENSING.md carried the wrong audit date, said `/legal/` has no terms (it has had them since 2.17), counted eleven guide pages, and credited no method for vocal tuning or the 2.46.1 guitar. It now cites TD-PSOLA and the Jaffe–Smith extensions, says the instruments of 2.45–2.46.1 are code with nothing sampled or measured from anyone else, adds a dates-only note on patents, and records the style names "808" and "909" as an open item. THIRD_PARTY_NOTICES.md has the two new citations and the style-name note.
- TERMS.md: the beats and the band are yours to use; a song link carries the song itself. (Added under *Your content*, so the sharing terms people confirm are unchanged and nobody is asked again.)
- PRIVACY.md said it was last checked against 2.19.1, had no row for vocal tuning, singing on a phone or the band, and said the studio's rooms are fetched "the first time they are needed" when the offline copy fetches them all on install. Fixed.
- SECURITY_MODEL.md was stamped 2.13: no song links (untrusted input in the address), no rooms and their integrity hashes, no tuned takes, no phone microphone. Added.

**Tests**
- `test/e2e-privacy.cjs` had not been widened since 2.19.1. Its session now taps a beat with Song build, makes and reads a song link and tunes a take and puts it back, and still makes no request to any other site.
- TESTING.md's table was missing sixteen suites (agent, goals, chord sheets, share, tip jar, GitHub and more). All listed now.
- HARDWARE_CHECKLIST.md had nothing after 2.12. Section 15 covers what only ears and real devices can judge: the beats and the sub bass on real speakers, the guitars folded to mono, Song build, tuning a real voice, singing on a phone, song links through chat apps, and the tour.

**Agents and machine-readable files**
- `llms.txt` listed the renamed `open_shower_mode` as a tool with a garbled line; only the tools table is read now, and `verify-site` checks it.
- An agent answer still pointed at `open_shower_mode`, renamed in 2.27.
- Agents could not reach the band of 2.39–2.45. `set_band` now takes a beat, the kit, the bass and keys sounds, the rhythm guitar and Song build; `edit_section` takes a section's energy. New optional inputs, so the API stays at version 2.

**Housekeeping**
- RELEASE.md tagged `v2.13.0`, pointed at the 2.8.0 changelog entry and listed "known limits at 2.2". Now version-neutral, with smoke tests for song links, rooms, beats and tuning.
- `package-lock.json` said 2.38.1.

## Open

### Product
- **Singing lessons hear pitch only:** no words, vowels, breath, vibrato or slides, and no timing against a click. There are four lessons; harmony singing, intervals by ear and singing the open song's melody phrase by phrase are still to write.
- **Learn on a phone** fills the screen, so no journey card sits over it; the phone's Studio journey has no video step (the phone has no workspace bar).
- **Someone new to music and a producer** get their own Songwriter (and a producer's Studio), but Practice as it comes; a keyboard player or a bass player has no setting of their own.
- **Adapting stops at tools, tabs and sidebars.** The demo song, the tones on offer and the tour are the same for everyone.
- **The older guided sessions** (`src/parts/60-guide.js`: play, write, hum, record, loop, split, show) are still written for the full studio and a guitar. They work, but in ✦ Simple some steps point at panels the workspace does not show, and none is about singing on a phone. A singer's session (beat → words → sing → tune → send) would match 2.41 and 2.46.
- **First-open hints and Help text** for each tab were not re-read for 2.46's per-workspace Simple.
- **Agents** cannot tune a take, read or set the vocal pedals, or make a song link (`export_song` gives text formats only). Tuning edits a recording, which the tools have so far never touched; that is a decision, not an oversight.
- `get_song` does not return section energies or whether Song build is on (`edit_section` and `set_band` answers do).
- **Per-room usage:** the offline copy fetches every room on install, so the host's request counts cannot show which rooms people use. This is privacy-friendly and probably right; recorded so nobody reads the counts as usage.

### Gigging (opened by 2.66)
- **No setlist yet:** the songs of a set in order, each with its tone and scenes, stepped through with a foot pedal or MIDI, and a gig view that shows now and next in large type. Songs don't remember a tone of their own either.
- **Scenes hold the whole rig;** there's no per-scene "only these pedals change" (as on some floor units), and no expression-pedal mapping to a knob beyond MIDI-learn.
- **The board's look per pedal is a colour and a label;** no pedal skins or photos.

### Song structure (opened by 2.48)
- The **Stage** panel's prompter and the lower third have none of Perform's layout choices.
- Sections can be reordered with ↑ ↓ but not dragged on the map.

### Soundprint (opened by 2.61)
- **Prints can't be dropped** to the public page yet. A soundprint gallery could use Drops' review, with the print instead of audio (no copyright question).
- **No vertical (9:16) video** for stories; the video is square.
- **The reading is a guess** from about a kilobyte: it hears one key for the whole sound, and chords only from the key's own (no borrowed chords).
- **No caption or location** on a print, by design for now.

### Drops (opened by 2.60)
- **Off until the owner sets it up** (public bucket, copyright agent, takedown email: CLOUDFLARE_SETUP.md, Part H).
- **The review queue doesn't notify you.** Check /drops/review/.
- **No block list:** an account can be stopped only by declining its drops.
- **No reactions, comments or "versions of this"** on the public page yet. The link to the song is how people answer.
- **The public page isn't in search engines (`noindex`).** Drops come and go; turn indexing on if you want it.
- **No cover art.**

### Load your copy (opened by 2.59)
- **Only the start is matched,** not the speed. A copy at a slightly different speed (a sped-up upload) lines up at the start and drifts; the studio doesn't stretch it yet.
- **The match looks at the first three minutes** of the copy for the first 40 seconds of the song. A copy with a much longer intro wouldn't be found.
- **A cover with the same arrangement** can match, which is usually what you want.
- **Make it ours** takes the chords, tempo, key and drum groove. It doesn't take the melody or the bass line note for note.

### Comments and the lyric helper (opened by 2.58)
- **Comment markers on the ruler can't be clicked yet:** use 💬 Comments to jump to one. Comments don't show in the whole-song sheet or Perform.
- **Replies:** a comment is a single note; there are no replies under it.
- **The phone** has no 💬 Comment button yet; comments made on a computer travel to it with the song.
- **The rhyme list includes some rare words** (doe, fro, hoe) among the common ones, and knows only words in the CMU dictionary. Slang and names fall back to spelling rules.
- **English only.**

### Finish it (opened by 2.57)
- **Cover art** isn't made or checked; the README says what's usually needed.
- **There's no ISRC or UPC.** Distributors issue them.
- **Splits are a record, not a contract.** The README and credits say so.
- **There's no MP3 or AAC in the package:** distributors want WAV. A compressed preview could come from the existing M4A export.
- **Mastering is one chain:** tone, glue, limiter. There's no multiband compression or stereo-width control.

### Versions (opened by 2.56)
- **The phone** has no journey strip, 🛡 chip or Versions window yet: they live in the song bar, which the phone layout doesn't show. Versions made on a computer still travel to the phone through sync.
- **You can't play a version without going back to it** (or opening a copy). A "listen" button would need a second song loaded at once.
- **A version's recordings sync as names only:** the audio stays on the device that made it, as with takes.
- **Two devices adding versions to the same song at the same time** keep both lists, but the song file itself still follows the "both changed: keep both" rule.

### Lanes out (opened by 2.55)
- **Dragging straight into another web app** (BandLab) depends on the browser passing a file from one page to another. It's tested in the page, not across two real windows. The desktop or the folder always works.
- **MIDI out of the band parts** (for replacing a sound in a DAW) isn't exported with the lanes.
- **The other app's tempo** has to be set by hand from the README; a tempo map in the files (BWF or an `.als` or `.dawproject` file) would set it automatically.
- **Sidechain ducking** keyed by the kick isn't heard on a bass lane saved on its own (the kick isn't playing), so it sounds a little fuller than in the mix.

### Send with recordings (opened by 2.54)
- **Browsers:** Safari before 26 and older browsers can't compress or open the recordings (no WebCodecs audio). The song still opens, and the window says why. A fallback (16-bit WAV at a lower rate) would cover them at four to eight times the size.
- **Reports** are files in the bucket that the owner has to look at; there's no notification or block list yet.
- **Recordings go as they are now:** a take can't be sent on its own, and the stems of a backing track aren't sent.

### Writing together (opened by 2.51)
- Each round of a song passed back and forth opens as a new song. The rounds aren't gathered into one song with versions yet, so someone who passes a song many times gets many copies.
- Two people changing the same section at once aren't merged: the later round simply carries its own version.

### Tutorials and documents
- The two new guide pages have **no picture** yet (`test/guide-shots.cjs` makes the others).
- `docs/screenshots/` and `guide/img/` predate 2.46 (Simple per workspace) and 2.41 (the phone); regenerate with `npm run shots` and `node test/guide-shots.cjs`, and check `git diff`.
- HOSTING.md (2.13), OPERATIONS.md (2.13) and GITHUB.md (2.21–2.22) were not reviewed line by line in 2.47. Only HOSTING.md's opening (which still said everything is inside `index.html`, untrue on the hosted site since 2.40) and OPERATIONS.md's version stamp were corrected.
- README.md still carries *What's new* sections for 2.2–2.13; the CHANGELOG is the history, and the README could drop them.
- USER_GUIDE.md has grown newest-first, one section per release. A task-first order (start, write, sing, record, play, perform, share, keep safe) would read better.

### Tests
- The jsdom smoke test (`npm test`) cannot run in some sandboxes; CI runs it.
- How the band and a tuned voice **sound** is measured by numbers (brightness, correlation, cents), not judged by ears: HARDWARE_CHECKLIST.md section 15 is the human pass.
- Not covered at all: very long sessions, large stems on low-memory phones, a full screen-reader pass, audio latency outside Chromium.
- The tour test checks that each step points at something, not that its words are true; RELEASE.md asks a person to read them.

### Security (maintainer, from the live-site evaluation)
- **Cloudflare settings:** turn off Web Analytics' automatic setup, bot detection's JavaScript and, if you can, Network Error Logging. Until then the 404 page and `/journal/` get Cloudflare's scripts, and `/journal/` gets a `cf_clearance` cookie.
- **Decide on `www.the-daily.studio`** (no DNS answer).
- **A Wrangler cache file** (Cloudflare account id and name, no key) stays in the repository's history; it is untracked since 2.53.1. Removing it from history means rewriting it, which only the owner should decide.
- **Pin the CI actions to commit hashes.**
- **Check the TLS configuration** with a public scanner; the evaluation couldn't, from behind a proxy.

### Licensing and legal (maintainer)
- **Demo words:** confirm you wrote the four lines of the demo song.
- **MediaPipe models:** confirm Google's terms before self-hosting or redistributing `selfie_segmenter.tflite` (and the hand model).
- **Patents:** none searched. The methods are decades old and the early patents have run their term; a freedom-to-operate opinion is needed before licensing the code commercially as a product.
- **Trademark:** no search for "the-daily.studio" or "The Daily".
- **Takedown contact:** recordings in links have ⚑ Report (2.54); for everything else, the contact is SECURITY.md's (GitHub). A plain email address would help a non-technical person (see the legal items under *Needs you*).
- **AI-assisted authorship:** how it affects copyright differs by country; ask a lawyer before a commercial launch.
