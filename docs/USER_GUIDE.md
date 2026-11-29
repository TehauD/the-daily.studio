# the-daily.studio user guide

A practical walkthrough of every panel. For a two-minute orientation, press **?** in the app and choose **Take the guided tour** (on a phone, **⋯ More ▸ Guided tour**). Known gaps in the product and these docs are listed in [GAPS.md](GAPS.md).

**By what you want to do** (the rest of this guide is in the order things were added, newest first; start here and follow the link):
- **Write a song**: [Getting started](#getting-started-and-guided-sessions-27) · [Write and Capture](#write-and-capture-29) · [Beats](#-beats-239) · [The band](#the-band) · [Tab editor](#tab-editor) · [Song, tunings and capo](#song-tunings-and-capo)
- **Play and record**: [Getting sound in and out](#getting-sound-in-and-out) · [Tones and the Rig](#tones-and-the-rig) · [Arrangement and recording](#arrangement-and-recording) · [Loop & layer](#loop--layer-28)
- **Learn**: [Goal workspaces](#goal-workspaces-213-four-since-264) (Practice) · [Hum to Song](#hum-to-song-start-here) · [Transcribe: audio to tab](#transcribe-audio-to-tab)
- **Perform and make a video**: [Visuals and Stage](#visuals-and-stage) · [Showtime](#-the-whole-song-and-showtime-your-way-248)
- **Finish and share**: [Finish it](#-finish-it-master-and-release-257) · [Send a song as a link](#-send-a-song-as-a-link-240-and-pass-it-back-and-forth-251) · [Drops](#-drops-260) · [Mix and master in another app](#-mix-and-master-in-another-app-255)
- **Keep your history**: [Versions and the song journey](#-versions-the-song-journey-and--256) · [Welcome Back and My progress](#welcome-back-and-my-progress-212)
- **Understand your own music**: [Soundprint](#-soundprint-261), and the **What the studio hears** page (in the song's menu: key, tempo steadiness, range and structure, each labelled measured, estimated or suggested)
- **Use it with an AI assistant, or from the console**: the tools are listed in [AGENT_API.md](AGENT_API.md) (and `/guide/for-ai-assistants/` on the site); Backstage (Ctrl/⌘ K, the console `studio` toolkit) is described under *Backstage comes with you*, above

Contents: [Soundprint](#-soundprint-261) · [Whole song and Showtime layouts](#-the-whole-song-and-showtime-your-way-248) · [Guided tour](#guided-tour-247) · [Simple](#-simple-233) · [Better instruments](#-better-instruments-245) · [Songs that build](#-songs-that-build-244) · [Vocal tuning](#-vocal-tuning-243) · [Song links](#-send-a-song-as-a-link-240) · [Beats](#-beats-239) · [Getting started](#getting-started-and-guided-sessions-27) · [Show setup](#show-setup-26) · [Layouts](#layout-and-themes) · [Monitor widgets](#monitor-widgets-26) · [Concert](#concert-24) · [Voice](#voice-pitch-ribbon-your-range-find-my-key-23) · [Cut, silence and punch in](#cut-silence-and-punch-in-23) · [Heatmap](#heatmap-23) · [Performer backdrop](#performer-backdrop-23) · [Clips and the mix](#clips-move-trim-fade-split-22) · [Fast WAV render](#faster-than-real-time-wav-render-22) · [Open a MIDI file](#open-a-midi-file-22) · [Keep songs safe](#keep-songs-safe-22) · [Perform, share and back up](#perform-share-and-back-up-20) · [Getting sound](#getting-sound-in-and-out) · [Tones and the Rig](#tones-and-the-rig) · [The band](#the-band) · [Arrangement and recording](#arrangement-and-recording) · [Tab editor](#tab-editor) · [Song, tunings and capo](#song-tunings-and-capo) · [Fretboard and tuner](#fretboard-and-tuner) · [Transcribe](#transcribe-audio-to-tab) · [Stems](#stems-and-backing-tracks) · [Neural map](#neural-map) · [Visuals and Stage](#visuals-and-stage) · [Vision](#vision-lab) · [Research](#research-panel) · [Export, history and backup](#export-history-and-backup) · [MIDI](#midi) · [Layout](#layout-and-themes)

---

## ● Record first, and Samples (2.88)

The glowing gold **Record** hexagon is the first thing on the start screen. Tap it (or press Space) and a full-screen recorder opens over the living hexagons. The first time it tells you why it needs the microphone; your browser then asks once.

- **Recording:** the clock, a level meter and a rolling waveform. **⚑ Mark** drops a flag at that moment; **Pause** holds the recording; the red button (or Space) stops. Up to 10 minutes. **‹ Back** (top left) stops and shows what you have.
- **Cut it:** drag the two handles on the waveform (or use the arrow keys on a focused handle) to cut the start and the end. Your flags pull a handle to them. **Trim quiet ends** removes the silence at both ends; **Reset** brings it all back. Only the part between the handles is played, saved and kept.
- **After it:** hear it, name it, choose Voice or Instrument, then **Keep sample** or **Keep and use in a song**. **Save a WAV** keeps a plain file. Discard asks twice; **‹ Done** (or Esc) keeps what you have and goes back.
- **Samples** are not songs. They live on the **Samples** shelf (🎙 at the top right, or **Samples** on the start card), on this device, never uploaded. **Use in a song** puts one in as a Vocal or Guitar take at the playhead; the song is not changed until you do. A sample can also be played, renamed, saved as a WAV or deleted from the shelf.
- **Sound controls (the dock at the bottom of the recorder):** pick the **Input**, set the recording **Level** (watch the meter: red means it clipped; the review also tells you if it did), set **Master** volume, turn on **Hear myself** (headphones!) and hit **Kill audio** (or Ctrl + .) if something peaks or feeds back. Killing mid-take keeps what you recorded; **Resume audio** brings the engine back, the microphone stays off until you press Record. On a phone, tap 🎚 Sound for the sliders; Kill is always visible.
- **Hexagons:** Appearance ▸ Hexagons sets the field behind the recorder to Moving, Calm or Off. The Control room (the workspaces) never has it.
- **Back up all songs** (☰ Songs) includes your Samples shelf (`samples.json` and `samples/*.wav` in the zip); importing that zip puts back any sample that is not already there, once. With **Folder sync** on they are also kept in a `samples/` folder beside your songs and copied both ways between computers (a rename follows; deleting one removes it from the folder, so delete it on the other computer too). GitHub sync sends no audio, so use a backup or a WAV for anything you cannot lose.

## ◎ Soundprint (2.61)

Every sound becomes something only it could make.

**In the Visuals (2.62):** choose **Soundprint** in the list of looks. The open song is listened to once (a few seconds) and its print is kept with the song; press ▶ and it moves with the song. Beside the **Look** button (2.65), its row picks the world, says why it looks that way, offers **⟳ Listen again** after you've changed the song, and opens **◎ Save, share, or any sound…**.

**Any sound:** **◎ Soundprint** in the drop strip of the open arrangement (also the Visuals row above, a clip's menu, **Finish it**, **Studio ▸ ⋯ More**, the address `#soundprint`, and on a phone **More ▸ Soundprint**), then:

- **● Record a sound** (up to a minute: rain, a street, a friend laughing, a voice memo), **⤒ An audio file**, **♪ This song** (or **✦ The finished master**), or **A take…**
- It's listened to here and becomes a **print** (about 1 kB). The sound decides what kind of picture it makes: its fingerprint class (arch, loop, whorl…), its colours (only its own notes), its ground (paper, night, stone or ink), its symmetry and its texture. The line under the reading says why. Five **worlds** grow from it; press one to see it, **▶ Play the piece** to watch it move:
  - **◎ Print:** a fingerprint. Time runs out from the core; colours are notes, round the circle of fifths. Silences leave rings, onsets end ridges, noise turns them to dots.
  - **〰 Flow** (particles in a field the sound makes), **⛰ Terrain** (the spectrum as a landscape), **✿ Bloom** (a mandala, one ring per moment, its symmetry the pulse) and **∞ Harmonograph** (a figure for each chord).
- **The reading:** its key, pulse, character, strongest colours and a chord progression. **✎ Start a song from it** makes a new song in that key and tempo with those chords.
- **The piece:** an ambient piece grown from the print (pads on the chords, a drone, bells on the onsets, wind for the noise). **Weave in the recording** adds the sound itself an octave down, on your device only.
- **Keep it, share it:** **⤓ Artwork** (a 2048-pixel picture of the world on screen, with its title and reading), **⤓ The piece (WAV)**, **⏺ Video** (the world moving with the piece; it plays through once while it records), **🔗 Copy link** (the print, not the sound: whoever opens it sees the same worlds and hears the same piece, made on their device).
- **Your soundprints** keeps the prints you make, in this browser, and (2.65.2) in your backups, folder sync and GitHub sync, so a new device or a restored backup has them too. Press one to open it, ✕ to remove it. Rename a print in its title box.

## 🌍 Drops (2.60)

When a song is finished (✦ Finish it ▸ ✦ Master it), press **🌍 Drop it (7 days)**:
- Give it a title, the name to show and a note. Choose whether to include the song itself, so listeners can open it in the studio and make their own version.
- Tick that the music is yours, then **🌍 Drop it**.
- The site's owner listens first. Once it's approved, it's on **the-daily.studio/drops** for 7 days, then it's gone. Your own copy, versions and release package stay with you.
- You need to be signed in with GitHub, and you can drop up to 3 songs a day. A song still played over someone else's record can't be dropped: press ✦ Make it ours first.

## ♪ Load your copy, and ✦ Make it ours (2.59)

**When someone sends you a song played over a record,** the record isn't sent; it's someone else's recording. Open the song, then press **♪ Load your copy of "…"** in the song bar and pick your own file of that record. It lines itself up with the song, even if your copy starts earlier or later. If it's a different recording, the studio says so.

**✦ Make it ours** (press the track's name in the song bar): the band takes over the record's chords, tempo, key and drum groove, and the record is muted. Now the whole song is yours to send, finish and release. (A cover's words and melody still belong to its writers: ask before you publish one.)

## 💬 Comments and ✎ Rhymes & syllables (2.58)

**💬 Comments:** put the playhead where you mean, then press **💬 Comment** (or **C**) and type: "rush here?", "double the vocal".
- Comments show on the ruler, and 💬 Comments lists them: press a place to jump there, **✓ Done** when it's sorted.
- When you send the song, the open comments go with it, at their places, so whoever you write with sees them where they belong.

**✎ Rhymes & syllables** (the Lyrics row in Write, or ✎ on the phone's Words) opens a panel beside your words:
- **Each line's syllables and the rhyme scheme.** A line much longer or shorter than the rest is marked.
- **Rhymes for the last word you typed:** perfect ones by syllables, then near ones. Click one to put it in.
- **The word list** loads once from the site, then works offline. Your words stay on your device.

## ✦ Finish it: master and release (2.57)

**Save & export ▸ ✦ Finish it…** (or the last dot of the song journey):
1. **Loudness and tone.**
   - **Loudness:** −14 LUFS suits Spotify, YouTube, Tidal and Amazon; −16 suits Apple Music.
   - **Tone:** pick one, or **Match a reference song…** and load a finished song you like (it stays on your device). **Amount** says how far to move toward it.
   
   Then press **✦ Master it**.
2. **▶ Play, Before / After:** with **Same loudness** on, you compare the sound itself, not the volume. The numbers below show the loudness and peaks before and after.
3. **Credits and splits:** the people in the song's history are listed with what they did. Agree the writing shares together; they're saved with the song.
4. **📦 Make the release package** (or **📁 Into a folder…**). Upload the 16-bit 44.1 kHz master to your distributor, and paste `lyrics.txt` where they ask for lyrics. You'll also need cover art (usually 3000 × 3000 px) and an ISRC (most distributors give you one).

## ✓ Versions, the song journey and 🛡 (2.56)

**Versions:** press the thin bar under the song's title (the song journey), then **Versions…**.
- **✓ Mark this version** keeps the song and its takes as they are now, with a name and a note.
- **⟲ Go back to this** makes the song that version again. What you had is kept as a version first.
- **⧉ Open as a copy** opens a version as a song of its own.
- **Rounds:** when someone sends back a song you already have, choose **Add as a new version**. Their round joins your versions instead of becoming another copy.
- **Where they're kept:** versions stay with the song in this browser, and in your folder or GitHub if sync is on. Their recordings stay on the device that made them.

**The song journey** (the six-part bar under the title) shows how far the song has come: words, chords, recorded, a version, shared, finished. Point at it to see the next step; press it for every step.

**✓ or ⚠ beside undo** is Saved, and says where your songs are kept. **⚠** means they're only in this browser: if its data is cleared, they're gone. Press it and keep a copy (a backup, a folder or GitHub). **✓** means they're kept somewhere else as well.

## 📦 Mix and master in another app (2.55)

When the song is ready for a proper mix, or for mastering in BandLab, a DAW or a mastering service:
- **One lane:** open its **⋯** menu and choose **⤓ Save this lane (WAV)**. When it's ready, drag the file into the other app (or onto your desktop first), or press ⤓ Save.
- **Everything:** choose **📦 Export for mixing & mastering** in Save & export, or **📦 All lanes…** in any lane menu. Untick what you don't want, then **Choose a folder…** (Edge and Chrome) or **One .zip**.

**In the other app:** set the tempo and time signature from README.txt, then drop every file at the very start (bar 1, 0:00). They all start at the song's first beat and are all the same length, so they line up.
- **The levels** are as you mixed them, with each lane's level, pan and effects. The master section (master tone, level, limiter) is left out.
- **00 Premaster** is the whole mix that way, with headroom, for mastering.
- **If a lane was turned down** so it wouldn't clip, the README says by how much: raise its fader that much.
- **You can't copy and paste audio** between apps (browsers don't put audio on the clipboard). Drag it, or use the folder.
- **A backing track's stems** are someone else's recording: mix with them for yourself, but only publish parts that are yours.

## Guided tour (2.47)

**? ▸ Take the guided tour** (offered once on a first visit; on a phone, **⋯ More ▸ Guided tour**) walks the studio as it is now. It never changes your song; <kbd>→</kbd> and <kbd>←</kbd> move, <kbd>Esc</kbd> leaves.
- **On a computer:** the workspaces and ✦ Simple, connecting your input, play and record, the workspace's tools, the tabs, the beats and the band, writing, recording and 🎯 tuning, song details, and saving and sending. In ✦ Simple that is all (fourteen cards). In the full studio it also shows the Rig and pedalboard, tones, the fretboard, the tuner, stems, transcription and the stage (21 cards).
- **On a phone:** the bottom bar (Words, Sing, Beats, Tracks, More), then the guitar and the stage under More (eleven cards).

## ✦ Simple (2.33)

**2.46: Simple works in every workspace.** It no longer moves you to Songwriter. Songwriter, Studio and Practice each keep their own few panels and tools in Simple (Practice and Teacher were merged in 2.64). **Full Rig** is the one workspace with everything: choosing it turns Simple off, and ✦ Simple there takes you back to the last workspace you used. Until an input is connected, every workspace opens its sidebar on **Audio input**, so connecting is the first thing you see.

**✦ Simple** (top right, next to ◐) shows just what you need to make something, for anyone who has never used a recording studio. A first visit starts in Simple; if you have been here before, you keep the full studio until you press it. **Settings ▸ Workflow** has the same switch.
- **What stays:** play, stop, ● record, Loop and Click (now with their names), the tempo and the key. Also: your song's name, Songs, New and undo; ★ Showtime and Voice; the four workspaces and each one's few tools (no ⋯ More); ● Capture; the tab and the words; Mute all; the arrangement and Loop & layer.
- **What is tucked away:** return to start, the bar · beat counter, time signature, the master meter, the latency estimate, the workspace button, artist, tuning, capo, scale and notes, and the Canvas / Song / Full switch. Also: each band part's own switch and the mix, tab techniques, fill styles, copy and paste, the arrangement's zoom, swing and lane tools, the stage's extra settings, and the status line at the bottom.
- **Inside the panels too (2.38):**
  - **Panel tabs:** only the workspace's own (see the table below), plus the backing track once one is loaded and whatever is open now.
  - **Tones:** eight core tones (clean, acoustic, edge of breakup, crunch, lead, metal, ambient and direct). **Show all 27 tones** lists the rest.
  - **Audio:** one input with its level and monitoring, plus the output. **＋ Add a microphone for your voice** brings in the second input. The camera, MIDI, the signal path and the latency test are in the full studio.
  - **Sidebars:** Refine, the Monitor widget picker and the chord finder are tucked away.
  - **The arrangement:** the lanes keep mute, solo and on/off, without their faders, pans and effects.
  - **The Full Rig workspace** button is tucked away.
- **Each workspace in Simple (2.46; before that, 2.39 moved you to Songwriter):**

  | Workspace | Panels in Simple | Tools in Simple |
  | --- | --- | --- |
  | 🎸 Songwriter | Write, Band, Save & export | 🥁 Beats · Paste chords · Pads · Keys · 🔗 Send as a link |
  | 🎤 Studio | Visuals, Band, Save & export | ⏺ Record video · 📷 Camera · 🎤 Vocal pedals · ▶ Studio Replay · ⇩ Export |
  | 🎼 Practice | Fretboard, Write, Band | 📅 Today · 🎵 This song · 👂 By ear · − 5 · BPM · + 5 |
  | ⚙️ Full Rig | Everything (choosing it turns Simple off) | Everything |

  Pressing ✦ Simple in the Full Rig goes to the last workspace you used; switching Simple off again brings the Full Rig back exactly as it was.
- **Visuals in Simple (2.46):** four looks (hex, concert, bloom and the prompter) in the **Look** list; **More looks…** there shows the rest.
- **The band in Simple (2.39):** the Band panel is the beats and who plays (drums, bass, guitar and keys, each a switch and a level). **Show every band setting** brings the rest back.

## ☰ The whole song, and Showtime your way (2.48)

**In Write:**
- **☰ Whole song** (beside Tab, Words and Both) shows every section in order. It opens as a **📄 Sheet** (2.48.1), laid out like a pasted chord sheet:
  - the words with their chords over them, in as many columns as the screen holds;
  - a repeated chorus is one line;
  - the section playing is lit.

  Click a section to edit it in place (✓ Done to finish), or choose **✎ Edit all** for every section's editor, where ↑ ↓ move a section, ⧉ duplicates one and ▶ plays from it. **A− / A+** change the text size, and **⛶ Full screen** fills the window with the song (Esc to come back).
- **The song map** above the section chips shows a block per section, as wide as its bars and coloured by kind. The one playing is lit; click a block to go there.
- **＋** opens a menu: Intro, Verse, Pre-chorus, Chorus, Interlude, Bridge, Solo, Outro, or a copy of a section already in the song. The new section goes after the one you picked and is named for you (Verse 1, Verse 2…). A second verse or chorus starts with the first one's chords.

**In ★ Showtime (⚙ Layout, remembered on this device; called Perform until 2.64):**

| Choice | Options |
| --- | --- |
| Show | Chords & shapes · Big chord · Lyric sheet · 🎤 Sing-along |
| Controls | Top right (default) · Bottom · Hide until I move |
| Words | Bottom, like a sing-along (default) · Middle, under the chord |
| Text size | Small · Medium · Large · Huge |
| Song map | Show (default) · Hide |

At the bottom, the words sit in a dark band: the line being sung with its chords over the words, and the next line under it. The song map under the title shows where you are; click a section to play on from there. **Sing-along** always puts the words at the bottom and the chord smaller above them. It's a good way to learn a song: you see the chords and the words move together.

## 🎹 Better instruments (2.45)

The band's instruments were rebuilt to sound like the real thing (still made on your device, with no samples):
- **Piano:** shimmering double strings, bright on the hammer and mellowing as the note rings.
- **Electric piano:** the bark of the tine and a gentle auto-pan tremolo.
- **Pad:** wide and slowly breathing.
- **Strings** (new): a bowed section with vibrato that comes in after the bow.
- **Acoustic guitars:** a wooden body.
- **Rhythm guitar:** double-tracked, one take each side.
- **A small room** around the keys and guitars.
- **2.46.1, the guitar, not a harpsichord:** a softer pick, strings that lose their highs as they ring, and the double played as a second performance (a little late, a few cents off, softer) instead of a copy. Every note is in tune to within half a cent.

## 📈 Songs that build (2.44)

With **Song build** on (Band panel, or under the beats on a phone; picking a beat turns it on), the band plays each section at its own energy:
- **Energy 1 to 5** per section. Without your own setting, a section takes it from its name: intro 2, verse 3, pre-chorus 4, chorus 5, bridge 2, outro 2. Tap a dot to change it.
- **1** is just hats, **3** the groove as written, **5** everything, louder. Quieter sections sit under the chorus.
- A **fill** ends each section, a **crash** opens a big one, and a **riser** swells into a section that lifts.
- A song that is not looping **ends** on one ringing hit.

## 🎯 Vocal tuning (2.43)

Every vocal take has **🎯 Tune** (in the take's menu on a computer, on its row under **Sing** on a phone). It corrects the pitch to the song's key and scale:
- **Natural** moves you most of the way to the note, gently, and keeps your slides and vibrato.
- **Tight** is pop-tight.
- **Hard** snaps to every note: the modern "tuned" sound.
- **Off** gives back the original, exactly. It is kept even after a reload.

Set the song's key first (the tuning follows it). Nothing is sent anywhere; it is worked out on your device.

## 🔗 Send a song as a link (2.40), and pass it back and forth (2.51)

**With your recordings (2.54):** in the send window, tick **🎙 Include my recordings**.
- **The first time,** the studio asks you to confirm the sharing terms.
- **To send,** you need to be signed in with GitHub (Settings ▸ GitHub). Opening a link never needs an account.
- **Your takes are compressed and encrypted in your browser,** and the key goes into the link. The site keeps the sealed recordings for **7 days**, and can't play them itself.
- **Your backing track isn't sent;** the beat and the band are part of the song.
- **Take them back** deletes them before the 7 days are up.
- **Whoever opens the link** sees "🎙 With recordings, until …". **Open** brings the song in as a new song with your takes in their lanes, where you put them. They can add theirs and ↩ Send it back with their recordings.
- After 7 days the link still opens the song, without the recordings.
- **⚑ Report** tells the site's owner about recordings that shouldn't be there.
- **It works in** Chrome, Edge, Firefox and Safari 26 or later.
- **Limits:** up to 25 MB (about half an hour of takes), and 10 sends a day.

**Writing a song together (2.51):**
- **From and Note:** the send window has both. Your name is remembered on this device, and a note says what you need ("Can you write the chorus?").
- **What the other person sees:** "🎵 Alice sent you a song", the note, and the rounds so far (who changed what, and when).
- **Someone who has never been here** gets an invitation: **▶ Play it** opens the song and plays it in ★ Showtime with the words as a sing-along; **Open it in the studio** opens it to work on.
- **↩ Send it back:** the send buttons say **↩ Send back to Alice**. The window lists **Your changes** (for example "wrote words for Chorus; added Bridge"), worked out from what the song was when it arrived, and they go into the link's history.
- **Each round opens as a new song,** so nothing is ever overwritten. The history (the last eight rounds) travels with it.
- **Share pages and printed sheets link back:** a share page ends with **Open this song in the-daily.studio**, and a printed sheet has a code to scan that opens it.
- **Nothing is uploaded:** the names, the note and the history ride inside the link with the song (recordings only if you include them).


**🔗 Send as a link** (Songwriter tools, and Save & export) turns the song into a link you can paste in a message. Whoever opens it gets the song, ready to play.
- **What travels:** the chords, words and tab of every section, the beat and the band, what the piano roll drew, the tempo, the key and the tuning. **Recordings stay with you** unless you tick **Include my recordings** (above).
- **Nothing is uploaded.** The song is written into the link after the `#`, and browsers never send that part to a server. A typical song is under a thousand characters.
- **Sending:** **⧉ Copy link**, **↗ Share…** on a phone, or **▦ QR code** for someone in the room. If a link is very long, the window says so, because some chat apps cut long links.
- **Receiving:** opening the link shows the song's name and what it holds. **▶ Open and play** opens it as a new song and starts it; **Open** just opens it. Your own songs are not changed.
- Anyone with the link can read the song, as with anything you paste in a chat.

## 🥁 Beats (2.39)

A beat is a ready band to play, sing or write over. Tap one at the top of the **Band** panel (or **🥁 Beats** in the Songwriter tools) and it starts looping: drums, bass, and guitar or keys where the style wants them, at the beat's tempo.
- **Fourteen styles:** folk, pop, rock, lo-fi hip-hop, dance, trap, drill, Afrobeats, R&B, reggae, blues shuffle, ballad, funk and bossa nova.
- **Drum machines (2.42):** the modern beats play on the **Deep Machine**, **Club Machine** and **Boom Bap** kits (Band ▸ Drums ▸ Kit), and trap, drill, dance and R&B use the **Glide Sub** bass (Band ▸ Bass ▸ Tone): a long, heavy sub that slides between notes. You can pick any kit or the Glide Sub for any song. (Before 2.47.1 these were called 808, 909 and 808 Sub; songs, links and backups that use the old names open with the new ones.) The acoustic kits (Acoustic, Rock Room, Brush) were rebuilt too: a real-sounding kick, snare and hats in a small room, with a cross-stick on the rim row and hits that vary like a drummer's.
- **Your chords:** if the song has none yet, the beat brings a progression in your song's key. If it has chords, the beat plays yours.
- **Mix on top:** play or sing over it, press ● to record, and set each player's level (or switch them off) under *Who plays*.
- **Undo** puts your previous band, tempo and chords back.
- The beats are played by the studio's own instruments, not recordings, so they follow your key and tempo and there is nothing to download. They were written for this studio, so what you make with them is yours.
- Nothing is switched off or lost, and your arrangement (sidebars, panels and tabs) is kept exactly as it was. Press ✦ Simple again and it all comes back. Simple is kept per device, so a child's tablet and your computer can differ. Phones already have their own simpler layout, so it changes larger screens only.

## Goal workspaces (2.13; four since 2.64)

**Set up for you (2.68).** The round chip beside the workspaces (👤, or 🎤 🎸 🌱 🎛) sets them up for a **singer**, a **guitarist**, **someone new to music** or a **producer**; the start page asks the same thing. Songwriter, Studio and Practice then lead with different tools, tabs and sidebars. Nothing is removed (the rest is under ⋯ More and ☰), a guitarist and *Anyone* get each workspace as the table below describes, and Full Rig is the same for everyone.

| Set up for | Songwriter | Studio | Practice |
|---|---|---|---|
| 🎤 A singer | Opens on the words · Beats · Hum an idea · Rhymes · Paste chords · Send · no fretboard under the page | Record video · Camera · Vocal pedals · 〰 Voice · Export · no Rig tab · the microphone beside it · your pitch on the visuals | Learn (🎤 Singing first) · 〰 Voice · Speed & key · the words and the backing track as tabs |
| 🌱 Someone new | Opens on the words · Beats · Hum an idea · Paste chords · Pads · Send | as it comes | as it comes |
| 🎛 A producer | Beats · Piano roll · Keys · Pads · Send · the arrangement open · Backing track on the strip | Record video · video shape · Camera · Stream window · Export | as it comes |

**Names (2.88):** the four workspaces now carry the same names as the rooms on the first page: **Songwriter is the Writing room, Studio is the Stage, Practice is the Practice room and Full Rig is the Control room**. Older sections of this guide, and the screenshots in them, may still use the former names.

The row at the top of the centre holds four workspaces. Each one is a whole workspace with its own shape: which panel fills the middle, whether the arrangement sits above or below it, which sidebars show and what is in them, which Monitor widgets are on. Each also has its own colour and one row: the workspaces, the main tools (the first highlighted), **⋯ More** for the rest, and a button to the next workspace (2.65). The **?** at the start of the tools shows the workspace's mission and three steps. A tool that is switched on stays showing when More is folded. Choosing one replaces the last completely. Nothing is removed: every panel is still under **☰**, and **▦ Workspace** shows the four as cards with a picture of each shape, then lets you move panels anywhere.

| Workspace | Opens on | Its tools |
| --- | --- | --- |
| 🎸 **Songwriter** — *Write the song* | A notebook: Write in Both (words and tab), Theory on the left, no right sidebar, the arrangement a strip | 🥁 Beats · **🎸 Paste chords** · 👆 Pads · 🎹 Keys · 🔗 Send as a link · *More:* 🎤 Vocal pedals · 🎛 Piano roll (● Capture is above the tab, ● Record at the top) |
| 🎤 **Studio** — *Play it, record it, share it* | A stage: Visuals large, Tones on the left, Tuner, Levels and the Audience view on the right, lanes for takes below | **⏺ Record video** · 📷 Camera · 🎤 Vocal pedals · ▶ Studio Replay · ⇩ Export · *More:* video shape · ✨ Overlays · 📺 Stream window · 🖼 Thumbnail · 🎸 Tip jar · ◎ Soundprint |
| 🎼 **Practice** — *Learn it, then get it under your fingers* | A practice room: Learn in the middle (2.66) with the Fretboard a tab away, Theory (scales) on the left, Tuner and Levels on the right | **🎓 Learn** (the panel: Today, lessons, This song, By ear, riffs, Riff Lab, the atlas, Scales & ear) · − 5 / BPM / + 5 · ⏱ Speed & key · *More:* ✎ Annotate · 📝 Lesson notes · ⏺ Record screen · ♪ Transcribe |
| ⚙️ **Full Rig** — *Everything, your way* | The Rig as a pedalboard with your Tones beside it (2.66), the Monitor on the right, every tab and every Monitor widget | ▦ Workspace… · ⇆ Where panels live… |

Until 2.64 there were six: **Performer** and **Creator Studio** are now **Studio**, and **Practice** and **Teacher** are now **Practice**. Anything that opened the old ones opens the new ones.

**The arrangement starts collapsed** (2.64) in every workspace, so the panels get the room. Collapsed, it is an edge like the sidebars (2.65): a thin rail along the bottom with its **▴ Arrangement** tab in the middle, which opens it to the workspace's usual height; **▾** collapses it again. A new take (a recording, a dropped file, a hum) opens it too, so you see it land.

**Choosing and tuning a look (2.81).** At the top of the Visuals, four tabs group the looks by what they are for: **Sound** (Hex Resonance, Pitch Spiral, Cymatics, Chladni Plate, Beat Grid), **Harmony** (Harmonic Wheel, Tonnetz, Neural Map, Fifths Halo, Prism, Mood Colour), **Atmosphere** (Aurora, Nebula, Arena, Your video) and **Performance** (Concert, Prompter, Voice & Guitar, Improv Field, Pitch Trace). The rest are under **More looks**. A line under the looks says what the selected one shows. **⚙ Settings** shows only what applies to the look you are on (on a computer it floats over the picture, so you can see what you change). **★ Saved** switches between saved looks in one click, which is handy while you record. **Chladni Plate** is a plate that sings: the note picks a pattern and sand collects where the plate stays still. **Pitch Trace** draws your voice as a line across the notes of the key, with the chord's notes lit.

**The Neural Map and its siblings (2.82).** In Harmony, the Neural Map has its own Settings: pick the layout (Layers, Fifths or Web) and what colours it, switch whole layers off (leave just the chords), choose what to show (connections, learned paths, pulses, the notes you play, labels, next-chord rings), set sizes, and move the camera (turn, angle, zoom, depth, or **Follow the chord**). **Notes kept** decides how much of what you played stays on screen. **Pre-train** teaches it the song's chord order; **Forget** starts again. **Fifths Tower**, **Chord Web** and **Song Journey** are three more ways to see the same network, each with the same dials.

**The Voice-Leading Web (2.83).** In Harmony. Chords sit close together when their notes barely have to move to get from one to the other, so a smooth progression is a short walk. The song draws its path through the web; **Voices** shows, for each change, which note goes where and what is held; **Ideas** lists chords a step or two away that the song does not use (with the Parallel, Leading-tone and Relative names for the ones that are). Choose the chords on show (the song, the song and its key, or all 24 triads), 3D or flat, and how smooth a move must be to draw a line.

**Backstage comes with you (2.84).** Once you have found Backstage (the console tells developers how), it is no longer a room you visit. **Ctrl/⌘ K** opens a command palette from anywhere: jump to a panel, switch a look, load a beat or a song, run a command. **Ctrl + `** slides the Backstage terminal up from the bottom. In the browser's DevTools console, `studio.help()` lists a toolkit: `studio.sketch("Am F C G | F C G Am", "bpm=88 beat=lofi")` makes a song from chords in one line, `studio.render()` measures the mix, `studio.listen()` shows what the studio hears. **Settings ▸ Backstage** (only there once you have found it) switches all of it, or each piece, off.

**Sound made geometric (2.80).** Three more worlds, each with its own options (Design ▸ **This world**; worlds that have them are marked ⚙ in the picker). **Pitch Spiral** (Frequency) winds the spectrum into a spiral, one turn to the octave, so the same note is always on the same spoke; it joins the harmonics of the note you play, and **Tilt** turns it into a helix. **Rhythm Polygons** (Time) shows the groove as rings, one per drum, with the hits joined into shapes; a ring that is a Euclidean rhythm is named, and your own hits land on an outer ring, gold on the beat, orange behind, blue ahead. **Overtone Series** (Frequency) measures the harmonics of the note you sing or play, as a rose, as bars with their tuning offsets, or as the string's standing waves. The hexagon field also has a **Pitch spiral** layout (Design ▸ Sound → Sight). Everything is measured from the sound or counted from the pattern; the pictures say so.

**The circle of fifths (2.79).** In the world picker, **Harmony** now starts with **Harmonic Wheel**: the circle of fifths as a live network. Major chords are on the outer ring and their relative minors inside; the key you are in is a lit band; every change of chord, from the song or from your playing, is drawn as a curve from one chord to the next, brighter the more often it has happened; the notes you play are bars on the rim; the middle names the chord, the key and the chord that has tended to come next (a count of what has happened here, not a forecast). **Tonnetz** is the lattice theorists draw: every triangle is a chord, and the line the song draws across it shows how little each chord moves. **Neural Map ▸ Fifths** now fills the canvas and looks down on the ring.

**★ Showtime** (in the song bar) plays the song full screen: chords and lyrics with a count-in, record and play. It is the one thing called that, in every workspace.

**The next workspace.** Each workspace ends with a button to the next: Songwriter and Practice → **Into the Studio**, Studio → **Write the next one**. A first visit on a computer opens the **Songwriter** in ✦ Simple; anyone who has been here before keeps the workspace they had, and **I know my way around** on the start page opens the Full Rig. On a phone the bottom navigation does this job and the row is not shown.

**Studio Replay.** **⏺ Record video** (Studio) records the stage, the camera if it is on, and the sound. Press it again to stop and Studio Replay opens: watch it, **⇩ Save MP4**, **↗ Share…** (your device's share sheet, where the browser has one), **🖼 Thumbnail from this frame** or **⏺ Record again**. Videos made with the Visuals panel's own ● Record are kept for Replay too. Only the newest recording is kept, in memory. MP4 is used where the browser can make it (recent Chrome, Edge and Safari); otherwise the file is WebM and Replay says so.

**Sharing one track or the video.** In the arrangement, a recorded lane's **⋯** menu has **↗ Share…** (and **Clip options… ▸ ↗ Share clip…** for one clip). The track is turned into a small M4A (Opus where the browser cannot make M4A), about a tenth of the WAV. It plays through once, silently, so it takes as long as the recording; closing the progress window cancels it. It then opens in the same window as Studio Replay, titled *Share a track*. From there, or from Studio Replay for a video:
- **⇩ Save** keeps the file.
- **↗ Share…** hands it to your device's share sheet (Messages, Mail, AirDrop, social apps), where the browser has one.
- **🔗 Share page** saves one HTML file with the recording inside it, a player, and the words with their chords over them, lit in time as it plays. A track's page shows only the sections the track covers. Send the file as it is, or put it on any web host for a link, and embed it elsewhere with an `<iframe>`. A screen recording, or a video that did not follow the song, gets the words without timing.

**Before you share.** The first time you share on a device, the studio asks you to confirm that you own what you are sharing or have permission to share it, and that you take responsibility for sharing it. A reminder stays in the window each time, and every share page carries a notice saying the person who shared it is responsible for it. Covers, other people's lyrics and backing tracks usually need the owners' permission before they are posted. The studio makes the files on your device and does not upload, host or publish anything. See the [terms of use](https://the-daily.studio/legal/#terms).

**Thumbnail.** A 1280 × 720 PNG of the stage (or of the paused Replay frame) with the song title, key and tempo, for the post.

**Annotate.** Draw over anything on the page in one of five colours; **↶ Undo**, **Clear**, and **Done** (or <kbd>Esc</kbd>) to use the page again with the ink left in place. The ink shows in a screen recording of this tab.

**Lesson notes.** A small card of notes for the song you are on, saved in this browser as you type; **Copy** or **⇩ .txt** to hand them to a student.

**Record screen.** The browser asks which tab, window or screen to share. The recording has the picture, the studio's sound and, if you allow the microphone, your voice. Press the button again (or the browser's *Stop sharing*) and it opens in Studio Replay.

## Welcome Back and My progress (2.12)

When you open the app again, the first page tells you where you are, in plain text: **Last practiced**, **Current streak**, **Working on**, **Latest recording**, **Progress**, and a line for the year (*Played 87 sessions · Learned 14 chords · Recorded 23 ideas · Completed 4 songs*). **Pick up where I left off** opens the song you were on, with your layout. The pencil next to *Working on* lets you type what you are working on (“90s alternative guitar”). After a long gap there is no scolding: the streak says it starts again the next time you play and shows your best run.

**My progress** is in the Songs menu, the phone's More sheet, Settings ▸ Data and on Welcome Back. It shows the last 90 days, this year or all time; a twelve-week strip (a square a day, darker for more minutes); each chord change you have practiced and how often it landed in time; the chords you have learned; and **Mark this song finished**.

How things are counted: a **session** is a visit with at least a minute of playing, recording or editing. A chord is **learned** once the app has heard you hold it steady five times. An **idea** is a take you recorded, a hum turned into a song, or a Capture. A **song completed** is one you marked finished. A **chord change** counts when you were holding the old chord as the song moved on, and lands if the new chord is heard within two beats; it appears after five tries. Use headphones when you play along, or the band can be heard as you. Chord detection is a guide, not a grade.

It is kept on this device only (counts and dates, never sound), is not part of song bundles or the folder backup, and can be downloaded or erased in My progress. Reset ▸ “Notebook, history & progress journal” erases it too.

## Getting started and guided sessions (2.7)

**2.49.1:** a first visit always opens on the dark green page. Coming back, you see **Welcome back** in your own light or dark, with **Pick up where I left off** and, under it, **Or start something new**: the same ways in and tasks. Write a song and the single tasks start a new song; Play, Learn and Explore keep the one you have (2.67; before that they all just opened your last song).

The first page (2.67) offers **four ways in**, one per workspace, and an optional **I'm mostly a** *Singer · Guitarist · New to music · Producer*. It asks what you do, never how good you are; your answer is remembered and changes what each way in says and where it leads.

| Way in | Opens | The journey |
|---|---|---|
| 🎸 **Write a song** | Songwriter, on a new song | *A song, start to finish:* an idea (a beat; a hum if you sing; a captured riff if you play) · hear it · a line of words · a second part · a take · Into the Studio · send it |
| 🎤 **Play it live** | Studio, on your song or the demo | A look · your sound (singers skip this) · the band · ★ Showtime · a video |
| 🎼 **Learn and practise** | Practice, on the Learn panel | Connect · open a lesson (the first one; today's session for a guitarist; 🎤 Singing for a singer) · play or sing it to the coach |
| ⚙️ **Explore everything** | Full Rig, every tool, a finished song | The full tour, the first time |

**On a phone (2.68)** the same ways in use the phone's own screens: *Write a song* is Beats → hear it → Words → Sing → Send; *Play it live* is the band → a look → ★ Showtime; *Learn* fills the screen.

Under them, **Or do one thing** has six single tasks. Each opens in one of the four workspaces:

| Goal | Opens | The session |
|---|---|---|
| Turn a hum into a song | A clean page with the Sing or hum button | Start listening · hum 10–30 seconds · hear the band · change the feel · keep it |
| Record, loop and layer | A new page in Studio, with the arrangement open | Connect your input · set the loop · play chords · play a lead on top · keep looping · stop (see [Loop & layer](#loop--layer-28)) |
| Learn a song | Practice, on the Backing track tab | Open it · load a song · mute your part · play along · loop a hard bit |
| Run a show | The demo song in the Show layout, Show setup open | The seven-line preflight below |

A small card names one step and outlines the control. The step ticks off when the app sees you do it (it watches its own state; nothing is faked). **Show me** takes you to the control, **Skip** moves on, **–** folds the card, **✕** leaves and keeps your place, and you can drag the card anywhere. Start, resume or repeat any of them from **? ▸ Guided sessions** (on a phone: More ▸ Guided sessions).

**Explore everything** on the first page opens every tool with no coaching (it was *I know my way around*). **✦ Simple** (top right) switches between the essentials and every tool at any time.

**Notes on tabs.** The first time a tab opens, a short note says what it is and gives one thing to try. **Got it** folds it into a small “What is this tab?” line; it never comes back as a full note. Turn them all off in the sessions menu. They are not shown on *Everything* or during a session.

**DAW words, in guitar terms.** ? ▸ Guided sessions ▸ *DAW words, in guitar terms*: lane, clip, take, arm, dry and wet, input level, monitor, latency, count-in, loop, stem, snap, master, render and scene, each in a sentence a guitarist would use. The list is searchable.

**Show preflight.** At the top of the Output tab in Show setup, and the *Set up a show* session: pick a look · check the rig · open the output · run a test pattern · set the master level · try the blackout (0, then again) · play the song once and watch the flash meter. The app ticks each line when it sees it done; **Start over** clears the ticks for the next room. It is not saved, because it belongs to the room you are in.

---

## Write and Capture (2.9)

**Write** is one page for the tab, the words and the fretboard. The switch at the top chooses what it shows: **Tab** (just the tablature), **Words** (lyrics with the chords over them) or **Both**. Section chips (Intro, Verse, Chorus…) pick the part you are writing. The **Fretboard** strip underneath shows the chord's notes, the notes you have written in this bar and, while you play, the note it hears; click a position to put that note into the selected cell, click it again to remove it.

**● Capture**: connect your input, press Capture, and play after the count-in. The section loops and each note or chord you play is written into the bar that is playing, on the nearest sixteenth. The strip says what it heard. Press **■ Stop capture** when you are done; **Undo** takes the whole capture back. ⚙ chooses the count-in, whether the section loops, whether a new pass replaces the last, and whether an empty bar is named after your chord. Let each note or chord ring for a moment; a soft low note right under a loud ringing chord may be missed.

**Play · Create · Learn** (2.9) set the studio up for one job; they became the goal workspaces in 2.13, four since 2.64 (see [Goal workspaces](#goal-workspaces-213-four-since-264)).

---

## Loop & layer (2.8)

A looper-pedal way of working: record a track of chords, hear it come round, and play an instrumental part on top in a second track.

1. Plug in your guitar and connect the input (**Audio** at the top right). Use headphones if you play through speakers.
2. Press **⟲ Loop & layer** (Arrangement tab; on a phone, More ▸ Loop & layer). Choose a loop of 1, 2, 4 or 8 bars and whether the backing band plays (the default is **Off · click only**), then **● Start looping**.
3. A bar of clicks counts you in. Play your chords for one pass. That is **Layer 1**.
4. The loop comes round by itself. Layer 1 plays back while you play a lead on top. That is **Layer 2**, and each further pass records another layer.
5. In the strip at the bottom, **Keep looping** stops recording at the end of the pass and keeps the loop playing so you can listen; **● Add a layer** records on the next pass; **↶ Undo layer** takes the last layer back; **■ Stop** ends it.

Layers are ordinary tracks (named *Layer 1*, *Layer 2*; *Vocal layer N* for a voice), so afterwards you can move, trim, mute, solo, mix and export them like any other take. A pass on which nothing was played is not kept. The guided session *Record, loop and layer* walks you through the same steps.

Limits: your interface's delay is compensated, but a note played in the last few milliseconds before the loop point can be clipped by about that delay. Use the loop-length choice and play slightly ahead of the beat as a looper player does.

---

## Hum to Song (start here)

**The band.** A new blank song starts with the band off, so pressing Play plays only what you recorded or wrote. The song that Hum to Song builds comes with the band; its panel has a **🥁 Band** button to switch drums, bass and rhythm off or on (your melody keeps playing), and the BAND row in the studio has the same switches.

**The first page (2.88).** The card is a glowing gold **Record** hexagon (it turns red while you record) under “Begin with a sound.” Under it are glass choices: **Samples**, **Rooms** (pick “I’m mostly a…” first and the rooms are put in the order that fits you, with “Start here” on the first; the **Writing room**, the **Stage**, the **Practice room** and the **Control room**, each saying which workspace it opens: Songwriter, Studio, Practice or Full Rig; who you are; and the single tasks), the **Control room** (a clean page in the studio, or pick up where you left off) and **Try the demo song**; guides and credits are small print. Before 2.88 it led with **Your song, start to finish.** (and, until 2.68, *Record it. Split it. Write it down.*) Three things first: **Record guitar + mic** (plug in an interface or use any microphone; both inputs at once, dry and wet takes, count-in, punch-in), **Split any song** (drums, bass, vocals and guitar come apart; mute the part you play and jam over the rest) and **Chords, tab and lyrics** (from a song or from your own playing, with a lyric sheet that sits under the chords). Then the way in: **● Begin in the studio** opens a clean canvas: a blank page with the cursor in the lyrics, no camera and no full screen. A slim bar underneath lets you **sing or hum an idea**, plug in a guitar, or load a song file instead. First-timers also get **♫ Try the demo song**, a finished song that needs no microphone and no camera. Below that: **Presets and effects** and **Neural graph and visuals**.

**The camera is an optional extra.** It is never asked for on the first page. A small **Begin on stage** link at the bottom goes full screen with the visuals and your camera, you in front; you can also switch any time with **🎥 Go on stage** in the Visuals bar, or **Start in** under Settings ▸ Workflow or I/O ▸ Camera. The app remembers the route you used last. Either way you are offered **● Hum or sing** or **🎸 I have a guitar**; under them: **a song file…** (it is split into stems and the chords fill in), **a blank page** or **the demo song**. **＋ New song** (top right of the stage) brings this panel back; **⚙ Inputs** opens I/O, where you choose the microphone and camera once and the app remembers. "Start with camera and mic off" (under Other ways to start) never asks for either. ✕ Studio (top right) returns to the normal studio any time; ■ Stop audio stops all sound and releases the microphone.

**I have a guitar.** The coach walks you through three steps: **1 · Tune** each string (pluck it open; the bar fills when it is in tune), **2 · Learn the chords** of your song one at a time (the diagram shows where your fingers go; it says what it hears), **3 · Play along** with the band. You need an audio input for the guitar (the browser asks when you press the button). Skip any step with the buttons.

**How much shows: one switch.** New visitors start in **✦ Simple**: each workspace's few panels and tools, with plain names. Press **✦ Simple** (top right) to see every panel the workspace has, numbered for Alt+1…9; press it again for the essentials. (Until 2.63 a separate **Tools** level on the tab row did something similar; Simple replaced it.)

The fastest way in: **hum or sing a few seconds of melody and get a whole song back.**

1. On the first screen (or ☰ Songs ▸ 🎤 Hum or sing a song…, or More on a phone) press **● Hum or sing**. Your browser asks for the microphone, and for the camera only on the stage route (it is by default). Nothing is asked before you press the button.
2. Hum or sing for 10–30 seconds. No words or instrument needed. The big letter shows the note you are singing. Press **■ Stop**. You can also choose a voice memo or audio file instead.
3. In a few seconds the app has found your notes, tempo and key, chosen chords, built **Intro, Verse, Chorus, Verse, Chorus, Bridge, Chorus, Outro**, and starts playing it with a band. Your melody plays as the lead guitar.
4. Change anything in the panel at the bottom and it re-builds right away: **Style** (Folk, Pop, Rock, Ballad, Dance), **Tempo**, **Key** and mode, **Song shape** (full song or quick verse + chorus), and 🎲 **Try different chords**. **👂 Hear my hum** plays your original recording.
5. Make it yours: **✎ Add lyrics**, edit any chord, or **🎛 Open in the studio** for the rig, tab, stems and export. The song is saved in My songs automatically.

**Center stage.** On the stage route (or when "Go on stage while I sing" is ticked), the app opens the Visuals tab with your camera behind the hexagons, "me in front" (green screen), so you see yourself while you sing. Turn it off with **📷 Camera off** in the panel or the **📷 Camera backdrop** button in Visuals. The person cut-out needs a small model from the internet, so the first time it asks ("One-time download"): **Download and turn it on** fetches MediaPipe's code from jsDelivr and its model from Google storage, about 10 MB, and remembers your yes; **Not now, stay offline** keeps everything on the device and uses the outline look. Your camera picture is never uploaded either way. **Help ▸ About ▸ Credits ▸ Ask me again** takes your yes back.

**Record the stage.** **⏺ Record** (Visuals bar, and the bar on the full-screen stage) saves a video of the visuals with the song's sound to your device (.webm, or .mp4 where the browser makes that). Choose **Record now** or **The whole song, from the top** (no metronome, one pass). The camera is in the video only if you already turned it on; recording never starts it. Live guitar is in the sound when monitoring is on. Keep the tab in front while recording. Ctrl/Cmd + . stops it and discards it. Nothing is uploaded.

**Microphone.** The Hum screen uses the same microphone as the Audio button (names appear after you first allow access). **Ctrl/Cmd + .** stops a recording in progress and releases the microphone.

**What it can and cannot do.** It tracks one voice at a time, so hum single notes in a quiet room. It assumes 4/4. The song is arranged by rules from music theory and played by the app's own band; it is not an AI audio model, and nothing is sent anywhere. The first tab you see is the stage; after that the app remembers the last tab you used.

## Getting sound in and out

**Audio button and kill switch.** The app never asks for your microphone on its own. Start with the microphone off, or connect it from the start screen. The **Audio** button in the header (light: grey off, green live, amber no input, red killed) opens a panel to start the engine, choose and connect an input, toggle monitoring and optionally reconnect your last input on open. **Ctrl/Cmd + .** (or the red button in that panel) kills audio instantly: playback and recording stop, monitoring turns off, the microphone is released. Press Resume to continue. On a phone, find it in More.

1. Open **I/O** (left sidebar) or press the header **Audio** button. The **Audio input** card says *Not connected* and asks nothing of the browser yet.
2. Pick your interface in the list and press **Connect**. The browser asks for microphone access; allow it. (This is how a web page reads your audio interface.) If it is blocked, the card shows the steps for your browser and system.
3. Press **Set my level**, play or sing as loud as you will, and the **Input trim** is set for you. **Undo** puts it back. The **signal path** under the card (Input → Trim → Rig → Master → Out) shows where the loudest point is and says in one sentence if peaks are hot or low.
4. For a two-input interface, **Channels** offers *Guitar*, *Guitar + voice*, *Swap* and *Voice*; each input can also be set to Guitar, Vocal or Off.
5. Choose the **Audio output** (needs a recent Chromium browser to switch away from the system default) and press **Test sound** to hear it. **Hear myself** lets you hear the rig and your vocal live; the output you choose is used again the next time the app opens; with an interface that has its own **Direct Monitor**, leave the app's monitor *off* to avoid doubling, or wear headphones.
6. **Advanced** (closed by default) has **Latency lab → Run loopback test** (a measured round-trip delay: patch an output to an input first), **Diagnose devices** and the rarely used controls. The header chip shows an *estimate* until you run it.
7. Plug in a different interface while the app is open and a small prompt offers to use it.

## Tones and the Rig

**Tones** (left sidebar) is the preset library, 27 starting tones from *Crystal Clean* to heavier and ambient sounds. Search, filter by category, click to load. Save your own in the Rig panel; they appear under **User**.

The **Rig** tab is laid out like a real pedalboard (2.66): one row for the tone, the scenes, your board, and the pedal you're editing.

* **The tone row:** **◀ ▶** step through your tones; the name opens a searchable list of all of them (type and press Enter). **A ⇄ B**: click A or B to recall it, **Shift+click** to store the rig there, and the slider morphs between them. **💾 Save** names and keeps the tone (and exports or imports it as a file). **⋯** has **Mutate** (nudges the active settings: a source of happy accidents), *Store as A / B* and **Reset all** (a straight signal). Then the **Master** knob.
* **Scenes** (eight slots, under the tone row): *Store* arms, then click a slot to keep the whole board. Click a slot to recall it with a smooth morph, **Shift+click** to overwrite, **right-click** to rename or clear. An empty slot shows just its number. Number keys <kbd>1</kbd>…<kbd>8</kbd> recall scenes when *Live keys* is on, <kbd>0</kbd> switches every pedal off, and MIDI notes 36–43 recall them from a foot controller.
* **The board** shows the pedals on it, in signal order from IN to OUT, not every unit. A pedal is on the board while it's on, or once you've put it there. Its **LED** stomps it (bypassed, it stays on the board); **click** it to open it; **drag** it to move it in the chain. **＋ Pedal** lists the pedals not on the board, by kind.
* **Views:** **◎ Edit** (the board, and the pedal you picked, large, underneath), **▦ All** (every pedal on the board open) and **◉ Stomp** (big footswitch tiles for playing live).
* **A pedal's ⚙:** a **label** of your own ("Klon", "Lead boost"), colour, width, collapse, hide, a footswitch key or MIDI note, **◀ Earlier / Later ▶** (past the next pedal on the board), and **✕ Off the board**.
* **The board's ⚙:** pedal width (▦ All), scene morph time, whether scenes switch the band too, live keys, and *Show every unit* (every pedal in the chain, on the board or not).
* Knobs: drag, wheel, <kbd>Shift</kbd> for fine, double-click to reset, right-click to MIDI-learn.

Units: Noise Gate · Compressor · Wah · Overdrive · Distortion · Fuzz · Pitch / Harmony · Amp (Clean, Chime, Crunch, Lead, Hi-Gain) · Cabinet / IR (1×12, 2×12, 4×12, 1×10, Studio Flat, Acoustic Body Sim, or load an impulse response) · Parametric EQ · Chorus · Phaser · Flanger · Tremolo · Delay · Reverb (Room, Hall, Plate, Spring, Cathedral, Ethereal).

## The band

The **band strip** above the panels toggles **Drums**, **Bass**, **Rhythm** and **Lead tab** (the lead plays whatever is in your tab), plus the **Click**. Hotkeys: <kbd>D</kbd> <kbd>B</kbd> <kbd>G</kbd> <kbd>T</kbd> and <kbd>M</kbd>. **🔊 Mute all** (or <kbd>Shift</kbd>+<kbd>M</kbd>) silences the whole band and the click in one press; press it again and exactly what was playing comes back (2.24). On a phone it is the 🔊 button in the transport, and Perform has **🔊 Band** beside the click. Right-click a chip for level, pan and style. The **Mix** menu picks a rehearsal setup, such as "rhythm section only" or "everything but lead".

The **Band** panel (4) sets the style of each instrument: drum grooves (Folk Backbeat, Rock 8ths, Four on the Floor, Pop, Funk 16ths, Blues Shuffle, Reggae One-Drop, Bossa Nova, Ballad, Island, Metal Double Kick, Hip-Hop Boom Bap), bass patterns (Root, Root–Fifth, Eighths, Walking, Syncopated, Reggae Dub, Octave Pump) and strumming patterns for the rhythm guitar, including arpeggios and a Travis roll. Voicings for the rhythm guitar are searched for the **current tuning and capo**, not looked up from a fixed chart.

## Arrangement and recording

The lower strip is the **arrangement**, laid out like a DAW's track list: chord blocks, tab notes, bass and drum lanes, your **Guitar** and **Vocal** input lanes, recorded takes and, when a track is loaded, the **Track** and its four stems.

* Click a bar to select it; the **Tab** panel opens on that bar (click the chord lane to refine that bar in **Refine**). **Follow** keeps the playhead visible; **Zoom** and **Swing** change the view and feel.
* **Loop 4 bars here** and **Clear loop** set a practice loop; <kbd>L</kbd> toggles it.
* **Lanes.** Drag a lane's grip (⠿) to reorder it, drag its bottom edge to make it taller or shorter (double-click to reset), double-click its name to collapse it, or use **⋯** for height presets, colour, order and hide. **Lanes ▾** in the bar shows hidden lanes, adds the vocal or guitar lane and resets the arrangement; **− / +** scale every lane; drag the right edge of the headers to widen them. **⤢** gives the arrangement the whole centre (<kbd>Esc</kbd> returns).
* **Record** (<kbd>R</kbd>) starts after a count-in and captures every **armed** lane on the same clock. **One press is one take**, however long: if you play past the end of the song, the song grows to fit (one bar at a time, with the click carrying on) and stops growing when you press <kbd>R</kbd> or **Stop**; the spare bar is taken back. This holds even with **Loop** on, because Loop is for practising. To stack a take on every pass instead, set a loop region (**Loop 4 bars here**, or Shift-drag across the ruler); recording then goes round that region and makes a new take on each pass. **Settings ▸ Recording & practice ▸ When recording reaches the end of the song** can also stop recording at the end, or bring back one take per whole-song pass. The Guitar lane records **both the dry DI and the processed (wet) signal**, so you can re-amp or export either; the Vocal lane records the microphone. Waveforms draw live while recording. Takes are saved with the song in this browser (and in bundles and backups); you can also export them as WAV from **Export** or a lane's **⋯** menu.
* **Takes** each have a lane with mute, solo, level and pan (guitar takes also have **RE-AMP**: play the dry DI through the current rig instead of the wet print; **RE** on a phone). Double-click a take's name to rename it. Each recording is a **clip** you can move, trim, fade and split: see [Clips](#clips-move-trim-fade-split-22).
* Drag the divider between the arrangement and the panels to resize, double-click it to reset. The **↕** button cycles the arrangement height. Double-click the ruler to clear the loop.

### Lane strips, Auto-balance and the master (2.1)

* **Every lane has a strip.** Band lanes, the vocal lane, takes, stems and the backing track show **M** (mute), **S** (solo), a volume fader, **pan** and **+Fx**. Click a lane's name to select it (it is tinted in the arrangement).
* **+Fx** opens that lane's effects: **EQ** (low, mid, high), **compressor**, a **reverb** send and a **delay** send, with quick looks (Flat, Warm, Bright, Punch, Room, Hall, Echo). The chip lights when anything is on. Settings are saved with the song, and with each take. The stem and backing-track strips (levels, mutes, solos and effects) are saved too, and come back when you reopen the song.
* **Take faders go to +12 dB** (a squared fader, so it is finer near the middle) for quiet recordings.
* **⚖ Auto-balance** (**Lanes ▾**, or the master menu) measures your takes and backing track on this device and shows a plan before it changes anything: vocal about −16 LUFS, guitar about −19, backing track about −21 (about −16 when it is alone), two or more guitar takes spread left and right, band parts back at their reference levels. **Apply** it, **Undo** it. A restore point is saved first. A take that is too quiet to reach its target is raised as far as its fader goes, and the plan says how far short it is.
* **Master chip** (header): the master level, a clip light and a preset (**Off**, **Clean**, **Warm**, **Bright**, **Loud**) that sets the tone, a touch of glue and the loudness target used when you save audio.
* **↶ ↷** in the song bar undo and redo changes to the song, its clips and the stem mix, in the order you made them (<kbd>Ctrl/Cmd</kbd> + <kbd>Z</kbd>; <kbd>Shift</kbd> to redo); the **✓ Saved** mark confirms your work is stored in this browser (it says *Saving…* for a moment after a change, or *Not saved* if the browser refuses).
* **Count-in.** The **▾** beside **Click** sets the count-in (none, 1, 2 or 4 bars) and the click volume.

### Drop it in (2.1, MIDI in 2.2)

Drag files onto the page, or press **Choose a file…** in the row under an empty arrangement.

| You drop | What happens |
| --- | --- |
| Audio or video (MP3, WAV, M4A, FLAC, OGG, MP4…) | A short question: **Backing track** (split into stems, sets tempo and key, a restore point first), **Vocal take**, **Guitar take** or **Hum → new song**. Several files at once become takes. |
| Lyrics (.txt, .md, .lrc) | The lyrics import opens with the text. |
| A song file (.daily-song.zip or a backup) or a song .json | The song (or songs) are imported. |
| A MIDI file (.mid, .midi, .kar) | The track picker opens, then **Create song** (see [Open a MIDI file](#open-a-midi-file-22)). |
| A rig .json | The rig is loaded. |

Takes land at the start of the song and the page grows enough bars to play all of them. Everything is read on your device. While a window is open, drops are declined with a note, and the browser never leaves the page for a dropped file.

### Clips: move, trim, fade, split (2.2)

Every recording on a take lane is a **clip**. Click one to select it (its outline turns gold and the **clip bar** under the arrangement toolbar names it); everything below is one undo step.

![Clips](screenshots/24-clips.png)

| To do this | Do this |
| --- | --- |
| **Move** a clip | Drag its body. It jumps by whole beats; hold <kbd>Alt</kbd> for no snapping. Nudge from the keyboard with ← → (<kbd>Shift</kbd> = a bar) while the arrangement has focus, or with the arrows in the clip menu. |
| **Trim** it | Drag its left or right edge. The audio is not changed; **Reset trim** in the clip menu brings it all back. |
| **Fade** it | Drag the small square at the top-left or top-right corner, or set **Fade in / Fade out** in the clip menu. The fade is shown as a ramp on the waveform. |
| **Split** it | Put the playhead where you want the cut and press **✂ Split** (<kbd>Ctrl/⌘</kbd>+<kbd>E</kbd>). Both halves share one recording in memory, so nothing is copied. |
| **Duplicate** it | **⧉ Duplicate** (<kbd>Ctrl/⌘</kbd>+<kbd>D</kbd>) puts a copy right after the clip. |
| **Delete** it | **✕ Delete** or <kbd>Del</kbd>. Undo brings it back with its audio. |
| **Save** a clip | Right-click ▸ **Save clip (WAV)**. |

![The clip menu](screenshots/25-clip-menu.png)

* A lane keeps **one** level, pan, mute, solo and effects strip however many clips it holds. Delete the first clip and the lane's settings pass to the next.
* **Auto-balance** and **Bounce** use the lane as it plays: trimmed parts are silent, fades are applied.
* On a phone the clip bar has a row of its own above the arrangement; the same actions are there, with **⋯** for the rest.
* A clip stays on its own lane. Dragging a clip to a different lane is not built yet.
* **One history.** <kbd>Ctrl/⌘</kbd>+<kbd>Z</kbd> steps back through clip edits, song edits, the stem mix and Auto-balance together, newest first.

### Voice: pitch ribbon, your range, Find my key (2.3)

![The Voice window](screenshots/35-voice.png)

Press the **〰 Voice** chip in the song bar (next to Perform). With an input connected (the Vocal channel, or the guitar input if that is where the microphone is) the window draws the **pitch ribbon**: the note you are singing, over the last few seconds, against the notes of the song's key. Green is within 20 cents of a note in the key, yellow within 35, red beyond. The brighter rows are the chord that is playing.

* **Find my range.** Press it, sing from your lowest note to your highest once, then **Done**. The range is kept on this device only.
* **Find my key.** It compares your range with the song's melody (the lead tab) and suggests the key that sits best in your voice, plus two alternatives, each with how many semitones it moves. **Move the song to …** changes the key, every chord, the `[chords]` in the lyrics and the tab frets together, as one undo step. Recorded takes stay as they were (they are audio). If the song already fits, it says so and changes nothing.
* The ribbon can also sit over the Visuals: the **Pitch** button in the Visuals bar.
* Nothing is recorded by the Voice window and nothing leaves the device. The kill switch (<kbd>Ctrl/⌘</kbd>+<kbd>.</kbd>) stops it.

### Cut, silence and punch in (2.3)

![A marked stretch](screenshots/36-range.png)

Mark a stretch of a take: **Shift-drag** across its lane (hold <kbd>Alt</kbd> for no snapping), or put the playhead down and press **[ In** and **Out ]** in the clip bar, which also works with a finger. The clip bar then shows its length and the actions:

| Button | What it does |
| --- | --- |
| **Cut out** (<kbd>Del</kbd>) | Takes the stretch out of the recording and **closes the gap**; everything after it moves earlier. |
| **Silence** | Takes it out and **leaves the gap**. |
| **Punch in** | Plays from a bar before the stretch, records **only inside it**, and puts the new audio in the same lane where the old stretch was. |
| **All lanes** | On (the default): every take lane is edited together, so a guitar and a vocal recorded as one pass stay in step. Off: only the lane you marked. |

The band and the chords do not move. Every cut has an 8 ms fade, so it never clicks. Each action is one undo step. <kbd>Esc</kbd> or a click on empty lane clears the mark. **Clip level** in the clip bar and the clip menu sets one clip's level, on top of the lane's own.

### Faster-than-real-time WAV render (2.2)

**Bounce master WAV** and **Bounce this part** no longer wait for the song to play. The app builds a second copy of its sound engine that is not connected to your speakers, schedules every note, take and backing-track stem on it, and mixes the song as fast as your processor allows: the same strips, effects, master tone and limiter that you hear, in the same order.

![Fast render](screenshots/30-render.png)

* A window shows progress and a **Cancel** button. <kbd>Ctrl/⌘</kbd>+<kbd>.</kbd> stops it too. While it runs, the sound engine you were using is set aside and put back when it ends.
* The saved file is identical in level and tone to a real-time bounce. The window ends with the render time.
* If the browser cannot do it, a message says so and the bounce runs in real time as before. **Compressed audio**, the **share page** and **Record the stage** still record while the song plays, and say so on their buttons.
* **Settings ▸ Export ▸ Render WAVs faster than real time** turns the fast path off (for example, to compare the two files).
* Speed depends on your device: on a small two-core test server it ran about three times faster than real time.

### Open a MIDI file (2.2)

Drop a `.mid`, `.midi` or `.kar` (karaoke) file on the page, or choose one in **＋ New ▸ Start from a song**, or **⋯ More ▸ Open a file** on a phone.

![Open MIDI file](screenshots/31-midi.png)

1. **The window** lists the pitched tracks with their note counts and range, and shows the file's tempo and time signature. The track most likely to be the melody is chosen for you; change it with the round buttons. The other tracks are ticked to decide the **chords**. Untick any you do not want. Drum tracks are not copied: the band plays its own pattern.
2. **Create song** makes a new song (your current song is saved first): tempo and time signature from the file; the key worked out from the notes (the file's own key signature is used when it is one of the best fits); chords for every half bar from the notes that sound together, with the lowest note counted most; the melody on the lead tab; karaoke words as lyrics under the chords; and a band style chosen from the tempo and key (Ballad, Folk, Pop, Rock or Dance). With only a melody, chords are suggested from the melody.
3. The song is limited to 160 bars. Very large files (more than 8 MB, 300,000 notes or 128 tracks) and files with SMPTE time are explained instead of opened.

Everything is read on your device. The result is an ordinary song: edit the chords, change the style, add lyrics, record over it.

### Keep songs safe (2.2)

Your songs live in your browser. Chrome and Edge keep them unless you clear site data. **Safari on an iPhone, iPad or Mac clears a website's saved data after about a week without a visit**, unless the site has been added to the Home Screen (or the Dock on a Mac).

![Keep my songs safe](screenshots/32-keep.png)

* **⋯ More ▸ Keep songs safe** (and the card at the top of **My songs**) explains it in three steps (Share ▸ Add to Home Screen ▸ Add), and has one **Back up all songs** button that saves every song and recording as one zip. **Open a file** brings that zip back.
* The first time you record a take in Safari on an iPhone or iPad, a one-time tip offers the same.
* A backup reminder appears after a while away: 7 days where the risk is high (Safari not on the Home Screen), 30 days elsewhere. It only reminds; nothing is uploaded.
* On a computer, **Settings ▸ Folder sync** (Chrome and Edge) keeps your whole studio, recordings included, in a folder as you work; choose a folder in iCloud Drive, Dropbox, Google Drive or OneDrive and your other computers can have the same studio (see *Folder sync*).

### Recording guitar and vocals together

A two-input interface (a Focusrite Scarlett Solo / 2i2 / 4i4, for example) shows up in the browser as **one device with two channels**. The app reads input 1 and input 2 separately, so:

1. Plug the guitar into one input and the microphone into the other.
2. In **I/O → Audio input**, choose the interface itself (not "Default"); in **Channels** set one input to **Guitar** and the other to **Vocal**. A **Focusrite** starts as **Vocal on input 1** (the mic / XLR) and **Guitar on input 2** (the Inst jack); change either and your choice is kept. **Detect & visualise** chooses what the note detector, tuner, neck and visuals follow: **Guitar**, **Vocal** (the neck shows the note you sing) or **Both**; the visuals Source menu can also listen to the vocal microphone directly. The Vocal lane appears with its own meter.
3. Arm both lanes with ● (guitar and vocal), then press <kbd>R</kbd>. You get two takes, aligned to each other and to the band. If only one input has anything on it (a microphone in input 1 and nothing in input 2, say), only that one is kept and a message says the other was silent. To record one lane only, click the ● of the other to turn it off.
4. **Hear myself** monitors both the guitar and the microphone; **Hear vocal** turns the microphone alone on or off; use headphones (or your interface's Direct Monitor with the app's monitor off) or the microphone will feed back. **Vocal polish** adds a 90 Hz high-pass and gentle compression.

**Latency: hearing yourself in time (2.18).** What you hear through **Hear myself** is late by two things: the browser and your interface (usually 10–40 ms in a browser, which cannot use the interface's lowest-latency driver), and the app's own effects. The app's part is now **under 1 ms** for both the guitar and the voice: its compressors, amp and drive run with no look-ahead (before, the guitar came out about 21 ms late and the voice 12 ms). Takes stay in time with each other and with the band on playback and in exports, whatever the rig. To get the rest down:
- For tracking, hear yourself through the interface's **Direct Monitor** (no delay at all) with the app's monitor off.
- **Settings ▸ Audio engine ▸ Latency hint ▸ 0 (request minimum)**, and run **I/O ▸ Advanced ▸ Latency lab** so recordings land on the beat.
- **Settings ▸ Audio engine ▸ Zero-delay effects** is on by default. Turning it off uses the browser's own compressor and oversampling instead (about 20 ms more on the guitar); takes are still kept in time.

Browsers cannot reach more than the channels the operating system exposes for that device. A mono device (a webcam microphone, an input that only exposes one channel) cannot be split into guitar and vocal, and the-daily.studio says so when it detects that.

## Tab editor

* Click a cell and **type a fret number** (0–24). Arrow keys move; <kbd>Del</kbd> clears; <kbd>Shift</kbd>+arrows select; <kbd>Alt</kbd>+<kbd>↑</kbd>/<kbd>↓</kbd> transposes.
* Techniques: <kbd>h</kbd> hammer-on · <kbd>p</kbd> pull-off · <kbd>/</kbd> <kbd>\</kbd> slides · <kbd>b</kbd> bend · <kbd>~</kbd> vibrato · <kbd>x</kbd> dead / muted note · the <kbd>&lt;n&gt;</kbd> button marks a natural harmonic.
* <kbd>Space</kbd> plays from the current bar. **+ Bar / − Bar**, **Copy / Paste / Clear bar**, **Fill bar** and **Fill section** speed things up. **Capture from playing** writes notes you play into the grid while the band runs.
* The picker at the top chooses which section you are editing; the pattern menu next to **Fill bar** / **Fill section** offers fingerstyle and strumming patterns (for example *Fingerstyle pop*) to fill from.
* Bar labels and the string names follow your tuning, e.g. `C# G# C# F# A# D#`.

## Song, tunings and capo

The **song strip** under the header holds the **title**, **artist**, **Tuning**, **Capo** and **scale**, and is visible whatever panel you are in. **Notes & tuning ▾** opens the notes field (they appear in export headers) and the custom per-string tuning editor. The **Song** panel (3) is the map of sections and the **chord library** with several playable voicings for every chord in the current tuning; the lyric and chord canvas for each section is **Refine** (right sidebar).

**Loading a track fills in the song.** When a backing track finishes loading, the strip takes its title and artist (from the file's tags, or a cleaned-up file name such as "Good Morning" from `01 - Good_Morning (Official Audio).m4a`), and sets tempo, time signature, key and scale. If the song has no work of your own yet, the detected chords are written into it. Anything you had is snapshotted first (undo, or **History**, gets it back). The **♪ track chip** at the right of the strip offers *Import chords*, *Use tempo + key*, *Play band with track*, *Open Stems* and *Unload*, the switch **Track follows the transport** and the **When a track loads** setting (fill details + chords, details only, or nothing).

**Pasting finished lyrics.** In Refine press **📋 Paste lyrics** (or paste a whole lyric sheet into any lyric box, or drop a .txt / .lrc file on the panel). Headings like `[Verse 1]`, `[Pre-Chorus]`, `(Chorus)`, `Verse 2:` or `## Bridge` become sections; with no headings, blank-line stanzas become Verses, and a stanza that repeats becomes the Chorus. Choose where it goes (a section per block, fill the sections you have, or add after), how many bars a line gets for new sections, and whether to place your chords over the words. The preview lists exactly what happens, including any sections that would be replaced. One undo puts everything back.

**Loading a chord sheet.** A song's chords and words, the way tab sites and songbooks write them, become a whole song. Open **☰ Songs ▸ 🎸 Paste a chord sheet…** (or **🎸 Paste chords** in the Songwriter workspace, **📋 Paste lyrics** in Refine, paste it into any lyric box, or drop a .txt file) and paste:

```
[Verse 1]
Am            F
Late night, city lights
C                 G
Right here with you
```

The import box sees the chords and switches to *Import a chord sheet*. It reads:
- **a line of chords over a line of words**: each chord keeps its place over the syllable it was over;
- **inline chords** (`[Am]Late night, [F]city lights`) and **ChordPro** (`{title: …}`, `{key: …}`, `{tempo: …}`, `{c: Chorus}`, `{soc}` … `{eoc}`);
- **chord-only lines** for intros and solos, with `|` bar lines (`| Am | F | C G |`) and repeats (`x2`);
- **headings** (`[Verse 1]`, `(Chorus)`, `Bridge:`) as sections, and **`Capo: 2`, `Key: E`, `Tempo: 96`** and a **`Title - Artist`** line at the top.

Before you load it, the preview shows the sections, their bars and every chord, and the key it found. You choose:
- **Where it goes**: a new song (the default; the song you were on stays in ☰ Songs), replace this song's sections, or add after them;
- **Each chord lasts**: 1 bar, 2 bars, or half a bar (two chords of a line to a bar);
- **Key**: read from the chords (or from `Key:`), or one you pick;
- **Guitar part in the tab**: a strum or picking pattern written from the chords, or none.

After loading, the band (drums, bass, rhythm guitar) plays the chords: press Space. While it plays, the stage's lyric line and ★ Showtime show the line being sung with its chords above the words, where the sheet had them, the chord being played lit; each line comes up when its chords do. **Write** opens with the tab and the words with their chords, **Theory** shows the key, the **Fretboard** follows each chord, and **★ Showtime** shows the chords and words full screen. With no title in the sheet, the first line of the chorus is offered as the title. A chord the app cannot play is played as the nearest simpler one (*Cadd11* as C, *A7sus2* as A7) and the preview lists them. ASCII tab in the sheet (`e|--0--3--|`) is left out; the tab is written from the chords.

**AI agents can use the studio.** If your browser has an AI assistant that supports WebMCP (or you run an agent that drives web pages), it can use the studio's tools instead of clicking around: *get_song*, *get_studio_state*, *get_key_chords*, *load_chord_sheet*, *set_song_details*, *transpose_song*, *edit_section*, *add_section*, *remove_section*, *set_band*, *transport* (play, stop, loop, click; never record), *open_workspace*, *list_songs*, *open_song*, *export_song*, *undo*, and (2.16) *set_visuals* (look, speed, size, zoom; never the camera), *perform* (open Perform on a display; never the microphone) and *get_chord_shape* (how to play a chord in the song's tuning and capo). Ask it, for example, “load these chords and play it in G”, “write a bridge in the key of the song”, “open Perform on the lyric sheet”, “how do I play B/D# here?” or “give me the ChordPro”. Each change shows a 🤖 note and is one undo step. The tools run in the page; they cannot use the microphone, the camera, recording, deleting songs or Settings. **Settings ▸ Workflow ▸ Let AI agents in this browser use the studio** turns them off. Agents that run scripts find the same tools at `window.dailyStudio` (`dailyStudio.tools()`, `dailyStudio.call(name, input)`, `dailyStudio.describe()`). For developers: [AGENT_API.md](AGENT_API.md) (answers, error codes, limits, versioning).

**Refine** is the shared space for lyrics and chords: each section is a card with its name, bars, lyric lines and chord names. Keep any other panel (Tab, Fretboard, Stems, Transcribe) open in the centre while you write.

**Tunings.** Choose a preset (Standard, Eb, D, C#, C, B; Drop D, Drop C#, Drop C, Drop B, Drop Bb, Drop A, Double Drop D; DADGAD; All fourths; Open G, D, Dm, E, C, A; slack-key tunings), or open **Custom tuning · set each string** to pick the note and octave of all six strings (E1–G5). Quick shifts: **↓ ½ step**, **↑ ½ step**, **Drop low string**, **Reset to standard**. The **Theory** tab in the left sidebar has the same tuning menu, and the strip's **Tuning** menu is the quickest way to change it.

Everything follows: the tuner's string circles (click one to hear its reference tone), tab and fretboard labels, chord voicings, tab playback, live note and chord detection, transcription, and exports. Flat tunings are spelled with flats.

**Capo** (0–12) raises every open string; voicings, the fretboard and detection take it into account.

## Fretboard and tuner

The **Fretboard** (5) draws a hexagon fretboard for your tuning and capo. Pick a **Root** and a **Scale** (major, minor, pentatonics, blues, the modes, harmonic and melodic minor, Phrygian dominant, whole tone, diminished, Hirajoshi), then choose what to overlay: **Scale**, **Chord tones (current chord)**, **Scale + chord**, or **Live only** (just what you play). Label notes as **Note names**, **Scale degrees** or **Fret numbers**; **Follow song** tracks the song's key and chord; **⇄ Handedness** mirrors the board for left-handed players. Click any note to hear it. With Vision active, tracked finger positions overlay too.

### Heatmap (2.3)

![Where you play](screenshots/37-heatmap.png)

Choose **Heatmap (where you play)** in the third menu of the Fretboard. Three views:

* **Where you play**: time spent on each string and fret. Brighter is more.
* **How in tune**: the average cents at each position. Blue is flat, green is within 7 cents, orange is sharp, grey was played too briefly to measure.
* **Which notes belong**: every position coloured by the key and the chord under the playhead (chord tones in the accent colour, key notes in the second colour, notes outside the key in red), sized by how much you used it, with the share of your playing that is inside the key.

![How in tune](screenshots/38-heatmap-tuning.png)

**Source** is **Live (microphone)**, kept for the session and across reloads on this device, or **Song (tab + chords)**, which counts the lead tab and the chord shapes. **Reset heatmap** clears the live one; changing the tuning or capo starts a fresh one, because the old frets would be wrong.

**An honest limit.** A microphone hears a pitch, not a string. The same note can be played in several places on the neck, so live time is placed **exactly** only when the camera sees your hand (Vision tab) or the note has one possible place. Otherwise it is shared evenly across every place that note can be played, and the summary line says how much of your playing was shared. For exact positions, turn the camera on, or use the **Song** source, which is written down and so is exact.

The **Tuner** (right sidebar) shows the detected note, frequency, cents and clarity. A note within ±5 ¢ turns green. Click a string circle for a reference pitch. Below it are the level meters, **Live analysis** (chord, key, centroid, rolloff, vibrato and more) and a spectrum.

## Transcribe: audio to tab

Turns a recording into polyphonic tab for your tuning.

1. **Source.** Pick a take, **Import audio…** (WAV, MP3, etc.) or **Record & transcribe**.
2. Adjust **Sensitivity**, **Max simultaneous notes**, **Quantise to** (16th / 8th / quarter), **Auto-align timing**, and whether to detect **bends & vibrato** and **hammer-ons / pull-offs / slides**. Under **Musical priors**, *Chord-shape repair* tests the bar's chord voicings against the spectrum and keeps the one that explains the audio best (it recovers octave-doubled strings), sliders set how strongly chord shapes and the camera log influence string / fret choices, and *Hide notes below confidence* filters the display.
3. **Review.** Notes are placed on strings and frets and coloured by confidence. Hover for details; click to accept or reject; rejected notes are ignored on apply. A timing plot shows each event's error against the grid.
4. **Apply to song** with **Replace bars** or **Merge into empty slots**; optionally name empty bars' chords from what was heard. **Copy tab** and **Export report (JSON)** are also available.

Quality tools:

* **Run self-test** transcribes synthetic Karplus-Strong guitar with known ground truth in *your current tuning, capo and settings* and reports precision, recall, F1 and string/fret accuracy. Synthetic audio is cleaner than a room, so treat it as an upper bound.
* **① Measure noise** (3 s of silence) sets a note gate for the tuner, detection and visuals. **② Check open strings** walks you through the open strings and flags tuning, level and clipping problems, then stores your guitar's brightness and sustain.

Tips: record a clean, dry take; avoid heavy distortion for transcription; play chords in a steady rhythm; use two takes of the same part to unlock *consensus* transcription that drops random ghost notes.

## Stems and backing tracks

Load a backing track to separate it, learn its structure and play along.

1. **Load backing track** (any audio file your browser can decode). Analysis runs locally in a worker with a progress bar.
2. The waveform shows the mix and four stems: **Drums**, **Bass**, **Vocals** and **Guitar · keys · other**, with the detected chords above. Click a lane to seek, **Shift-click** to set a loop start, **Alt-click** to set a loop end. Each stem has **M**ute, **S**olo, a level and a **⤓ WAV** export, plus a presence estimate (for example "strong · 76 % of track · enters 0:09").
3. **JAM** presets set the mix in one click: *All*, *Play the guitar* (mutes the guitar / keys stem), *Play the bass*, *Karaoke* (mutes the vocal) and *Drummer's out*.
4. **Tempo · key · chords · groove** reports the tempo, key, how many bars it found and the drum groove it averaged. If it found double- or half-time, use **½ tempo** / **2× tempo**; if the bar lines are off by a beat, use **‹ downbeat** / **downbeat ›**; **reset** returns to the automatic result. Each detected bar's chord is listed (hover for its time).
5. The track and each stem also appear as **lanes in the arrangement**, aligned to the bar grid, with their own mute, solo and level. With **Track follows the transport** on (the default), play, stop, seek and loop in the main transport move the track with the band.
6. Use the result: **Import chords as the song** (a snapshot is saved first), **Use tempo + key only**, **Copy drum groove to the band**, or **▶ Track + band together** to import the tempo, start the track at bar 1 and let the band play with it.

Be realistic: this is classical signal processing (harmonic / percussive separation, a bass harmonic comb, a centre-channel vocal mask) tuned for practice, not studio-grade source separation. Drums and vocals separate best; the guitar / other stem is whatever is left, and the app cannot tell whether a guitar is present at all.

### Sample tracks

Under the *Load backing track* button, **Sample tracks** lists any songs the site owner has bundled (none ship with the app). Tap one to load it into Stems; **Transcribe** has the same shelf under *Import audio*. The file is fetched from the site only when you tap it, so a 5 MB track costs nothing until used. The shelf is hidden when the page is opened straight from disk, in CodePen, or from a single emailed `index.html`, because those have no `samples/` folder beside them.

**Add your own (repo owners):** copy the audio into `samples/`, optionally name it in `samples/info.json`, run `npm run build`, commit and push. Only add music you have the right to share: a public repository is public.

## Neural map

A node graph of the music as it plays: notes, chords, functions (tonic, subdominant, dominant), sections and the key form layers, with learned transitions between chords shown as edges. Switch between **Layers**, **Fifths** and **Force** layouts; colour by pitch class, time in song, section, loudness, octave or chord quality; toggle edges, learned transitions, notes, the path taken, labels, unheard (not yet played) nodes, the floor, pulses and spin; scrub the **Replay**; **Pre-train** the transition model from your song or **Forget** it. Hover or click nodes for details; drag to rotate, right-drag or Shift-drag to pan, wheel to zoom, double-click to reset the view.

## Visuals and Stage

**The Visuals (6), as they are now (2.86).** The picture is the point; the controls are one band above it (one row on a wide screen, two on a narrower one, a few rows on a phone).
- **Groups and looks.** Four tabs group the looks by what they are for: **Sound** (Hex Resonance, Pitch Spiral, Cymatics, Chladni Plate, Beat Grid), **Harmony** (Harmonic Wheel, Tonnetz, Neural Map, Fifths Tower, Chord Web, Song Journey, Voice-Leading Web, Fifths Halo, Prism, Mood Colour), **Atmosphere** (Aurora, Nebula, Arena, Your video) and **Performance** (Concert, Prompter, Voice & Guitar, Improv Field, Pitch Trace); the rest are under **More looks**. A look with dials of its own is marked ⚙. Hover a look to read what it shows. The looks of the worlds (theory, spectral, plates, networks) load the first time you choose one.
- **⚙ Settings** shows only what applies to the look you are on (the hexagon field's cells and how it listens; a world's own dials; glow, trails, mirror, speed and zoom where they make sense; what the visuals listen to). On a computer it floats over the picture, so you can see what you change. **★ Saved** switches between saved looks (a look and its settings) in one click.
- **Record**, **Go on stage** and **Stage mode** are always beside the tabs; **⋯ More** opens the rest: Auto look (the look follows the song's sections), Camera backdrop (and the camera look), 🎸 Neck, 〰 Pitch, Spatial audio, VR, the tip jar and Show setup.
- **Hex Resonance** is the default. Its **Colour** section has swatches: *Match the theme*, Dark green, White, Ocean, Ember, Violet, Mono, Blush, Daylight, or *Pick your own*; the start screen uses the same choice. **Fifths Halo** is the circle of fifths as a ring around you; **Prism** is a kaleidoscope that changes on the off-beat (its flashes and spin follow Light comfort). In full screen, **✦ Look** cycles Hex Resonance, Concert, Fifths Halo and Prism. The pitch wheel, spectrogram and scope are readouts, so they are on **Monitor ▸ Views** (and are Stage scenes).
- **🎸 Neck** puts a small guitar neck on the visuals: what is playing, a dashed ghost of the note coming next, the note you are singing (pink, at every place it can be played) and any chord you click in the Neural pane.

The looks are described one by one just above (the Neural Map and its siblings, the Voice-Leading Web, Sound made geometric, the circle of fifths, Chladni Plate and Pitch Trace).

**Behind you (2.12; 2.70).** Among the looks (under **Atmosphere** and **More looks**) are backdrops made to sit behind you: **Light Ribbons**, **Aurora**, **Warp Stars**, **Pulse Rings**, **Nebula**, **Skyline**, and the sound-made-visible trio (2.70) **Cymatics**, **Spectrum** and **Waveform**. Choose one, then set **Camera look** to *Me in front (green screen)* and you stand inside the picture (the first time you need an internet connection to fetch the small segmentation model; see Privacy). The colour follows the chord and glides when it changes; the movement follows the sound; **Light comfort ▸ Calm** slows it to about half. Nothing flashes. They also work full screen, in the stage designer and in recordings.
- **🌀 Cymatics** draws a vibrating plate's standing waves — the way a real tone shapes sand on a plate. Higher notes add more rings, the low-mids set how many petals, and louder deepens the pattern; it turns slowly and breathes.
- **📊 Spectrum** is the live frequency spectrum as a glowing ridge over a horizon, with a dimmer reflection below: the lows sit at the left and warm, the highs at the right and cool, and each band has a dot that swells with its level.
- **〰 Waveform** is the sound as glowing oscilloscope traces through the middle — a main line with two quieter harmonics — that travel sideways as the music plays. A busier sound draws a busier wave.
- These three are made for music videos: they turn what you hear into what the camera sees. (Great for exploring how a note, a chord or a timbre looks — try singing a pure vowel into Cymatics, or a bright cymbal into Spectrum.)
- **🌌 Stardust (2.71)** is the first **GPU-powered** look: a drifting particle galaxy with a real glow (bloom), drawn on your graphics card for a richer, more cinematic picture. It reacts to the sound and takes the chord's colour like the others. On a device without modern graphics support it automatically falls back to a simpler version, so it always works.
- **🌊 Ripple (2.72)** *simulates* the sound rather than drawing it: your playing drops into a vibrating surface and the standing waves and ripples that form — a real cymatic plate — are the picture. The frequencies drive it and the beat sends a pulse through it.
- **🌱 Life (2.72)** is a living simulation: glowing organisms that grow, divide and crawl, fed and stirred by how loud you play (a reaction-diffusion, the maths behind how a leopard gets its spots). Sound made into something alive.
- **🏟 Arena (2.73)** builds a **3D stage in perspective**: a reflective floor that scrolls toward a lit horizon, a sky in the chord's colour, and light columns that rise with the frequencies. With **Camera look ▸ Me in front (green screen)** you stand inside the set — a music-video stage that reacts as you play.
- Ripple, Life and Arena run on your graphics card; on a device that can't, they fall back to a simpler version. This is a growing series of GPU looks — more cinematic, more interactive ones are on the way.

**🎧 Spatial audio (2.74)** (Visuals ▸ ⋯ More). On headphones, it places the band in a circle around you — drums and vocal ahead, bass just off-centre, the guitars to the sides, keys behind — so it feels like standing in the middle of the group. **Spin** turns the whole circle slowly. It only changes what you hear live (your recordings and exports are unchanged), and it's best on headphones; on speakers the effect is subtle. Off by default.

**🥽 VR (2.74, experimental)** (Visuals ▸ ⋯ More, only if your browser and headset support it). Opens a VR session and shows your live, reactive visuals all around you, so you can stand inside your own show. It's experimental and only appears where VR is supported; take the headset off or press its menu button to leave.

**Camera look.** Turn on **📷 Camera backdrop** (Visuals tab, or per scene in Stage) after starting the camera in the Vision tab, then pick how it sits with the visuals: *Dimmed behind the visuals*; *Visuals frame me (edges in)*, where you stay clear in a soft oval and the visuals live around the edges (drag the slider to size the clear area); or *Me in front (green screen)*, which cuts you out so the visuals play behind you. The cut-out downloads a small model the first time (Google's selfie segmenter, nothing is uploaded); offline it falls back to edges-in. Good light and a plain-ish background help the cut-out.

**Stage** (7) is the performance surface: full-screen visuals with **eight scenes** (<kbd>1</kbd>…<kbd>8</kbd> when Stage is focused, or MIDI notes 48–55). The first six are the six looks (Theatre, Backlight, Blades, Pixel field, Horizon, Laser room), then a lyric prompter and you in front. Each scene picks a visual and sets hue and hue drift, trails, glow, kaleidoscope, sensitivity and beat flash, plus overlays for the current chord, lyric, beat, tuner and song info. **Auto-switch on section** changes scene by section name as the song plays. Move the mouse to show the controls; they fade when idle.

### Harmony looks (2.10)

Ten looks that draw what the chord is doing. Each works out, from the chord that is sounding (the song's while it plays, otherwise the one heard, otherwise the key's), which notes are **chord notes** (gold), **colours** (teal) and **tension** (red), and shows your note against that. Tension is a simple measure, distance from the chord's own notes with a small penalty outside the key, so a red note means *use it, then resolve it*, not *wrong*.

| Look | What you see | What to try |
| --- | --- | --- |
| **Harmonic Gravity** | The chord as a sun; notes orbit near, far or out in red. | Sing a note a half-step above a chord note and watch it pulled out; let it fall onto a chord note. |
| **Improv Field** | A map of the twelve notes: safe, character, tension, with your trail. | Play a line and look for where it rests. |
| **Voice & Guitar** | Two swarms that attract when they agree and push apart when they clash. | Needs two inputs (Inputs ▸ a voice input and a guitar input). With one, the line you sing or play is the voice. |
| **Mood Colour** | Warm gold for major, blue for minor, a bloom when tension resolves, lightning on tense dominant moments. | Lightning follows **Light comfort**; **Calm** has none, and it never comes more often than the gap allows. |
| **Chord DNA** | Each chord a flower; its notes decide petals and symmetry. | Play four different chords and compare the row. |
| **Constellation** | A star for each steady sung note: flat to the left, sharp to the right, brighter in tune. | Hold a note; the star lands where you were. **New session** and **Save picture** are on the screen. |
| **Rhythm Flow** | Ripples for each note, placed by where it falls in the bar; calm streamlines when the groove is steady. | Run the band (or click), then play on the beat and then rush it. |
| **Session Painting** | The session as a painting: height is pitch, colour is harmony, speckle is timing, stroke weight is how hard you played. | **Save picture** writes a 1920 × 1080 PNG. |

The Constellation and Painting keep a record of the session in memory only. **↺ New session** clears it; closing the page clears it too.

### Show setup (2.6)

![The Show setup console on the Stage tab](screenshots/52-show-setup.png)

The console is for the person who sets up the show in a room: a stage manager, a lighting or video technician, or a band doing its own. It lives in the **Stage** tab, under the picture it changes (beside it when the pane is wide), so every change is seen as it is made. **🎛 Show setup** in the Visuals bar opens it too. The buttons at its top say what it is changing: the **Stage scene** on the screen, or the **Visuals tab**'s look.

Your changes are kept as differences from the look you started from, so **Reset** always has somewhere to go back to. Nothing about a show is stored in a song.

**Looks.** Six finished looks, built differently (where the lights stand, what is behind the band, how it all moves), not six colourings of one rig. On the Visuals tab, **Match the look to the song** picks one from the song's feel (kit, groove, key and tempo) until you choose one yourself.

| Look | What it is |
| --- | --- |
| **Theatre** | Warm front light: tungsten washes and pools of light, haze with dust in it. No strobe, no lasers. Voice, acoustic guitar, quiet rooms |
| **Backlight** | Contre-jour: hard beams from the floor behind the band through heavy haze, one saturated colour against white, a blinder on the big moments |
| **Blades** | Architectural LED: tall hard-edged bars across the stage that rise and fall with the spectrum, cool white and steel, a few precise lasers |
| **Pixel field** | A generative LED wall: the spectrum climbs it, every note ripples out from a point, the kick pulses its centre |
| **Horizon** | Cinematic: a low sun on a long horizon with rays over the haze that rises into the chorus and sinks in the outro |
| **Laser room** | A black room with thick haze, side towers and lasers, with a different laser kit for every section |

![Backlight at a chorus](screenshots/47-look-backlight.png)

**Your looks.** Name the look as it is now, with all your changes (not your pictures), and bring it back on any scene. Up to 24. **Save all as a file** and **Open a looks file** carry them to another device; a file is checked on the way in, and anything that is not a known setting is dropped.

**Rig.** Where the moving lights stand (a truss over the stage, the floor behind the band, towers at the sides, a wash, or none), how many, beam style and spread, floor lights, the room (quiet or sky and horizon), drifting colour fields, haze, dust and embers, what is behind the band (nothing, spectrum columns, blades, a pixel field, a horizon and sun, or your own picture as a pixel wall), laser amount and the starburst on the drop, overall brightness, the blinder, confetti, how long one sweep takes and whether movement steps on the beat.

**Colour.** Six colours (the room, three lights, two lasers), a colour treatment (full colour, two colours or one colour, for a disciplined stage) and the palettes of the other looks to borrow.

**Cues.** A cue sheet for each kind of section (intro, verse, pre-chorus, chorus, bridge, solo, outro; a section takes its kind from its name). For each: the level, how many lights are on, haze, floor lights, the backdrop, whether it starts with confetti or a blinder, which light patterns the moving lights take (several move on every four bars) and which laser patterns run. **Preview** plays a silent band for that kind of section, so a cue can be set and rehearsed without a song; tick **As the last time through** to see the biggest version.

**Response.** How strongly the kick, snare, hi-hat, bass notes, guitar strums and lead notes drive the lights, from nothing to 150 %. A live meter beside each shows what is arriving now, and **Fire** sends one hit so you can see what it does.

**Pictures.** Your own pictures (below).

**Output.** What goes to the screen, the full-screen view and the pop-out window:

* **Master level**, **blackout** (<kbd>0</kbd> while the Stage is showing; it fades) and **freeze** (<kbd>9</kbd>; the picture is held for the output while the lights go on behind it).
* **Mirror** left to right (a projector behind the screen) and **flip** upside down (a projector hung from the ceiling).
* **Safe-frame guides** at 90 % and 80 % on this screen (not drawn on the output).
* **Test patterns**: bars, grid (with a circle, diagonals and the pixel size), ramp, grey, white and black, to line up a projector and check colours. White is very bright.
* **Frame rate** of 60 or 30 a second, render quality, and **Light comfort**.
* A **flash meter**: flashes per second against the limit of three, the governor, and the highest this session.

**Scene** holds the Stage scene's own settings (the name, hue, trails, glow, kaleidoscope, sensitivity, beat flash, overlays and switching by section name) and **MIDI** is the MIDI output for lights, synths and a DAW. **Restore starter scenes** puts the eight scenes back as they shipped. If you changed any of the old scenes, they were left as they were.

The show is a picture on a screen. Nothing here sends DMX, ILDA or any lighting-control signal, and a MIDI note does not trigger blackout yet.

**Why it moves the way it does.** Everything follows one clock: where the song is, in bars. Beams and sweeps are locked to the bar (a four-bar sweep is back where it started four bars later), the band's drum hits, bass notes, chords and lead notes light the rig at the moment they sound, and each section calls for a combination of lasers that changes on four-bar phrases. It is never a timer on a loop. With no song playing, your own notes move the show.

**Lasers.** Eight patterns (fan, cone, zipper, curtain, lattice, scribble, tunnel, and a starburst on the drop) are drawn on the screen and brighten on real kicks, snares, strums and lead notes. They are a picture; nothing here controls laser hardware.

#### Your own pictures

Drop a band photo, a poster, a logo or a venue into the **Pictures** tab, then say what each is for: **Back** (behind the lights; several pictures change at each new section), **Wall** (shown as a pixel wall that the music plays across) or **Logo** (lit by the band; choose its size and corner). Pictures are reduced to 1920 px and kept in this browser only. They are never uploaded, they are not part of a song's `.zip` or a backup, and clearing the site's data removes them. JPEG, PNG, WebP and GIF work; SVG is refused. Up to 24. Only use pictures you have the right to show.

#### Light comfort

Choose **Calm**, **Standard** or **Full show** on the Output tab. Calm has no strobe, slower movement and softer pulses, and it is the default if your device asks for reduced motion. Standard has soft pulses on the beat and a gentle flash at the top of a chorus. Full show is the whole production at full strength.

In every setting the show keeps to **no more than three flashes in any second**: the blinder fires at most once a bar and never closer than a third of a second (a second in Calm), and the show watches its own picture and eases every pulse and flash back if brightness starts to swing too often. This is a safeguard built into the app, not a medical guarantee; if lights or motion ever bother you, choose Calm or stop the show. On a slow computer the show drops its laser halos and some moving lights until frames are quick again.

### Concert (2.4)

![Concert, Perform lens](screenshots/40-concert-perform.png)

A lighting rig that listens, and the default visual. It is built like a touring show:

* **Colour is the harmony.** Each look has its own palette. As the song moves round the circle of fifths the lights lean towards the palette's other colours, and tension pulls towards its third light, so a modulation is a colour change you can see. (The Teach lens still colours the circle of fifths itself by hue.)
* **Mood you can see.** Loudness and density, major against minor, tension (diminished, augmented and dominant chords, and how far from home you are) and brightness set the saturation, speed, number of beams, haze and glow. It is smoothed, so it moves like a person reading the room.
* **Lights on the band's real drum hits.** Kick pumps the floor lights, snare flicks the beams and fires the blinder, hats step the chase, toms jump it. Because the hits are scheduled on the audio clock, off-beat hats and ghost notes show up exactly where they are played. With the band off, your own playing drives it.
* **A cue list from the song.** A build before a chorus, a drop on it (flash, wide beams, confetti), a cool sparse bridge, tight spots for a solo. Name your sections (Verse, Pre-Chorus, Chorus, Bridge, Solo, Outro) and it follows.
* **Light comfort** (Calm, Standard or Full show; see [below](#light-comfort)) decides how hard the lights hit, and the show never flashes more than three times a second.

Three **lenses** on the same show, in the Visuals bar while Concert is the look (2.65) and in Stage ▸ Performer backdrop:

![Concert, Teach lens](screenshots/41-concert-teach.png)

* **Live** (Perform until 2.64): big and calm, for an audience.
* **Teach**: the circle of fifths as a lit ring (home marked, your key's notes bright, the chord's notes joined, a dashed path to the next chord, and the note you are playing circled), a card with the **roman numeral** of what is playing and of the next four chords, and one line on why the next chord pulls the way it does. Energy, mood and tension are shown as meters.
* **Sky**: every chord you play becomes a star and every move a line; lines that repeat glow brighter. **⤓ Save sky** downloads the session as a PNG poster, **New sky** starts again.

![Concert, Sky lens](screenshots/42-concert-sky.png)

With the performer backdrop's lower third on, Teach and Sky draw in the room above it.

### Audience view (2.11)

A Monitor widget that shows the show the way the room sees it: the visuals with **you in front of them** (from the camera, **not mirrored**, which is the side the audience sees), so you can watch your own expression while you record. Add it from **Widgets** at the top of the Monitor (the Record layout already has it). Its **📷 Camera on** button starts the camera; choose **Me in front (green screen)** in its Camera look menu to stand in front of the show, or **Visuals frame me** for a soft oval. It works while you are on any tab; when the Visuals tab is open it simply copies that picture, which is mirrored if your camera is.

### Your video behind you (2.19)

**Behind you ▸ Your video** plays your own video loops as the look: clouds, water, a road at night, lights, your own footage. **🎞 Your videos** (next to the Behind you looks) is where you add them: MP4 or WebM, up to 8, 300 MB each (a short loop of a few MB works best). They play without sound and fill the picture, so with **Camera look ▸ Me in front** you stand inside them. They are on the Visuals, the Stage (as a scene's look) and in recorded videos.
- **With the music:** **🎚 Speed** sets how fast they play; **Breathe** makes them a little brighter when you play loud and swell slightly on a strong beat; **Tint to the chord** gives them the colour of the chord being played; **Darken** helps you, the words and the chord stand out.
- **Change video:** one video, or the next one on each new section, every 4 bars or every 8 bars while the song plays (a short crossfade). When the song stops, the one you chose comes back.
- They are kept in this browser on this device, are not uploaded and are not part of song backups. A file the browser cannot play is turned away when you add it.

### Speed, size and zoom (2.15)

**🎚 Speed · size · zoom**, in the Visuals bar (⋯ More) and the Stage's scene bar, opens three sliders that apply wherever the visuals are drawn (the Visuals tab, the Stage, Showtime's backdrop, the Audience view) and are remembered:
- **Speed** (¼× to 3×): how fast every look moves.
- **Size** (½× to 2½×): how big the hexagons are in Hex Resonance and the Stage's pulse grid: fewer, larger tiles, or a fine mesh.
- **Zoom** (1× to 3×): pushes in on the middle of any look, like a camera.

The camera, the chord, the words and the small neck are not changed. **Reset** puts all three back to 1×; double-click a slider to reset just that one.

### Your playing from the video goes into the arrangement (2.11)

When you **⏺ Record the stage** as a video, the menu has **Also put what I play into the arrangement**. With it on (the default once an input is connected), what comes in on your armed guitar and voice inputs becomes a lane in the arrangement, **starting where the video starts**, as if you had pressed Record. The band is not in it (it is already in the arrangement). For *The whole song, from the top*, the lane starts at the song's first beat. **Undo** takes the lane out. The kill switch (<kbd>Ctrl/⌘</kbd>+<kbd>.</kbd>) throws the video and the lane away together. If no lane is armed, the guitar lane is armed for you.

### Monitor widgets (2.6)

The Monitor opens short: the **Tuner** and **Levels**. A row of chips at the top adds the others, and a **✕** on a widget takes it away again: **Analysis** (chord, key, brightness, vibrato, crest), **Spectrum** (the rig output) and **Views** (the pitch wheel, spectrogram and scope, switched with three buttons) and **Audience** (2.11: you and the show as the room sees it). A widget you have removed is not drawn or updated at all, so it costs nothing. Drag a widget by its title to reorder, click the title to collapse it. Each layout brings the widgets that suit it (Record: tuner and levels; Tone: tuner, analysis and spectrum).

### Performer backdrop (2.3)

![The performer backdrop](screenshots/39-backdrop.png)

For when people are looking at you and not at the picture. In **Stage ▸ Performer backdrop**:

* **Calm motion** and **Dimming**: long trails, no flashing, a softer glow, and the picture eases to a new colour when the section changes. It still breathes with you: a little brighter when you play loud, darker when you stop.
* **Lower third**: the chord and the next one, the section and bar, and the lyric line with the one after it, in a panel along the bottom (or the top). Three sizes.
* **Background**: the visuals (dimmed), **plain black**, or **chroma-key green**.
* **Clean output window** opens a bare window with only the picture, no buttons, the pointer hides after a moment and the edges match the background. Drag it to the projector and double-click it for full screen. In OBS, add it as a **Window Capture** and use **Filters ▸ Chroma Key** on the green. **Full screen** does the same for this window.

Nothing is sent anywhere: the output window is fed from this page's own canvas. The kill switch still stops everything.

## Vision lab

Uses your webcam to relate what your hand does to what you play.

1. **Camera on/off**, choose **Hand tracking (MediaPipe via CDN)** or **Motion energy only (offline)**.
2. **Calibrate neck**: frame the neck head-on, press ⌖, then click the nut on the low-E string, the 12th-fret marker on the low-E string, and the nut on the high-e string. Fret spacing uses the equal-temperament rule `d(n) = L·(1 − 2^(−n/12))`.
3. Fusion statistics compare camera-estimated fingering with detected notes. Camera frames never leave the page; the hand-tracking model downloads from a CDN only after you choose it and answer yes to the one-time question (see [HOSTING.md](HOSTING.md#8-self-hosting-the-camera-model-files) to self-host it).

## Research panel

Live and session measurements: pitch-class usage and intonation (mean cents deviation per note), timing against the click (mean, standard deviation, 95th percentile), vibrato events, attack harshness (HFR), noise floor and SNR, crest factor, clipping, key estimate, latency and camera agreement. **⏱ Loopback latency test** measures round-trip delay. **CSV** and **Session JSON** export everything for your own analysis.

## Perform, share and back up (2.0)

**★ Showtime.** Press **★ Showtime** in the song bar (or on the full-screen stage). A readiness check comes first: audio is running, your input is connected (with a live level), the camera if you want it, lyrics to follow, and the count-in length. **Start performing** then shows the chord huge with the next one under it, the lyrics scrolling with the song, a big count-in, and **Play**, **● Record**, **Loop**, **Click** and tempo −/+ within reach. Tick **Show the visuals behind** to put the stage behind the words, or leave it for a plain dark page. <kbd>Space</kbd> plays or stops, <kbd>R</kbd> records, <kbd>Esc</kbd> leaves, and <kbd>Ctrl/⌘</kbd>+<kbd>.</kbd> stops everything. A finished take goes straight into your song.

**Showtime's displays.** The **Display** button at the top switches between three looks, and the choice is remembered:
- **◫ Chords & shapes** (the default): the big chord and the lyrics, with a panel beside them showing the shape of the chord being played (NOW) and the next one (NEXT), worked out for the song's tuning and capo (the voicing you picked on the Fretboard, if you picked one), the frets under each (x = not played, 0 = open), and the chords after that. On a phone the panel sits above the lyrics, and the NOW and NEXT cards take the place of the big chord.
- **◼ Big chord**: the big chord with the next one under it, and the lyrics.
- **☰ Lyric sheet**: no big chord; the lyrics larger, with more lines and their chords over the words, like reading from a songbook.

**Version.** The very bottom-right corner of ★ Showtime, and the end of the status bar, show the version and build code (for example *v2.15.0 · build 2a3be1d*), so you can tell which build is running. Help ▸ About shows the same version.

**Voice memo.** On a clean canvas, **🎤 Voice memo** records your voice as it is: one Vocal take at the start of the page, no analysis and no band. The page grows enough bars to play all of it.

**Auto look.** **🎬 Auto look** (Visuals bar ▸ ⋯ More) makes the look follow the section while the song plays (choruses open into the Fifths Halo, bridges into Prism, intros and outros into the Tunnel). When playback stops, your own look comes back.

**Export and share** (the Export panel, and the Save menu on the hum result):
* **Bounce master WAV** is rendered faster than the song plays (see [above](#faster-than-real-time-wav-render-22)) and reports the song's loudness (LUFS) and true peak. **Settings ▸ Export ▸ Loudness target** can bring song WAVs to −14 (streaming), −16 or −23 LUFS, never past −1 dBTP. Part WAVs are left as they are.
* **Compressed audio** saves M4A (or Opus in a .webm where the browser cannot make M4A). It plays once in real time, like a bounce.
* **Share page** saves **one HTML file** with the sound, lyrics, chords and a small player. Open it in any browser or send it. Click a lyric line to jump there. It loads nothing from anywhere.
* **Print or PDF sheet** makes a clean sheet with chords over the words for the browser's Print dialog (choose **Save as PDF** there).
* **⏺ Record the stage** (Visuals bar) saves a video of the visuals with the song's sound. Choose its shape (2.19): **▭ Wide 16:9** (1920 × 1080, for YouTube, a website or a TV), **▯ Vertical 9:16** (1080 × 1920, for Reels, TikTok and Shorts) or **▢ As on screen**. The video is drawn for its own frame, so the camera is cropped to keep you in the middle of a vertical video. **Quality** is **Auto** (1080p on a computer, 720p on a phone or tablet), **1080p** or **720p**; 720p is smoother on a phone, and if many frames came late while recording the app suggests it (2.19.1). **Words and chord on the video** puts the line being sung (with its chords over the words) and the chord in large type at the bottom; it starts on for vertical and off for wide. While it records, the Visuals show a preview, and it keeps recording if you open another panel. In **🎤 Studio** the shape is next to **⏺ Record video**, and the **🖼 Thumbnail** takes the same shape (1080 × 1920 for vertical).

**Folder sync** (Chrome and Edge on a computer; was *Backup folder* before 2.22) keeps your whole studio in a folder you choose, and can still save each song as a `.daily-song.zip` there too. See *Folder sync* below.

## Export, history and backup

* **Ultimate Guitar** text with `[ch]` / `[tab]` tags (toggle off for plain text), **ChordPro**, lyrics-only, and tab-only, each with **Copy** and **Download**. A **submission lint** warns about unreadable chords, over-wide lines and similar problems.
* **MIDI**, **Bounce master WAV** (rendered faster than real time), **📦 Export for mixing & mastering** (every lane lined up, a premaster and a README; 2.55), **All takes (dry DI + wet)**, **Project JSON** (<kbd>Ctrl/⌘</kbd>+<kbd>S</kbd>), **Import project**, **Load demo song**, **New blank song**.
* **Version history** snapshots your song automatically (before each play, periodically and when you leave the page) and keeps the last 30 in this browser. **Restoring** first snapshots the current state, so it is reversible. **＋ Snapshot now** makes one on demand.
* Your song autosaves to this browser. **Back up all songs** (☰ Songs ▸ All songs) is your portable backup of everything; **Project JSON** is one song as plain text. Clearing browser data deletes the autosave.

## MIDI

Connect a controller and allow MIDI access when asked (HTTPS or `localhost`; Chromium browsers). Right-click any knob to **MIDI-learn** a control. Pedals can be bound to MIDI notes in their **⚙** menu, pedalboard scene slots respond to notes 36–43, and Stage scenes to notes 48–55, so a pad controller works as a footswitch bank.

## On a phone or tablet

The app switches layout by itself; **⋯ More ▸ Device layout** (or Settings) forces Phone, Tablet or Desktop.

**Phone, portrait (2.41: built for singers and songwriters).** Top: the song's name (tap it for the song sheet: name, tempo, time signature, key, mode, artist, tuning, capo and backing track) and the **⋯** button. Bottom: the transport (rewind, play, stop, record, loop, click, **🔊 band** and the bar·beat·slot readout) and five sections. A phone opens on **Words**.

| Section | What is there |
|---|---|
| **Words** | (2.49) A song map along the top (tap a section to write in it), section chips in their section's colour, **＋** for any kind of section (named and placed after the one you're in), **⋯** to rename, move, repeat, play or delete it, and **📄 Song**: the whole song as a chord sheet, with ★ Showtime and 🔗 Send. Then a lyric notebook: the sections as chips (**＋** adds one). **✎ Write** is one big text box with the syllables of the line you are on; **♪ Chords** shows each word with its chord over it: pick a chord below and tap the word it lands on. **⧉ Paste** takes a whole lyric sheet. A new section's band plays the chords you put on its words. **Chords & key** opens the key, scale and progression tools |
| **Sing** | A live strip of the hexagons (your voice lights them), **🎤 Sing into this phone**, **● Record over the beat** (with a count-in), **▶ Hear it back**, your takes, one-tap voice sounds, pitch and your range, hum into a song, voice memo |
| **Beats** | The beats and who plays; **Band** has every setting |
| **Tracks** | Backing track (stems) · Transcribe |
| **More** | The sheet of everything else. Its rows open **Research** and **Export**, then **🎸 Guitar** (Rig, Tones, Tuner, I/O, Tab, Refine) and **Visuals** (Visuals, Stage, Neural, Vision; on a phone the hexagon graphic comes first, its settings below) |

The **⋯** button (top right) opens the **More sheet**: **Hum or sing a song**, **Audio · kill switch**, **Light theme**, **Appearance**, **Monitor**, **Screen awake**, **Settings**, **Help**, **Guided tour**, **Save project**, **Share link**, **My songs**, **Open a file** (audio, lyrics, MIDI or a song file), **Master · balance · click** (master preset, Auto-balance, count-in and click level), **Keep songs safe**, **Install app** (when the browser offers it), **Full screen** and **Device layout**.

The **Timeline** button at the right of the chip row (on panels that have the arrangement under them) cycles the arrangement between a mini strip, a **full-screen tracks view** (no other panel competing; the button then reads **▾ Panel**) and hidden. The band strip (drums, bass, rhythm, lead) sits under the chips in *Play* and *Write*.

**Landscape** puts the sections on a left rail and the transport in the header, which leaves the most room for the Fretboard, Stage and Neural map. The arrangement starts hidden there; bring it back with **Timeline**.

**Write tab on a touch screen.** Tap a cell, then a fret on the keypad. **10s** / **20s** turn the next digit into 10–19 / 20–24. **Auto ▶** advances after each note (turn it off to stack notes on different strings). Arrow keys move the cursor and **▲ ▼** change string; **⌫** clears a note; **h p / \ b ~ x ‹n›** set techniques; **⏵ bar** plays from the current bar. Chord names above each bar are edited in **Song**.

**Record a take.** Put headphones on and press **●** on the **Sing** screen (it uses the phone's microphone). For an interface or a guitar, choose the input first in **More ▸ 🎸 Guitar ▸ I/O**. In-app **Monitor** starts off on touch devices; switch it on from **⋯ More** once you have headphones in. The screen stays awake while you play (switch off in **⋯ More** if you prefer).

**Gestures.** Press and hold a knob or a band chip for its right-click menu. Drag on the Neural map to orbit, pinch to zoom and use two fingers to pan. Open a pedal's **⚙** and use **Earlier / Later** to reorder the chain.

**Stage.** **⛶ Full** in the Stage panel fills the screen; rotate to landscape and prop the phone on a stand.

**Tablet.** The tab bar, band strip and arrangement stay as on desktop. Tap **☰** (top left) for Tones, I/O and Theory and the tuner icon (top right) for the tuner, levels and live analysis; tap outside to close.

**Install.** In Chrome or Edge choose **⋯ More ▸ Install app**; on iPhone or iPad use **Share ▸ Add to Home Screen**. After one visit the installed app also opens offline.

## Layout and themes

* **The header's dialogs (2.13).** **▦ Workspace**, **◐ Appearance**, **⚙ Settings** and **? Help** open the same kind of window: a header with ✕, the sections listed on the left (chips along the top on a phone) and the settings as cards in one scrolling column. Pick a section to jump to it; the list follows as you scroll. <kbd>Esc</kbd> or a click outside closes it.
* **Appearance (2.13)** starts with **Light · Dark · System** (kept for this device only since 2.32.1: syncing never changes it; System follows the computer, which may switch at sunset). **Performance overlay** (2.32.1) shows frames a second in the bottom-left corner; its ✕ hides it. Under it, a dropdown shows the palette in use; open it to see only the palettes made for that mode (System shows a daytime and a night dropdown). **Looks** lists only the looks for that mode, then Accent, Feel and Type & access. Settings ▸ Appearance has the same mode switch and dropdown.
* **Drag** dock tabs to reorder; **double-click** a tab to float it as a window and again to dock it back. **▦** (top right) opens Workspace: the four workspaces, then the sidebars, where each panel lives, show / hide or float for each panel, and a reset. Light / Dark / Match system is in **Appearance** (the ⚙ menu), and how much shows is the one **✦ Simple** switch (the Tools levels went in 2.63). There are no preset layouts any more; use the edge tabs.
* **Edge tabs (2.12).** Every panel area has a labelled tab on its own edge that is always there. Each sidebar's tab is named for the panel that is open (I/O, Monitor, Theory…): click it to collapse the sidebar. While a sidebar is collapsed its edge lists the panels that live there, so one click opens exactly the one you want. The divider between the arrangement and the panels has two tabs, **Arrangement** (collapses it to the transport) and **Panels** (collapses them to their tab strip). Click to collapse, click again to open. What you collapsed is remembered. On phones and tablets the drawers do this job instead.
* **☰** at the end of the tab strip lists every panel (nothing is hidden when the strip scrolls). **⤢** expands the current panel to the whole centre; <kbd>Esc</kbd> goes back.
* **Interchangeable panels.** **⇆** on a sidebar (or **☰ → Where panels live…**) lets you put any panel in the centre, the left sidebar or the right sidebar, swap the two sidebars, collapse or expand all cards and reset. Sidebar cards collapse with their ▾ and remember it.
* Drag the vertical splitters to resize the sidebars (double-click to reset); each sidebar tab remembers its own width. <kbd>[</kbd> and <kbd>]</kbd> toggle them. In a desktop window narrower than 1180 px the right sidebar opens as an overlay when you choose Refine or the Monitor.
* **◐** switches light and dark. **⚙** opens Settings: theme and accent colour, UI scale, reduced motion; A4 reference pitch, sharps vs flats, a left-handed fretboard and fretboard labels; the audio engine (latency hint, sample rate, analyser size and smoothing, with an *audio engine restart*); count-in, metronome level, humanize and timing grid; recording options; Ultimate Guitar export width and tags; and a data section to export settings or reset everything.
* **?** shows shortcuts and starts the guided tour.

## Songs, new songs and reset (1.4)

**Where your songs live.** Every song is saved automatically in this browser (IndexedDB), with its takes and, for a song started from a track, the backing track. Nothing leaves the device. Browsers can clear site data when storage is low or if you clear cookies, and Safari does it after about a week away, so use **Back up all songs** to keep a copy (see [Keep songs safe](#keep-songs-safe-22)).

**Starting.** **＋ New** (song bar; on a phone Settings ▸ Data ▸ My songs ▸ ＋ New song) asks how to begin:
- *Clean canvas*: a blank page. Give it a working title; **Set it up first** lets you choose tempo, key, mode, time signature, tuning and shape.
- *Start from a song*: choose or drop an audio file, or pick a sample. It is split into stems; the title, artist, tempo, key and chords are filled in, and the Studio opens. A **MIDI file** works here too: see [Open a MIDI file](#open-a-midi-file-22).

**My songs.** ☰ Songs ▸ All songs: Open, Rename (✎), Duplicate, Bundle (export) and Delete (click twice). **Back up all songs** (the button in the card at the top) gives one zip with every song, take and backing track; **Open a bundle or lyrics…** imports a `.daily-song.zip`, a `.txt` / `.md` / `.lrc` lyric file (goes through Paste lyrics), or an older `.daily-song.json`.

**Backing tracks.** The original file is stored and separated again when you reopen the song. On phones you tap **Restore track** (Settings ▸ Data ▸ Restore track changes this).

**Zoom.** The song bar's **Canvas · Song · Full** control changes how much of the workspace is shown for the same song (Full was called Studio until 2.64, when Studio became a workspace). Canvas is just the lyric and chord page.

**Reset.** Settings ▸ Data ▸ Reset… (or Reset… in My songs). Choose what to erase, or use *Layout only*, *Settings & layout* or *Everything*. Songs are only erased if "All songs & recordings" is ticked; click once to arm, again to erase. The app then restarts.

## Appearance (1.6)

Open the **◐** button (or Settings ▸ Customize appearance…; on a phone More ▸ Appearance). The drawer sits beside the app so you see every change as you make it.

- **Looks** set everything at once. **Mode** chooses Light, Dark or Match system.
- **Palettes** are grouped light and dark; the one in use is marked. Picking a palette switches to its mode. Choose one light and one dark palette, then press **Match system** to have the app switch between them with your device.
- **Accent** colours the controls, active tabs, waveforms and highlights. The colour wheel takes any colour and adjusts it so it stays readable on the palette.
- **Density, corners, surfaces and text size** change spacing, shape and depth.
- **Typeface**: the default is Inter with Montserrat headings, built into the page. The other choices use fonts installed on your device (nothing is downloaded). **High contrast** strengthens text and borders. **Colour-blind safe** swaps charts, meters, visuals and status lights to a palette that stays distinguishable for red–green and blue–yellow colour-blindness.
- **Reset appearance** returns to the defaults.

## Tip jar: let your audience tip you (2.17)

**🎤 Studio ▸ 🎸 Tip jar** puts your own tip link on screen as a QR code in a small open guitar case. Anyone with a phone camera can scan it and tip you directly. It is **off unless you set it up**: until then nothing about it appears anywhere else. Once it is set up, a **🎸 Tips** button appears in the Visuals and Stage bars so you can switch it on or off at a gig.

1. **Paste your link**: a Ko-fi, PayPal.me, Venmo, Cash App, Buy Me a Coffee, Patreon or Bandcamp page, or any `https` address. `ko-fi.com/yourname` gets the `https://` added for you, a `@venmo-name` becomes your Venmo profile link (`venmo.com/u/…`) and a `$cashtag` becomes a Cash App link. Press **Test the link** to check it goes to the right place.
2. Add **your name or band** and a short **message** if you like ("Enjoying the music? Leave a tip" is the default).
3. **Confirm** that it is your own link and that the payment is between you, your audience and the service you chose. Then tick **Show the tip jar**.

**Where it shows** (each can be turned off):
- **On the Visuals**, so it is in every stage video you record, and in the Audience view.
- **On the Stage**, so the room can scan it from the projector or the pop-out window. It steps around the chord, the tuner, the song info and the lower third.
- **On share pages**, as a button and a code beside the player.

**When, where and how big:** all the time, or only between songs (it fades out while the song plays); any corner; small, medium or large. Large suits a projector at the back of a room.

**For a real guitar case:** **🖨 Print a sign** prints a page with a large code, your name and the link. **⤓ Save as a picture** saves the case as a PNG to post or put in a video.

The code is made on your device and the studio never opens your link or sees a payment. The link is kept in this browser's settings, not in your songs or backups, and AI agent tools cannot read or change it.

## Your music, and what you share

The app ships no recordings and no one else's lyrics, and it never uploads anything, so what is in it is what you put there. A few things worth knowing before you share:

* **Stems, chords and tab are worked out from your file.** If the recording is not yours, they are based on someone else's work. Use them to practise and write; check the rights holder before you post them.
* **Lyrics are yours to bring.** The app does not read words from audio. Paste, type or open lyrics you wrote or have the right to use.
* **Files that carry sound carry the loaded track.** If a backing track is loaded, the bounce, compressed audio, share page and stage video contain it, and so do backups. Send them only where you have the right to.
* **Ultimate Guitar and other sites** have their own submission rules. A chart of your own song is yours to post; a chart of someone else's song is based on theirs.
* The demo song is an original sketch. Credits and licences are under **Help ▸ About**, and at `/legal/` on the site; the file-by-file register is [LICENSING.md](LICENSING.md).

## Folder sync (2.22)

**Settings ▸ Folder sync ▸ 📁 Choose a folder…** (Chrome and Edge on a computer) keeps your whole studio in step with a folder: your songs **with their recordings and backing tracks**, settings, rig presets, stage looks and scenes, lesson notes and the notebook. Choose a folder inside **iCloud Drive, Dropbox, Google Drive or OneDrive**, then choose the same folder on your other computers, and they all have the same studio; the drive's own app carries the files between them. There is no account and nothing is sent anywhere by the page: the browser reads and writes the folder itself.
- **Where:** a folder named `the-daily.studio` inside the one you choose (or the folder itself, if it already is one). Songs are in `songs/` as text, their recordings in `media/<song>/` as WAV files (and each backing track as the file you loaded), and the rest beside them. `README.md` lists your songs.
- **When:** a few seconds after a change, when the page opens or you come back to it, and every minute while it is open; **⟳ Sync now** does it at once. Never while a song is playing or recording.
- **Both changed:** a song changed on two computers keeps both versions ("… (from another device)"). If both saved before the cloud drive caught up, the drive keeps a second file ("conflicted copy"); the studio keeps that version as a song too, and removes the extra file. A song deleted on another computer stays here until you delete it here too.
- **Recordings on their way:** a song can arrive before its recordings do. It opens without them until they arrive, and saving it never drops them.
- **Tidy:** a recording no song uses any more is removed from the folder after a day. Files that are not the studio's own are never touched.
- **Also save each song as a .daily-song.zip** (a file per song, to open or send on its own) is on for folders chosen before 2.22, when this was the backup folder.
- This computer's own audio devices, levels and layout stay its own. After a browser restart, the browser may ask once to allow access again (**Allow access again**). **Turn off** stops syncing and leaves the folder as it is.

## Your studio on GitHub (2.21)

**Settings ▸ GitHub** keeps your studio in a private repository in your own GitHub account, so another computer or phone that connects to it has the same studio. Nothing goes to GitHub until you connect.
- **Connect with a token**: make a private repository (`my-daily-studio`) and a fine-grained token for just that repository with Contents: Read and write, and paste it. **Sign in with GitHub** appears when the site has its GitHub App set up.
- **What is kept in step:** your settings, rig presets, stage looks and scenes, lesson notes and notebook, and your songs as text (chords, words, tab, arrangement). **What stays on the device:** recordings, backing tracks, pictures and videos, and this device's own audio devices, levels and layout.
- It syncs a little after each change, when the page opens and when you come back to it; **⟳ Sync now** does it at once. A song changed on two devices keeps both versions; a song deleted on another device stays here until you delete it here too. Every change has a history on GitHub.
- **⇪ Share looks and rigs** puts the ones you choose in a separate **public** repository, and **◎ Community looks and rigs** shows what others share, to try and keep (with who made them). Nothing from your private studio is shared.
- **Disconnect** removes the token from this browser; your repository stays on GitHub. How it works, and GitHub's limits: [GITHUB.md](GITHUB.md).

## Scales & ear: scales, arpeggios and your ear (2.25, in Practice since 2.27)

**🎼 Scales & ear** is in the Learn panel's list (2.66: it opens in the panel, **◀ Learn** goes back), at the top of the **Theory** panel (**Practise this scale** opens it on the song's key and scale), and on a phone in **More**.
- **Scales.** Choose a key, a scale, where on the neck to start, and one or two octaves. The fretboard shows the notes, with the roots in gold and the rest of the scale in that part of the neck faint. **▶ Listen** plays it up and back down through the studio's lead voice. **● Play it** listens to your guitar (the input the tuner uses) and follows you note by note. It marks the next note, ticks off each one you play, and counts wrong notes. The note you just played, still ringing, never counts as wrong, and octaves do not matter.
- **Arpeggios.** This song's chords in order, one note at a time (root, third, fifth, and back to the root), or **One chord** up and down, around the fret you choose.
- **Your ear.** **▶ Play a question** plays two notes, and you name the interval: 4, 6 or all 12 to choose from. It keeps your streak and your best.
- **On a phone** the fretboard shows only the frets the run uses, so the dots are big enough to read; turn the phone sideways for the whole neck.
- Some of the room stays behind the curtain until you find what the studio hides, and most of that is out in the studio, not in here. With **Settings ▸ Workflow ▸ Hidden surprises** off, all of it is open.

## Pads, tap tempo and beatbox (2.29)

**🥁 Pads** is in the Band panel, in the Songwriter and Practice tools, and on a phone in **More**. Six pads play the band's own kit: kick, snare, hat, open hat, clap / rim and tom. Tap them, press **A S D F G H** (Shift for an accent), or hit a MIDI pad controller (the General MIDI drum notes). Your hits light the stage like the band's drums do.
- **Tap tempo:** four taps or more set the song's tempo (or press **T** while the pads are open). One undo puts it back.
- **● Record:** one or two bars loop over the click. What you play is written onto the grid as the band's drum pattern. Press ● again to keep it. Each press is a new pass on top of the last (kick first, then the hats), and **↶ Last pass** takes the last one away.
- **🎤 Beatbox it:** after a bar's count-in, beatbox the loop. Low thumps become kicks, cracks become snares, and hisses become hats (a long hiss is an open hat).
- **Bass follows the kick:** the bass plays the chord's root on every kick, so one groove gives you the drums and the bass.
- The grid under the pads is the pattern: tap a step for normal, again for an accent, again for a ghost note, again to clear it.

## Foot pedal and MIDI clock (2.29)

**Settings ▸ Pedal & MIDI sync.** Switch on **Foot pedal**, then press **Learn** beside an action and step on the pedal. A Bluetooth page-turner pedal types a key; a MIDI footswitch sends a control, a note or a program change. The actions are play / stop, next section, previous section, record, loop, the band on / off, and tap tempo. Out of the box, Page Down or → plays and stops, and Page Up or ← goes to the next section.

**MIDI clock: Send** lets a drum machine, a synth or music software follow the studio's tempo, start and stop (and where in the song it is). **Follow** does the reverse. It needs Chrome or Edge.

## Stream window (2.29)

**📺 Stream window** (a Studio tool) opens a window with only the line being sung, the next one and the chord, in large type on one colour. In OBS, Streamlabs or any streaming app, add a **Window Capture** of it and a **Chroma Key** filter on that colour (green, blue or magenta), or a **Luma Key** on black. The words then float over your camera. The stage visuals have their own pop-out in Visuals.

## For electronic music: piano roll, sidechain, MIDI out (2.37)

- **🎛 Piano roll** (Songwriter tools, or **🎛 Piano roll…** in the Keys room) is for drawing the keys part or the bass line of a section on a grid of 16ths.
  - Click a square to add a note, and drag right to make it longer. Click a note to remove it, or Shift-click to make it loud, medium or soft.
  - **Only the scale's notes** hides the rest. **▼ / ▲** move an octave.
  - **▶ Loop this section** plays just those bars while you draw.
  - It's the same part the Keys room records into, so a drawn bass line also replaces the made-up bass in its bars.
- **Sidechain: duck to the kick** (in the piano roll and the Keys room): every kick pushes the keys, the bass, the rhythm guitar or the loaded track down, and they swell back. You set the depth (up to 18 dB) and the release. It's kept with the song and is in bounces too.
- **MIDI out** (Settings ▸ Pedal & MIDI sync) sends the keys part, the bass (played or made up) and the drums to a MIDI device.
  - Each has its own channel: 1, 2 and 10 by default. Drums go as General MIDI notes.
  - Notes are timed to what you hear, and stopping sends all-notes-off.
  - Turn off **Also play the studio's own sound** to let the hardware take over.
  - Playing the Keys room sends too, so a controller can play your synth through the studio. Web MIDI needs Chrome or Edge.

## Bass guitar (2.36)

**Settings ▸ Music ▸ My instrument** chooses **Guitar**, or a **4, 5 or 6-string bass**. The song bar's tuning list also has bass tunings: standard, drop D, half-step down, D standard, 5-string with a low B or a high C, and 6-string.
- **What follows the number of strings:** the tab editor, the tab text, both fretboards, the transcription view, the tuner and the tuning editor.
- **The band:** bass tab plays with a bass sound, and the band's bass steps out so you can play it. **Band strip ▸ Bass** brings it back, and switching back to a guitar tuning brings it back too. The band's rhythm guitar keeps a guitar's chord shapes.
- **Low notes:** the pitch tracker reaches down to a 5-string's low B (31 Hz) when the song is set for bass.

## Speed & key (2.35)

**⏱** in the transport (on a phone: **More ▸ Speed & key**) slows the song down without lowering it, or moves it to another key without slowing it.
- **Speed (50–125%):** the band, the click and the loaded track all play slower or faster, and the pitch stays the same. It's for practice: your song is not changed, and **100% speed** puts it back. At any speed other than 100%, recording waits (takes are kept at the song's own speed) and recorded takes stay quiet.
- **Key (−6 to +6 semitones):** the loaded track moves up or down without changing speed. **Move the song's chords and tab too** (on by default) transposes the song with it, so the band and the chart follow. With no track loaded, the key simply transposes the song. A track's key change is saved with the song, and **Original** puts it back.
- The track is stretched as it plays, two seconds ahead, in a background worker, part by part, so muting and soloing its parts still work.

## Keys: a piano to see, play and record (2.35)

- **🎹 Piano** (in Write, next to **Fretboard**; one shows at a time): the chord that is playing (its notes, with the root in gold), the song's scale shaded, and what is sounding lit. Click or drag along it to play.
- **🎹 Keys** (Songwriter tools, the band strip's **Keys** chip, or a phone's **More**) is a bigger keyboard. Play it with the mouse, a touch screen, the computer keys (A W S E D F T G Y H U J K O L P ; are the notes; Z and X change octave) or a MIDI keyboard while it is open.
  - **Plays into:** **🎹 Keys** (six sounds: piano, electric piano, organ, pad, synth lead, synth bass), the band's **Bass**, or the **Lead guitar**.
  - **● Record:** the band plays, and what you play is written into the song, rounded to 16ths, 8ths or quarters. Keys become the keys part of those bars, bass becomes the bass line (it replaces the made-up bass in those bars), and lead becomes tab, with the string and fret chosen for you. It adds to what is there; one undo takes it out. **Clear in this section** removes a keys part or bass line.
  - **Keys in the band:** a keys player that follows the chords in five styles (Pad, Block chords, Broken chords, Arpeggio up, Off-beat stabs), voiced so that each chord moves as little as possible. A part you recorded plays in its own bars instead. Keys have their own channel in the mixer.

## Learn 2: feedback, Today, This song and By ear (2.34)

**After every go the coach tells you what happened and what to do next:**
- **Wrong notes, on the neck:** the note it wanted (green) beside where you probably were (✕), and in words, for example "note 3 wants D (string 5, fret 5), you played D♯: one fret too high". **🔁 Practise notes 2–5** puts in a short, slower piece of just the tricky bit.
- **Timing, on a strip:** each stroke or note is a dot against the beat, early above the line and late below. Ones it didn't hear are hollow rings. It tells you whether you rush or drag, where you were furthest out, and offers **🐢 Slower** (10 BPM down).
- **🎧 Hear my take:** what you just played, recorded from your input while the coach listened, next to **▶ Hear the coach**. It's kept in memory only and is gone when you move on.

**📅 Today** (the first section of Learn) is about fifteen minutes, a new plan each day:
- a warm-up;
- **a review** of something you passed before, brought back after 1, 3, 7, 14 and then 30 days so it sticks;
- **something new** on the path you're on (with its explanation first);
- a riff at your level.
Your **streak** (days in a row) and the steps you passed this week are at the top.

**🎵 This song** turns the song you have open into lessons:
- its own strum pattern (the band's);
- each section's chords in time with the band, and its riff where the tab has one;
- then **the whole song**.
It starts at 70% of the song's tempo, every clean go is 5 BPM faster, and it stops at the song's own tempo. Where you got to is remembered for each song. It's also in the Practice workspace's tools.

**👂 By ear:** the coach plays a short phrase in the key and scale you choose, with the neck and the tab hidden. Press **🎧 Hear it, then play it back** and play it.
- Get it and the next phrase is a note longer (up to eight). Miss two in a row and it's a note shorter.
- **▶ Hear it again** replays it, and **👁 Show me** reveals it.

## Singing: lessons the coach follows as you sing (2.68)

**🎤 Singing** is in Learn's list (second for a singer). Connect a microphone (Audio, top right); a vocal channel is used if you have one, else the main input.

- **What it shows.** A sung step has a **keyboard**: the step's notes are lit, the one to sing now is red, and the note you are singing has an orange outline. The note names are underneath. **▶ Listen** plays it on a piano; **● Sing it** listens.
- **How it listens.** Each note in turn, in **any octave**. A voice slides between notes, so a wrong note counts only when you hold it (about half a second).
- **Hold a note.** Some steps ask for one note kept in tune for three or four seconds. The line under the keyboard says how long you have held it, and whether you are a little high or low.
- **Where it sits.** The **Key** menu moves a step up or down a semitone at a time. After **〰 Voice ▸ Find my range**, steps start at the bottom of your comfortable range by themselves.
- **The lessons:** Warm up and match a note · Five notes, and thirds · Arpeggios and the octave · The whole scale, in tune.
- **📅 Today** for a singer is a held note to warm up, something to review and the next sung step.
- It can't follow a slide or a siren, words, or vibrato; it hears pitch only.

## Learn: lessons, riffs, Riff Lab and the scale atlas (2.32)

**🎓 Learn** is the **Practice** workspace's own panel (2.66; on a phone it's in **More**). Its list on the left has Today, Lessons, Warm-ups, This song, By ear, Riffs & licks, Riff Lab, the Scale atlas, For teachers and **🎼 Scales & ear**. A lesson, riff or shape opens in the panel itself, with **◀ Back** to the list, so the band, the tempo, the tuner and the **Fretboard** tab stay in reach. Connect your guitar (Audio, top right): the coach listens through the same input as the tuner.

**The coach.** Each step shows the notes on the neck and as tab. Press **▶ Listen** to hear it, then **● Play it** and play. It follows you note by note (a note still ringing is fine; a wrong one is counted), or checks your timing against its click. It plays its own small band (click, drums, chords, bass) and never changes your song.
- What it can check: notes, timing (and whether you rush or drag), a chord held, chord changes in time, a minute of changes, strumming patterns, bends (how far and in tune), vibrato (how fast and how wide), and landing on a note of each new chord while it plays a progression.
- Hammer-ons, pull-offs and slides are followed by their notes: the coach can't tell them from picked notes.
- **Tempo ladder:** pass a step and it comes back 5 BPM faster. **−/+** change the tempo; **Backing** and **Click** switch the band and the click.

**Lessons** come in six paths: Foundations, Lead, Rhythm, Technique, **Progressions** and **Styles** (2.69). A lesson shows how many of its steps you have done (kept in this browser). **🔥 Warm-ups** are five minutes before you play.
- **🎶 Progressions** teaches six named chord progressions behind thousands of songs — I–IV–V (the three-chord song), I–V–vi–IV (the pop progression), 12-bar blues, ii–V–I (the jazz cadence), the Andalusian cadence, and the minor loop — each explained, then played through with the band and its chord diagrams.
- **🎭 Styles** teaches what makes Blues, Rock, Funk, Country, Pop and Reggae sound like themselves: each lesson explains the genre's rhythm and harmony, then plays a representative riff with the neck and tab shown.

**🎸 Riffs & licks:** 40 riffs written for the studio, in nine styles, by level. Choose a key, play it note by note or **⏱ In time** with a drummer, **➕ Put it in my song** (a new section of tab after the one you are in, with the lead playing it; Undo takes it out), or **⇩ Share as a file**.

**🧪 Riff Lab:** choose a scale, a feel, one or two bars, how busy and a key, then **🎲 Make a riff**. Vary it with **Shift**, **Reverse**, **Major ↔ minor**, **Add bends**, **Higher** and **Sequence** until it sounds like you. **★ Keep** saves it to **My riffs** (under Riffs & licks).

**🗺 Scale atlas:** the five pentatonic boxes, three-notes-per-string positions, arpeggios in five positions, the modes over a band vamp (the ★ is the note that gives each mode its sound), and target notes over a progression.

**🍎 For teachers:** ✎ Annotate, 📝 Lesson notes and ⏺ Record the screen, plus **This section as an exercise** (the tab of the section you are in, note by note) and lesson files: **⇩ Share as a file** in the coach saves a `.daily-lesson.json` to send a student, and **📂 Open a lesson file** opens one. A file can only contain notes, chords, words and tempos.

## What the studio hears (2.76)

Open it from **Export ▸ 🧠 What the studio hears**, or from the song-journey popover. It is one plain page about the song you have open: its shape (sections, bars, length), the key your chords point to, your vocal range, the tempo you tend to play at, and a few thoughts about the structure. Every line says whether it is **Measured** (counted or timed), **Estimated** (a reasonable reading that can be wrong) or a **Suggestion**, and **Why?** says how it was worked out. If it thinks the song's key or tempo should change, it offers a button; the studio keeps a version first, and **Undo** puts it back. Nothing is changed unless you tap it, and nothing leaves the page.

## Compare takes (2.75)

Recorded a few passes and can't decide? Click a clip in the arrangement and choose **⚖ Compare takes**. The studio listens to every take of the same kind (voices with voices, instruments with instruments) and lays them side by side:
- **Timing** is the average distance from the song's grid: *behind the beat*, *ahead of the beat* or *on the grid*. **Steadiness** is how much the notes wander around that.
- **Pitch** (voices only) is how far held notes sit from the nearest note of the song's key, whether the take tends sharp or flat, and how much of it is in tune.
- **Level** is how even the loudness is, with the peak and a warning if the input clipped. **Noise** is the quietest tenth of the take.
- The best figure in each column is marked, and a sentence says what stands out.

Each column says whether it is **measured** or **estimated**, and *How it is measured* explains where it can be wrong: a take recorded without the click reads as loose, and a deliberate blue note counts as off. It never changes or deletes a take. The choice stays yours.

## Vocal pedals (2.31)

**🎤 Vocal pedals** (the Voice window, the Songwriter and Studio tools, and on a phone in **More**) is a small pedalboard for your voice, after the vocal polish. You hear it while you monitor (Hear myself, on headphones). Vocal takes are recorded clean and played back through it, so you can change the sound after you sing. Bounces include it.
- **🤘 Scream:** a gate, hard compression, grit blended beside your clean voice (so the words stay clear) and an instant octave down for growl. Styles: Rasp, Hardcore, Fry growl, Death growl. It lets you scream lighter: the pedal adds the grit so your throat doesn't have to. If it hurts, stop.
- **🎯 Tune (2.70):** hears the note you sing and slides your voice to the nearest note of the song's key — or the chord that's playing. **Strength** sets how far; **Speed** runs from *Gentle* (an invisible polish) through *Snappy* to *Hard* (the robotic snap). Like Harmony, it lands a few hundredths of a second after you.
- **De-esser:** turns down harsh "s" sounds only when they're loud.
- **🗜 Leveler (2.70):** a compressor that evens your voice out so the loud and soft parts sit together; **Output** adds make-up gain. Placed early, so everything after it sits better.
- **☀ Warmth & Air (2.70):** a tone tilt — **Tone** goes from *warm* (fuller low-mids, softer top) to *air* (a bright, open top), and **Warmth** adds a little tape-style saturation for vintage body.
- **📢 Megaphone:** megaphone, radio or telephone.
- **Doubler:** a double-tracked voice, spread left and right.
- **Harmony:** a third or a fifth above or below that stays in the song's key, or on the chord that is playing. It lands a few hundredths of a second after you, as it has to hear the note first.
- **Echo:** in time with the song. **Throw** echoes only while the foot pedal is held.
- **Reverb:** room, **spring** (classic for oldies and jazz), plate or hall.
- **A safety limiter** sits at the very end (always on): Scream, Megaphone, stacked Harmony and Echo feedback can push as hard as you like and the board still won't clip.

**Presets:** Clean lead, Rock grit, Scream, Ballad, **Crooner** (a warm, intimate oldies voice: Warmth, a gentle Leveler, a little doubler, a soft slap and a spring reverb), **Pitch polish** (a light, natural Tune), **Hard tune** (the robotic effect), Ambient echo, Harmony lead and Megaphone. **By section** switches presets as the song plays (for example, Scream in every chorus). The foot pedal can switch Scream, step through presets and hold an echo throw (Settings ▸ Pedal & MIDI sync). With Scream or Megaphone on, the show turns gritty. Use headphones: with speakers, any live vocal effect can feed back.

## Megaphone pedal (2.30)

**Settings ▸ Pedal & MIDI sync ▸ 📢 Megaphone pedal** (folded away; press it to open) is for any megaphone, radio or telephone voice effect pedal between your mic and the interface. Such pedals usually have no MIDI, so the studio can't switch them, but it can hear them: the effect cuts your voice's lows and highs.
- Switch on **React to my megaphone pedal**, then press **🎓 Teach it my voice**: sing three seconds with the pedal off, then three with it on. The meter shows what it hears.
- While the pedal is on, the stage and the Visuals turn red-hot with scan lines (projector and stage videos included), the lights flash as you stomp it on, and the words in Showtime and the stream window go red and shake. Each of these can be switched off.
- A breath between lines keeps it on; it lets go a moment after you sing clean again. Calm and reduced motion keep the colour and drop the shake.

## On air (2.25)

While a take or a stage video records, the logo at the top left and the browser tab's icon blink red, and the tab's title starts with **● REC**, like the red light outside a studio door. With reduced motion (or Calm), the light is steady. **Settings ▸ Appearance ▸ On air light** chooses Blink red, Steady red, or Off. A screen reader hears "On air: recording." when it goes on and "Off air: recording stopped." when it goes off.

## Hidden surprises (2.20)

There are seven secrets in the studio for people who look and listen (and one for people who open the browser's developer console), and a hidden room for singing with wet hands: if you hold on to the studio long enough, it might run the water. (Once you are in: ☰ is your set; bring a whole folder of songs, with a playlist and their .lrc words if you have them.) This guide will not spoil them. Once you find the first, a small **🗝** counter appears next to the version in the bottom-right corner; press it for the list, with a hint for each one you have not found yet. They never go off while a take or a video is recording, nothing flashes, and **Settings ▸ Workflow ▸ Hidden surprises** turns them off.

## Report a problem (2.19.1)

**Help ▸ Report a problem ▸ Copy a problem report** copies a short report to paste into a new issue on GitHub (the button next to it opens one): the version and build, your browser and screen, how the audio is set up, and the last errors and warnings the studio noticed (it keeps the last 20, in memory). It has no song titles, words, file names, device names or tip link, and nothing is sent: you see it (**Show it first**) and paste it yourself. When something goes wrong, the message that says so offers the same report.

## Support

The app is free and open source. If it helps you make something, a coffee keeps it going (never expected). The link, when set, is in About inside the app.
