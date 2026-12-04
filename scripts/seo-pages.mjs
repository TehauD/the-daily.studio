/* the-daily.studio: the public guide pages and the structured data (schema.org JSON-LD) that describe the app to search engines.
   One page is one question a person might type into a search box. Every claim here is one the app keeps (see docs/USER_GUIDE.md and
   README "Accuracy and honest limits"); where a feature has a limit, the page says so.
   Used by scripts/assemble.mjs (writes dist/guide/**), scripts/build.mjs (JSON-LD in index.html, sitemap.xml) and scripts/verify-site.mjs. */
import { markSvg } from './brand-mark.mjs';

export const SITE = {
  /* 2.78: Tehau is the public name (the brand); Tehau DeBarthe is the full name, kept as the alternate so search engines can join the two */
  origin: 'https://the-daily.studio', name: 'the-daily.studio', author: 'Tehau', authorAlt: 'Tehau DeBarthe', authorUrl: 'https://the-daily.studio/guide/about/', bingVerify: 'CB179DEC17807E665F98BAD3C935BE45',
  /* the author's own profiles, so search engines know the site and these are one person (2.53; Instagram and the journal 2.78) */
  profiles: ['https://github.com/TehauD', 'https://www.linkedin.com/in/tehau/', 'https://www.instagram.com/tehaud/', 'https://journal.the-daily.studio/'],
  repo: 'https://github.com/TehauD/the-daily.studio', card: 'https://the-daily.studio/icons/social-card.png',
  tagline: 'a guitar and voice studio in your browser',
  title: 'the-daily.studio — Free Guitar & Voice Studio by Tehau',
  description: 'Record guitar and voice, split songs into stems, get chords, tab and lyrics, and run a live light show. Free, in your browser, made by Tehau.'
};

/** Tehau: the one Person every page points at. The same node, with the same @id, wherever it appears, so search engines see one entity (2.78).
    image: the public GitHub profile picture; photo is an identical copy on this domain for the visible page (and a fallback if GitHub is ever unreachable). */
export const PERSON = {
  id: SITE.origin + '/#tehau', name: 'Tehau', alt: 'Tehau DeBarthe', url: SITE.authorUrl, slogan: 'Make things that matter.',
  role: 'Musician, Software Engineer & Independent Creator', image: 'https://github.com/TehauD.png', photo: 'icons/tehau.jpg', photoUrl: SITE.origin + '/icons/tehau.jpg',
  description: 'Musician, software engineer and independent creator building creative technology, open-source software and tools that make music more accessible, including the-daily.studio.'
};
export const personNode = () => ({ '@type': 'Person', '@id': PERSON.id, name: PERSON.name, alternateName: PERSON.alt, url: PERSON.url, image: PERSON.image, description: PERSON.description, jobTitle: PERSON.role, brand: { '@type': 'Brand', name: PERSON.name, slogan: PERSON.slogan }, mainEntityOfPage: PERSON.url, sameAs: SITE.profiles });
const siteNode = () => ({ '@type': 'WebSite', '@id': SITE.origin + '/#site', url: SITE.origin + '/', name: SITE.name, description: SITE.description, inLanguage: 'en', publisher: { '@id': PERSON.id } });

/** the things the app does, in the words people search with (also the JSON-LD featureList) */
export const FEATURES = [
  'Record guitar and microphone at the same time, with a count-in, punch-in and editable takes',
  'Split a song into drums, bass, vocals and guitar/other stems to practise along with',
  'Get the tempo, key and chords of a song, and polyphonic guitar tab from audio',
  'Write lyrics under chords, and export ChordPro, Ultimate Guitar text, MIDI, WAV or a print sheet',
  'Hum or sing a melody and get a whole song with a band',
  'Pedal rig, amps and tones for live guitar',
  'A live light-show stage that follows the chords and drums, with a show designer for technicians',
  'Perform with big chords and scrolling lyrics, and record wide or vertical videos of the stage',
  'Keep your whole studio in step on every computer through a folder you choose or your own GitHub repository',
  'Works offline after the first visit; songs and recordings stay on your device'
];

const NAV = [
  ['guide/', 'Guide'], ['guide/getting-started/', 'Start'], ['guide/write-a-song-over-a-beat/', 'Write'], ['guide/sing-record-and-tune/', 'Sing'], ['guide/record-guitar-and-voice/', 'Record'], ['guide/guitar-tones-and-rig/', 'Tones'], ['guide/split-song-into-stems/', 'Stems'],
  ['guide/chords-tab-and-lyrics/', 'Chords & tab'], ['guide/hum-to-song/', 'Hum'], ['guide/live-visuals-and-stage-show/', 'Stage'], ['guide/perform-and-share/', 'Perform'], ['guide/keep-your-studio-in-sync/', 'Sync'], ['guide/your-data/', 'Your data'], ['guide/about/', 'About']
];

/** the guide in four groups, in the order a person works: the menu and the guide's first page both read this */
const GROUPS = [
  ['Start', ['getting-started']],
  ['Write and sing', ['write-a-song-over-a-beat', 'sing-record-and-tune', 'hum-to-song', 'chords-tab-and-lyrics']],
  ['Record and sound', ['record-guitar-and-voice', 'guitar-tones-and-rig', 'split-song-into-stems']],
  ['Play and keep', ['live-visuals-and-stage-show', 'perform-and-share', 'keep-your-studio-in-sync', 'your-data']],
];
const LABEL = { 'getting-started': 'Getting started', 'write-a-song-over-a-beat': 'Write over a beat', 'sing-record-and-tune': 'Sing and tune', 'hum-to-song': 'Hum a song', 'chords-tab-and-lyrics': 'Chords, tab, lyrics', 'record-guitar-and-voice': 'Record and loop', 'guitar-tones-and-rig': 'Guitar tones', 'split-song-into-stems': 'Split into stems', 'live-visuals-and-stage-show': 'Stage show', 'perform-and-share': 'Perform and share', 'keep-your-studio-in-sync': 'Sync and backup', 'your-data': 'Your data' };

/** the order the guides are read in: "Next up" at the foot of each page follows it */
const FLOW = ['getting-started', 'hum-to-song', 'write-a-song-over-a-beat', 'sing-record-and-tune', 'chords-tab-and-lyrics', 'record-guitar-and-voice', 'guitar-tones-and-rig', 'split-song-into-stems', 'live-visuals-and-stage-show', 'perform-and-share', 'keep-your-studio-in-sync', 'your-data'];
/** the strip under each title: roughly how long, what you need, what you end with (times are rough, not measured) */
const META = {
  'getting-started': ['2 min', 'Any microphone', 'A sample on your shelf'],
  'hum-to-song': ['2 min', 'A microphone', 'A song with a band, from your hum'],
  'write-a-song-over-a-beat': ['5 min', 'Speakers or headphones', 'A song with a beat, chords and words'],
  'sing-record-and-tune': ['5 min', 'A microphone and headphones', 'A vocal take, in key'],
  'chords-tab-and-lyrics': ['5 min', 'A recording or a song file', 'Chords, tab and lyrics on one sheet'],
  'record-guitar-and-voice': ['5 min', 'An interface or a microphone', 'A take on its own lane'],
  'guitar-tones-and-rig': ['3 min', 'A guitar and an input', 'A tone saved as a preset'],
  'split-song-into-stems': ['A few min', 'A song file you may use', 'Drums, bass, vocals and the rest, apart'],
  'live-visuals-and-stage-show': ['5 min', 'A second screen (optional)', 'A show ready to run'],
  'perform-and-share': ['5 min', 'A song to play', 'A performance, recorded and shareable'],
  'keep-your-studio-in-sync': ['3 min', 'Chrome or Edge, a cloud-drive folder', 'The same studio on every computer'],
  'your-data': ['2 min', 'Any computer', 'A backup zip you can open anywhere'],
};
/** the first page asks what you want to do, not which tool you want */
const GOALS = [
  ['⬢', 'Catch an idea', 'Record a sound and keep it', 'getting-started', '2 min'], ['🎵', 'Turn a hum into a song', 'A band plays it back', 'hum-to-song', '2 min'],
  ['🥁', 'Write over a beat', 'Beat, chords and words', 'write-a-song-over-a-beat', '5 min'], ['🎤', 'Record and tune a vocal', 'Sing over the band', 'sing-record-and-tune', '5 min'],
  ['🎸', 'Play through an amp', 'A full pedalboard', 'guitar-tones-and-rig', '3 min'], ['🎧', 'Learn a song', 'Split it, mute your part', 'split-song-into-stems', 'A few min'],
  ['💡', 'Put on a show', 'Lights and an LED wall', 'live-visuals-and-stage-show', '5 min'], ['🔄', 'Keep it on every computer', 'Sync and back up', 'keep-your-studio-in-sync', '3 min'],
];

/* ------------------------------------------------------------------ the pages
   A page: title, description, h1, ico (its card), eyebrow, lead, img, glance (cards: [icon, title, one line]), sections ({h, p, ul, ol (steps), topics}),
   limits (the "Good to know" box: what it does not do, honestly), faq, related. Short sentences; one idea a card. */
export const PAGES = [
  {
    slug: 'guide', ico: '📖', title: 'How it works: guide and answers',
    description: 'What the-daily.studio does, what it needs, what stays on your device and where its limits are: short answers on recording, stems, chords, tab and the show.',
    h1: 'How the-daily.studio works', eyebrow: 'Guide',
    lead: 'A guitar and voice studio in one web page. Record a sound, write the song, play it live. Free, private, nothing to install.',
    img: { src: 'start.webp', alt: 'The first page of the-daily.studio: a gold Record hexagon in a field of hexagons, under the words Begin with a sound, with Samples, Rooms and Control room underneath', w: 1280, h: 720 },
    sections: [
      { h: 'Start in a minute', ol: ['Open the studio and press the gold Record hexagon. Allow the microphone when your browser asks.', 'Hum, sing or play something. Press stop, trim the ends, and keep it as a sample.', 'Put the sample into a song, or pick a room (Writing room, Stage, Practice room or Control room) and keep going.'] },
      { h: 'What do you want to do?', topics: true }
    ],
    glanceKick: 'New lately', glanceTitle: 'What is new', glanceLast: true, glanceOff: true,
    glance: [['⬢', 'Record first', 'Press the gold hexagon, record a sound and keep it as a sample for any song.'], ['🚪', 'Rooms', 'Writing room, Stage, Practice room and Control room, put in order for how you play.'], ['🎯', 'Set up for you', 'Say whether you sing, play guitar, are new or produce, and the studio leads with what you need.'], ['🎚', 'Vocal tuning', 'Put a vocal in key, gently or hard, and get the original back any time.'], ['🔗', 'Send a song as a link', 'The chords, words and beat travel inside the link. Nothing is uploaded.']],
    limits: ['It is not a plugin host: there is no VST, AU or ASIO support, and the effects are built in.', 'It is not a full desktop DAW. It is a fast, private sketchpad and practice room that also records, mixes and exports.', 'The stem splitter, the chord finder and the tab transcriber are light, private tools that give good estimates, not studio-grade results.'],
    faq: [
      ['Is it free?', 'Yes. It is free to use and open source under the MIT licence. There is no account, no subscription and no advert.'],
      ['Do I have to install anything?', 'No. Open the page in a current browser. After your first visit the page keeps a copy of itself, so it also opens without a connection, and you can add it to your home screen or dock like an app.'],
      ['Is my audio uploaded anywhere?', 'No. Recording, stem splitting, chord and tab detection and the show all run in your browser. Songs, takes and settings are kept in this browser on your device. The one optional download is a small camera cut-out model, and only if you say yes to it.'],
      ['Which browser should I use?', 'A current Chrome or Edge on a computer is the one it is built and tested in. Core features also work in current Firefox and Safari; choosing a separate output device and folder sync need Chrome or Edge on a computer.'],
      ['Do I need an audio interface?', 'No. Any microphone works. To record a guitar and a voice at the same time, use a two-input interface (a Focusrite Scarlett Solo, 2i2 or 4i4, for example), which the browser sees as one device with two channels.'],
      ['How accurate are the chords and the tab?', 'They are estimates. Chords from a clear recording are usually good; dense mixes can fool them. On the built-in synthetic self-test the tab detector scores about 87 % F1, and real rooms and heavy distortion do worse.'],
      ['Who makes it?', 'Tehau (Tehau DeBarthe), a musician and software engineer, as an open-source project. The source, the licence and the third-party notices are public.']
    ],
    related: []
  },
  {
    slug: 'getting-started', blurb: 'Pick what you want to do; a short guided session shows you how.', ico: '🧭', title: 'Getting started: your first song in two minutes',
    description: 'New here? Press Record on the first page to catch a sound, or pick what you want to do and a short guided session shows you how. Free, in your browser.',
    h1: 'Getting started with the-daily.studio', eyebrow: 'Start here',
    lead: 'Press the gold hexagon, record a sound, keep it. Everything else is one tap away.',
    img: { src: 'start.webp', alt: 'The first page of the-daily.studio: a gold Record hexagon in the middle of a field of hexagons, under the words Begin with a sound, with Samples, Rooms and Control room underneath', w: 1280, h: 720 },
    glanceTitle: 'Or start another way',
    glance: [['⬢', 'Record a sound first', 'Press the gold hexagon: a voice, a riff or the room around you. Keep it as a sample, then put it in any song.'], ['🎵', 'Turn a hum into a song', 'Hum or sing a few seconds and a whole band plays it back, with chords.'], ['🎙', 'Record, loop and layer', 'Plug in or use your microphone, loop a few bars and play a lead on top.'], ['🎧', 'Learn a song', 'Load a track, mute your part and play along, looping the hard bit.'], ['💡', 'Run a show', 'A preflight for the stage: look, rig, output, test pattern, levels, blackout.']],
    sections: [
      { h: 'Your first minute', ol: ['Press the gold Record hexagon (or Space). The first time, allow the microphone when your browser asks. The studio listens only while you record.', 'Sing, hum or play. The clock and the waveform move; press the red hexagon (or Space) to stop.', 'Drag the two handles to cut the start and the end, name it, and choose Voice or Instrument.', 'Press Keep sample, or Keep and use in a song. Samples wait on your Samples shelf, on this device.'] },
      { h: 'The sound dock', p: ['Along the bottom of the recorder: choose your input, set the recording level (a meter turns red if it clips), the master volume, Hear myself, and Kill audio (Ctrl + . does the same) if something peaks or feeds back. Killing in the middle of a take keeps what you had.'] },
      { h: 'Pick a room', p: ['Under the hexagon, Rooms is where you choose how to work. Say whether you mostly sing, play guitar, are new to music or produce, and it puts the rooms in order and tells you where to start.', 'The Writing room is for writing a song. The Stage is for playing it, recording it and putting on a show. The Practice room has lessons and exercises that listen to you. The Control room is the whole studio, with nothing left out. The same four names are on the tabs across the top of the studio. ✦ Simple keeps each one to the few tools it needs; press it again for everything.'] },
      { h: 'Guided sessions', p: ['Prefer to be walked through? A small card names one step, outlines the control, and ticks the step off when the studio sees you do it. Nothing is faked. Start one from Help ▸ Guided sessions, or press Try it on any guide page.'] },
      { h: 'Connect your input', p: ['Until a microphone or interface is connected, the studio opens on Audio input, because hearing you is the first thing it needs. Choose your input, check the level moves when you sing or play, and carry on. Wired headphones keep the delay low and stop the speakers feeding back.'] },
      { h: 'Help that stays out of the way', p: ['Help ▸ Take the guided tour shows where everything is in about two minutes and never changes your song. The first time you open a tab, a short note says what it is and gives one thing to try. DAW words, in guitar terms explains lane, clip, take, arm, dry and wet, latency and the rest.'] },
      { h: 'Coming back', p: ['When you return, the first page says where you are: when you last practised, your streak, what you are working on, your latest recording and your progress this year. Pick up where I left off opens the song you were on. It is counts and dates only, kept on your device.'] }
    ],
    limits: ['Choose the Control room on the first page to open every tool with no coaching; you can start a session later.', 'Nothing asks for the microphone or camera until you press a button that needs it.', 'A recording can be up to 10 minutes. Samples are kept on this device. Back up all songs saves them in its zip, and folder sync keeps them in step between your computers. GitHub sync sends no audio, so use a backup or a WAV for anything you cannot lose.'],
    faq: [
      ['What is the gold hexagon?', 'The Record button. It opens a recorder, you record a sound, cut it, and keep it as a sample. Samples go on a shelf on your device and any of them can go into any song.'],
      ['Do I have to take the guided sessions?', 'No. Choose the Control room, and there is no coaching. You can start a session later from the Help button.'],
      ['Does it ask for the microphone straight away?', 'No. Nothing is requested until you press a button that needs it, and the guided session says so before it asks.'],
      ['Where is my work kept?', 'On your device, in this browser. Nothing is uploaded unless you choose to: to have it on another computer too, use folder sync or your own GitHub repository; to send a song with its recordings, tick Include my recordings (they are encrypted and kept on this site for 7 days).']
    ],
    related: ['write-a-song-over-a-beat', 'sing-record-and-tune', 'record-guitar-and-voice']
  },
  {
    slug: 'write-a-song-over-a-beat', try: 'write', blurb: 'Tap a beat, write the words and chords, and send the song as a link.', ico: '🥁', title: 'Write a song over a beat in your browser',
    description: 'Tap one of fourteen beats, write words and chords over it, let the band build from verse to chorus, and send the song as a link. Free, private, in your browser.',
    h1: 'Write a song over a beat', eyebrow: 'Write',
    lead: 'Start with a groove instead of a blank page. Tap a beat and a band plays it in your key; write the words and chords over it; let the band build from a quiet verse to a big chorus; then send the song to someone as a link.',
    glance: [['🥁', 'Fourteen beats', 'Folk, pop, rock, lo-fi, dance, trap, drill, Afrobeats, R&B, reggae, blues, ballad, funk and bossa nova.'], ['🎛', 'Drum machines and kits', 'Acoustic kits in a small room, or drum machines with a long, heavy sub bass that slides between notes.'], ['📈', 'Songs that build', 'Each section plays at its own energy, with fills, crashes and risers between them.'], ['🎹', 'Real-sounding instruments', 'Piano, electric piano, pad, strings, organ and guitars, all made on your device.'], ['✍', 'Words and chords', 'Type the words with chords over them, or paste a whole lyric sheet.'], ['🔗', 'Send as a link', 'The song rides inside the link. Your recordings can go too, encrypted, for 7 days.']],
    sections: [
      { h: 'Your first song over a beat', ol: ['Open the Writing room and press 🥁 Beats (or the Beats tab on a phone). Tap a beat and it starts looping.', 'If your song has no chords yet, the beat brings a progression in your key. If it has chords, the band plays yours.', 'Write the words section by section, with the chords over them. Name sections Verse, Chorus and Bridge so the band knows how hard to play them.', 'Under Who plays, switch each player on or off and set its level. Undo puts your previous band back.'] },
      { h: 'See the whole song', p: ['Write ▸ ☰ Whole song (📄 Song on a phone) shows the song as a chord sheet: every section\'s name, then its words with the chords over them, in as many columns as the screen holds. A chorus that repeats is one line. Tap a section to write in it. A song map along the top shows every section as a coloured block as wide as its bars; tap one to go there. ＋ adds an intro, a verse, a pre-chorus, a chorus, an interlude, a bridge, a solo or an outro, named for you (Verse 1, Verse 2), and a second verse starts with the first one\'s chords.'] },
      { h: 'Let the song build', p: ['With Song build on (picking a beat turns it on), each section has an energy from 1 to 5: an intro 2, a verse 3, a pre-chorus 4 and a chorus 5, unless you tap the dots to choose. At 1 it is just hats; at 5 the whole band plays harder. A fill ends each section, a crash opens a big one, a riser swells into a section that lifts, and a song that does not loop ends on one ringing hit.'] },
      { h: 'Write it together', p: ['Type your name and a note ("Can you write the chorus?") when you send it. Whoever opens the link sees who it came from, your note and who changed what so far, and gets ↩ Send it back: they change what they like and send it back to you, with their changes listed. Someone who has never used the studio gets ▶ Play it, and hears the song with the words as a sing-along. Share pages and printed sheets link back to the song too. The names, the note and the history ride inside the link; recordings go only if you include them (encrypted, kept 7 days).'] },
      { h: 'Send it', p: ['🔗 Send as a link writes the chords, words, tab, beat, tempo and key into the link itself, after the #. Browsers never send that part to a server, so the song goes only where you send the link. Copy it, share it, or show a QR code to someone in the room. Recordings stay with you: for audio, make a share page in Save & export.'] }
    ],
    limits: ['The beats are played by the studio\'s own instruments, not recordings: they follow your key and tempo, and there is nothing to download, but they are not sampled drums.', 'A song link carries the song, not its recordings.', 'Anyone with the link can read the song, as with anything you paste in a chat.'],
    faq: [
      ['Can I use the beats in a song I release?', 'Yes. The grooves and progressions were written for this studio, not taken from any recording, so what you make over them is yours.'],
      ['Is the song uploaded when I send a link?', 'No. The song is written into the link after the #, which browsers never send to a server. It goes wherever you send the link, and nowhere else.'],
      ['Can I change the drum kit or the bass?', 'Yes. Band ▸ Drums ▸ Kit and Band ▸ Bass ▸ Tone, for any beat or any song.']
    ],
    related: ['sing-record-and-tune', 'chords-tab-and-lyrics', 'hum-to-song']
  },
  {
    slug: 'sing-record-and-tune', try: 'record', blurb: 'Sing over the band, keep the best take and put it in key.', ico: '🎤', title: 'Sing, record and tune your voice in your browser',
    description: 'Record vocal takes over a beat, keep the best one and tune it to the song\'s key, from natural to hard. Free and private, on a phone or a computer.',
    h1: 'Sing, record and tune your voice', eyebrow: 'Sing',
    lead: 'Sing over the band, on a phone or a computer. Each take is kept; tune the one you like to the song\'s key, as gently or as hard as you want, and get the original back whenever you like. Your voice never leaves your device.',
    img: { src: 'sample.webp', alt: 'The recorder in the-daily.studio after a take: the waveform with two gold handles to cut the start and the end, Play, the name, Voice or Instrument, Keep sample, and the sound dock along the bottom with input, level, master volume, Hear myself and Kill audio', w: 1280, h: 720 },
    glance: [['●', 'Takes with a count-in', 'Press ● and sing: the count-in gives you a bar to get ready.'], ['🎯', 'Tune a take', 'Natural, Tight or Hard, in the song\'s key. Off gives back the original, exactly.'], ['🎛', 'Vocal pedals', 'Doubler, harmony, echo, reverb, de-esser, a megaphone and a scream.'], ['📱', 'Made for phones', 'Words, Sing, Beats and Tracks at the bottom of the screen.']],
    sections: [
      { h: 'Just catch it', p: ['Want to sing or hum an idea and decide later? Press the gold Record hexagon on the first page, sing, press stop, trim the ends and keep it as a sample. Put it into any song afterwards as a Vocal take. The recorder has its own level meter and a Kill audio button.'] },
      { h: 'Record a vocal', ol: ['Connect a microphone (Audio input opens first until one is connected). Use headphones so the beat does not end up in your vocal.', 'Set the song\'s key, then press ● (on a phone, the Sing screen). A bar of count-in plays first.', 'Sing; press ● again to stop. Each take is listed, so you can sing it again and keep the best.'] },
      { h: 'Tune it', p: ['Every vocal take has 🎯 Tune: in the take\'s menu on a computer, on its row under Sing on a phone. Natural moves you most of the way to the note, gently, and keeps your slides and vibrato. Tight is pop-tight. Hard snaps to every note: the modern tuned sound. Off gives back the original exactly, even after a reload. It works out the pitch on your device and corrects it to the song\'s key and scale.'] },
      { h: 'Shape the sound', p: ['The vocal pedals (Studio ▸ 🎤 Vocal pedals) add a doubler, harmony that follows the note you sing, echo, reverb, a de-esser, a megaphone and a scream. Takes are kept clean, so you can change the pedals afterwards.'] }
    ],
    limits: ['Tuning follows the song\'s key: set the key first, or notes outside the scale are pulled to the nearest one in it.', 'Hard tuning is meant to be heard. For a natural result, sing close to the note and use Natural.', 'Without headphones the band can be recorded with you.'],
    faq: [
      ['Is my voice uploaded?', 'No. Takes and samples are recorded, tuned and kept in this browser on your device. They leave only when you export or share them (or choose to send them with a song link or drop a song).'],
      ['Can I undo the tuning?', 'Yes. Off gives back the original take exactly, at any time, even after a reload.'],
      ['Does it work on a phone?', 'Yes. The phone opens on the words, with Sing, Beats and Tracks at the bottom of the screen.']
    ],
    related: ['write-a-song-over-a-beat', 'record-guitar-and-voice', 'perform-and-share']
  },
  {
    slug: 'record-guitar-and-voice', try: 'record', blurb: 'Guitar and voice at once, zero-delay effects, takes you can edit.', ico: '🎙', title: 'Record guitar and voice in your browser',
    description: 'Record guitar and microphone at once in your browser: two-input interfaces, zero-delay effects, count-in, punch-in, loops, editable clips, WAV export. Free.',
    h1: 'Record guitar and voice in your browser', eyebrow: 'Record',
    lead: 'Plug in a guitar, sing into a microphone, or do both at once. Every take goes into a multitrack arrangement that you can move, trim, fade and mix, and it stays on your device.',
    img: { src: 'record.webp', alt: 'The pedal rig in the-daily.studio with the arrangement below it: a guitar take, set to re-amp, and a vocal take as clips on their own lanes', w: 1280, h: 720 },
    glance: [['🎚', 'Two inputs at once', 'A two-input interface records guitar and voice together, each on its own lane.'], ['⚡', 'Zero-delay effects', 'The rig adds almost no delay, and takes line up with the band by themselves.'], ['✂', 'Takes are clips', 'Move, trim, fade, split and duplicate; punch in over one mistake.'], ['⟲', 'Loop and layer', 'Loop 1 to 8 bars and stack layers like a looper pedal.'], ['🎛', 'Dry and wet', 'The clean guitar is kept beside the processed one, to re-amp later.'], ['⤓', 'Mix and export', 'Volume, pan, sends, auto-balance, and a WAV rendered in seconds.']],
    sections: [
      { h: 'Catch a sound first (samples)', ul: ['The gold Record hexagon on the first page opens a recorder for a quick sound, a riff or the room around you.', 'It is kept as a sample on your Samples shelf, on this device. Use in a song adds it to any song as a Vocal or Guitar take.', 'In the recorder you set the input, the recording level (the meter turns red if it clips) and the master volume. Kill audio (Ctrl + .) stops everything and keeps what you had.'] },
      { h: 'Record a take', ol: ['Choose your interface in the I/O panel and press Connect. The browser asks for the microphone now, which is how a web page reads an audio interface.', 'Press Set my level, play or sing as loud as you will, and the input trim is set for you.', 'Arm the guitar lane, the vocal lane, or both, and press R. A count-in plays first.', 'Press R again to stop. One press is one take, however long; the song grows to fit what you played.'] },
      { h: 'Loop and layer', p: ['Loop & layer works like a looper pedal: choose 1, 2, 4 or 8 bars, play chords for one pass, and the loop comes round while you play a lead on top. Each pass is another layer. Layers are ordinary takes afterwards, so you can trim, mute and mix them.'] },
      { h: 'Mix and export', p: ['Each lane has volume, pan, mute, solo and send effects. Auto-balance sets starting levels from measured loudness. A master WAV is rendered faster than real time and reports its loudness (LUFS) and true peak, or save compressed audio, stems and single clips.'] }
    ],
    limits: ['Latency is set by your computer, interface and browser. The app measures a real round trip with a loopback test, and compensates for it, rather than guessing.', 'A device that offers only one input records one source at a time.', 'Use headphones when you play along through speakers, or the band can be recorded with you.'],
    faq: [
      ['Can I record guitar and vocals at the same time?', 'Yes, with a two-input audio interface: one input as Guitar, the other as Vocal, both lanes armed. With a single microphone you can record one after the other.'],
      ['Are my recordings uploaded?', 'No. Takes are stored in this browser on your device, in your song, and leave only when you export them or keep them in a folder you chose.'],
      ['What is the difference between a sample and a take?', 'A sample is a recording you caught on its own, kept on your Samples shelf and not tied to any song. A take lives in a song, on a lane. Any sample can become a take with Use in a song.'],
      ['Can I hear myself while I record?', 'Yes. Hear myself plays the rig live with almost no added delay. If your interface has its own direct monitoring, leave the app monitor off to avoid hearing yourself twice.']
    ],
    related: ['guitar-tones-and-rig', 'split-song-into-stems', 'perform-and-share']
  },
  {
    slug: 'guitar-tones-and-rig', try: 'play', blurb: 'A full pedalboard, amps and 27 tones, with scenes for live use.', ico: '🎛', title: 'Guitar amps, pedals and tones in your browser',
    description: 'Play through a pedalboard and amps in your browser: 27 starting tones, scenes for live switching, zero-delay effects, your own impulse responses. Free.',
    h1: 'Guitar amps, pedals and tones in your browser', eyebrow: 'Tones',
    lead: 'Plug in and play through a full pedalboard: gate, compressor, drive, amps, cabinets, modulation, delay and reverb, all computed in the page. Start from a preset, shape it with real knobs, and switch whole boards mid-song.',
    img: { src: 'tones.webp', alt: 'The Rig panel in the-daily.studio: the tone presets on the left and a pedalboard of drive, amp, cabinet, delay and reverb pedals with knobs', w: 1280, h: 720 },
    glance: [['🎚', 'A full pedalboard', 'Gate, compressor, wah, drive, fuzz, pitch, EQ, chorus, phaser, flanger, tremolo, delay, reverb.'], ['🔊', 'Amps and cabinets', 'Clean, Chime, Crunch, Lead and Hi-Gain amps; six cabinets, or your own impulse response.'], ['🎨', '27 starting tones', 'From Crystal Clean to heavy and ambient. Search, filter, click to load.'], ['🎬', 'Scenes', 'Eight snapshots of the whole board, recalled with a smooth morph, by key or MIDI.'], ['⚡', 'Zero-delay effects', 'The compressor and drives run in audio worklets that add almost no delay.'], ['↺', 'Re-amp later', 'The clean guitar is recorded too, so a take can go through another tone afterwards.'], ['🎼', 'Scales & ear', 'Practise scales and arpeggios with your guitar, followed note by note, and train your ear.']],
    sections: [
      { h: 'Get a sound in two minutes', ol: ['Connect your input (Audio at the top right) and turn on Hear myself.', 'Pick a starting tone in Tones on the left.', 'Shape it on the Rig: drag a knob, hold Shift for fine moves, double-click to reset. Drag a pedal’s header to change its place in the chain.', 'Store two snapshots as A and B and morph between them, or press Mutate for a happy accident.', 'Save it as your own preset, or export it as a file.'] },
      { h: 'Play it live', p: ['Stomp view turns the board into big footswitch tiles. Number keys recall scenes when Live keys is on and 0 switches every pedal off. Bind a footswitch to a key or a MIDI note, right-click any knob to MIDI-learn it, and let Scenes + band switch the band with the board.'] }
    ],
    limits: ['The effects are built in, not plugins: there is no VST, AU or ASIO support.', 'The amps are models computed in the browser, voiced by ear. They are good for practice, writing and recording ideas, not a copy of a particular amplifier.', 'MIDI control needs a browser with Web MIDI (Chrome and Edge; Firefox asks permission; Safari has none).'],
    faq: [
      ['Does the rig add latency?', 'Almost none. With zero-delay effects (on by default) the rig adds a fraction of a millisecond; turning it off uses the browser’s own compressor and oversampling, about 20 ms more. What remains is your interface and browser, which the app measures and compensates.'],
      ['Can I use my own cabinet impulse response?', 'Yes. The Cabinet / IR pedal loads an impulse response file, as well as its six built-in cabinets.'],
      ['Can I use a MIDI foot controller?', 'Yes, in a browser with Web MIDI: bind footswitches to MIDI notes, MIDI-learn any knob, and recall scenes.']
    ],
    related: ['record-guitar-and-voice', 'perform-and-share', 'split-song-into-stems']
  },
  {
    slug: 'split-song-into-stems', try: 'split', blurb: 'Drums, bass, vocals and the rest: mute your part and play along.', ico: '🎚', title: 'Split a song into stems in your browser',
    description: 'Separate a song into drums, bass, vocals and guitar/other in your browser and mute the part you play. Free, private and honest about its limits.',
    h1: 'Split a song into stems in your browser', eyebrow: 'Stems',
    lead: 'Load a song and it comes apart into drums, bass, vocals and a guitar / other part. Mute the one you play and jam over the rest, loop a hard bar, or sing over the backing. The audio is analysed on your device and never uploaded.',
    img: { src: 'stems.webp', alt: 'The Stems panel: the mix and its four stems, drums, bass, vocals and guitar or other, with the chords found over them, what is in the track, its tempo and key, and the stems as lanes in the arrangement', w: 1280, h: 720 },
    glance: [['🥁', 'Four stems', 'Drums, bass, vocals, and guitar / keys / other, each with mute, solo, level and WAV export.'], ['🎯', 'Practice presets', 'Play the guitar, Play the bass, Karaoke and Drummer’s out, in one click.'], ['🎼', 'Tempo, key and chords', 'The chord of every bar, and a drum groove you can copy to the band.'], ['⟲', 'Loop the hard bit', 'Shift-click the waveform to set where a loop starts, Alt-click where it ends.'], ['🎛', 'On the bar grid', 'The track and its stems appear as lanes, so you can record along with them.']],
    sections: [
      { h: 'How to use it', ol: ['Open the Stems tab and press Load backing track. Any audio file your browser can decode works.', 'Wait for the progress bar. The analysis runs in a worker on your computer.', 'Pick a practice preset, or mute and solo the stems yourself, and loop the bar you are learning.', 'Use Import chords as the song, or Track + band together, to carry the result into the rest of the studio.'] },
      { h: 'Use music you have the right to use', p: ['The app ships with no songs. A file you load stays on your device and is not shared. Make sure you have the right to use any track you split, and do not publish stems of music that is not yours.'] }
    ],
    limits: ['This is classical signal processing, not a trained neural network: harmonic and percussive separation, a bass comb and a centre-channel vocal mask. Expect some bleed between stems.', 'It is meant for practice: private, instant and offline. For studio-grade stems, use a neural separator built for that.'],
    faq: [
      ['Is it as good as an AI stem splitter?', 'No. AI separators use large trained models and give cleaner stems. This one uses lighter signal processing, so it is private, immediate and works offline.'],
      ['Does it upload my song?', 'No. The file is decoded and analysed in your browser and is never sent anywhere.'],
      ['Which files can I load?', 'Any audio file your browser can decode, for example WAV, MP3 or M4A. A long file takes longer to analyse.']
    ],
    related: ['chords-tab-and-lyrics', 'record-guitar-and-voice', 'guitar-tones-and-rig']
  },
  {
    slug: 'chords-tab-and-lyrics', try: 'write', blurb: 'Chords, key and tempo from audio, tab for your tuning, lyric sheets.', ico: '🎼', title: 'Chords, tab and lyrics from audio',
    description: 'Detect the tempo, key and chords of a song, turn audio into guitar tab for your tuning, put lyrics under the chords and export ChordPro, MIDI or a print sheet.',
    h1: 'Chords, tab and lyrics from a song or your playing', eyebrow: 'Chords & tab',
    lead: 'Load a song or record yourself and the studio writes down what it hears: the tempo, the key, the chord of every bar, and guitar tab placed on strings and frets for your tuning. Put lyrics under the chords and share a clean sheet.',
    img: { src: 'tab.webp', alt: 'Write in the-daily.studio: bars of tab under their chords with the string names for the tuning, the words with their chords beside them, and a fretboard below that follows the bar', w: 1280, h: 720 },
    glance: [['🎼', 'Chords from audio', 'Tempo, key and the chord of every bar, with a half- or double-time fix.'], ['🎸', 'Audio to tab', 'Polyphonic tab on strings and frets for your tuning and capo.'], ['⌨', 'Tab editor', 'Hammer-ons, pull-offs, slides, bends, vibrato and muted notes, from the keyboard or a keypad.'], ['📝', 'Lyrics under chords', 'Type, paste or drop a .txt or .lrc file; chords sit over the words.'], ['⇪', 'Share the sheet', 'Ultimate Guitar text, ChordPro, MIDI, a print or PDF sheet, a one-file share page.']],
    sections: [
      { h: 'From sound to sheet', ol: ['Load a track in Stems, or record a take.', 'Read the tempo, key and chords it found, and change any chord you hear differently.', 'Open Transcribe to turn a take or a file into tab for your tuning.', 'Write or paste the lyrics, then export the sheet you need.'] },
      { h: 'Tunings and capo', p: ['Standard, Drop D, Eb, open tunings and your own: the string names, the fret placement, the chord shapes and the transcriber all follow the tuning and capo you choose.'] }
    ],
    limits: ['Detection is an estimate. On the built-in self-test, which transcribes synthetic guitar with known notes, the tab detector scores about 87 % F1 in standard tuning; real rooms and heavy distortion score lower.', 'Results are best on a clean recording of one guitar, and weaker on a full mix where the guitar has to be found first.'],
    faq: [
      ['Can it write tab from any song?', 'It can try on any audio you load. Results are best on a clean, single-instrument recording of a guitar and weaker on a full mix.'],
      ['Does it support alternate tunings and a capo?', 'Yes. The string names, the fret placement and the transcriber follow the tuning and capo you choose.'],
      ['Which formats can I export?', 'Ultimate Guitar style text, ChordPro, MIDI, WAV, a one-file HTML share page, and a print sheet that can be saved as a PDF.']
    ],
    related: ['split-song-into-stems', 'hum-to-song', 'perform-and-share']
  },
  {
    slug: 'hum-to-song', try: 'hum', blurb: 'Hum ten seconds and a band plays it back as a whole song.', ico: '🎵', title: 'Hum a melody and get a whole song',
    description: 'Hum or sing for 10 to 30 seconds and get a full song: your notes, key and tempo, chords and every section, played by a band. Free and private, in your browser.',
    h1: 'Hum a melody and get a whole song', eyebrow: 'Hum to song',
    lead: 'Press Hum or sing, hum for ten to thirty seconds, and the studio finds your notes, key and tempo, picks chords, builds the sections of a song and plays it back with a band. Then change anything you like.',
    img: { src: 'hum.webp', alt: 'The Hum to Song window over the studio: one button to hum or sing a few seconds of melody, and an Options section for style, tempo and key', w: 1280, h: 720 },
    glance: [['👂', 'Your notes, measured', 'Pitch, key and tempo come from your voice, not a guess.'], ['🎹', 'Chords that fit', 'Chosen by music-theory rules to sit under your melody.'], ['🧱', 'A whole song', 'Intro, verses, choruses and an ending, built around your idea.'], ['🥁', 'A band plays it', 'Drums, bass and rhythm guitar in the style you pick.']],
    sections: [
      { h: 'How it works', ol: ['Press Hum or sing. The browser asks for the microphone only now.', 'Hum or sing for 10 to 30 seconds. No words or instrument needed. A big letter shows the note you are on.', 'The studio finds the melody, picks chords and builds a song, then plays it with the band.', 'Change the feel, the tempo or the key, and keep it.'] },
      { h: 'Where it goes next', p: ['The song is saved on your device. From there you can record guitar and voice over it, turn the chords into tab, write lyrics under them, perform it, and share it.'] }
    ],
    limits: ['It follows one voice at a time, so hum single notes in a quiet room.', 'It assumes 4/4. The arrangement is built by rules and played by the studio’s own band; it is not a generated recording.'],
    faq: [
      ['Do I need to sing words?', 'No. Hum or la-la. The app only needs the melody.'],
      ['Is the song generated by AI?', 'No. The notes, key and tempo are measured from your humming, and the arrangement is built from music-theory rules and played by the studio’s own band, in your browser.'],
      ['Can I keep working on it?', 'Yes. Open the result in the studio to edit the chords, record over it, write lyrics and export it.']
    ],
    related: ['chords-tab-and-lyrics', 'record-guitar-and-voice', 'getting-started']
  },
  {
    slug: 'live-visuals-and-stage-show', try: 'show', blurb: 'Lights, lasers and an LED wall that follow the music.', ico: '💡', title: 'Live visuals and light show for your music',
    description: 'A browser stage with moving lights, haze, an LED wall and simulated lasers that follow your song, a show designer, full-screen output and light comfort limits.',
    h1: 'Live visuals and a light show for your music', eyebrow: 'Stage',
    lead: 'The Show view turns a song into a stage: moving lights, haze and an LED wall that follow the chords and the drums, and laser patterns drawn on screen. Design the look like a lighting technician, then send it to a projector or a second screen.',
    img: { src: 'show.webp', alt: 'The stage in the-daily.studio mid-chorus in the Laser room look, the chord and the words over the lasers, with the Show setup console beside it', w: 1280, h: 720 },
    glance: [['🎶', 'Plays with the song', 'Moves by bars and beats, so the same moment always looks the same.'], ['🎛', 'A show designer', 'Looks, colours, moving lights, haze, the LED wall and laser patterns, like a lighting desk.'], ['🖥', 'Output for a room', 'Full screen or a clean output window, with blackout, freeze, mirror and test patterns.'], ['🎞', 'Your own video', 'Your own video loops behind you, at the song’s speed, tinted to the chord.'], ['🛡', 'Light comfort', 'Calm, Standard and Full limit flashing, and a limiter watches the picture itself.']],
    sections: [
      { h: 'Set up a show', ol: ['Open the Stage and pick a look.', 'Open the output on the projector or second screen and run a test pattern.', 'Set the master level and try the blackout.', 'Play the song once and watch the flash meter. The preflight ticks each step as you do it.'] },
      { h: 'Pictures and video', p: ['Drop a band photo, a poster or a logo onto the stage as a backdrop, an LED pixel wall or a logo. Add your own video loops behind you; they change with the sections and breathe with the music. Pictures and videos stay in this browser.'] }
    ],
    limits: ['The lasers are drawn on the screen. Nothing in the app sends DMX, ILDA or any other control signal to real lights or lasers.', 'Light comfort is an engineering safeguard, not a medical guarantee. If you or your audience are sensitive to flashing light, choose Calm or turn the strobe off.', 'How smooth it is depends on your graphics hardware; the app lowers its detail on its own if it runs slowly.'],
    faq: [
      ['Can it control real lights or lasers?', 'No. It is a visual simulation on a screen or projector. It does not send DMX, ILDA or any other control signal.'],
      ['Are my pictures uploaded?', 'No. Stage pictures and videos are kept in this browser and are not part of song files.'],
      ['Can I use it for a live set?', 'Yes, as a screen or projector visual. Check it on the actual display and computer beforehand.']
    ],
    related: ['perform-and-share', 'hum-to-song', 'guitar-tones-and-rig']
  },
  {
    slug: 'perform-and-share', blurb: 'Big chords on stage, videos for every screen, share pages, tips.', ico: '🎤', title: 'Perform live and share your songs from the browser',
    description: 'Perform with big chords and scrolling lyrics, record wide or vertical videos of your stage, save one-file share pages, and add a tip jar QR code.',
    h1: 'Perform live and share what you make', eyebrow: 'Perform & share',
    lead: 'Play a song with the chord huge on screen and the lyrics scrolling with you. Record the stage as a video shaped for YouTube or for Reels, send a song as one file that plays anywhere, and let the room tip you by scanning a code.',
    img: { src: 'perform.webp', alt: 'Perform in the-daily.studio: the current chord in large type, the next chord under it, the chord shapes beside them and the lyrics scrolling with the song', w: 1280, h: 720 },
    glance: [['★', 'Showtime', 'The chord huge, the next one under it, lyrics scrolling, a big count-in.'], ['◫', 'Three displays', 'Chords and shapes, a big chord, or a lyric sheet like a songbook.'], ['▯', 'Wide and vertical video', '1920 × 1080 or 1080 × 1920, with the words and chord in large type if you like.'], ['📄', 'A one-file share page', 'The sound, the lyrics and the chords in one HTML file that loads nothing.'], ['🔊', 'Audio and print', 'A WAV with its loudness measured, M4A, and a print or PDF sheet.'], ['🎸', 'A tip jar', 'Your own tip link as a QR code on the stage, in videos and on share pages.']],
    sections: [
      { h: 'Play a song live', ol: ['Press ★ Showtime in the song bar (in every workspace).', 'The readiness check looks at your audio, input level, camera and lyrics, and sets the count-in.', 'Press Start performing. Space plays or stops, R records, Esc leaves.', 'A take you record goes straight into your song.'] },
      { h: 'Record the stage', p: ['⏺ Record video (the Studio workspace) or ⏺ Record in the Visuals bar saves a video of the visuals with the song’s sound. Wide 16:9 suits YouTube, a website or a TV; Vertical 9:16 suits Reels, TikTok and Shorts, with the camera cropped to keep you in the middle. Quality is 1080p on a computer and 720p on a phone or tablet, and you can choose either.'] },
      { h: 'A tip jar, if you want one', p: ['In Studio ▸ ⋯ More ▸ 🎸 Tip jar, paste your Ko-fi, PayPal.me, Venmo, Cash App or other link, and it appears as a QR code in a small open guitar case: on the stage, in your videos and on share pages, or printed as a sign for a real case. It is off unless you set it up.'] }
    ],
    limits: ['How smooth a video is depends on your device; 720p is smoother on a phone, and the app suggests it if frames arrive late.', 'The studio never opens your tip link or sees a payment: that is between you, your audience and the service you chose.', 'A share page carries the sound you put in it. Share only music you have the right to share.'],
    faq: [
      ['Can I post a vertical video to Reels, TikTok or Shorts?', 'Yes. Vertical 9:16 records at 1080 × 1920, with the line being sung and the chord in large type at the bottom if you like.'],
      ['Does a share page need the internet?', 'No. It is one HTML file with the sound inside it. It opens in any browser and loads nothing from anywhere.'],
      ['Does the app take a cut of tips?', 'No. The code points straight at your own link. The studio is not part of the payment.']
    ],
    related: ['live-visuals-and-stage-show', 'record-guitar-and-voice', 'keep-your-studio-in-sync']
  },
  {
    slug: 'keep-your-studio-in-sync', blurb: 'Your whole studio on every computer, through a folder or GitHub.', ico: '🔄', title: 'Keep your music studio in sync on every computer',
    description: 'Keep songs, recordings and settings the same on every computer with folder sync (iCloud Drive, Dropbox, Google Drive, OneDrive) or GitHub. No account.',
    h1: 'Your studio, on every computer', eyebrow: 'Sync & backup',
    lead: 'Your work lives in your browser. Choose a folder in a cloud drive and the whole studio, recordings too, stays the same on every computer that chooses it. Or keep it in a private GitHub repository, or in one backup file you hold yourself.',
    img: { src: 'sync.webp', alt: 'Settings, Folder sync in the-daily.studio: the chosen folder, in step, with Sync now, Change and Turn off', w: 1280, h: 720 },
    glance: [['📁', 'Folder sync', 'Songs with their recordings, settings, presets and looks, in a folder you choose.'], ['☁', 'Any cloud drive', 'iCloud Drive, Dropbox, Google Drive or OneDrive carries the folder between computers.'], ['⑂', 'GitHub', 'A private repository of your own, with every change in its history.'], ['🗜', 'A backup you hold', 'One zip with every song, take and backing track, to keep anywhere.']],
    sections: [
      { h: 'Set up folder sync', ol: ['Open Settings ▸ Folder sync and press Choose a folder.', 'Pick a folder inside your cloud drive. The studio is kept in a folder named the-daily.studio inside it.', 'On your other computer, choose the same folder. Its studio becomes the same.', 'From then on it syncs a few seconds after a change, when the page opens, and every minute while it is open; never while a song plays or records.'] },
      { h: 'When two computers change the same song', p: ['Both versions are kept: the other one arrives as “… (from another device)”. If both saved before the cloud drive caught up, the drive keeps a second file, and the studio keeps that version as a song too. A song deleted on one computer stays on the other until you delete it there as well, and a song can arrive before its recordings; it opens without them until they land, and saving it never drops them.'] },
      { h: 'GitHub, for people who live there', p: ['Settings ▸ GitHub keeps your settings, presets, looks, notes and songs (as text) in a private repository of your own, one commit per sync, so every change has a history. You can also share chosen looks and rigs in public and browse what others share.'] }
    ],
    limits: ['Folder sync needs Chrome or Edge on a computer. After a browser restart, the browser may ask once to allow access again.', 'GitHub keeps text, not recordings: takes and backing tracks stay on the devices that made them.', 'On iPhone and iPad, Safari clears a website’s data after about a week without a visit unless you add it to the Home Screen. The app tells you, and Back up all songs makes one file to keep.'],
    faq: [
      ['Do you keep my songs on a server?', 'No, with one exception you choose: recordings you send with a song link are kept on this site for 7 days, encrypted so the site can’t open them. Otherwise the page asks no server to keep anything. With folder sync the browser writes a folder on your own computer, and your cloud drive’s app carries it under that drive’s terms. With GitHub, your browser talks to GitHub directly.'],
      ['Does folder sync work on a phone?', 'No. It needs Chrome or Edge on a computer, where the browser can open a folder. GitHub sync works wherever the studio does, for everything but recordings.'],
      ['What happens if two computers change the same song?', 'Both versions are kept, so neither edit is lost. Delete the one you do not want.']
    ],
    related: ['getting-started', 'record-guitar-and-voice', 'perform-and-share']
  },
  {
    slug: 'your-data', blurb: 'Take every song and recording out as plain files, any time.', ico: '🗜', title: 'Your data: back up and take your songs with you',
    description: 'Back up every song, take and sample to one zip, and open it anywhere: plain text, JSON and WAV files. No account, no lock-in. What is in it and how to restore.',
    h1: 'Your data, in plain files', eyebrow: 'Your data',
    lead: 'Everything you make lives on your device, and it can leave as ordinary files: text, JSON and WAV. No account, nothing held back, and you can open it without the studio.',
    glance: [['📝', 'song.md', 'Each song as plain text: title, key, tempo, chords bar by bar, lyrics. Open it in any editor.'], ['🧩', 'arrangement.json', 'The whole song as data: sections, band, mix and every take.'], ['🎙', 'WAV audio', 'Every take and sample as a WAV your DAW opens. Backups keep 16-bit; mixdowns are 24-bit.'], ['🎹', 'MIDI and chord sheets', 'The band’s parts as MIDI, and chords over lyrics as .txt or ChordPro.'], ['📁', 'A sync folder', 'Folder sync keeps the same files in a folder you choose, so they are yours too.']],
    sections: [
      { h: 'Back up and take it with you', ol: ['Open ☰ Songs ▸ All songs and press Back up all songs. You get one zip.', 'Unzip it. Every song has its own folder, with its text, its data and its audio.', 'Open song.md in any text editor, and drag the WAV files into any audio editor or DAW.', 'To bring it all back, open ☰ Songs ▸ Open a file and choose the zip.'] },
      { h: 'Where your work lives', p: ['The studio keeps your songs, recordings and samples inside your browser, on your device. Nothing is kept on a server, and there is no account to lose. The catch is that a browser can clear its storage, for example in a private window, after clearing site data, or on Safari after about a week away. A backup zip, or a synced folder, is the copy that is really yours.'] },
      { h: 'Take just one thing', p: ['One song, with its takes and backing track, can be saved on its own as a .daily-song.zip. A mixdown, a single take, a chord sheet (.txt or ChordPro) and the band’s parts as MIDI each have their own export.'] },
      { h: 'The formats, written down', p: ['Every field of the backup is described in the project’s docs, in the file DATA_FORMAT.md in the studio’s repository on GitHub, with a real example from the app itself. The files say which version of the format they are, so they can still be read later.'] }
    ],
    limits: ['A backup does not contain this device’s settings (audio devices, input levels, layout) or your sync sign-in. Settings can be exported on their own.', 'Restoring a backup adds its songs as new copies, so restoring twice gives you two of each song. Samples are matched by id and are never doubled.', 'The zip is not encrypted. Keep it somewhere you trust.'],
    faq: [
      ['Can I leave and take everything with me?', 'Yes. Back up all songs gives you every song, take and sample as plain files. Nothing is converted to a format only the studio can read.'],
      ['Can I open my songs without the studio?', 'Yes. song.md is plain text, arrangement.json is ordinary JSON and the audio is WAV. Any text editor and any audio editor will do.'],
      ['Will the format change?', 'It is versioned. If it ever changes in a way that breaks old files, the version number changes and the studio keeps reading the old one.'],
      ['Is anything uploaded when I back up?', 'No. The zip is made in your browser and saved to your computer. Nothing leaves your device.']
    ],
    related: ['keep-your-studio-in-sync', 'getting-started', 'record-guitar-and-voice']
  },
  {
    /* 2.53: who made it, and why: the story from Help ▸ About, as a page of its own that people and search engines can find */
    slug: 'about', about: true, photo: true, ico: '🎸',
    title: 'Tehau — Musician, Engineer & Creator of the-daily.studio', fullTitle: 'Tehau — Musician, Engineer & Creator of the-daily.studio',
    description: 'Meet Tehau, a musician, software engineer, and independent creator building creative technology, open-source software, and tools for musicians.',
    h1: 'Tehau', eyebrow: 'About', subtitle: 'Musician, Software Engineer & Independent Creator.', blurb: 'Who made it, and why.',
    lead: 'My mom put a guitar in my hands when I was five years old. It changed my life.',
    sections: [
      { h: 'Why I built it', p: [
        'I didn\'t grow up surrounded by instruments, recording studios, or expensive equipment. I had a guitar, a curious mind, and a desire to make music. I learned by listening, experimenting, making mistakes, and finding my own way. That feeling never really left me.',
        'As a musician, I\'ve always believed that creating something meaningful shouldn\'t depend on having the right gear, knowing the right people, or mastering complicated software. Sometimes you just need a place to start, the freedom to experiment, and tools that get out of your way. That\'s why I built the-daily.studio.',
        'A creative space for exploring sounds, discovering how music works, developing your ear, and capturing ideas before they slip away. A place where experimentation is encouraged, inspiration has room to grow, and technology exists to serve the creative process, not get in its way.'] },
      { h: 'Who I am', p: [
        'I built this as a musician, a software engineer, and a dad. Part of me is still that five-year-old picking up a guitar for the first time. And part of me hopes that what I create here might inspire my own kids, and anyone else who has ever wanted to make something but wasn\'t quite sure where to begin.',
        'Because creativity doesn\'t need permission. It doesn\'t need perfect conditions. And it certainly doesn\'t need expensive equipment. It just needs a beginning.',
        'If the-daily.studio helps you discover a new sound, finish a song, find your voice, or simply enjoy making music a little more, then it\'s doing exactly what I hoped it would do. Make something. Explore something. Find your sound. And above all, may it bring you joy.',
        '— Tehau'] },
      { h: 'How it is made', p: ['the-daily.studio is free and open source (MIT licence). It runs in your browser, with no account to make, no ads and no tracking. Your songs, recordings and settings live on your device.', 'A few things are yours to switch on: keeping your studio in step with your own GitHub repository (your browser talks to GitHub directly; this site only helps you sign in), keeping it in a folder on your computer, sending a song\'s recordings with a link (sealed in your browser and kept on this site for 7 days, where it can\'t be opened), and dropping a finished song for a week (public after I have listened to it).', 'It is built with the browser\'s own audio, drawing and storage, and no frameworks. A small Cloudflare Worker handles the sign-in and those 7-day recordings; everything else is plain files. I made it with AI assistance (Claude, by Anthropic): the design choices, the music and any mistakes are mine.'] },
      { h: 'The rest of what I make', p: ['I go by Tehau; on paper I\'m Tehau DeBarthe. the-daily.studio is one of the things I make. I write about building it in The Daily, my developer journal, and the code is open source on GitHub.'] },
      { h: 'Questions, privacy and copyright', p: ['For help and questions, write to support@the-daily.studio. For legal, privacy and copyright matters, write to tehau@the-daily.studio. The terms, the privacy statement, the community and sharing policy and the licences are all at https://the-daily.studio/legal/.'] },
      { h: 'Find me', links: [['GitHub', 'https://github.com/TehauD'], ['LinkedIn', 'https://www.linkedin.com/in/tehau/'], ['Instagram', 'https://www.instagram.com/tehaud/'], ['The Daily, my developer journal', 'https://journal.the-daily.studio/'], ['The studio\'s source code', 'https://github.com/TehauD/the-daily.studio']] }
    ],
    related: ['getting-started', 'write-a-song-over-a-beat', 'sing-record-and-tune']
  },
  {
    /* unlisted: for AI assistants and the people who look for it. It is in the sitemap and /llms.txt, but no menu, card or link in the studio or the guide points to it */
    slug: 'for-ai-assistants', unlisted: true, ico: '🤖', title: 'Use the-daily.studio with an AI assistant',
    description: 'How an AI assistant in your browser can read and edit songs, play the band and set up practice in the-daily.studio, and what it can never touch.',
    h1: 'For AI assistants', eyebrow: 'Agent API',
    lead: 'The studio offers its main actions as tools that an AI assistant running in your browser can call: read the song, turn a chord sheet or lyrics into a song, edit sections, play the band, set up practice and open Perform. Everything runs inside the page. Nothing is sent anywhere, and there is nothing to set up.',
    glance: [['📖', 'Read', 'The song, its key and Roman numerals, the chords of any key, chord shapes, what the studio is doing.'], ['✍', 'Write', 'Turn a chord sheet, or lyrics with a progression, into a song; edit, add and remove sections; transpose; undo.'], ['🥁', 'Play', 'Play, stop and loop; choose the band and its styles; mute the band and the click in one go.'], ['🎯', 'Practise', 'Slow the song down, loop a section, open the scale and ear trainers on a scale.'], ['🎤', 'Perform', 'Open Perform on the display that suits the song, change the visuals.'], ['🔒', 'Never', 'The microphone, the camera, recording, deleting songs, Settings or anyone’s payment link.']],
    sections: [
      { h: 'Two ways in', p: ['WebMCP: the studio registers its tools with navigator.modelContext, so a browser assistant or extension that speaks the Model Context Protocol finds them on its own. Desktop clients can reach them through an extension that relays a page’s WebMCP tools.', 'Scripts: window.dailyStudio.tools() lists the tools with their input schemas, window.dailyStudio.call(name, input) runs one and returns a promise, and window.dailyStudio.describe() gives the API version, the app version and a short list of good first calls.'] },
      { h: 'Making music', p: ['get_music_guide lists every beat, drum pattern, kit and sound you can choose, how notes are written and a good order of work. Then write_song or add_section for chords, write_drums for a groove, write_notes for a keys part, a bass line or a lead melody, arrange_sections to repeat and reorder, and render_audio to hear the result as numbers: loudness, balance, each section and what to fix. An assistant on a computer without a browser extension can use the local MCP bridge in the source repository (scripts/mcp-bridge.mjs), which opens the studio in a headless browser on that computer and can save the mix as a WAV file.'] },
      { h: 'Good first calls', ol: ['describe(), for the version and where to start.', 'get_studio_state, to see what is open and playing.', 'get_song, or explain_song for the key, the Roman numerals and how the sections are built.', 'Then one job at a time: write_song from lyrics, load_chord_sheet from a chord sheet, set_up_practice for a slow loop, open_practice_room for scales.'] },
      { h: 'How it behaves', ul: ['Every change goes through the same functions as the buttons, lands in the same undo history, and shows the person a short note (“🤖 AI agent: transposed the song”).', 'Inputs are checked against each tool’s schema; a refusal comes back with a reason the assistant can pass on.', 'Calls are rate-limited and time out after 20 seconds.', 'The person can switch agent access off in Settings ▸ Workflow; the tools are then withdrawn and calls are answered “disabled”.', 'Tools and their required inputs are a contract: a breaking change raises the API version.'] }
    ],
    limits: ['WebMCP is new: browsers do not offer it on their own yet, so an assistant reaches the tools through an extension that supports it, or through window.dailyStudio from a script.', 'Sound starts only after the person has clicked or tapped the page once; the browser requires it. The transport tool says so when that is the reason it is silent.', 'Hidden parts of the studio stay hidden: the tools cannot unlock what the person has not found.'],
    faq: [
      ['Does an assistant need an account or a key?', 'No. The tools run in the page in the person’s own browser. There is no server and no API key.'],
      ['Can an assistant record me or hear me?', 'No. No tool reaches the microphone, the camera or recording. Practice tools open rooms that listen only when the person presses Play it.'],
      ['Where is the full reference?', 'In the source repository: docs/AGENT_API.md lists every tool, its inputs and its errors, and test/agent-contract.json is the contract the tests hold it to.']
    ],
    related: []
  }
];

/* ------------------------------------------------------------------ rendering */
export const esc = x => String(x).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
/** JSON for a <script type="application/ld+json"> block: "</" and "<!--" can never close or open anything */
export const ldJson = o => JSON.stringify(o).replace(/</g, '\\u003c');
export const pageUrl = p => `${SITE.origin}/guide/${p.slug === 'guide' ? '' : p.slug + '/'}`;
export const byRef = s => PAGES.find(p => p.slug === s);

/** the structured data for the app's own page: the site, the web application and its author */
export function appJsonLd(version, modified) {
  return ldJson({
    '@context': 'https://schema.org',
    '@graph': [
      siteNode(),
      {
        '@type': 'WebApplication', '@id': SITE.origin + '/#app', url: SITE.origin + '/', name: SITE.name, alternateName: 'The Daily', description: SITE.description, applicationCategory: 'MultimediaApplication', applicationSubCategory: 'Music',
        operatingSystem: 'Any operating system with a current web browser', browserRequirements: 'Requires JavaScript and the Web Audio API. Chrome or Edge recommended.', softwareVersion: version, dateModified: modified, inLanguage: 'en', isAccessibleForFree: true,
        offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' }, license: 'https://opensource.org/licenses/MIT', image: SITE.card, featureList: FEATURES, author: { '@id': PERSON.id }, creator: { '@id': PERSON.id }, isPartOf: { '@id': SITE.origin + '/#site' }, sameAs: [SITE.repo], mainEntityOfPage: SITE.origin + '/'
      },
      personNode()
    ]
  });
}
function pageJsonLd(p, modified) {
  const url = pageUrl(p), crumbs = [{ '@type': 'ListItem', position: 1, name: SITE.name, item: SITE.origin + '/' }, { '@type': 'ListItem', position: 2, name: 'Guide', item: SITE.origin + '/guide/' }];
  if (p.slug !== 'guide') crumbs.push({ '@type': 'ListItem', position: 3, name: p.h1, item: url });
  const g = [
    { '@type': 'WebPage', '@id': url, url, name: p.title, description: p.description, inLanguage: 'en', dateModified: modified, isPartOf: { '@id': SITE.origin + '/#site' }, about: { '@id': SITE.origin + '/#app' }, breadcrumb: { '@id': url + '#crumbs' }, ...(p.img ? { primaryImageOfPage: { '@type': 'ImageObject', url: SITE.origin + '/guide/img/' + p.img.src, width: p.img.w, height: p.img.h } } : {}) },
    { '@type': 'BreadcrumbList', '@id': url + '#crumbs', itemListElement: crumbs }
  ];
  if (p.about) { g[0]['@type'] = 'ProfilePage'; g[0].mainEntity = { '@id': PERSON.id }; g[0].about = { '@id': PERSON.id }; g[0].primaryImageOfPage = { '@type': 'ImageObject', url: PERSON.photoUrl, width: 448, height: 448, caption: 'Tehau' }; g.push(personNode(), siteNode()); }
  else g[0].author = { '@type': 'Person', '@id': PERSON.id, name: PERSON.name, url: PERSON.url };
  if (p.faq) g.push({ '@type': 'FAQPage', '@id': url + '#faq', mainEntity: p.faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) });
  return ldJson({ '@context': 'https://schema.org', '@graph': g });
}

/* the look (2.88): the studio's own colours and type, a gold primary like the Record hexagon, glass, soft light, and no script: the steps tick off with a checkbox, the questions open with <details>, the topics open with <details> */
const CSS = d => `@font-face{font-family:"DS Inter";src:url(${d}fonts/inter-latin-wght.woff2) format("woff2");font-weight:100 900;font-display:swap}
@font-face{font-family:"DS Montserrat";src:url(${d}fonts/montserrat-latin-wght.woff2) format("woff2");font-weight:100 900;font-display:swap}
:root{color-scheme:light dark;--bg:#f5f8f4;--bg2:#eaf1ea;--raise:#fff;--glass:rgba(255,255,255,.72);--line:rgba(20,40,30,.13);--text:#0f1a14;--muted:#4b5f54;--accent:#2a7a55;--accent2:#d99a1c;--ink:#241602;--soft:rgba(42,122,85,.09);--link:#1d6a49;--glow:rgba(217,154,28,.22);--glow2:rgba(42,122,85,.16);
--sans:"DS Inter",Inter,"Segoe UI",system-ui,-apple-system,Roboto,Helvetica,Arial,sans-serif;--display:"DS Montserrat",Montserrat,var(--sans);--shadow:0 1px 2px rgba(15,26,20,.06),0 14px 40px rgba(15,26,20,.10);--r:18px}
@media (prefers-color-scheme:dark){:root{--bg:#070c0a;--bg2:#0d1512;--raise:#111a16;--glass:rgba(18,28,23,.72);--line:rgba(255,255,255,.10);--text:#eef1ee;--muted:#a1b5a9;--accent:#7dbf9b;--accent2:#f2b632;--ink:#241602;--soft:rgba(125,191,155,.09);--link:#8fd1ae;--glow:rgba(242,182,50,.16);--glow2:rgba(61,220,132,.12);--shadow:0 1px 2px rgba(0,0,0,.4),0 18px 50px rgba(0,0,0,.45)}}
*{box-sizing:border-box}html{-webkit-text-size-adjust:100%;scroll-behavior:smooth}body{margin:0;background:var(--bg);color:var(--text);font:17px/1.7 var(--sans);-webkit-font-smoothing:antialiased;background-image:radial-gradient(900px 420px at 80% -80px,var(--glow),transparent 70%),radial-gradient(800px 500px at 0% 0,var(--glow2),transparent 70%);background-repeat:no-repeat}
a{color:var(--link);text-underline-offset:3px}a:focus-visible,summary:focus-visible,input:focus-visible~.n{outline:3px solid var(--accent);outline-offset:2px;border-radius:10px}
.wrap{width:100%;max-width:1080px;margin:0 auto;padding-left:max(18px,env(safe-area-inset-left));padding-right:max(18px,env(safe-area-inset-right))}
header.top{position:sticky;top:0;z-index:20;background:var(--glass);backdrop-filter:blur(16px) saturate(1.4);-webkit-backdrop-filter:blur(16px) saturate(1.4);border-bottom:1px solid var(--line)}
header.top .bar{max-width:1080px;margin:0 auto;display:flex;align-items:center;gap:14px;padding:10px max(18px,env(safe-area-inset-right)) 10px max(18px,env(safe-area-inset-left))}
.brand{display:flex;align-items:center;gap:10px;color:inherit;text-decoration:none;font:800 16px var(--display);letter-spacing:-.01em;flex:none}.brand svg{width:30px;height:30px}.brand .tld{color:var(--accent)}
.menu{position:relative;margin-left:auto}.menu summary{white-space:nowrap;list-style:none;cursor:pointer;display:inline-flex;align-items:center;gap:8px;padding:9px 16px;border-radius:999px;border:1px solid var(--line);background:var(--raise);font:700 14px var(--sans)}.menu summary::-webkit-details-marker{display:none}.menu summary::after{content:"";width:8px;height:8px;border-right:2px solid currentColor;border-bottom:2px solid currentColor;transform:rotate(45deg) translateY(-2px);transition:transform .2s}.menu[open] summary::after{transform:rotate(225deg)}
.menu nav.pages{position:absolute;right:0;top:calc(100% + 10px);width:min(660px,calc(100vw - 36px));display:grid;grid-template-columns:repeat(3,1fr);gap:4px;padding:10px;border:1px solid var(--line);border-radius:var(--r);background:var(--raise);box-shadow:var(--shadow)}
nav.pages a{display:flex;align-items:center;gap:10px;padding:10px 12px;border-radius:12px;color:var(--text);text-decoration:none;font:600 14.5px var(--sans)}nav.pages a:hover{background:var(--soft)}nav.pages a[aria-current]{background:var(--soft);color:var(--accent)}
a.open{white-space:nowrap;display:inline-flex;align-items:center;padding:10px 18px;border-radius:999px;background:linear-gradient(158deg,#ffe08a,var(--accent2) 55%,#c4841a);color:var(--ink);font:800 14px var(--sans);text-decoration:none;box-shadow:0 6px 22px var(--glow)}a.open:hover{filter:brightness(1.06)}
main{padding-top:30px;padding-bottom:64px}nav.crumbs{font-size:13px;color:var(--muted);margin-bottom:22px}nav.crumbs a{color:var(--muted)}
.eyebrow{display:inline-flex;align-items:center;gap:8px;font:800 11.5px var(--sans);letter-spacing:.12em;text-transform:uppercase;color:var(--accent);padding:6px 12px;border-radius:999px;background:var(--soft);border:1px solid var(--line);margin:0 0 16px}
h1{font:800 clamp(34px,6.4vw,64px)/1.05 var(--display);letter-spacing:-.03em;margin:0 0 18px;max-width:18ch;text-wrap:balance}
h2{font:700 clamp(24px,3.4vw,30px)/1.2 var(--display);letter-spacing:-.012em;margin:0 0 16px;text-wrap:balance}
p{margin:0 0 16px;text-wrap:pretty}.nb{white-space:nowrap}p.lead{font-size:clamp(18px,2.3vw,22px);line-height:1.55;color:var(--muted);margin:0 0 26px;max-width:46ch;text-wrap:pretty}
.ctas{display:flex;flex-wrap:wrap;gap:10px;align-items:center;margin:0 0 34px}.cta,.cta2,.cta3{display:inline-flex;align-items:center;gap:8px;padding:14px 24px;border-radius:999px;font:700 15px var(--sans);letter-spacing:-.005em;text-decoration:none;transition:transform .15s,filter .15s,border-color .15s}
.cta{background:linear-gradient(158deg,#ffe08a,var(--accent2) 55%,#c4841a);color:var(--ink);box-shadow:0 10px 30px var(--glow)}.cta:hover{filter:brightness(1.06);transform:translateY(-1px)}
.cta2{border:1px solid var(--line);color:var(--text);background:var(--glass);backdrop-filter:blur(10px)}.cta2:hover{border-color:var(--accent)}.cta3{padding:14px 6px;color:var(--muted);font-weight:600}.cta2{font-weight:600;font-size:14.5px;padding:12px 20px}.cta3:hover{color:var(--text)}
p.sub{font:600 20px/1.4 var(--sans);margin:0 0 4px}p.tag{font-size:14px;color:var(--muted);margin:0}
.who{display:flex;align-items:center;gap:22px;margin:0 0 26px}.who img{width:120px;height:120px;border-radius:50%;object-fit:cover;border:1px solid var(--line);box-shadow:var(--shadow);flex:none}
figure{margin:0 0 30px}figure .frame{border-radius:20px;border:1px solid var(--line);background:var(--raise);box-shadow:var(--shadow);overflow:hidden}figure .dots{display:flex;gap:7px;padding:11px 14px;border-bottom:1px solid var(--line);background:var(--soft)}figure .dots i{width:10px;height:10px;border-radius:50%;background:var(--line)}figure .dots i:nth-child(1){background:#ff6a6c}figure .dots i:nth-child(2){background:#f2b632}figure .dots i:nth-child(3){background:#46c47e}
figure img{display:block;width:100%;height:auto}figcaption{font-size:13px;color:var(--muted);margin:10px 4px 0;text-align:center}
nav.jump{position:sticky;top:57px;z-index:10;display:flex;gap:6px;overflow-x:auto;scrollbar-width:none;margin:0 -4px 40px;padding:8px 4px;background:linear-gradient(var(--bg) 60%,transparent)}nav.jump::-webkit-scrollbar{display:none}
nav.jump a{flex:none;padding:8px 16px;border-radius:999px;border:1px solid var(--line);background:var(--raise);color:var(--muted);text-decoration:none;font:700 13.5px var(--sans)}nav.jump a:hover{color:var(--text);border-color:var(--accent)}
section[id],aside[id]{scroll-margin-top:118px}section.block{margin:0 0 64px}section.block>p,section.block>ul:not(.cards){max-width:68ch}
.kick{font:700 11.5px var(--sans);letter-spacing:.12em;text-transform:uppercase;color:var(--accent2);margin:0 0 8px}
ul,ol{margin:0 0 14px;padding-left:1.3em}li{margin:.4em 0}ol.num li::marker{font-weight:800;color:var(--accent)}
ol.steps{list-style:none;padding:0;margin:18px 0 0;display:grid;gap:12px;max-width:760px}ol.steps li{margin:0;position:relative}
ol.steps label{display:flex;gap:16px;align-items:flex-start;padding:16px 18px;border:1px solid var(--line);border-radius:var(--r);background:var(--raise);cursor:pointer;transition:border-color .15s,background .15s,transform .15s}ol.steps label:hover{border-color:var(--accent);transform:translateY(-1px)}
ol.steps input{position:absolute;opacity:0;width:1px;height:1px}
ol.steps .n{flex:none;width:40px;height:40px;border-radius:13px;display:grid;place-items:center;font:800 16px var(--display);background:linear-gradient(158deg,#ffe08a,var(--accent2));color:var(--ink);transition:background .2s}
ol.steps .tx{padding-top:7px}ol.steps input:checked~.n{background:var(--accent);font-size:0}ol.steps input:checked~.n::before{content:"✓";font-size:20px;color:var(--ink)}ol.steps input:checked~.tx{color:var(--muted);text-decoration:line-through;text-decoration-color:color-mix(in srgb,var(--muted) 50%,transparent)}ol.steps label:has(input:checked){background:var(--soft)}
.hint{font-size:13px;color:var(--muted);margin:12px 2px 0}.try{margin-top:20px}
.cards{display:grid;grid-template-columns:repeat(auto-fill,minmax(250px,1fr));gap:14px;list-style:none;padding:0;margin:18px 0 0}.cards li{margin:0}
.card{height:100%;padding:20px;border:1px solid var(--line);border-radius:var(--r);background:var(--raise);transition:border-color .15s,transform .15s,box-shadow .15s}.card .ico{display:grid;place-items:center;width:44px;height:44px;border-radius:13px;background:var(--soft);font-size:21px;line-height:1;margin-bottom:14px}.card b{display:block;font:700 16px/1.35 var(--display);letter-spacing:-.005em;margin-bottom:8px;text-wrap:balance}.card .t{display:block;color:var(--muted);font-size:15px;line-height:1.6;text-wrap:pretty}
a.card{display:block;color:inherit;text-decoration:none}a.card:hover{border-color:var(--accent);transform:translateY(-2px);box-shadow:var(--shadow)}a.card .go{display:inline-block;margin-top:12px;font:700 13px var(--sans);color:var(--accent)}
p.links{display:flex;flex-wrap:wrap;gap:10px;max-width:none}
aside.good{margin:0 0 64px;padding:22px 24px;border-radius:var(--r);background:var(--soft);border:1px solid var(--line);border-left:4px solid var(--accent2);max-width:760px}aside.good h2{font-size:20px;margin:0 0 10px}aside.good ul{margin:0}
.faq details{border:1px solid var(--line);border-radius:14px;background:var(--raise);margin:0 0 10px;max-width:760px;transition:border-color .15s}.faq details[open]{border-color:var(--accent)}.faq summary{cursor:pointer;padding:16px 50px 16px 18px;font-weight:600;list-style:none;position:relative}.faq summary::-webkit-details-marker{display:none}
.faq summary::after{content:"+";position:absolute;right:18px;top:50%;transform:translateY(-50%);font:400 24px var(--sans);color:var(--accent)}.faq details[open] summary::after{content:"–"}.faq details p{margin:0;padding:0 18px 18px;color:var(--muted);line-height:1.65}
.end{margin-top:24px;padding:30px;border-radius:24px;background:linear-gradient(135deg,var(--soft),transparent),var(--raise);border:1px solid var(--line);display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:16px}.end p{margin:0;font:700 18px/1.35 var(--display);letter-spacing:-.005em;text-wrap:balance}
footer{border-top:1px solid var(--line);color:var(--muted);font-size:13px}footer .wrap{padding-top:20px;padding-bottom:34px}footer a{color:var(--muted)}
.menu nav.pages .grp{display:flex;flex-direction:column;gap:2px}.menu nav.pages .grp p{margin:4px 12px 2px;font:700 11px var(--sans);letter-spacing:.12em;text-transform:uppercase;color:var(--muted)}.menu nav.pages .top1{grid-column:1/-1;flex-direction:row;gap:4px;border-bottom:1px solid var(--line);padding-bottom:6px;margin-bottom:2px}
h3.grp{font:700 12px var(--sans);letter-spacing:.12em;text-transform:uppercase;color:var(--muted);margin:26px 0 10px}h3.grp:first-of-type{margin-top:18px}
.cards.tiles{grid-template-columns:repeat(auto-fill,minmax(300px,1fr));gap:10px;margin:0}.tiles .card{display:grid;grid-template-columns:44px 1fr;column-gap:14px;row-gap:2px;align-items:center;padding:14px 16px}.tiles .card .ico{grid-row:span 2;margin:0}.tiles .card b{margin:0;align-self:end}.tiles .card .t{font-size:14px;line-height:1.45;align-self:start}
.faq details ul,.faq details ol{margin:0 18px 18px;padding-left:1.2em;color:var(--muted)}.faq details p+ul{margin-top:-6px}
.meta{display:flex;flex-wrap:wrap;gap:8px;list-style:none;margin:-12px 0 30px;padding:0}.meta li{margin:0;display:inline-flex;align-items:baseline;gap:9px;padding:8px 14px;border:1px solid var(--line);border-radius:12px;background:var(--glass);font-size:14.5px;line-height:1.4}.meta b{font:700 10.5px var(--sans);letter-spacing:.12em;text-transform:uppercase;color:var(--muted)}
ol.steps .tx b{display:block;font:700 17px/1.4 var(--sans);letter-spacing:-.005em}ol.steps .tx span{display:block;margin-top:3px;color:var(--muted);font-size:15.5px;line-height:1.55}ol.steps input:checked~.tx b,ol.steps input:checked~.tx span{color:var(--muted)}
.goals{list-style:none;margin:0 0 8px;padding:0;display:grid;grid-template-columns:repeat(auto-fill,minmax(220px,1fr));gap:12px}.goals li{margin:0}.goals a{position:relative;display:block;height:100%;padding:18px 18px 16px;border:1px solid var(--line);border-radius:var(--r);background:var(--raise);color:inherit;text-decoration:none;transition:border-color .15s,transform .15s,box-shadow .15s}.goals a:hover{border-color:var(--accent);transform:translateY(-2px);box-shadow:var(--shadow)}
.goals .ico{display:grid;place-items:center;width:42px;height:42px;border-radius:12px;background:var(--soft);font-size:20px;margin-bottom:12px}.goals b{display:block;font:700 16px/1.3 var(--display);margin-bottom:4px}.goals .t{display:block;color:var(--muted);font-size:14.5px;line-height:1.5}.goals .tm{position:absolute;top:16px;right:16px;font:700 11px var(--sans);letter-spacing:.06em;color:var(--muted);padding:4px 9px;border-radius:999px;border:1px solid var(--line)}
.rail{display:none}.pnav{display:grid;grid-template-columns:1fr 1fr;gap:12px}.card.pn{display:block;text-decoration:none;color:inherit;padding:18px 20px}.card.pn:hover{border-color:var(--accent);transform:translateY(-2px);box-shadow:var(--shadow)}.kick2{display:block;font:700 11px var(--sans);letter-spacing:.12em;text-transform:uppercase;color:var(--accent2);margin-bottom:8px}
@media (min-width:1000px){.layout.rail-on{display:grid;grid-template-columns:minmax(0,1fr) 236px;gap:64px;align-items:start}.layout.rail-on nav.jump{display:none}.rail{display:block}.rail .in{position:sticky;top:84px}.rail .kick{margin:0 0 10px}.rail a.r{display:block;padding:7px 14px;margin-left:-1px;border-left:2px solid var(--line);color:var(--muted);text-decoration:none;font:600 14px var(--sans)}.rail a.r:hover{color:var(--text);border-left-color:var(--accent)}
.rail .tryc{margin-top:26px;padding:18px;border:1px solid var(--line);border-radius:var(--r);background:var(--raise)}.rail .tryc b{display:block;font:700 15px var(--display);margin-bottom:6px}.rail .tryc span{display:block;color:var(--muted);font-size:14px;line-height:1.5;margin-bottom:14px}.rail .tryc .cta{width:100%;justify-content:center;padding:11px 18px;font-size:14px}}
@media (max-width:640px){.pnav{grid-template-columns:1fr}.goals{grid-template-columns:1fr 1fr}.goals a{padding:14px}.goals .tm{position:static;display:inline-block;margin-top:8px}.meta li{width:100%}}
@media (max-width:420px){a.open .lg{display:none}}
@media (max-width:640px){body{font-size:16px}.menu nav.pages{grid-template-columns:1fr 1fr}.menu nav.pages .top1{flex-wrap:wrap}a.open{padding:9px 14px}.who{gap:14px}.who img{width:84px;height:84px}h1{max-width:none}.cards,.cards.tiles{grid-template-columns:1fr}.cta,.cta2{width:100%;justify-content:center}nav.jump{top:55px}section.block{margin-bottom:48px}.end{padding:22px}}
@media (prefers-reduced-motion:reduce){*{transition:none!important}html{scroll-behavior:auto}}`;

/** visible text: like esc, but the brand name never breaks at its hyphen ("the-" / "daily.studio") */
const nb = t => esc(t).replace(/the-daily\.studio/g, '<span class="nb">the-daily.studio</span>');
const li = t => `<li>${nb(t)}</li>`;
const card = (ico, t, d) => `<div class="card"><span class="ico" aria-hidden="true">${esc(ico)}</span><b>${nb(t)}</b><span class="t">${nb(d)}</span></div>`;
const firstLine = p => p.blurb || p.description.split('. ')[0].replace(/\.$/, '') + '.';
const topicCards = (list, pre, cls = '') => `<ul class="cards ${cls}">${list.map(p => `<li><a class="card" href="${pre}${p.slug}/"><span class="ico" aria-hidden="true">${esc(p.ico)}</span><b>${nb(p.h1)}</b><span class="t">${nb(firstLine(p))}</span>${cls === 'tiles' ? '' : '<span class="go">Open →</span>'}</a></li>`).join('')}</ul>`;
/** a section that is not the steps */
function section(s, p) {
  let o = `<section class="block"><h2>${esc(s.h)}</h2>`;
  if (s.topics) o += `<h3 class="grp">Start with a goal</h3><ul class="goals">${GOALS.map(([i, t, d, sl, m]) => `<li><a href="${sl}/"><span class="ico" aria-hidden="true">${i}</span><b>${esc(t)}</b><span class="t">${esc(d)}</span><span class="tm">${esc(m)}</span></a></li>`).join('')}</ul><h3 class="grp">More guides</h3>` + topicCards(FLOW.filter(sl => !GOALS.some(g => g[3] === sl)).map(sl => PAGES.find(x => x.slug === sl)), '', 'tiles');
  if (s.p) o += s.p.map(t => `<p>${nb(t)}</p>`).join('');
  if (s.ul) o += `<ul>${s.ul.map(li).join('')}</ul>`;
  if (s.ol) o += `<ol class="num">${s.ol.map(li).join('')}</ol>`;
  if (s.links) o += `<p class="links">${s.links.map(([t, h]) => `<a class="cta2" href="${esc(h)}" rel="${/^https?:/.test(h) ? 'me noopener' : ''}">${esc(t)}</a>`).join(' ')}</p>`;
  return o + '</section>';
}
/** the sections after the steps, as one tidy list of closed rows: the page reads as steps, tools, limits, questions; the detail is one tap away */
const more = rest => !rest.length ? '' : `<section class="block faq" id="more"><p class="kick">Detail</p><h2>More about this</h2>${rest.map(x => `<details><summary>${esc(x.h)}</summary>${[].concat(x.p || []).map(t => `<p>${nb(t)}</p>`).join('')}${x.ul ? `<ul>${x.ul.map(li).join('')}</ul>` : ''}${x.ol ? `<ol class="num">${x.ol.map(li).join('')}</ol>` : ''}</details>`).join('')}</section>`;
/** a step reads as an instruction (bold) and its detail (quiet) */
const stepText = t => { const m = /^(.{10,}?[.!?])\s+(.+)$/s.exec(t); return m ? `<b>${nb(m[1])}</b><span>${nb(m[2])}</span>` : `<b>${nb(t)}</b>`; };
/** the steps: a card each, with a box to tick it off as you go (no script: a checkbox) */
function steps(s, p, depth) {
  return `<section class="block" id="steps"><p class="kick">Steps</p><h2>${esc(s.h)}</h2><ol class="steps">${s.ol.map((t, i) => `<li><label><input type="checkbox"><span class="n" aria-hidden="true">${i + 1}</span><span class="tx">${stepText(t)}</span></label></li>`).join('')}</ol><p class="hint">Tick each step as you go.</p>${p.try ? `<p class="try"><a class="cta" href="${depth}?try=${esc(p.try)}">Try these steps in the studio →</a></p>` : ''}</section>`;
}
/** the foot of a guide: where to go next, and back */
function nextUp(p) {
  const i = FLOW.indexOf(p.slug); if (i < 0) return '';
  const prev = i ? byRef(FLOW[i - 1]) : null, next = FLOW[i + 1] ? byRef(FLOW[i + 1]) : null, at = x => (x ? '../' + x.slug + '/' : '../');
  const one = (k, x, href) => `<a class="card pn" href="${href}"><span class="kick2">${k}</span><b>${nb(x.h1)}</b><span class="t">${nb(firstLine(x))}</span></a>`;
  return `<section class="block"><div class="pnav">${prev ? one('Before', prev, at(prev)) : '<a class="card pn" href="../"><span class="kick2">Before</span><b>All guides</b><span class="t">Every tool, grouped by what you want to do.</span></a>'}${next ? one('Next up', next, at(next)) : '<a class="card pn" href="../"><span class="kick2">Next up</span><b>All guides</b><span class="t">Pick another goal.</span></a>'}</div></section>`;
}
/** one complete static page (no script, its own strict policy) */
export function renderPage(p, { version, modified }) {
  const url = pageUrl(p), mark = markSvg({ hex: 'currentColor', ink: 'currentColor', bars: false, k: 1.5 }), depth = p.slug === 'guide' ? '../' : '../../';
  const lnk = (h, t) => `<a href="${depth}${h}"${(h === 'guide/' && p.slug === 'guide') || h.includes('/' + p.slug + '/') ? ' aria-current="page"' : ''}>${esc(t)}</a>`;
  const nav = `<div class="grp top1">${lnk('guide/', 'All guides')}${lnk('guide/getting-started/', 'Getting started')}${lnk('guide/about/', 'About')}</div>` + GROUPS.slice(1).map(([g, slugs]) => `<div class="grp"><p>${esc(g)}</p>${slugs.map(sl => lnk('guide/' + sl + '/', LABEL[sl])).join('')}</div>`).join('');
  const related = (p.related || []).map(r => byRef(r)).filter(Boolean);
  const imgTag = p.img ? `<figure><div class="frame"><div class="dots" aria-hidden="true"><i></i><i></i><i></i></div><img src="${depth}guide/img/${esc(p.img.src)}" width="${p.img.w}" height="${p.img.h}" alt="${esc(p.img.alt)}" fetchpriority="high" decoding="async"></div><figcaption>${esc(p.img.alt.split(':')[0])}.</figcaption></figure>` : '';
  const stepIdx = p.sections.findIndex(x => x.ol), stepSec = stepIdx >= 0 ? p.sections[stepIdx] : null, rest = p.sections.filter((x, i) => i !== stepIdx);
  const glance = p.glance && !p.glanceOff ? `<section class="block" id="highlights"><p class="kick">${p.glanceKick || 'Highlights'}</p><h2>${esc(p.glanceTitle || 'What you can do')}</h2><ul class="cards">${p.glance.map(g => `<li>${card(...g)}</li>`).join('')}</ul></section>` : '';
  const jump = [stepSec ? ['steps', 'Steps'] : null, p.glance && !p.glanceOff && !p.glanceLast ? ['highlights', p.glanceTitle ? p.glanceTitle : 'Highlights'] : null, p.glance && !p.glanceOff && p.glanceLast ? ['highlights', p.glanceTitle || 'Highlights'] : null, rest.length && !p.about && p.slug !== 'guide' && !p.unlisted ? ['more', 'More detail'] : null, p.limits ? ['good', 'Good to know'] : null, p.faq ? ['questions', 'Questions'] : null].filter(Boolean);
  const jumpNav = jump.length > 2 ? `<nav class="jump" aria-label="On this page">${jump.map(([id, t]) => `<a href="#${id}">${esc(t)}</a>`).join('')}</nav>` : '';
  const second = p.try ? `<a class="cta2" href="${depth}?try=${esc(p.try)}">Try it: a guided session</a>` : (p.slug === 'guide' ? `<a class="cta2" href="getting-started/">New here? Start here</a>` : '');
  return `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src 'unsafe-inline'; img-src 'self'; font-src 'self'; base-uri 'none'; form-action 'none'">
<title>${esc(p.fullTitle || p.title + ' · ' + SITE.name)}</title><meta name="description" content="${esc(p.description)}"><link rel="canonical" href="${url}"><link rel="alternate" type="text/markdown" href="${url}index.md"><meta name="robots" content="index,follow,max-image-preview:large">
<meta property="og:type" content="${p.about ? 'profile' : 'article'}"><meta property="og:site_name" content="${SITE.name}"><meta property="og:locale" content="en_US"><meta property="og:url" content="${url}"><meta property="og:title" content="${esc(p.title)}"><meta property="og:description" content="${esc(p.description)}"><meta property="og:image" content="${p.about ? PERSON.photoUrl : p.img ? SITE.origin + '/guide/img/' + p.img.src : SITE.card}">${p.about ? `<meta property="og:image:width" content="448"><meta property="og:image:height" content="448"><meta property="og:image:alt" content="Tehau, musician, software engineer and independent creator"><meta property="profile:first_name" content="Tehau"><meta property="profile:username" content="TehauD">` : ''}<meta name="author" content="${SITE.author}"><link rel="author" href="${SITE.authorUrl}">
<meta name="twitter:card" content="${p.about ? 'summary' : 'summary_large_image'}"><meta name="twitter:title" content="${esc(p.title)}"><meta name="twitter:description" content="${esc(p.description)}"><meta name="twitter:image" content="${p.about ? PERSON.photoUrl : p.img ? SITE.origin + '/guide/img/' + p.img.src : SITE.card}">
<link rel="icon" href="${depth}icons/favicon.svg" type="image/svg+xml"><link rel="apple-touch-icon" href="${depth}icons/apple-touch-icon.png">
<link rel="preload" href="${depth}fonts/inter-latin-wght.woff2" as="font" type="font/woff2" crossorigin><link rel="preload" href="${depth}fonts/montserrat-latin-wght.woff2" as="font" type="font/woff2" crossorigin>
<script type="application/ld+json">${pageJsonLd(p, modified)}</script>
<style>${CSS(depth)}</style></head><body>
<header class="top"><div class="bar"><a class="brand" href="${depth}" aria-label="${SITE.name}: open the studio">${mark}<span>the-daily<span class="tld">.studio</span></span></a><details class="menu"><summary>Guide menu</summary><nav class="pages" aria-label="Guide topics">${nav}</nav></details><a class="open" href="${depth}">Open<span class="lg">&nbsp;the studio</span></a></div></header>
<main class="wrap">
<nav class="crumbs" aria-label="Breadcrumb"><a href="${depth}">${SITE.name}</a> › ${p.slug === 'guide' ? 'Guide' : `<a href="${depth}guide/">Guide</a> › ${esc(p.eyebrow || p.h1)}`}</nav>
${p.photo ? `<div class="who"><img src="${depth}${PERSON.photo}" width="448" height="448" alt="Tehau, musician, software engineer and independent creator" fetchpriority="high" decoding="async"><div><p class="eyebrow">${esc(p.eyebrow || 'About')}</p><h1>${esc(p.h1)}</h1><p class="sub">${esc(p.subtitle)}</p><p class="tag">${esc(PERSON.slogan)}</p></div></div>` : `<p class="eyebrow">${esc(p.eyebrow || 'Guide')}</p>
<h1>${nb(p.h1)}</h1>`}
<p class="lead">${nb(p.lead)}</p>
<div class="ctas"><a class="cta" href="${depth}">Open the studio, free</a>${second}${p.slug === 'guide' || p.about ? '' : `<a class="cta3" href="${depth}guide/">All guides</a>`}</div>
${META[p.slug] ? `<ul class="meta"><li><b>About</b>${esc(META[p.slug][0])}</li><li><b>You need</b>${esc(META[p.slug][1])}</li><li><b>You end with</b>${esc(META[p.slug][2])}</li></ul>` : ''}
${imgTag}
<div class="layout${jump.length > 2 ? ' rail-on' : ''}"><div class="col">
${jumpNav}
${stepSec ? steps(stepSec, p, depth) : ''}
${p.glance && !p.glanceLast ? glance : ''}
${p.about || p.slug === 'guide' || p.unlisted ? rest.map(x => section(x, p)).join('\n') : more(rest)}
${p.glance && p.glanceLast ? glance : ''}
${p.limits ? `<aside class="good" id="good" aria-labelledby="good-${p.slug}"><h2 id="good-${p.slug}">Good to know</h2><ul>${p.limits.map(li).join('')}</ul></aside>` : ''}
${p.faq ? `<section class="block faq" id="questions"><p class="kick">Questions</p><h2>Quick answers</h2>${p.faq.map(([q, a], i) => `<details${i ? '' : ' open'}><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('')}</section>` : ''}
${nextUp(p)}
</div>${jump.length > 2 ? `<aside class="rail" aria-label="On this page"><div class="in"><p class="kick">On this page</p>${jump.map(([id, t]) => `<a class="r" href="#${id}">${esc(t)}</a>`).join('')}${p.try ? `<div class="tryc"><b>Learn it by doing</b><span>A short guided session walks you through it in the studio.</span><a class="cta" href="${depth}?try=${esc(p.try)}">Try it</a></div>` : ''}</div></aside>` : ''}
</div>
<div class="end"><p>Free, private, in your browser. Nothing to install.</p><a class="cta" href="${depth}">Open the studio</a></div>
</main>
<footer><div class="wrap">${SITE.name} v${esc(version)} · free and open source (MIT) · no account, no tracking, your audio stays on your device unless you send it · <a href="${depth}legal/">Licences, notices and privacy</a> · <a href="${SITE.repo}" rel="noopener noreferrer">Source on GitHub</a> · by <a href="${SITE.authorUrl}" rel="author">${esc(SITE.author)}</a></div></footer>
</body></html>
`;
}

/** sitemap.xml: the app, the guide and the pages under it, the journal; lastmod from the newest CHANGELOG entry */
export function sitemap(modified) {
  const urls = [[SITE.origin + '/', '1.0'], ...PAGES.map(p => [pageUrl(p), p.slug === 'guide' || p.about ? '0.8' : '0.7'])];
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map(([u, pr]) => `  <url><loc>${u}</loc><lastmod>${modified}</lastmod><priority>${pr}</priority></url>`).join('\n')}\n</urlset>\n`;
}
/** the links under the first page's buttons (also in <noscript>), so every guide is one crawlable link away from the app */
export function guideLinks(prefix = '') {
  return NAV.filter(([h]) => h !== 'guide/about/').map(([h, t]) => `<a href="${prefix}${h}">${esc(t)}</a>`).join(' · ');      /* the first page has its own line for the story */
}

/** /llms.txt (llmstxt.org): what the studio is and where its agent tools are, for AI assistants. The tool list comes from docs/AGENT_API.md, so it cannot drift. */
export function llmsTxt(version, agentApiMd) {
  const sec = (agentApiMd.split(/^## The tools/m)[1] || '').split(/^## /m)[0];      /* only the tools table: the renamed-tools table has the same shape */
  const tools = [...sec.matchAll(/^\| `([a-z_]+)` \| ([^|]+) \| ([^|]+) \|$/gm)].map(m => `- ${m[1]} (${m[2].trim()}; required: ${m[3].trim()})`);
  const pages = PAGES.filter(p => !p.unlisted && p.slug !== 'guide').map(p => `- [${p.h1}](${pageUrl(p)}): ${firstLine(p)}`);
  return `# ${SITE.name}

> ${SITE.description} Version ${version}. An AI assistant in the person's browser can use the studio through tools (WebMCP, or window.dailyStudio from a script). Nothing is sent to a server.

## Who made it

- [Tehau](${PERSON.url}): Tehau DeBarthe, a musician, software engineer and independent creator ("Make things that matter."). GitHub ${SITE.profiles[0]}, LinkedIn ${SITE.profiles[1]}, Instagram ${SITE.profiles[2]}, journal ${SITE.profiles[3]}

## For AI assistants

- [For AI assistants](${SITE.origin}/guide/for-ai-assistants/): what the tools do, what they never touch, and good first calls
- [Agent API reference](${SITE.repo}/blob/main/docs/AGENT_API.md): every tool, its inputs and its errors
- [Tool contract](${SITE.repo}/blob/main/test/agent-contract.json): the tools and required inputs the tests hold the studio to

Markdown: any page of this site as Markdown (send Accept: text/markdown, or add index.md to its address), and the whole guide in one file at ${SITE.origin}/llms-full.txt.\n\nHow to call: in the page, navigator.modelContext lists the tools (WebMCP); or window.dailyStudio.tools(), window.dailyStudio.call(name, input) and window.dailyStudio.describe(). Start with describe(), then get_studio_state.
The tools never reach the microphone, the camera, recording, deleting songs or Settings. Sound starts only after the person has clicked the page once.

## Tools

${tools.join('\n')}

## Guide

- [How it works](${SITE.origin}/guide/): what the studio does, what it needs and its limits
${pages.join('\n')}

## Optional

- [Source](${SITE.repo}): MIT licence
- [Privacy](${SITE.origin}/legal/): no account, no tracking; audio stays on the device
`;
}

/** /.well-known/api-catalog (RFC 9727, a linkset): the one API the studio has, the agent tools that run in the page (WebMCP and window.dailyStudio).
    There is no server API to list, so this entry says where the tools live and links their description (/agent-tools.json) and their documentation.
    The Worker's own routes (sign-in, sharing, Drops) belong to the app and are not offered as an API. */
export function apiCatalog() {
  return JSON.stringify({ linkset: [{
    anchor: SITE.origin + '/',
    'service-desc': [{ href: SITE.origin + '/agent-tools.json', type: 'application/json', title: 'The studio\u2019s agent tools and the inputs each requires' }],
    'service-doc': [{ href: SITE.origin + '/guide/for-ai-assistants/', type: 'text/html', title: 'Use the-daily.studio with an AI assistant' }, { href: SITE.repo + '/blob/main/docs/AGENT_API.md', type: 'text/markdown', title: 'Agent API reference' }]
  }] }, null, 2) + '\n';
}
/** /agent-tools.json: the published tools and their required inputs (the same file the tests hold the studio to), with a plain statement of where they run */
export function agentToolsJson(contract) {
  return JSON.stringify({ about: 'The agent tools the studio publishes in the page (WebMCP: navigator.modelContext, and window.dailyStudio) and the inputs each requires. They run in the visitor\u2019s browser: there is no server endpoint to call. Reference: ' + SITE.repo + '/blob/main/docs/AGENT_API.md', api: contract.api, tools: contract.tools }, null, 2) + '\n';
}
