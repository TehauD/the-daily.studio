# Privacy

Last updated 29 November 2026.

**the-daily.studio does not operate user accounts, advertising, behavioural analytics, cookies or a central music library.** Most of what the studio does happens locally in your browser: what you play, sing, record, type or drop in is processed there and stays on your device. Certain optional features communicate with third-party services or temporarily store information, and this page explains each of them: who receives what, when, and for how long.

Two things are always true of a website. Loading it goes through Cloudflare, which sees your IP address and request details (item 1 below). And two optional features keep something on this site for a short time, only when you choose them: recordings you send with a song link are kept encrypted for 7 days (item 6), and songs you drop are kept for review and then public for 7 days (item 7).

Those sentences are claims about how the software behaves, so this page says exactly what *can* travel over the network, to whom, and when, and [How this is checked](#how-this-is-checked) shows which version was last verified, when, and the result.

## Who is responsible, and how to reach them

The studio is built and operated by **Tehau DeBarthe** (TehauD), an independent developer based in Kansas, United States, as an open-source project. It is run by an individual, not a company. That person decides how the few hosted features work and is the only one who can see what they hold: the account number and, for a drop, the login of the GitHub account that sent something, the encrypted recordings or the drop itself, and the reports made about them.

- **Privacy questions and requests** (to see, correct or delete something this site holds about you, or to object to how it is used): email <tehau@the-daily.studio> with "Privacy request" as the subject (more in [Security and contact](#contact)). You can also delete your own recordings yourself with **Take them back** in the send window, and drops and recordings are deleted automatically after 7 days. Whatever your country, you can ask; where the law there gives you rights over personal data (for example under the EU and UK GDPR or in California), the operator will honour them for the data it holds.
- **Copyright complaints** go to the same place, as set out in the [community and sharing policy](#community).
- What Cloudflare, GitHub, Google and jsDelivr keep is kept by them, under their own policies; ask them directly.

## What happens to your data

| Your data | What the page does with it | Sent anywhere? | Where it is kept |
| --- | --- | --- | --- |
| Microphone, guitar input and MIDI | Played, metered and analysed live in the page | No | Nowhere, unless you record a take |
| Camera pictures | Shown behind the visuals and (optionally) analysed for hand tracking or the person cut-out, in the page | No | Nowhere. Stage recordings are saved only as a file you download |
| Songs, lyrics, chords, tab, takes, backing tracks and stems | Edited and played in the page | No | This browser's IndexedDB (☰ Songs) until you delete them |
| Files you drop or open (audio, MIDI, lyrics, song files) | Read in the page's memory | No | Only the song you make from them is kept, in IndexedDB |
| Settings, appearance, presets and notes | Used by the page | No | This browser's local storage (`fw.` keys) |
| Pictures you add to the stage (backdrops, a pixel wall, a logo) | Reduced to at most 1920 px and drawn behind the lights, in the page | No | This browser's IndexedDB, next to your songs, until you remove them. They are not part of a song's `.zip` and not in a backup |
| The app itself | Cached so it opens offline | No | This browser's Cache Storage |
| Beatbox to beat (Pads ▸ 🎤 Beatbox it) | The microphone opens only for that loop, with echo cancellation; the sound is analysed in memory for kicks, snares and hats | No | Not stored. Only the drum pattern made from it is kept, in the song |
| Megaphone pedal (Settings ▸ Pedal & MIDI sync ▸ Megaphone pedal) | The vocal input you connected is measured a few times a second: the balance of its lows, middle and highs, in the page | No | Nothing recorded. Only the taught balance (six numbers) is kept, in this browser's settings |
| Vocal pedals (Scream, harmony and the rest) | Your voice is processed in the page as you sing; harmony works out the note you sing to place its voice | No | Nothing extra: only the pedal settings, in this browser's settings, and a preset per section in the song. Takes are kept as they always are, clean |
| MIDI (pads, a foot pedal, MIDI clock, a keyboard, MIDI out to your synths) | Messages to and from the MIDI devices you connect, handled in the page | No | Only your pedal mapping and clock choice, in this browser's settings |
| Learn (lessons, Today, This song, By ear, riffs, Riff Lab, the scale atlas) | The coach listens to the input you connected, the way the tuner does: the notes, chords and strokes it hears are compared with the step, in the page. While it listens it also records that input so you can hear your take straight afterwards. Lesson files you save or open are read and written on your device | No | Your take stays in the page's memory only: it is never saved and is gone when you move on or have another go. Kept in this browser's settings: which steps you have done and when (for reviews and the streak), each song's practice tempo, your best one-minute counts and By-ear length, and the riffs you keep |
| Vocal tuning (🎯 Tune on a vocal take, 2.43) | The take's pitch is measured and corrected in the page | No | The tuned take and the original, side by side in the song in this browser's IndexedDB, so **Off** brings the original back exactly |
| Singing on a phone (Sing, 2.41) | The microphone opens when you press 🎤 Sing into this phone or ●; takes are recorded in the page, with the same kill switch as on a computer | No | Takes: in the song, in this browser's IndexedDB |
| The band and its beats (2.39–2.46) | Drums, bass, guitars, keys and the beats are made by code in the page, in your key and tempo; there are no recordings or samples to download | No | Your band settings and section energies, in the song |
| Hum to Song recordings | Analysed in memory | No | Not stored. Only the notes, chords and settings derived from it are saved |
| Soundprint (2.61): a sound you record or choose, a take, the song | Analysed in memory into a print (about 1 kB of shapes: loudness, brightness, motion, notes, spectrum, onsets, key, pulse); the pictures and the piece are made from it in the page | No. A link carries the print only (item 8) | The sound: not stored. Prints: this browser's local storage (`fw.prints`, newest 48) until you remove them; since 2.65.2 also in your backups (`prints.json`) and, if you turned them on, folder sync and your private GitHub repository (`notes.json`). The Soundprint look keeps the open song's print in the song itself (shapes only, about 1.4 kB), so it goes wherever the song goes: backups, folder sync and, if you connected it, your private GitHub repository. Song links don't carry it |
| Shower mode (a hidden singing room): its songs, and your takes | The songs you add are read in the page (with any words in them or beside them) and split into parts as they play. The microphone opens only while you press ●, with the browser's echo cancellation on; your voice is recorded and scored in the page and never played through the speakers while you sing | No | The songs and the set's list: this browser's IndexedDB, apart from your Songs, until you remove them. With folder sync on, a copy of each song you add goes into the `shower` folder of your studio folder (your cloud drive carries it under that drive's terms). A take: in memory until you leave Shower mode; 💾 Keep it saves your voice (with the reverb) as a WAV file in your downloads |
| Samples (Record on the start card, 🎙 in the header, 2.88) | The microphone opens when you press Record, never before, and closes when you stop. The recording is kept as it came in (16-bit audio, a mono mix of the input, up to 10 minutes each) | No | This browser's IndexedDB, next to your songs, until you delete it. Not yet in backups or sync: save a WAV to keep a copy. The recording Level you set, and Light or Dark, are kept in this browser's settings |
| Exports (WAV, M4A, MIDI, share page, print sheet, Sky poster, stage video, backup zips) | Built in the page | No | A file in your downloads. What you do with it afterwards is up to you |
| Screen recordings (Practice ▸ ⋯ More ▸ ⏺ Record screen) | Your browser asks which tab, window or screen to share; the picture, the studio's sound and (if you allow it) your microphone are recorded in the page | No | In memory for Studio Replay until you record another or close the page; saved only as a file you download |
| Studio Replay, thumbnails, ↗ Share and share pages (a video, or a track or clip made into a small M4A) | The recording is played back from memory; a track is turned into M4A in the page; a thumbnail or a one-file share page is made in the page | No. **↗ Share** hands the file to your device's own share sheet, and only when you press it. A share page is a file you download; where it goes next is up to you (see the [terms of use](#terms)) | Nowhere, unless you save it or pick an app to share it with |
| Videos you add behind you (Visuals ▸ 🎞 Your videos) | Played muted, looped and drawn on the visuals, in the page | No | This browser's IndexedDB, next to your songs, until you remove them. They are not part of a song's backup |
| Errors and warnings the studio notices (Help ▸ Report a problem) | The last 20 kept in memory, with quoted names, web addresses and file addresses blanked out, for a report you copy yourself | No. You copy the report and paste it where you choose | In memory only; gone when the page closes |
| Folder sync (Settings ▸ Folder sync, Chrome and Edge; off unless you choose a folder) | Settings, presets, looks, scenes, notes, songs, their recordings and backing tracks are written to, and read from, a folder on your computer that you chose | No. The browser writes the folder itself. If it is inside a cloud drive (iCloud Drive, Dropbox, Google Drive, OneDrive), that drive's own app uploads it, under that drive's terms | The folder; the browser's handle to it in IndexedDB until you turn it off |
| Your studio on GitHub (Settings ▸ GitHub; off unless you connect) | Settings, presets, looks, scenes, notes and songs as text are kept in step with a private repository in your own GitHub account | Yes, to GitHub only, and only after you connect. Recordings, tracks, pictures and videos are never sent | Your repository; the token in this browser's local storage (`fw.ghtok`) until you disconnect |
| Your tip jar: the link, name and message (Studio ▸ ⋯ More ▸ 🎸 Tip jar; off unless you set it up) | Turned into a QR code in the page and drawn where you choose: the visuals and stage videos, the Stage, share pages, a printed sign or a picture | No. The page never opens the link, except when you press **Test the link**. People who scan the code go to the service you chose, under its terms | This browser's local storage (`fw.cfg`). It is not part of songs or song backups, and the AI agent tools cannot read or change it |
| Lesson notes (Practice ▸ ⋯ More ▸ 📝 Lesson notes) | Typed and kept per song title | No | This browser's local storage (`fw.lessons`) |
| What an AI agent in your browser reads or changes through the studio's tools (WebMCP) | The tools run in the page: they read the open song, load chord sheets, edit, play and stop | Not by the page. The agent is software you chose to run; see below | Changes go into your song like your own edits (and can be undone) |

Clearing the site's data in your browser, or **Settings ▸ Data ▸ Reset…**, removes all of it. Browsers can also clear site data when disk space is low, so keep copies: **☰ Songs ▸ Back up all songs** makes one zip.

## What can be sent over the network

1. **Loading the site (always).** Your browser asks Cloudflare, which hosts the site at the-daily.studio, for the page and its small files. Like any web host, Cloudflare sees your IP address, browser details and the address requested, and may keep standard access logs and aggregate traffic statistics (page requests, approximate visitor counts, countries) that the site owner can see in the Cloudflare dashboard. This project adds no analytics, cookies or tracking scripts of its own. Cloudflare's own retention is not something this project controls. Cloudflare's *Speed Brain* feature (the `/cdn-cgi/speculation` address) can also tell your browser to fetch a page of this site a moment before you open it, when you press on a link to it. Those are ordinary requests to this same site, made by the browser, and nothing is sent to anyone else.
2. **MediaPipe (only after you say yes).** Hand tracking and the **Me in front (green screen)** camera look use Google's MediaPipe. The first time you use either, the page asks. If you agree, your browser downloads the MediaPipe code from `cdn.jsdelivr.net` and a small model from `storage.googleapis.com`, about 10 MB. Those two services see your IP address and browser details, as with any download. Your camera pictures are processed on your device and are never uploaded. If you say no, nothing is requested and the app uses the edges-in look or motion-only mode instead. The stage route (**Begin on stage**, **Go on stage while I sing**, **📷 Camera backdrop**) chooses the Me in front look by default, so it asks the first time; the question does not appear until the camera is on.
   Since 2.40 the page's two fonts and a few rarely used parts of the studio (the transcription engine, MIDI import, Shower mode, vocal tuning) are separate small files on the same site. Once the app has installed its offline copy, it has fetched all of them, so they work without a connection; before then, one is fetched the first time it is used. (So the site's traffic statistics cannot tell which of these parts anyone uses.) They come from the-daily.studio like the page itself, are checked against a fingerprint built into the page, and send nothing about you.
3. **Links you click.** GitHub, LinkedIn and The Daily open in a new tab only when you click them, and so does your own tip link when you press **Test the link** in the tip jar.

4. **GitHub (only if you connect it, 2.21).** In **Settings ▸ GitHub** you can keep your studio in a private repository in your own GitHub account. Only then does your browser talk to `api.github.com`, directly: it sends your settings (not this device's audio devices, levels, layout, measured latency or download consent), rig presets, stage looks and scenes, lesson notes and notebook, and songs as text (chords, words, tab, arrangement); recordings, backing tracks, pictures and videos stay on the device. The token you paste, or the one **Sign in with GitHub** gets, is kept in this browser (`fw.ghtok`), is never written to the repository and is removed by **Disconnect**. With Sign in with GitHub, this site's Worker turns GitHub's one-time code into that token and renews it; it keeps nothing and never sees your songs. If you **share looks and rigs**, the ones you choose go to a public repository in your account. Opening **Community looks and rigs** asks GitHub's search for studios that share (without signing in, unless you are connected) and reads their public files. GitHub sees your IP address and, when you are connected, your account, under its own privacy statement.

5. **Song links (2.40): nothing is sent.** **🔗 Send as a link** writes your song (chords, words, tab, the beat, tempo and key) into the link itself, after the `#`. Browsers never send the part after `#` to any server, so the song goes only where you send the link: Cloudflare sees a visit to the-daily.studio but not the song. Opening such a link reads it in the page, removes it from the address, and asks before opening it as a new song. Anyone you send it to can read the song, and so can any app the link passes through (a chat app's link preview, for example), so share it like you would the words themselves. Since 2.51 a link can also carry the name and note you type in the send window and a short history of who changed which sections and when (the names people gave, never an account). It all stays inside the link, like the song.

6. **Recordings sent with a song link (2.54): only when you tick it, encrypted, for 7 days.** In the send window, **🎙 Include my recordings** compresses the open song's takes in your browser, packs them with what each take is (name, kind, place in the song, level, pan, effects), and **encrypts the package in your browser** with a new random key. Only then is it sent to this site, which keeps it in Cloudflare's R2 storage for 7 days and then deletes it (you can **Take them back** sooner).
   - **The key** goes into the link after the `#`, so it never reaches this site, Cloudflare or anyone you didn't give the link to. Without it the stored package can't be opened by anyone, including the site's owner.
   - **To send,** you must be signed in with GitHub. The site asks GitHub which account is sending, once, with your sign-in, and keeps that account's number with the package, so abuse can be traced and the daily limit applied. It is deleted with the package. Your GitHub token is not kept.
   - **Not sent:** your backing track, stems, pictures and videos.
   - **Opening such a link** fetches the package from this site (Cloudflare sees that request, as with any visit) and unlocks it in your browser.
   - **⚑ Report** sends the site's owner the reason you type and, only if you leave the box ticked, the link's key, so the owner can listen and check. Reports are kept with the package's account number for 7 days.

7. **Drops (2.60): only when you drop a song, public by design.** **🌍 Drop it** sends the song's master (compressed in your browser), the title, the name you choose to show, your note and, if you tick it, the song as a link. Your GitHub account's number and login go with it, so the site's owner knows who sent it and the daily limit works. It's kept privately until the owner has listened. If it's approved, the audio, title, name, note and link are **public** on the-daily.studio/drops for 7 days, then deleted. If it's rejected, it's deleted. Your account number isn't shown on the public page. Reports of a drop go to the owner with its title and the account number it came from, and are kept 7 days.

8. **Soundprint links (2.61): nothing is sent.** **🔗 Copy link** writes the print (the shapes above, the title you give it, the name from your song-link settings and the day it was made) into the link after the `#`, like a song link. The sound itself is never in it and never leaves your device. Whoever opens it sees the print and hears a piece grown from it, made in their browser.

Nothing else. The page cannot contact any other site: its security policy allows only this site plus the hosts above (GitHub's API only for what you connect or open), and the test below fails if anything else is attempted.

## AI agents in your browser

The studio offers its main actions as tools for an AI agent running in your browser (WebMCP, `navigator.modelContext`; also `window.dailyStudio`): reading the song, loading a chord sheet, changing the key or tempo, editing sections, setting the band, playing and stopping, and exporting text. The tools run inside the page and send nothing anywhere. They cannot reach the microphone, the camera, recording, your other files, deleting songs or Settings. Every change an agent makes shows a 🤖 note and can be undone.

An agent is software you run, and it usually works with an AI service. When it reads your song through these tools (title, chords, lyrics), what it does with that text, including sending it to its AI provider, is up to that agent and its provider's terms, not this page. To stop agents using the studio, turn off **Settings ▸ Workflow ▸ Let AI agents in this browser use the studio**.

**Crawlers.** `robots.txt` lets search engines and AI search or answer services (which link back to the page) read the public pages, and asks crawlers that only collect pages for training AI models to stay away. That is a request: well-behaved crawlers follow it.

## What is kept, and for how long

- **By this project: nothing, except recordings you send with a song link and songs you drop.** Drops are kept privately until reviewed, then public for 7 days (item 7). Those are kept encrypted for 7 days, with the sending GitHub account's number, then deleted (item 6). Otherwise no server of this project keeps or receives your data; the site's Worker only passes GitHub's sign-in code to GitHub and the token back to you, if you use Sign in with GitHub.
- **In your browser:** the items in the table above, until you remove them.
- **By your host and the services above:** whatever their own logs keep, under their own policies. A **synced folder**, if you choose one in Settings ▸ Folder sync (Chrome and Edge), holds your studio (and, if you turn it on, a `.daily-song.zip` of each song); it is a folder on your own computer that the browser was given access to, and you can turn it off at any time. A cloud drive that folder is in keeps it under that drive's own policy.
- **Persistent storage.** The app may ask the browser to keep its library (the browser decides). Safari can still clear a site's data after about a week without a visit unless the site is added to the Home Screen; the app tells you when that applies.

## The Daily at journal.the-daily.studio

The site also hosts [The Daily](https://journal.the-daily.studio/), a separate journal app by the same author, at its own address (2.50; it was at `/journal/` before, and that address now forwards to the new one). Its entries stay in your browser. It contacts GitHub, Azure DevOps or an AI provider only if you enter your own credentials and use those features, and it sends them straight from your browser to that provider, never to this site. Its page also allows images from any `https` address, so an entry that links to a remote picture makes your browser fetch it. Because it has its own address, your browser keeps its data apart from the studio's. The studio never loads The Daily unless you open it.


## Hum to Song

Humming uses your microphone (and your camera if you leave "center stage" on) only after you press the button. The recording is analysed on your device and kept in memory while you work. The saved song contains only the notes, chords and settings that were derived from it.

## Children

the-daily.studio is a general-audience music tool. It is **not directed at children under 13**, and it does not knowingly collect personal information from them.

- **On the device:** a child using the studio keeps everything on the device they use. The studio has no sign-up of its own, no messaging, no ads, no profiles and no analytics, and what a child plays or records is not sent anywhere unless a grown-up chooses a feature that says so.
- **The hosted features** (recordings sent with a song link, Drops) need a GitHub account, and GitHub's own terms set a minimum age. The only personal information this site then holds is that account's number (and, for a drop, its login). Please ask a parent or guardian before using them, or the camera, or signing in.
- **If a child's information is here:** if a parent or guardian tells the operator that a child under 13 has sent recordings or dropped a song, or the operator finds out some other way, it is deleted promptly. Parents and guardians can ask through [Security and contact](#contact).
- **To clear everything** the studio keeps on a device, use **Settings ▸ Data ▸ Reset…** or clear the site's data in the browser.

## How this is checked

<!-- verification:start -->
| Check | Result |
| --- | --- |
| Application version | 2.88.0 |
| Last verified | 2026-11-29 |
| Automated privacy test | Passed (41 checks, Chromium) |
| Network allowlist | Passed: a whole session made no request to any site outside the list above |
| Storage audit | Passed: only the app’s own `fw.*` keys and databases, and no cookies |
| Camera and hand tracking | Passed: they ask before anything is downloaded, and “no” stays offline |
<!-- verification:end -->

That table is written by the privacy test itself, only when every check passed (`npm run verify:privacy`), and `npm run audit` fails if its version is not the version being shipped. If it says an older version, this page has not been re-verified since.

- `test/e2e-privacy.cjs` opens the app in a real browser, plays a whole session (first visit, demo song, playback, Concert and its Sky poster, the Show setup console worked through tab by tab with a looks file saved, a stem split, a recording, every kind of export and the backup, and since 2.47 a beat with Song build, a song link and a tuned take) and fails if any request goes to another site, if a cookie is set, or if anything is stored outside the app's own names. It also checks that the camera and hand tracking ask before they touch jsDelivr or Google, and that "no" stays offline. The test covers what the page does in the browser. The site's hosted features (song-link recordings, Drops, sign-in) run on the Worker and are covered by their own tests (`npm run test:worker`), not by this one. After a deploy, run it against the live site: `BASE_URL=https://the-daily.studio/ node test/e2e-privacy.cjs`.
- `npm run audit` checks the shipped files, hosts and licences against [docs/LICENSING.md](docs/LICENSING.md).

If this ever changes, the change will be listed in the [changelog](CHANGELOG.md) before it ships. Questions: see [Security and contact](#contact), or open an issue at <https://github.com/TehauD/the-daily.studio/issues> for anything that is not private.
