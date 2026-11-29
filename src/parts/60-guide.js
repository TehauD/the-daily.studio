/* ============================================================
   Part 60 · Guide: goals, guided sessions, first-open hints, plain words, and the Show preflight.
   The first page asks what you want to DO (never how good you are). Each goal starts a short session: a small card that
   names one step at a time, points at the control, and ticks the step off when you really do it (the app watches its own
   state; nothing is faked). Finishing sessions is what adds tools to the tab strip. Tabs explain themselves the first time
   they open, once. Nothing here sends anything anywhere; progress is kept in this browser (CFG.guide).
   ============================================================ */
const GD = { id: null, i: 0, el: null, timer: 0, min: false, seen: {}, base: null, pf: {}, hintEl: null, pulse: null, done: false };
function gdc() { const g = CFG.guide || (CFG.guide = {}); g.done = g.done || {}; g.hints = g.hints || {}; g.prog = g.prog || {}; return g; }

/* ---------- the Show preflight: what a technician checks before doors, each ticked by the app when it sees it done ---------- */
const GD_PF = [
  ['look', 'Pick a look for the scene', 'Looks tab: choose one of the six, or one of your saved looks.', () => GD.pf.look, () => shOpen('scene', 'looks'), '#shc .shc-tab[data-t="looks"]'],
  ['rig', 'Check the rig against the room', 'Rig tab: how many lights, where they stand, haze, lasers on or off.', () => GD.pf.rig, () => shOpen('scene', 'rig'), '#shc .shc-tab[data-t="rig"]'],
  ['out', 'Open the output', 'Output tab: Full screen, or the pop-out window for the projector or LED wall.', () => GD.pf.out, () => shOpen('scene', 'out'), '#shc .shc-tab[data-t="out"]'],
  ['test', 'Run a test pattern', 'Bars or grid lines up the projector and shows the colours as they really are. Turn it off when done.', () => GD.pf.test, () => shOpen('scene', 'out'), '#shc .shc-seg'],
  ['master', 'Set the master level for the room', 'Output tab: drag Master level. It dims the whole picture, like a house dimmer.', () => GD.pf.master, () => shOpen('scene', 'out'), '#shc .sg-sl'],
  ['bo', 'Try the blackout', 'Press 0 or the Blackout button, then press it again to bring the picture back. Know where it is before you need it.', () => GD.pf.bo, () => shOpen('scene', 'out'), '#shBo'],
  ['run', 'Play the song once and watch the flash meter', 'Press Play with Show setup open. The meter shows flashes per second; it stays under three.', () => GD.pf.run, () => shOpen('scene', 'out'), '#sgdPlay']
];
function gdSniff() {
  try {
    const O = (CFG.show && CFG.show.out) || {}, pf = GD.pf;
    if (typeof SG !== 'undefined' && SG) { if (SG.test) pf.test = 1; if (SG.boOn) pf.bo = 1; }
    if (GD.mBase === undefined) GD.mBase = O.master; else if (O.master !== GD.mBase) pf.master = 1;
    const visible = typeof SHC !== 'undefined' && SHC.root && SHC.root.isConnected && SHC.root.offsetParent;
    if (visible) { if (SHC.tab === 'rig') pf.rig = 1; if (T.playing) pf.run = 1; }
    if (document.body.classList.contains('perform-on')) GD.seen.perf = 1; if (typeof CO !== 'undefined' && CO.run) GD.seen.coach = 1;      /* 2.67: ★ Showtime was opened; the coach listened */
    if (T.playing) GD.seen.played = 1; if (T.playing && AN.rms > -55) GD.seen.heard = 1; if (T.rec && !T.playing) GD.seen.armed = 1; if (typeof STP !== 'undefined' && STP.playing) GD.seen.splay = 1;
  } catch (e) { }
}
function gdPfRender() {
  const box = document.getElementById('gdPf'); if (!box || !box.isConnected) return;
  const n = GD_PF.filter(x => x[3]()).length; box.dataset.n = n;
  box.querySelector('.gd-pf-h b').textContent = n + ' of ' + GD_PF.length + ' checked';
  box.querySelectorAll('li').forEach((li, i) => { const ok = !!GD_PF[i][3](); li.classList.toggle('ok', ok); li.querySelector('.gd-tick').textContent = ok ? '✓' : String(i + 1); });
}
/** the checklist as it appears in the Output tab (and the Show session reuses the same items) */
function gdPfBlock() {
  const ul = h('ol', { class: 'gd-pf-list' }, GD_PF.map(([id, t, d, ok, go]) => h('li', { 'data-id': id, class: ok() ? 'ok' : '' }, h('span', { class: 'gd-tick', 'aria-hidden': 'true' }, ok() ? '✓' : String(GD_PF.findIndex(x => x[0] === id) + 1)), h('div', {}, h('b', {}, t), h('span', {}, d)),
    h('button', { class: 'btn sm', title: 'Take me to it', onclick: () => { try { go(); } catch (e) { } } }, 'Go'))));
  const box = h('div', { class: 'gd-pf', id: 'gdPf' }, h('div', { class: 'gd-pf-h' }, h('b', {}, ''), h('span', { class: 'grow' }), h('button', { class: 'btn sm', title: 'Clear the ticks and start the checks again for the next room', onclick: () => { GD.pf = {}; GD.mBase = undefined; gdPfRender(); } }, 'Start over')), ul,
    h('p', { class: 'tiny muted' }, 'The app ticks each line when it sees you do it. This list is for the room you are in; it is not saved.'));
  setTimeout(gdPfRender, 0); return box;
}
bus.on('preset', () => { GD.seen.tone = 1; });
setInterval(() => { gdSniff(); gdPfRender(); }, 500);

/* ---------- the sessions ---------- */
const GD_SESSIONS = {
  play: {
    name: 'Play with a band', mins: 3, icon: '🎸', blurb: 'Plug in, pick a tone and play along with a drummer and bassist.',
    outro: 'That is the heart of the Studio workspace: your guitar, a tone, and a band following you. Load a song in Backing track to play along with a real recording.', next: 'write',
    steps: [
      { id: 'input', short: 'Connect your input', text: () => (isDesk() ? 'Press Connect (in the panel on the left, or Audio at the top right)' : 'Tap the round Audio button at the top') + ' and allow the microphone when asked. Use headphones so the speakers do not feed back into it.', target: () => { const c = document.querySelector('#left .btn.primary'); return c && c.getClientRects().length ? c : UI.aud; }, go: () => { if (!document.querySelector('#left .btn.primary')) { try { audioOpen(); } catch (e) { } } }, done: () => !!(E && E.hasInput && E.ctx && E.ctx.state === 'running') },
      { id: 'tone', short: 'Pick a tone', text: 'Choose a tone from the list on the left: a clean, a crunch, a lead. Strum and listen; try another if you like.', target: '#left .pitem', go: () => { try { sideShow('tones'); } catch (e) { } }, setup: () => { GD.seen.tone = 0; }, done: () => !!GD.seen.tone },
      { id: 'band', short: 'Start the band', text: 'Press ▶ (or Space). A drummer, bassist and rhythm guitarist play the chords of the song. D, B and G turn each one on or off.', target: () => UI.play, setup: () => { GD.seen.played = 0; }, done: () => !!GD.seen.played },
      { id: 'along', short: 'Play along', text: 'Play along with the band. The meter on the right moves when the app hears you. When you are done, press ■ Stop.', target: '#right', setup: () => { GD.seen.heard = 0; }, done: () => !!GD.seen.heard && !T.playing }
    ]
  },
  write: {
    name: 'Write down what you play', mins: 3, icon: '✎', blurb: 'Press Capture, play a riff or a chord, and watch it appear as tab.',
    outro: 'Your playing is in the tab and on the fretboard. Click any cell to fix a number, or click the neck to place a note. Words lets you write lyrics under it.', next: 'loop',
    steps: [
      { id: 'input', short: 'Connect your input', text: () => (isDesk() ? 'Press Connect (in the panel on the left, or Audio at the top right)' : 'Tap the round Audio button at the top') + ' and allow the microphone when asked. Use headphones so the speakers do not feed back into it.', target: () => { const c = document.querySelector('#left .btn.primary'); return c && c.getClientRects().length ? c : UI.aud; }, go: () => { if (!document.querySelector('#left .btn.primary')) { try { audioOpen(); } catch (e) { } } }, done: () => !!(E && E.hasInput && E.ctx && E.ctx.state === 'running') },
      { id: 'open', short: 'Open Write', text: 'Open the Write tab. It is one page for the tab, the words and a fretboard, so you do not have to go between tabs.', target: '#dock .tab[data-id="tab"]', go: () => dockGo('tab'), done: () => DOCK.cur === 'tab' },
      { id: 'cap', short: 'Press Capture', text: 'Press ● Capture. The metronome counts you in, then the app listens and writes what you play into the bar that is playing.', target: '#wrCap', done: () => !!CAP.on },
      { id: 'play', short: 'Play a note or a chord', text: 'Play a single note, a riff or a chord. Let each one ring for a moment. It lands on the nearest beat in the tab and lights up on the fretboard.', target: '#wrSay', done: () => CX.writes > 0 },
      { id: 'stop', short: 'Stop capturing', text: 'Press ■ Stop capture. Undo takes the whole capture back in one go if you do not like it.', target: '#wrCap', done: () => !CAP.on && CX.writes > 0 },
      { id: 'words', short: 'Try Words', text: 'Switch the page with Tab, Words or Both, depending on how you write. Pick Words to write lyrics, or leave it on Both.', target: '.wr-mode', setup: () => { GD.base = WR.mode; }, done: () => WR.mode !== GD.base }
    ]
  },
  hum: {
    name: 'Turn a hum into a song', mins: 2, icon: '🎤', blurb: 'Hum or sing a few seconds. A whole band plays it back.',
    outro: 'You made a song from a sound. It is saved in My songs. Next, try recording real guitar over it.', next: 'record',
    steps: [
      { id: 'start', short: 'Start listening', text: 'Press ● Sing or hum an idea. Your browser will ask to use the microphone; say yes. It only listens while you are recording.', target: '#humGo2', go: () => { if (!document.getElementById('humbar')) { try { humCanvasFirst(); } catch (e) { } } }, done: () => !!(HUM.rec || HUM.pcm || HUM.r) },
      { id: 'hum', short: 'Hum 10–30 seconds', text: 'Hum or sing any tune for 10 to 30 seconds, then press ■ Stop. It does not have to be good; the app listens for the notes.', target: '#humStop', done: () => !!(HUM.pcm || HUM.r) },
      { id: 'play', short: 'Hear the band', text: 'Your song is ready. Press ▶ Play my song. The chords and the band were built from your tune.', target: '#humPlay', done: () => !!GD.seen.played },
      { id: 'change', short: 'Change the feel', text: 'Make it yours: pick another Style, change the tempo, or press 🎲 Try different chords. It rebuilds right away.', target: '.hum-chips', setup: () => { GD.base = HUM.o ? [HUM.o.style, HUM.o.seed, HUM.o.bpm, HUM.o.key, HUM.o.minor, HUM.o.form].join() : ''; }, done: () => !!(HUM.o && GD.base != null && [HUM.o.style, HUM.o.seed, HUM.o.bpm, HUM.o.key, HUM.o.minor, HUM.o.form].join() !== GD.base) },
      { id: 'keep', short: 'Keep it', text: 'Press Done to keep it. Add lyrics or open it in the studio whenever you like.', target: '.hum-acts .btn.primary', done: () => !!HUM.r && !document.getElementById('humbar') }
    ]
  },
  record: {
    name: 'Record guitar and voice', mins: 3, icon: '⏺', blurb: 'Plug in or use your mic, record one take, hear it back.',
    outro: 'That is a recorded take, saved on this device. Next, loop it and play a second part on top.', next: 'loop',
    steps: [
      { id: 'input', short: 'Connect your input', text: () => (isDesk() ? 'Press Connect (in the panel on the left, or Audio at the top right)' : 'Tap the round Audio button at the top') + ' and allow the microphone when asked. Then choose your guitar interface or microphone. Use headphones so the speakers do not feed back into it.', target: () => { const c = document.querySelector('#left .btn.primary'); return c && c.getClientRects().length ? c : UI.aud; }, go: () => { if (!document.querySelector('#left .btn.primary')) { try { audioOpen(); } catch (e) { } } }, done: () => !!(E && E.hasInput && E.ctx && E.ctx.state === 'running') },
      { id: 'arm', short: 'Arm recording', text: 'Press ● in the transport (or the R key) to arm a take. The count-in clicks before it starts.', target: () => UI.rec, done: () => !!(T.rec || REC || GD.seen.armed || TAKES.length) },
      { id: 'rec', short: 'Play something', text: 'After the count-in, play or sing. One press of R makes one take; it keeps going until you stop it.', target: () => UI.rec, done: () => !!(REC || TAKES.length) },
      { id: 'stop', short: 'Stop', text: 'Press ■ Stop (or R again) to end the take.', target: () => UI.stop, done: () => !REC && TAKES.length > 0 },
      { id: 'hear', short: 'Hear it back', text: 'Press Space to hear what you played. Takes appear as clips in the Guitar and Vocal lanes; click one to move or trim it.', target: () => UI.play, setup: () => { GD.seen.played = 0; }, done: () => !!GD.seen.played }
    ]
  },
  loop: {
    name: 'Record, loop and layer', mins: 4, icon: '⟲', blurb: 'Record chords, hear them loop, then play a lead on top, like a looper pedal.',
    outro: 'That is the looper workflow: every layer is its own track you can move, mute, solo and export. Try Add a layer for a third part.', next: 'split',
    steps: [
      { id: 'input', short: 'Connect your input', text: () => (isDesk() ? 'Press Connect (in the panel on the left, or Audio at the top right)' : 'Tap the round Audio button at the top') + ' and allow the microphone when asked. Use headphones so the speakers do not feed back into it.', target: () => { const c = document.querySelector('#left .btn.primary'); return c && c.getClientRects().length ? c : UI.aud; }, go: () => { if (!document.querySelector('#left .btn.primary')) { try { audioOpen(); } catch (e) { } } }, done: () => !!(E && E.hasInput && E.ctx && E.ctx.state === 'running') },
      { id: 'set', short: 'Set the loop', text: 'Press ⟲ Loop & layer, choose how long the loop is (4 bars is a good start) and press Start looping. A bar of clicks counts you in.', target: '#lpBtn, #lpGo', go: () => { if (!document.getElementById('lpDlg')) { try { looperOpen(); } catch (e) { } } }, done: () => !!LP.on },
      { id: 'chords', short: 'Play your chords', text: 'After the count-in, play your chords for one full pass of the loop. When it comes round, that pass is saved as Layer 1 and starts playing back.', target: '#lpState', done: () => lpLayers().length >= 1 },
      { id: 'lead', short: 'Play a lead on top', text: 'The chords now loop by themselves. Play a lead or a melody over them: this pass records Layer 2 while Layer 1 keeps playing.', target: '#lpState', done: () => lpLayers().length >= 2 },
      { id: 'keep', short: 'Just listen', text: 'Press Keep looping to stop recording at the end of this pass. The loop carries on so you can listen to both layers together.', target: '#lpKeep', done: () => !!(LP.on && !T.rec && T.playing && lpLayers().length >= 2) },
      { id: 'mix', short: 'Hear each layer', text: 'Mute or solo a layer with M and S on its lane to hear each part alone, then press ■ Stop. Add a layer lets you go again.', target: '#lpStop', done: () => !LP.on && TAKES.length >= LP.n0 + 2 && !T.playing }
    ]
  },
  split: {
    name: 'Learn a song', mins: 3, icon: '🎚', blurb: 'Split a song into drums, bass, vocals and guitar. Mute yours and play along.',
    outro: 'You can now practise any song with your part taken out. Loop a hard bar and slow it down in the same tab.', next: 'show',
    steps: [
      { id: 'open', short: 'Open Backing track', text: 'Open the Backing track tab (also called Stems).', target: '#dock .tab[data-id="stems"]', go: () => dockGo('stems'), done: () => DOCK.cur === 'stems' },
      { id: 'load', short: 'Load a song', text: 'Choose a song file from your computer, or drop one anywhere on the page. It is split on this device and never uploaded; expect about as long as the song lasts.', target: '#pane-stems .btn.primary', done: () => !!(STM.dur > 0 && !STM.busy) },
      { id: 'mute', short: 'Mute your part', text: 'Mute the part you play: press M on that strip, or use a preset such as No guitar. Everything else keeps playing.', target: '#pane-stems', done: () => STM.mix.some(m => m.m) },
      { id: 'play', short: 'Play along', text: 'Press ▶ and play along with the rest of the band.', target: () => SU.play, done: () => !!GD.seen.splay },
      { id: 'loop', short: 'Loop a hard bit', text: 'Tick Loop, then drag across the section you want to drill. It repeats until you stop it.', target: '#pane-stems', done: () => !!(STM.loop && STM.loop.on) }
    ]
  },
  show: {
    name: 'Set up a show', corner: 'bl', mins: 5, icon: '✦', blurb: 'A preflight for the room: look, rig, output, test pattern, blackout, rehearsal.',
    outro: 'Preflight done. The output is open, tested and you know where the blackout is. Save the look so it is there next time.', next: null,
    steps: GD_PF.map(([id, short, text, ok, go, target]) => ({ id, short, text: text, target, go, done: ok, pf: true }))
  }
};
/* 2.67: the journeys behind the ways in. Steps marked `only` show for those people (CFG.me); the text of a step can depend on who you are. */
const gdSteps = list => ({ get() { const m = meNow(), f = isDesk() ? 'desk' : 'phone'; return list.filter(s => (!s.only || s.only.includes(m)) && (!s.on || s.on === f)); }, enumerable: true });      /* `on`: 'desk' or 'phone' (2.68: the phone has its own steps, on its own screens) */
const gdPlayBtn = () => (isDesk() ? UI.play : document.querySelector('#mtrans .btn.play') || UI.play);
/** the phone's Words screen, on the whole song (where ★ Showtime and 🔗 Send are) */
const gdPhoneSong = () => { try { mGo('words'); const b = document.querySelector('.mw-mode [data-mode="song"], .mw-mode button:last-child'); if (b && !b.classList.contains('on')) b.click(); } catch (e) { } };
Object.defineProperty(GD_SESSIONS.song = {
  name: 'A song, start to finish', mins: 10, icon: '🎸', blurb: 'An idea, chords, words, a second part, a take, the stage, and out the door.',
  outro: 'That is a whole song: an idea, chords and words, a take, and a way to send it. It is in Songs, and ✓ Mark this version keeps it as it is now.', next: 'stage'
}, 'steps', gdSteps([
  { id: 'idea', on: 'desk', short: 'Start with an idea', text: () => ({ sing: 'Press ● Sing or hum an idea, hum or sing for 10 to 30 seconds, then ■ Stop and Done. A band plays it back with chords.', guitar: 'Connect your guitar (Audio, top right), press ● Capture above the tab and play a riff: it is written down as you play. Or press 🥁 Beats for chords and a band to play over.' }[meNow()] || 'Press 🥁 Beats and tap one. It plays in your song’s key, and its chords become your song.'),
    target: () => document.querySelector(meNow() === 'sing' ? '#humGo2, #humStop, .hum-acts .btn.primary' : meNow() === 'guitar' ? '#wrCap' : '#gtBeats'),
    go: () => { const m = meNow(); if (m === 'sing') { if (!document.getElementById('humbar')) { try { humCanvasFirst(); } catch (e) { } } } else { gdInSongwriter(); if (m === 'guitar') dockGo('tab'); else { const b = document.getElementById('gtBeats'); if (b && !document.querySelector('.bt-pop')) b.click(); } } },
    done: () => !!PRJ.cur && gdHasIdea() && (meNow() !== 'sing' || !!HUM.r) && !document.getElementById('humbar') && !(typeof CAP !== 'undefined' && CAP.on) },      /* a singer: once the hum is kept (not the song that was on screen before it) */
  { id: 'hear', on: 'desk', short: 'Hear it', text: 'Press ▶ (or Space) and listen to it once through. The band plays your chords; Drums, Bass and Rhythm in the band strip switch each one.', target: () => UI.play, setup: () => { gdInSongwriter(); GD.seen.played = 0; }, done: () => !!GD.seen.played && !T.playing },
  { id: 'words', on: 'desk', short: 'Write a line', text: 'Write a line of words. Words (or Both) at the top of Write shows the lyrics box: type, and put a chord in [brackets] before the syllable it lands on. ✎ Rhymes helps.', target: '.wr-mode', go: () => { gdInSongwriter(); dockGo('tab'); try { if (WR.mode === 'tab') wrMode('both'); } catch (e) { } }, setup: () => gdInSongwriter(), done: () => S.sections.some(s => (s.lyrics || '').trim().length > 3) },
  { id: 'part', on: 'desk', short: 'Add a second part', text: 'A song needs somewhere to go. Press ＋ beside the section chips and add a Chorus (or a Verse): it is named and placed for you, and can copy the chords of another part.', target: '#wrSecAdd', go: () => { gdInSongwriter(); dockGo('tab'); }, setup: () => { GD.base = S.sections.length; }, done: () => S.sections.length > (GD.base || 0) },
  { id: 'take', on: 'desk', short: 'Record a take', text: () => 'Connect your microphone or guitar (Audio, top right) if you have not. Press ● Record at the top (or R), ' + (meNow() === 'sing' ? 'sing' : 'play or sing') + ' it once through after the count-in, then ■ Stop.', target: () => UI.rec, setup: () => { GD.base = TAKES.length; }, done: () => TAKES.length > (GD.base || 0) && !REC },
  { id: 'stage', on: 'desk', short: 'Take it to the stage', text: 'Press Into the Studio → at the end of the tools row. The same song, on a stage: visuals that move with it, and ★ Showtime to play it full screen.', target: '#gtNext', done: () => !!goalNow() && goalNow().id === 'performer' },
  { id: 'out', on: 'desk', short: 'Send it', text: 'Press ⇩ Export in the tools row. Audio, a one-file share page, the lyric sheet, or the whole song as a link: choose how it leaves.', target: '#gtExp', done: () => DOCK.cur === 'exp' || !!document.getElementById('slUrl') },
  /* on a phone: the same song, on the phone's own screens (Beats, Words, Sing, and the whole song) */
  { id: 'idea', on: 'phone', short: 'Start with an idea', text: () => (meNow() === 'sing' ? 'Tap ● Sing or hum an idea, hum or sing for 10 to 30 seconds, then ■ Stop and Done. A band plays it back with chords.' : 'Tap Beats at the bottom, then tap one. It plays, and its chords become your song.'),
    target: () => (meNow() === 'sing' ? document.querySelector('#humGo2, #humStop, .hum-acts .btn.primary') : [...document.querySelectorAll('.bt-card')].find(x => x.getClientRects().length) || null), go: () => { if (meNow() === 'sing') { if (!document.getElementById('humbar')) { try { humCanvasFirst(); } catch (e) { } } } else { try { mGo('beats'); } catch (e) { } } },
    done: () => !!PRJ.cur && gdHasIdea() && (meNow() !== 'sing' || !!HUM.r) && !document.getElementById('humbar') },
  { id: 'hear', on: 'phone', short: 'Hear it', text: 'Tap ▶ at the top and listen to it once through, then ■.', target: gdPlayBtn, setup: () => { GD.seen.played = 0; }, done: () => !!GD.seen.played && !T.playing },
  { id: 'words', on: 'phone', short: 'Write a line', text: 'Tap Words at the bottom and write a line. ♪ Chords puts a chord on a word with a tap; ✎ Rhymes helps.', target: '#mwText', go: () => { try { mGo('words'); } catch (e) { } }, done: () => S.sections.some(s => (s.lyrics || '').trim().length > 3) },
  { id: 'take', on: 'phone', short: 'Sing it', text: 'Tap Sing at the bottom. Connect the microphone (headphones keep the beat out of it), tap ●, sing it once through after the count-in, then stop.', target: () => document.querySelector('#msMic, #msRec'), go: () => { try { mGo('sing'); } catch (e) { } }, setup: () => { GD.base = TAKES.length; }, done: () => TAKES.length > (GD.base || 0) && !REC },
  { id: 'out', on: 'phone', short: 'Send it', text: 'Tap Words, then 📄 Song: the whole song as a sheet. 🔗 Send makes a link that carries the chords, the words and the beat (and your recordings, if you choose).', target: '#mwSend', go: gdPhoneSong, done: () => !!document.getElementById('slUrl') }
]));
Object.defineProperty(GD_SESSIONS.stage = {
  name: 'Play it live', mins: 5, icon: '🎤', blurb: 'A look, your sound, the band, ★ Showtime, and a video to post.',
  outro: 'That is the stage: a look, your sound, the song full screen and a video. Studio Replay saves it as MP4 or shares it; ⋯ More has the shape of the video, the stream window and the tip jar.', next: 'learn'
}, 'steps', gdSteps([
  { id: 'look', on: 'desk', short: 'Pick a look', text: 'Choose a look from the strip at the top of the Visuals: Sound, Harmony, Atmosphere or Performance. Each reads the song differently: try a few.', target: '#vzLooks', go: () => { dockGo('vis'); try { vzLooksOpen(true); } catch (e) { } }, setup: () => { GD.base = VZ.mode; }, done: () => VZ.mode !== GD.base },
  { id: 'tone', on: 'desk', short: 'Pick your sound', only: ['', 'guitar', 'new', 'tech'], text: 'Choose a tone from the list on the left: a clean, a crunch, a lead. With a guitar connected (Audio, top right) you hear it as you play.', target: '#left .pitem', go: () => { try { sideShow('tones'); } catch (e) { } }, setup: () => { GD.base = RIG.cur; }, done: () => RIG.cur !== GD.base },
  { id: 'band', on: 'desk', short: 'Start the band', text: 'Press ▶ (or Space). The band plays the song and the visuals move with it. Play or sing along, then ■ Stop.', target: () => UI.play, setup: () => { GD.seen.played = 0; }, done: () => !!GD.seen.played && !T.playing },
  { id: 'show', on: 'desk', short: 'Go full screen', text: () => 'Press ★ Showtime in the song bar' + (meNow() === 'sing' ? ': the words come up in time with their chords, to sing from.' : ': the chord, the next one and the words, full screen.') + ' Esc brings you back.', target: '#sbPerform', setup: () => { GD.seen.perf = 0; }, done: () => !!GD.seen.perf && !document.body.classList.contains('perform-on') },
  { id: 'video', on: 'desk', short: 'Record a video', text: 'Press ⏺ Record video, let it run for a few seconds, and press it again to stop. Studio Replay opens with your video, ready to save or share.', target: '#gtVideo', setup: () => { GD.base = KIT.last; }, done: () => !!KIT.last && KIT.last !== GD.base },
  { id: 'band', on: 'phone', short: 'Start the band', text: 'Tap ▶ at the top. The band plays the song; sing or play along, then ■.', target: gdPlayBtn, setup: () => { GD.seen.played = 0; }, done: () => !!GD.seen.played && !T.playing },
  { id: 'look', on: 'phone', short: 'Pick a look', text: 'This is the Visuals: choose a look from the strip under the picture. Each reads the song differently.', target: '#vzLooks', go: () => { try { mGo('see', 'vis'); vzLooksOpen(true); } catch (e) { } }, setup: () => { GD.base = VZ.mode; }, done: () => VZ.mode !== GD.base },
  { id: 'show', on: 'phone', short: 'Go full screen', text: 'Tap Words, then 📄 Song, then ★ Showtime: the words come up in time with their chords, to sing or play from. ✕ brings you back.', target: '#mwPerform', go: gdPhoneSong, setup: () => { GD.seen.perf = 0; }, done: () => !!GD.seen.perf && !document.body.classList.contains('perform-on') }
]));
Object.defineProperty(GD_SESSIONS.learn = {
  name: 'Learn and practise', mins: 4, icon: '🎼', blurb: 'Connect, open a lesson, and play it while the coach listens.',
  outro: 'Every lesson, riff and scale works that way: it shows you, plays it, then listens. 📅 Today builds fifteen minutes from what you have learned, and brings it back so it sticks.', next: 'song'
}, 'steps', gdSteps([
  Object.assign({}, GD_SESSIONS.play.steps[0]),
  { id: 'open', short: 'Open a lesson', text: () => (meNow() === 'sing' ? 'Open the first lesson in 🎤 Singing: Warm up and match a note.' : meNow() === 'guitar' || meNow() === 'tech' ? 'Press ▶ Start today’s session: a warm-up, something to review, something new and a riff.' : 'Open the first lesson in Foundations: Tune up and find the strings.'), target: () => document.querySelector(meNow() === 'sing' ? '#learn [data-lesson="v1"]' : meNow() === 'guitar' || meNow() === 'tech' ? '#lnToday' : '#learn [data-lesson]'), go: () => { try { learnOpen(meNow() === 'sing' ? 'sing' : meNow() === 'guitar' || meNow() === 'tech' ? 'today' : 'lessons'); } catch (e) { } }, done: () => { const c = document.getElementById('coach'); return !!(c && c.open); } },
  { id: 'play', short: 'Play it to the coach', text: () => (meNow() === 'sing' ? 'Press ▶ Listen to hear the step, then ● Sing it. The keyboard shows the note you are singing, and the coach follows you note by note.' : 'Press ▶ Listen to hear the step, then ● Play it and play. The coach follows you note by note and says how it went.') + ' (Next ▶ moves on from a step that is only to read.)', target: '#coGo, #coNext', setup: () => { GD.seen.coach = 0; }, done: () => !!GD.seen.coach && !CO.run }
]));
const GD_ORDER = ['song', 'stage', 'learn', 'play', 'write', 'hum', 'record', 'loop', 'split', 'show'];

/* ---------- starting from a goal on the first page ---------- */
const GD_GOALS = {
  play: async () => { await gdDemoOrMine(); if (isDesk()) { goalGo('performer'); } else mGo('play'); },
  write: async () => { await projCreate('blank', { form: 'empty', title: 'My first riff', zoom: 'studio' }); zoomSet('studio', true); if (isDesk()) { goalGo('songwriter'); dockGo('tab'); } else mGo('write', 'tab'); },
  hum: () => { /* the default first screen is already the hum bar on a clean page */ },
  /* 2.67: each lands in one of the four workspaces, with what it needs open (they opened the old Record layout, or a panel that was not on the strip) */
  record: async () => { await projCreate('blank', { form: 'empty', title: 'My first take', zoom: 'studio' }); zoomSet('studio', true); if (isDesk()) { goalGo('performer'); gdArrOpen(); } else mGo('play'); },
  loop: async () => { await projCreate('blank', { form: 'empty', title: 'My first loop', zoom: 'studio' }); zoomSet('studio', true); if (isDesk()) { goalGo('performer'); gdArrOpen(); } else mGo('play'); },
  split: async () => { await projCreate('blank', { form: 'empty', title: 'Learn a song', zoom: 'studio' }); zoomSet('studio', true); if (isDesk()) { goalGo('practice'); dockGo('stems'); try { rebuildTabs(); } catch (e) { } } else mGo('stems', 'stems'); },      /* (in ✦ Simple the open panel joins the strip) */
  show: async () => { await projCreate('demo', { zoom: 'song' }); if (isDesk()) { simpleSet(false, true); const L = LAYOUTS.find(l => l[0] === 'Show'); if (L) applyPreset(L[2], 'Show'); } else mGo('see', 'stage'); dockGo('stage'); try { shOpen('scene', 'looks'); } catch (e) { } }
};
/* ---------- 2.67: who you are, and the four ways in ----------
   The start page (2.88: a big Record button, with the choices as glass pills and these in the Rooms panel) asks one optional thing, what you mostly do, never how good you are (singer, guitarist, new to music, producer: CFG.me) and offers four ways in, one per workspace.
   Who you are changes what each way in says and where it leads:
     Write a song        Songwriter, and a session that goes the whole way: an idea, hear it, words, a second part, a take, the stage, out.
                         A singer starts by humming; a guitarist by capturing a riff; anyone else by picking a beat.
     Play it live        Studio: a look, your sound, the band, ★ Showtime, a video.
     Learn and practise  Practice: a beginner opens the first lesson, a guitarist today's fifteen minutes, a singer the pitch ribbon and range.
     Explore everything  Full Rig with every tool, a finished song to take apart, and (the first time) the tour.
   Someone who already has a song with chords keeps it for Play, Learn and Explore; a first visit gets the demo song. */
const ME = { sing: 'Singer', guitar: 'Guitarist', new: 'New to music', tech: 'Producer' };
const meNow = () => (ME[CFG.me] ? CFG.me : '');
const GD_DOOR_TEXT = {
  song: { '': 'Start with a beat, add chords and words, record it and send it. A whole song, start to finish.', sing: 'Hum or sing an idea and a band plays it back. Then the words, a take, and send it.', guitar: 'Play a riff and it is written down as tab. Then chords, words, a take, and send it.', new: 'Pick a beat, and the chords are there. Add your words, record it and send it. Your first whole song.', tech: 'Chords, tab and a piano roll, the band as lanes you can mix and export. A whole song, start to finish.' },
  stage: { '': 'Your sound with a band behind you, visuals that move with the song, and a video to post.', sing: 'Sing it full screen with the words in time, in front of the visuals, and record a video to post.', guitar: 'Your tone with a band behind you, visuals that follow the song, and a video to post.', new: 'A band plays a finished song. Pick how it looks, play or sing along, and record a video.', tech: 'Looks, lights and a second screen that follow the song; record the stage as a wide or vertical video.' },
  learn: { '': 'Lessons that show you, play it, then listen to you. Fifteen minutes a day.', sing: 'Warm-ups and exercises that listen as you sing, your pitch on a keyboard, your range and your key.', guitar: 'Today’s fifteen minutes, riffs and licks, the neck mapped out, any song slowed down.', new: 'From tuning up to your first song: each lesson shows you, plays it, then listens to you.', tech: 'Scales, arpeggios and modes on the neck, ear training, and any recording split and slowed down.' },
  explore: { '': 'Every panel and the whole rig, with a finished song to take apart. A tour shows you round.', sing: 'Everything: vocal pedals and tuning, the band, stems, the stage. A finished song to take apart.', guitar: 'Everything: the pedalboard, scenes, amps and cabinets, stems and the stage. A finished song to take apart.', new: 'Everything at once, with a finished song to poke at. A tour shows you round.', tech: 'Every panel: the rig, the mixer, stems, transcription, MIDI, the show console. A finished song to take apart.' }
};
/* 2.88: who you are is a lens, not a label. Picking it puts the rooms and the single tasks in the order that fits, says where to start and why (only what each room really does for that person: see GD_DOOR_TEXT), marks the first room "Start here", and changes the line under Record. Nothing is hidden; choosing it again puts everything back. */
const GD_LENS = {
  sing: { who: 'a singer', order: ['song', 'learn', 'stage', 'explore'], goals: ['hum', 'loop', 'split', 'play', 'write', 'show'], hero: 'Sing it now. It is kept here, ready to use in any song.',
    why: 'Your voice leads. Hum or sing an idea and a band plays it back; warm up with exercises that listen as you sing; then put the words in time on the Stage.' },
  guitar: { who: 'a guitarist', order: ['stage', 'song', 'learn', 'explore'], goals: ['write', 'play', 'loop', 'split', 'hum', 'show'], hero: 'Plug in or hold the phone up. Your take is kept here, ready to use in any song.',
    why: 'Your playing leads. Your tone with a band behind you, a riff written down as tab, and today’s fifteen minutes of practice.' },
  new: { who: 'new to music', order: ['learn', 'song', 'stage', 'explore'], goals: ['hum', 'play', 'split', 'loop', 'write', 'show'], hero: 'No setup. One button. Everything else can wait.',
    why: 'Nothing is assumed. Start with a lesson that shows you, plays it and listens to you, or pick a beat and the chords are there.' },
  tech: { who: 'a producer', order: ['explore', 'song', 'stage', 'learn'], goals: ['loop', 'show', 'play', 'write', 'hum', 'split'], hero: 'Catch the idea first, then take it into the Control room.',
    why: 'You want the whole kit. The Control room has every panel (the rig, the mixer, stems, transcription, MIDI); the Writing room builds a song as lanes you can mix and export.' }
};
/** the song on screen is the person's own, with chords: keep it */
const gdKeepSong = () => !!(store.get('started', false) && PRJ.cur && S.sections.some(s => s.bars.some(b => (b.chord || '').trim())));
async function gdDemoOrMine() { if (!gdKeepSong()) await projCreate('demo', { zoom: 'studio' }); zoomSet('studio', true); }
function gdArrOpen() { try { if (LAY.tlh === '84px') arrangeToggle(); } catch (e) { } }
const gdInSongwriter = () => { try { if (isDesk() && !document.getElementById('humbar') && (!goalNow() || goalNow().id !== 'songwriter' || ZOOM.cur !== 'studio')) goalGo('songwriter'); } catch (e) { } };
const gdHasIdea = () => S.sections.some(s => s.bars.some(b => (b.chord || '').trim() || (b.tab && b.tab.length)));
const GD_DOORS = {
  song: async () => {
    const m = meNow();
    if (!isDesk()) { await projCreate('blank', { form: 'empty', title: 'My song', zoom: 'studio' }); zoomSet('studio', true); try { mGo('beats'); } catch (e) { } guideStart('song', { fresh: true }); return; }      /* 2.68: on a phone, from a beat (a singer starts on the hum bar: gdDoor) */
    await projCreate('blank', { form: 'empty', title: 'My song', zoom: 'studio' }); zoomSet('studio', true); goalGo('songwriter');
    try { wrMode(m === 'tech' || m === 'guitar' ? 'both' : 'words'); } catch (e) { }
    guideStart('song', { fresh: true });
  },
  stage: async () => { if (!isDesk()) { await gdDemoOrMine(); try { mGo('see', 'vis'); } catch (e) { } guideStart('stage', { fresh: true }); return; } await gdDemoOrMine(); goalGo('performer'); guideStart('stage', { fresh: true }); },
  learn: async () => {
    const m = meNow(); await gdDemoOrMine();
    if (!isDesk()) { learnOpen(m === 'sing' ? 'sing' : m === 'guitar' || m === 'tech' ? 'today' : 'lessons'); return; }      /* on a phone Learn fills the screen, so it guides itself */
    goalGo('practice');
    learnOpen(m === 'sing' ? 'sing' : m === 'guitar' || m === 'tech' ? 'today' : 'lessons'); guideStart('learn', { fresh: true });      /* 2.68: a singer opens Singing */
  },
  explore: async () => {
    const first = !store.get('started', false); CFG.xpMode = 'pro'; CFG.xp = Math.max(CFG.xp || 0, 40); simpleSet(false, true); saveCfg();
    await gdDemoOrMine(); if (isDesk()) goalGo('fullrig'); try { rebuildTabs(); } catch (e) { }
    if (first && isDesk()) setTimeout(() => { try { tourStart(); } catch (e) { } }, 700);
  }
};
/** a way in: true when it took over the first screen (false: the hum bar opens as usual, with its session) */
function gdDoor(id) {
  const m = meNow();
  if (id === 'song' && m === 'sing') { guideStart('song', { fresh: true }); return false; }      /* a singer starts on the hum bar, on a computer or a phone */
  (async () => { try { await GD_DOORS[id](); } catch (e) { console.warn('door', e); } })(); return true;
}
/** called by startMaybe: true when a goal took over the first screen */
function guideRoute() {
  const goal = CFG.goal || PRJ.goal; if (!goal || !(GD_SESSIONS[goal] || GD_DOORS[goal])) return false;
  PRJ.goal = null; CFG.goal = null; saveCfg();
  if (GD_DOORS[goal]) return gdDoor(goal);
  if (goal === 'hum') { guideStart('hum', { fresh: true }); return false; }   // the hum bar still opens as usual
  (async () => { try { await GD_GOALS[goal](); } catch (e) { console.warn(e); } guideStart(goal, { fresh: true }); })(); return true;
}

/* ---------- the card ---------- */
function guideStart(id, o = {}) {
  const S0 = GD_SESSIONS[id]; if (!S0) return; guideStop(true);
  const g = gdc(); GD.id = id; GD.i = o.fresh ? 0 : Math.min(g.prog[id] || 0, S0.steps.length - 1); GD.min = false; GD.seen = {}; GD.base = null; GD.done = false;
  g.sess = id; saveCfg(); gdHintClear(); GD.manual = false; gdEnter(); gdBuild(); GD.timer = setInterval(gdTick, 400); gdTick();
  if (o.go) { const st = S0.steps[GD.i]; try { if (st.go) st.go(); } catch (e) { } }
}
function guideStop(quiet) {
  clearInterval(GD.timer); GD.timer = 0; if (GD.id) { const g = gdc(); if (!GD.done) g.prog[GD.id] = GD.i; }
  GD.id = null; gdPulse(null); if (GD.el) { GD.el.remove(); GD.el = null; }
  const g = gdc(); if (g.sess) { g.sess = null; saveCfg(); } document.body.classList.remove('gd-on');
  if (!quiet) toast('Guided session closed. Find it again under ? ▸ Guided sessions.', '');
}
function gdEnter() { const st = GD_SESSIONS[GD.id].steps[GD.i]; GD.seen = {}; GD.base = null; try { if (st && st.setup) st.setup(); } catch (e) { } }
function gdPulse(el) {
  if (GD.pulse && GD.pulse !== el) GD.pulse.classList.remove('gd-pulse'); GD.pulse = el || null; if (el) el.classList.add('gd-pulse');
}
function gdTarget(st) { try { const t = typeof st.target === 'function' ? st.target() : (st.target ? document.querySelector(st.target) : null); return t && t.getClientRects && t.getClientRects().length ? t : null; } catch (e) { return null; } }
function gdTick() {
  if (!GD.id) return; const S0 = GD_SESSIONS[GD.id]; gdSniff();
  let moved = false;
  while (GD.i < S0.steps.length) { let ok = false; try { ok = !!S0.steps[GD.i].done(); } catch (e) { } if (!ok) break; GD.i++; moved = true; GD.seen = GD.seen || {}; if (GD.i < S0.steps.length) gdEnter(); }
  if (moved) { const g = gdc(); g.prog[GD.id] = GD.i; saveCfg(); }
  if (GD.i >= S0.steps.length) return gdFinish();
  gdBuild(); const tg = GD.min ? null : gdTarget(S0.steps[GD.i]); gdPulse(tg); gdPlace(tg);
}
/** keep the card off the control it is pointing at (and off the hum panel); a card the person has dragged stays where they put it */
function gdPlace(tg) {
  const el = GD.el; if (!el || !el.isConnected || GD.manual || document.body.dataset.form === 'phone') return;
  const w = el.offsetWidth, hh = el.offsetHeight, vw = innerWidth, vh = innerHeight, M = 14, rects = [];
  if (tg) rects.push([tg.getBoundingClientRect(), 10]); const hb = document.getElementById('humbar'); if (hb && hb.open) rects.push([hb.getBoundingClientRect(), 3]);
  const cost = (x, y) => rects.reduce((a, [r, k]) => a + k * Math.max(0, Math.min(x + w, r.right) - Math.max(x, r.left)) * Math.max(0, Math.min(y + hh, r.bottom) - Math.max(y, r.top)), 0);
  const cur = el.getBoundingClientRect(), have = el.style.left !== '';
  if (have && cost(cur.left, cur.top) === 0) return;
  const bl = [M, vh - hh - 40], tr = [vw - w - M, 62], cands = GD.id && GD_SESSIONS[GD.id].corner === 'bl' ? [bl, tr, [M, 62], [vw - w - M, vh - hh - 40]] : [tr, bl, [M, 62], [vw - w - M, vh - hh - 40]]; let best = cands[0], bc = Infinity; for (const c of cands) { const k = cost(c[0], c[1]); if (k < bc) { bc = k; best = c; } }
  el.style.left = Math.max(M, best[0]) + 'px'; el.style.top = Math.max(M, best[1]) + 'px'; el.style.right = 'auto'; el.style.bottom = 'auto';
}
function gdDrag(e) {
  if (e.target.closest('button') || document.body.dataset.form === 'phone') return; const el = GD.el, r = el.getBoundingClientRect(), dx = e.clientX - r.left, dy = e.clientY - r.top;
  const mv = ev => { GD.manual = true; el.style.left = Math.max(0, Math.min(innerWidth - 60, ev.clientX - dx)) + 'px'; el.style.top = Math.max(0, Math.min(innerHeight - 40, ev.clientY - dy)) + 'px'; el.style.right = 'auto'; el.style.bottom = 'auto'; };
  const up = () => { removeEventListener('pointermove', mv); removeEventListener('pointerup', up); }; addEventListener('pointermove', mv); addEventListener('pointerup', up);
}
function gdFinish() {
  const id = GD.id, S0 = GD_SESSIONS[id], g = gdc(), first = !g.done[id]; GD.done = true; g.done[id] = Date.now(); g.prog[id] = 0; saveCfg();
  clearInterval(GD.timer); GD.timer = 0; gdPulse(null);
  if (first) { try { xpSignal(5); } catch (e) { } }
  const nx = S0.next && !g.done[S0.next] ? GD_SESSIONS[S0.next] : GD_ORDER.map(k => GD_SESSIONS[k]).find((s, i) => !g.done[GD_ORDER[i]]);
  const nxId = nx ? GD_ORDER.find(k => GD_SESSIONS[k] === nx) : null;
  if (!GD.el) gdBuild(); const el = GD.el; el.innerHTML = ''; el.classList.remove('min'); el.dataset.state = 'done';
  el.append(h('div', { class: 'gd-h' }, h('span', { class: 'gd-t' }, '✓ ' + S0.name), h('button', { class: 'gd-x', 'aria-label': 'Close', title: 'Close', onclick: () => guideStop(true) }, '✕')),
    h('p', { class: 'gd-text' }, S0.outro),
    h('div', { class: 'gd-act' }, nxId ? h('button', { class: 'btn sm primary', id: 'gdNext', onclick: () => guideStart(nxId, { fresh: true, go: true }) }, 'Next: ' + nx.name) : null, h('button', { class: 'btn sm', onclick: () => guideStop(true) }, 'Done')));
  GD.id = null; document.body.classList.add('gd-on');
}
function gdBuild() {
  const S0 = GD_SESSIONS[GD.id]; if (!S0) return; const st = S0.steps[GD.i], n = S0.steps.length;
  if (!GD.el || !GD.el.isConnected) { GD.el = h('aside', { id: 'gd', class: 'gd', role: 'region', 'aria-label': 'Guided session', 'aria-live': 'polite' }); document.body.append(GD.el); }
  const el = GD.el, key = GD.id + ':' + GD.i + ':' + GD.min; if (el.dataset.key === key) return; el.dataset.key = key; el.dataset.state = 'run'; el.classList.toggle('min', GD.min); el.innerHTML = ''; document.body.classList.add('gd-on');
  el.append(h('div', { class: 'gd-h', title: 'Drag to move', onpointerdown: gdDrag }, h('span', { class: 'gd-t' }, S0.icon + ' ' + S0.name), h('span', { class: 'gd-n' }, (GD.i + 1) + ' of ' + n),
    h('button', { class: 'gd-m', id: 'gdMin', 'aria-label': GD.min ? 'Expand' : 'Minimise', title: GD.min ? 'Expand' : 'Minimise', onclick: () => { GD.min = !GD.min; gdBuild(); gdPulse(GD.min ? null : gdTarget(st)); } }, GD.min ? '▢' : '–'),
    h('button', { class: 'gd-x', id: 'gdEnd', 'aria-label': 'End this session', title: 'End this session (your place is kept)', onclick: () => guideStop() }, '✕')),
  h('div', { class: 'gd-bar', role: 'progressbar', 'aria-valuemin': 0, 'aria-valuemax': n, 'aria-valuenow': GD.i }, h('i', { style: { width: Math.round(GD.i / n * 100) + '%' } })));
  if (GD.min) return;
  el.append(h('ol', { class: 'gd-steps' }, S0.steps.map((s, i) => h('li', { class: i < GD.i ? 'ok' : i === GD.i ? 'cur' : '' }, h('span', { class: 'gd-tick', 'aria-hidden': 'true' }, i < GD.i ? '✓' : String(i + 1)), s.short))),
    h('p', { class: 'gd-text', id: 'gdText' }, typeof st.text === 'function' ? st.text() : st.text),
    h('div', { class: 'gd-act' }, h('button', { class: 'btn sm primary', id: 'gdShow', title: 'Take me to the control for this step', onclick: () => { try { if (st.go) st.go(); } catch (e) { } const t = gdTarget(st); if (t) { try { t.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); } catch (e) { } gdPulse(t); } } }, 'Show me'),
      h('button', { class: 'btn sm', id: 'gdSkip', title: 'Skip this step', onclick: () => { GD.i++; const g = gdc(); g.prog[GD.id] = GD.i; saveCfg(); if (GD.i >= S0.steps.length) return gdFinish(); gdEnter(); gdBuild(); gdTick(); } }, 'Skip')));
}

/* ---------- the menu: all sessions, one place ---------- */
function guideMenu() {
  const g = gdc(), body = h('div', { class: 'gd-menu' }, h('p', { class: 'muted small' }, 'Three journeys (a whole song, the stage, learning), then short single tasks. Each step ticks off as you do it. You can leave at any point and come back to where you were.'),
    GD_ORDER.map(k => { const s = GD_SESSIONS[k], done = !!g.done[k], part = (g.prog[k] || 0) > 0 && !done; return h('div', { class: 'gd-row' + (done ? ' ok' : '') }, h('span', { class: 'gd-ic', 'aria-hidden': 'true' }, s.icon), h('div', { class: 'grow' }, h('b', {}, s.name, done ? h('span', { class: 'gd-done' }, ' ✓ done') : null), h('span', { class: 'small muted' }, s.blurb + ' About ' + s.mins + ' min.')),
      h('button', { class: 'btn sm' + (done ? '' : ' primary'), 'data-s': k, onclick: () => { d.close(); guideStart(k, { fresh: !part, go: true }); } }, done ? 'Again' : part ? 'Resume' : 'Start')); }),
    h('div', { class: 'hr' }), h('div', { class: 'row', style: { gap: '8px', flexWrap: 'wrap' } },
      h('button', { class: 'btn sm', id: 'gdWords', onclick: () => { d.close(); guideWords(); } }, 'DAW words, in guitar terms'),
      h('button', { class: 'btn sm', id: 'gdTour', onclick: () => { d.close(); tourStart(); } }, '▶ Take the full tour'),
      h('label', { class: 'chk small', style: { display: 'flex', gap: '5px', alignItems: 'center', fontWeight: 700 } }, h('input', { type: 'checkbox', id: 'gdHintsOn', checked: !g.off, onchange: e => { g.off = !e.target.checked; saveCfg(); if (g.off) gdHintClear(); } }), 'Show a note the first time I open a tab')));
  const d = pdlg('gdMenu', 'GUIDED SESSIONS', body); return d;
}

/* ---------- plain words ---------- */
const GD_WORDS = [
  ['Track / lane', 'One row in the arrangement for one sound, like one channel on a four-track recorder. Chords, drums, your guitar and your voice each get a lane.'],
  ['Clip', 'A piece of recorded audio sitting in a lane. Drag it to move it, pull its edge to trim it. Think of a length of tape you can cut and slide.'],
  ['Take', 'One pass of playing. Record again and you get another take; keep the good one, mute the rest.'],
  ['Arm', 'Tell a lane it will be recorded next. Like pressing record on one channel before you hit the big record button.'],
  ['Dry and wet', 'Dry is the clean signal straight from your guitar. Wet is the sound after the amp and pedals. The app records both so you can change the tone later.'],
  ['Input level / gain', 'How hot the signal is when it comes in, like the volume knob on your interface. If the meter hits red the sound distorts, so turn it down.'],
  ['Monitor', 'Hearing yourself while you play. Use the interface’s direct monitor or headphones so there is no delay.'],
  ['Latency', 'The tiny delay between playing and hearing. Under about 12 ms feels instant. A smaller buffer lowers it.'],
  ['Count-in', 'The clicks before a take starts, like a drummer counting in the band.'],
  ['Loop', 'Repeat one section over and over, the way you would drill a hard lick.'],
  ['Stem', 'One instrument pulled out of a mixed song: drums, bass, vocals, or guitar and the rest. Mute yours and you have a backing track.'],
  ['Snap / quantise', 'Pull timing onto the beat grid. Clips snap to the beat so they line up without nudging by eye.'],
  ['Master', 'The final volume of everything together. On the show output it is the house dimmer.'],
  ['Render / export', 'Turn the song into a file you can send: a WAV, MIDI, a chord sheet or a tab.'],
  ['Scene', 'A saved snapshot: on the Rig, a whole pedalboard setting; on the Stage, a whole look. One key switches between them, like a patch change.']
];
function guideWords() {
  const q = h('input', { class: 'in', type: 'search', placeholder: 'Find a word…', 'aria-label': 'Find a word', style: { width: '100%', margin: '0 0 8px' } });
  const list = h('dl', { class: 'gd-words' }, GD_WORDS.map(([t, d]) => [h('dt', {}, t), h('dd', {}, d)]));
  q.oninput = () => { const v = q.value.toLowerCase(); list.querySelectorAll('dt').forEach(dt => { const dd = dt.nextSibling, hit = !v || (dt.textContent + ' ' + dd.textContent).toLowerCase().includes(v); dt.hidden = dd.hidden = !hit; }); };
  return pdlg('gdWordsDlg', 'DAW WORDS, IN GUITAR TERMS', h('div', {}, q, list));
}

/* ---------- a note the first time a tab opens ---------- */
const GD_HINTS = {
  rig: ['Your amp and pedals, in the order the sound passes through them, like cables on a real board.', 'Pick a tone from the list on the left, then strum.'],
  tab: ['One page to write on: tablature, lyrics, or both, with a fretboard that lights up as you play. Switch with Tab, Words or Both.', 'Press Capture and play; it writes what it hears. Or click a cell and type a fret number.'],
  song: ['The song’s title, key, tempo and structure: verses, choruses, a bridge.', 'Change the key and the whole song moves with it.'],
  band: ['A drummer, bassist and rhythm guitarist who follow your chords.', 'Press D, B or G to turn each of them on or off while you play.'],
  fret: ['A map of the neck. It shows scale notes and chord shapes for your tuning.', 'Choose a scale and play inside the lit notes.'],
  stage: ['The control desk for a live show: looks, lights, cues and the output to a projector.', 'Open the Output tab and run a test pattern first.'],
  neural: ['Your song drawn as a living map of notes and chords.', 'Press Play, then drag to turn it.'],
  stems: ['Drop in any song and it splits into drums, bass, vocals and guitar, so you can mute the part you play.', 'Choose a file, then use a preset such as No guitar.'],
  tx: ['Play or load a recording and the app writes the chords and tab for you.', 'Load a recording, then review and accept what it found.'],
  cam: ['Optional. Your camera can follow your hand on the neck. It stays off until you start it.', 'Leave this alone unless you want it.'],
  lab: ['Measurements for people who like to dig in: timing, pitch, level, latency.', 'Press the loopback latency test to see your real delay.'],
  exp: ['Take your song out: audio, MIDI, a chord sheet, tab, or a backup of everything.', 'Use Back up all songs now and then. It is one file.']
};
function gdHintClear() { document.querySelectorAll('.gd-hint').forEach(e => e.remove()); GD.hintEl = null; }
function guideHint(id) {
  const g = gdc(); if (g.off || !GD_HINTS[id] || typeof xpLevel !== 'function' || xpLevel() === 'pro' || GD.id) return; const p = PANES[id]; if (!p || p.querySelector('.gd-hint')) return;
  const [what, tryIt] = GD_HINTS[id], name = (XP_NAMES[id] || (DOCK.find(d => d[0] === id) || [])[1] || id), seen = g.hints[id];
  const el = h('div', { class: 'gd-hint' + (seen ? ' small' : ''), role: 'note', 'data-id': id });
  const open = () => { el.className = 'gd-hint'; el.innerHTML = ''; el.append(h('div', {}, h('b', {}, name + ': '), what, ' ', h('span', { class: 'gd-try' }, 'Try: '), tryIt), h('button', { class: 'btn sm', onclick: () => { g.hints[id] = 1; saveCfg(); shut(); } }, 'Got it')); };
  const shut = () => { el.className = 'gd-hint small'; el.innerHTML = ''; el.append(h('button', { class: 'gd-info', onclick: open, title: 'What is this tab?' }, 'ⓘ What is this tab?')); };
  if (seen) shut(); else open(); p.prepend(el);
}
bus.on('dock', id => { setTimeout(() => { try { guideHint(typeof id === 'string' ? id : DOCK.cur); } catch (e) { } }, 60); });

/* ---------- the way in: the goal cards on the first page ---------- */
function guideBoot(bootStart) {
  const box = document.getElementById('bootGoals'); if (!box) return;
  box.querySelectorAll('.boot-goal').forEach(b => b.onclick = () => {
    const goal = b.dataset.goal; CFG.goal = goal; PRJ.goal = goal; saveCfg();
    if (goal === 'show') PRJ.bootDemo = false;   // the show goal makes its own demo project
    bootStart('studio');
  });
  /* 2.67: who you are, and the four ways in */
  const paint = () => {
    const m = meNow(), lens = GD_LENS[m]; document.querySelectorAll('#bootMe [data-me]').forEach(b => b.setAttribute('aria-checked', String(b.dataset.me === m)));
    document.querySelectorAll('#bootDoors .boot-door').forEach(b => {
      const t = GD_DOOR_TEXT[b.dataset.door], s = b.querySelector('.bd-s'); if (t && s) s.textContent = t[m] || t[''];
      const at = lens ? lens.order.indexOf(b.dataset.door) : -1; b.style.order = at < 0 ? '' : String(at); b.classList.toggle('rec', at === 0);
      let tag = b.querySelector('.bd-rec'); if (at === 0 && !tag) { tag = document.createElement('em'); tag.className = 'bd-rec'; tag.textContent = 'Start here'; b.append(tag); } else if (at !== 0 && tag) tag.remove();
    });
    document.querySelectorAll('#bootGoals .boot-goal').forEach(b => { const at = lens ? lens.goals.indexOf(b.dataset.goal) : -1; b.style.order = at < 0 ? '' : String(at); b.classList.toggle('sug', at > -1 && at < 2); });
    const q = document.getElementById('bootQ'); if (q) q.textContent = lens ? 'For ' + lens.who + ': start here' : 'Choose a room';
    let why = document.getElementById('bootWhy'); if (lens) { if (!why && q) { why = document.createElement('p'); why.id = 'bootWhy'; why.className = 'boot-why'; q.after(why); } if (why) why.textContent = lens.why + ' Everything else is still here.'; } else if (why) why.remove();
    const sub = document.querySelector('.boot-hero .boot-sub'); if (sub) { if (!sub.dataset.d) sub.dataset.d = sub.textContent; sub.textContent = lens ? lens.hero : sub.dataset.d; }
  };
  document.querySelectorAll('#bootMe [data-me]').forEach(b => b.onclick = () => { CFG.me = CFG.me === b.dataset.me ? '' : b.dataset.me; try { meDefaults(); } catch (e) { } saveCfg(); paint(); });
  document.querySelectorAll('#bootDoors .boot-door').forEach(b => b.onclick = () => { const d = b.dataset.door; CFG.goal = d; PRJ.goal = d; saveCfg(); PRJ.bootDemo = false; bootStart('studio'); });
  paint();
}
/* someone who has been here before: the ways in and the single tasks start something new for them too (before 2.67 they all just opened the last song) */
bus.on('booted', () => {
  if (!store.get('started', false) || !(CFG.goal || PRJ.goal)) return; let n = 0;
  const go = () => { if ((!PRJ.ready || PRJ.loading) && n++ < 60) return setTimeout(go, 100); const g = CFG.goal || PRJ.goal; if (!guideRoute() && (g === 'hum' || g === 'song')) { try { humCanvasFirst(); } catch (e) { } } };
  setTimeout(go, 150);
});
bus.on('booted', () => { const g = gdc(); if (g.sess && GD_SESSIONS[g.sess] && !GD.id && !(CFG.goal || PRJ.goal)) setTimeout(() => guideStart(g.sess, {}), 1200); });

/* ---------- 2.88: “Try it in the studio” on the public guide pages ----------
   A guide page's button opens the studio at  /?try=hum  (or play, write, record, loop, split, show). The studio begins (no start card), and that guided
   session starts from its first step. What is after the ? is read here, never sent anywhere, and taken out of the address at once. */
(function guideDeepLink() {
  let id = '', q = null; try { q = new URLSearchParams(location.search); id = q.get('try') || ''; } catch (e) { }
  if (!/^[a-z]{2,12}$/.test(id) || !GD_SESSIONS[id]) return;
  try { q.delete('try'); const rest = q.toString(); history.replaceState(null, '', location.pathname + (rest ? '?' + rest : '') + location.hash); } catch (e) { }
  const g = gdc(); g.sess = id; g.prog[id] = 0; GD.manual = false; try { saveCfg(); } catch (e) { }
  let n = 0; const go = () => { const b = document.getElementById('bootNoMic'); if (b && b.onclick) b.click(); else if (n++ < 60) setTimeout(go, 150); }; setTimeout(go, 300);
})();
