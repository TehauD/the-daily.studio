# Your data: what the studio keeps, and the formats you can take with you

the-daily.studio has no account and no server copy of your work. Everything you make lives **in your browser, on your device**, and you can take all of it out as ordinary files: text, JSON, WAV, MIDI and zip. This page says exactly what those files contain, so that you (or another tool) can read them without the studio, now or in ten years.

It describes the formats as of **v2.88**. Every file that carries a `format` and `version` says so in its first lines; a reader should check them, and ignore fields it does not know.

> **Measured, not promised.** The examples below were produced by the app itself (an empty song and one sample, backed up from a clean browser). Where something is an estimate or a limit, the text says so.

## 1. Where your work lives while you use the studio

| What | Where | Format |
| --- | --- | --- |
| Songs, their takes and backing tracks, your Samples shelf | The browser's **IndexedDB**, database `the-daily-songs` | `projects` store: one record per song (JSON-like). `blobs` store: audio, keyed as below |
| Settings and small items: rig presets, stage looks, notes | The browser's **localStorage**, keys starting `fw.` | JSON text |
| Folder or GitHub sync token and the folder handle | This device only; never exported | |

Audio in the `blobs` store:

| Key | What |
| --- | --- |
| `<song id>/take/<take id>/dry` | a recording, as 16-bit samples (the clean input) |
| `<song id>/take/<take id>/wet` | the same take through the amp and pedals, if there is one |
| `<song id>/take/<take id>/cam` | the fretboard log from the camera, if you used it (JSON text) |
| `<song id>/track` | a backing track, as the file you loaded |
| `smp:a:<sample id>` | a sample's audio, 16-bit |
| `smp:i:<sample id>` | a sample's details (name, kind, flags) |

You do not need to read IndexedDB yourself: the exports below are the supported way out.

## 2. Back up all songs: `the-daily.studio-backup-YYYY-MM-DD.zip`

*☰ Songs ▸ All songs ▸ Back up all songs* (or the backup reminder). One standard zip, no encryption, no special software:

```
the-daily.studio-backup-2026-12-04.zip
├── songs/
│   └── Example-song/
│       ├── song.md             the song as readable text
│       ├── arrangement.json    the whole song, as data
│       └── audio/              every take, and the backing track, as files
│           ├── lead-vocal.wav
│           ├── lead-vocal-wet.wav        (only if the take has an amp print)
│           ├── lead-vocal-fret-log.json  (only if the camera was used)
│           └── track.m4a                 (the backing track, as loaded)
├── samples.json                the Samples shelf: names, kinds, flags
├── samples/
│   └── <sample id>.wav         each sample, 16-bit mono WAV
└── prints.json                 your soundprints (only if you have any)
```

Each song has its own folder, named from its title (a short id is added if two titles match). One song on its own is exported as `<title>.daily-song.zip`, which is the same folder without the `songs/` level.

### `song.md`: the song as plain text

Markdown with a small header. This is the file to open in any text editor, a notes app or Obsidian:

```markdown
---
title: "Example song"
artist: "Someone"
key: "A minor"
bpm: 92
time: "4/4"
tuning: "Standard (E A D G B E)"
capo: 0
created: 2026-12-04T02:17:38.380Z
modified: 2026-12-04T02:17:38.662Z
origin: blank
tags: [song]
app: "the-daily.studio 2.88.0"
---

# Example song
*Someone*

## Verse
`| Am | F | C | G |`

A line of words
```

One `##` heading per section, then its chords bar by bar between `|` marks (`·` is an empty bar), then its lyrics. Notes come last under `## Notes`. It is a readable summary: it does not carry timing, takes or tab (those are in `arrangement.json`).

### `arrangement.json`: the song as data

```json
{
  "format": "the-daily-song", "version": 1,
  "app": "the-daily.studio 2.88.0", "exported": "2026-12-04T02:17:38.691Z",
  "id": "pmx8csuvgygraa62", "origin": "blank",
  "created": 1796350658380, "modified": 1796350658662,
  "zoom": "song",
  "song": { … }, "stemMix": { … }, "takes": [ … ], "track": null, "lanes": null
}
```

Times in this file are milliseconds since 1970 (`created`, `modified`) unless a field says seconds.

**`song`** is the writing:

| Field | Meaning |
| --- | --- |
| `title`, `artist`, `notes` | text |
| `key` | the tonic as a number, 0 = C, 1 = C♯/D♭ … 9 = A, 11 = B |
| `minor` | `true` for a minor key |
| `scale` | the scale's name, for example `"Natural Minor (Aeolian)"` |
| `bpm`, `ts`, `swing` | tempo, time signature as `[4, 4]`, swing amount |
| `tuningName`, `tuning`, `capo` | the guitar tuning (`tuning` is one MIDI note number per string, lowest string first: standard is `[40, 45, 50, 55, 59, 64]`, E2 A2 D3 G3 B3 E4) and the capo fret |
| `sections` | the song's parts, in order: `{ id, name, lyrics, bars: [{ chord, tab }] }` |
| `band` | which players are on and which style each plays (drums, bass, rhythm, lead, keys) |
| `mix` | each player's level (`g`), pan (`p`), mute (`m`) and solo (`s`) |

A bar is `{ "chord": "Am", "tab": [ … ] }`. The chord is a name; `tab` holds any tab written or transcribed for that bar (empty if none).

**`takes`** lists the recordings. Each take has its name, sample rate (`sr`), level and pan, trim and fades (`inS`, `outS`, `fadeIn`, `fadeOut`, in seconds), where it starts in the song (`startSec`), effects, mute and solo, and `files`: the paths, inside the song's folder, of its WAV files (`dry`, and `wet` or `cam` when they exist). **The audio files are already trimmed to what plays**, so a take's `dur` is the length of its WAV.

**`track`** is `null`, or the backing track: its name, title, artist, duration and `file` (the file as it was loaded, with its original extension).

**`stemMix`** is the stem splitter's mute and level settings for the backing track, or `null`.

### Audio files

| Kind | Format |
| --- | --- |
| Takes and samples in a backup | **WAV**, 16-bit PCM, mono, at the rate they were recorded (usually 44.1 or 48 kHz) |
| Backing tracks | The file you loaded, unchanged |
| Exported mixdowns, and single takes exported on their own (`…_dry_DI.wav`, `…_wet.wav`) | **WAV**, 24-bit PCM |

16-bit is how the studio keeps recordings in a backup; exports that render audio fresh are 24-bit. Nothing in these exports is lossy-compressed. (A backing track is whatever file you loaded, which may be.)

### `samples.json`

```json
{
  "format": "the-daily-studio-samples", "version": 1,
  "samples": [
    { "id": "smpDemo", "name": "Hum idea", "kind": "vox", "sr": 44100, "dur": 0.2,
      "marks": [], "t": 1796350658646, "bytes": 17640, "file": "samples/smpDemo.wav" }
  ]
}
```

`kind` is `vox` (voice) or `gtr` (instrument). `marks` are the flags you dropped, in seconds from the start. `t` is when it was made.

## 3. Restoring: what importing does

Opening a file (☰ Songs ▸ Open a file) accepts a backup zip, a single-song zip, a lyric sheet (`.txt`, `.md`, `.lrc`) or an older project `.json`.

- **Songs** are added as new songs (restoring a backup twice gives you two copies of each song, so delete one set).
- **Samples** are matched by id: restoring twice never doubles them.
- **Soundprints** already on your shelf are not added again.
- Files the studio does not recognise in the zip are ignored.

Nothing is uploaded: the zip is read in the page.

## 4. Folder sync and GitHub: the same data, kept in place

With *Folder sync* the studio keeps its files in a folder inside the folder you pick, named `the-daily.studio`; with GitHub sync it keeps the text parts in a repository in **your own** account. Layout:

```
the-daily.studio/
├── studio.json            what this is, and the version
├── settings.json          settings, key by key (sorted)
├── songs/<id>.json        each song as text, with a list of its recordings
├── media/<song id>/       the recordings and backing tracks (folder sync only)
│   ├── <take id>.dry.wav
│   ├── <take id>.wet.wav
│   ├── <take id>.cam.json
│   └── track-<n>.<ext>
└── samples/               the Samples shelf (folder sync only)
    ├── <id>.json          name, kind, flags
    └── <id>.wav           16-bit mono
```

- **Folder sync** copies audio too. Recordings never change once made, so a file is only ever copied to the side that lacks it. Samples are copied both ways and never merged.
- **GitHub sync** sends only text: songs as JSON, settings, presets, notes. **No audio is uploaded to GitHub**, so use a backup or a WAV for anything you cannot lose. Details: [GITHUB.md](GITHUB.md).
- Files over about 20 MB are not synced by folder sync (`FS_MAX` in `src/parts/40-sync.js`).

## 5. Other things you can take out

| Export | File |
| --- | --- |
| A song's chords and lyrics, as a sheet | `.txt` (chords over lyrics) or `.cho` (ChordPro) |
| The band's parts | **MIDI** (`.mid`): rhythm, lead, bass and drums |
| Your rig and presets | `the-daily.studio-rig.json` |
| Stage looks | `the-daily-studio-looks.json` |
| Settings | `daily-songs-settings.json` |
| The journal | `daily-journal.json` |
| A song's mixdown | `.wav` |
| A finished release | a package, in a folder or one `.zip`: a 24-bit master and a 16-bit 44.1 kHz copy for distributors (both `.wav`), credits and splits, a README, and the song itself (a `.daily-song.zip`) |
| A performance or session you recorded on the stage | `.webm`/`.mp4` video or audio, as the browser recorded it |
| A song as one file that plays anywhere | an HTML page (the *share* page) |
| A tip jar | a `.png` picture with a QR code |

## 6. Reading it without the studio

- **Notes and lyrics:** open `song.md` in any editor. It is plain text.
- **Audio:** every `.wav` opens in any audio editor or DAW. Place takes at `startSec` to rebuild the arrangement.
- **Anything else:** `arrangement.json` is ordinary JSON. A short script can list every song's chords or lyrics:

  ```bash
  python3 -c "
  import json,sys
  d=json.load(open(sys.argv[1]))
  for s in d['song']['sections']: print(s['name'], [b['chord'] for b in s['bars']])
  " songs/Example-song/arrangement.json
  ```

## 7. Promises and limits

- **Formats are versioned, not frozen.** Files say `"version": 1`. If the shape ever changes incompatibly, the version changes and the studio keeps reading the old one. Unknown fields should be ignored, and the studio ignores fields it does not know when importing.
- **No lock-in by design:** your work is never converted into a format only the studio can read, and nothing is held on a server.
- **What a backup does not contain:** per-device settings (audio devices, input levels, layout, measured latency), the sync token, and stage pictures and video files you loaded. Settings can be exported on their own.
- **Browsers can clear storage.** A private window, a cleared profile, or Safari after a week away can remove what the browser kept. That is why the studio reminds you to back up, and why a backup zip or a synced folder is the real copy.
- **Not every setting is portable between versions yet.** Songs and samples round-trip; the finer mixer, rig and stage settings follow the app's current version.
