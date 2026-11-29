/* Goal workspaces: the four goals (Songwriter, Studio, Practice, Full Rig; 2.64 merged Performer with Creator Studio and Practice with
   Teacher), each a whole workspace with its own tools, the next-workspace button, the first-visit default, and the kit behind the buttons (Studio Replay, thumbnail, lesson notes, annotate).
   Own browser contexts; see test/lib.cjs. SHOTS=dir saves a screenshot of each workspace. */
const { suite } = require('./lib.cjs');
suite('e2e-goals', async t => {
  const { ok, wait, poll } = t, firstVisit = () => { if (!sessionStorage.getItem('seen')) { localStorage.removeItem('fw.started'); sessionStorage.setItem('seen', '1'); } }, p = await t.open({ w: 1440, h: 900, debug: true, init: firstVisit }), ev = (f, a) => p.evaluate(f, a);

  // a first visit on a computer opens in Simple, which is the Songwriter (2.39)
  ok(await ev(() => { const d = window.__daily; return d.CFG.ws === 'songwriter' && d.LAY.name === 'Songwriter' && d.DOCK.cur === 'tab'; }), 'a first visit opens the Songwriter workspace, on the words and tab');
  ok(await ev(() => window.__daily.CFG.simple === true && document.body.classList.contains('simple')), 'a first visit starts in ✦ Simple');
  await ev(() => { window.__daily.simpleSet(false, true); window.__daily.goalGo('performer', { keepZoom: true }); });      /* the rest of this file walks the full studio */
  const bar = await ev(() => ({ goals: [...document.querySelectorAll('#goalbar .gl-b')].map(b => b.textContent.trim()), steps: document.querySelectorAll('#goalbar .gl-st, #goalbar .gl-flow').length, over: document.getElementById('goalbar').scrollWidth - document.getElementById('goalbar').clientWidth, perf: [...document.querySelectorAll('button')].filter(b => b.offsetParent && /Perform\b|Performer/.test(b.textContent)).map(b => b.textContent.trim()), show: [...document.querySelectorAll('button')].filter(b => b.offsetParent && /Showtime/.test(b.textContent)).map(b => b.id) }));
  ok(bar.goals.join('|') === '🎸Writing room|🎤Stage|🎼Practice room|⚙️Control room', 'the goal bar offers the four goals (' + bar.goals.join(', ') + ')');
  ok(bar.steps === 0 && bar.over <= 1, 'there is no Create → Perform → Share strip beside them, and the bar fits (' + JSON.stringify(bar) + ')');
  ok(bar.perf.length === 0 && bar.show.join() === 'sbPerform', 'one button plays the song full screen, ★ Showtime in the song bar; nothing else on screen says Perform (' + JSON.stringify(bar) + ')');
  ok(await ev(() => !!document.getElementById('gtVideo') && /Write the next one/.test(document.getElementById('gtNext').textContent)), 'Studio has one-click video recording and a “Write the next one →” next step');

  // each goal is its own workspace, with its own tools; nothing is lost
  const fp = await ev(async () => {
    const d = window.__daily, out = {}, had = d.E.hasInput; d.E.hasInput = true;      /* each workspace's own shape: once an input is connected (before that, every one opens on Audio input; checked below) */
    for (const g of d.GOALS) {
      document.querySelector('#goalbar .gl-b[data-goal="' + g.id + '"]').click(); await new Promise(r => setTimeout(r, 350));
      out[g.id] = { name: d.LAY.name, now: (d.goalNow() || {}).id, dock: d.DOCK.cur, tabs: [...document.querySelectorAll('#dock .tabs .tab')].map(b => b.dataset.id).join(','), tools: [...document.querySelectorAll('#goalbar .gl-tool')].map(b => b.id).join(','), lvis: getComputedStyle(document.getElementById('left')).visibility, rvis: getComputedStyle(document.getElementById('right')).visibility, lcur: d.SD.cur.left, rcur: d.SD.cur.right, mon: ['tuner', 'levels', 'live', 'spectrum', 'views', 'audience'].filter(w => !d.LAY.rc.hide[w]).join('+'), pressed: (document.querySelector('#goalbar .gl-b.on') || {}).dataset.goal, barTop: Math.round(document.getElementById('goalbar').getBoundingClientRect().top), tlTop: Math.round(document.getElementById('timeline').getBoundingClientRect().top), dockTop: Math.round(document.getElementById('dock').getBoundingClientRect().top), goalVar: getComputedStyle(document.documentElement).getPropertyValue('--goal').trim(), hidden: d.LAY.hidden.length, cfg: d.CFG.ws };
    }
    d.E.hasInput = had; return out;
  });
  const AF = await ev(async () => { const d = window.__daily, had = d.E.hasInput, out = []; d.E.hasInput = false; for (const g of d.GOALS) { d.goalGo(g.id); await new Promise(r => setTimeout(r, 250)); out.push(g.id + ':' + d.SD.cur.left + ':' + getComputedStyle(document.getElementById('left')).visibility); } d.E.hasInput = had; d.goalGo('performer'); return out; });
  ok(AF.every(x => /:io:visible$/.test(x)), 'until an input is connected, every workspace opens its sidebar on Audio input (' + AF.join(', ') + ')');
  const ids = Object.keys(fp);
  ok(ids.length === 4 && ids.every(i => fp[i].now === i && fp[i].pressed === i && fp[i].cfg === i), 'each goal opens its own workspace, lights its button and is remembered');
  ok(new Set(ids.map(i => [fp[i].dock, fp[i].tabs, fp[i].lvis, fp[i].rvis, fp[i].lcur, fp[i].rcur, fp[i].mon].join('/'))).size === 4, 'no two goals are the same workspace');
  ok(fp.songwriter.dock === 'tab' && fp.songwriter.lcur === 'theory' && fp.songwriter.rvis === 'hidden' && /gtSheet/.test(fp.songwriter.tools) && !/gtCap|gtTheory|gtWords|gtRec/.test(fp.songwriter.tools), 'Songwriter: a notebook — the Write canvas, theory beside it, no meters; no tool repeats a panel already open or a button already on screen (' + fp.songwriter.tools + ')');
  ok(fp.performer.name === 'Studio workspace' && fp.performer.dock === 'vis' && fp.performer.lcur === 'tones' && fp.performer.mon === 'tuner+levels+audience' && ['gtVideo', 'gtFmt', 'gtCam', 'gtFx', 'gtVox', 'gtReplay', 'gtStream', 'gtThumb', 'gtExp'].every(x => fp.performer.tools.includes(x)) && !/gtTake|gtPerf/.test(fp.performer.tools), 'Studio (Performer and Creator Studio in one): the stage, tones, tuner, levels and the audience view; record a video in its shape, camera, overlays, vocal pedals, Studio Replay, stream window, thumbnail and export (' + fp.performer.tools + ')');
  ok(fp.practice.name === 'Practice' && fp.practice.dock === 'learn' && fp.practice.lcur === 'theory' && ['gtLearn', 'gtSlow', 'gtBpm', 'gtFast', 'gtSpeed', 'gtInk', 'gtNotes', 'gtScreen', 'gtTx'].every(x => fp.practice.tools.includes(x)) && !/gtToday|gtSong\b|gtEar|gtRiffs|gtShed|gtLoop|gtClick|gtScale|gtChord|gtSongLearn/.test(fp.practice.tools) && ['learn', 'fret', 'tx'].every(x => fp.practice.tabs.split(',').includes(x)), 'Practice (2.66): opens on the Learn panel (Today, lessons, This song, By ear, riffs and Scales & ear are in its list), the Fretboard a tab away; tempo, Speed & key, and for teaching annotate, lesson notes, screen recording and Transcribe (' + fp.practice.tools + ')');
  ok(fp.fullrig.hidden === 0 && !['rig', 'tab', 'band', 'vis', 'stage', 'neural', 'stems', 'tx', 'cam', 'lab', 'exp'].some(x => !fp.fullrig.tabs.split(',').includes(x)) && fp.fullrig.mon.split('+').length === 6 && fp.fullrig.lvis === 'visible' && fp.fullrig.rvis === 'visible', 'Full Rig: every panel on the strip (Song and Fretboard live inside Write), both sidebars, every Monitor widget ' + JSON.stringify(fp.fullrig));
  ok(ids.every(i => fp[i].barTop < 140), 'the goal bar stays at the top of the centre in every goal (' + ids.map(i => fp[i].barTop).join(', ') + ')');
  ok(new Set(ids.map(i => fp[i].goalVar)).size === 4, 'each goal has its own colour (' + ids.map(i => fp[i].goalVar).join(' ') + ')');
  ok(new Set(ids.map(i => fp[i].dock + (fp[i].tlTop < fp[i].dockTop ? '↑' : '↓') + fp[i].lvis[0] + fp[i].rvis[0])).size >= 3, 'the goals differ in shape, not only in tabs: centre panel, arrangement above or below, which sidebars (' + ids.map(i => fp[i].dock + (fp[i].tlTop < fp[i].dockTop ? '↑' : '↓') + fp[i].lvis[0] + fp[i].rvis[0]).join(' ') + ')');
  ok(fp.performer.tabs.split(',').length < fp.fullrig.tabs.split(',').length && !/\btab\b/.test(fp.performer.tabs), 'a goal hides what it does not need from the strip (' + fp.performer.tabs + ')');
  ok(await ev(() => { const d = window.__daily; d.goalGo('performer'); return [...document.querySelectorAll('#dock .tab-more, #dock .dmore, #dock button')].some(b => /☰/.test(b.textContent)); }), 'the hidden panels stay one click away under ☰');

  // the next-workspace button: Songwriter → Studio → Songwriter; Practice → Studio
  const path = await ev(async () => { const d = window.__daily, s = []; d.goalGo('songwriter'); for (let i = 0; i < 2; i++) { document.getElementById('gtNext').click(); await new Promise(r => setTimeout(r, 250)); s.push(d.goalNow().id); } d.goalGo('practice'); document.getElementById('gtNext').click(); await new Promise(r => setTimeout(r, 250)); s.push(d.goalNow().id); return s.join('>'); });
  ok(path === 'performer>songwriter>performer', 'Songwriter → Into the Studio → Write the next one, and Practice leads into the Studio too (' + path + ')');
  const old = await ev(async () => { const d = window.__daily; d.goalGo('creator'); const a = d.goalNow().id; d.goalGo('teacher'); return a + '>' + d.goalNow().id; });
  ok(old === 'performer>practice', 'the old workspaces still open what they became: Creator Studio → Studio, Teacher → Practice (' + old + ')');

  // practice: tempo and loop from the bar
  const pr = await ev(async () => { const d = window.__daily; d.goalGo('practice'); const b0 = d.S.bpm, loop0 = d.T.loop; document.getElementById('gtFast').click(); await new Promise(r => setTimeout(r, 150)); const r = { up: d.S.bpm - b0, label: document.getElementById('gtBpm').textContent }; document.getElementById('gtSlow').click(); return r; });
  ok(pr.up === 5 && /\d+ BPM/.test(pr.label), 'Practice: +5 BPM works from the goal bar, and shows it (' + JSON.stringify(pr) + ')');

  // the kit: lesson notes are kept, ink is drawn and cleared, Studio Replay and the thumbnail
  await ev(() => { window.__daily.goalGo('practice'); if (!document.getElementById('kitNotes')) document.getElementById('gtNotes').click(); });
  ok(await ev(() => !!document.getElementById('kitNotes') && document.getElementById('gtNotes').getAttribute('aria-pressed') === 'true'), 'Practice opens the lesson notes from its 📝 button, for teaching');
  await p.fill('#kitNotesText', 'Bars 3–4: keep the strum loose.');
  ok(await ev(() => JSON.stringify(JSON.parse(localStorage.getItem('fw.lessons')))).then(s => /keep the strum loose/.test(s)), 'lesson notes are kept in this browser, per song');
  await ev(() => document.getElementById('gtNotes').click());
  ok(await ev(() => !document.getElementById('kitNotes')), 'and the card closes from the same button');
  await ev(() => document.getElementById('gtInk').click());
  await p.mouse.move(400, 400); await p.mouse.down(); await p.mouse.move(520, 460, { steps: 6 }); await p.mouse.up();
  const ink = await ev(() => ({ n: window.__daily.KIT.strokes.length, draw: document.getElementById('kitInk').classList.contains('drawing'), on: document.getElementById('gtInk').getAttribute('aria-pressed') }));
  ok(ink.n === 1 && ink.draw && ink.on === 'true', 'Annotate draws over the page (' + JSON.stringify(ink) + ')');
  await ev(() => document.getElementById('kitInkDone').click());
  ok(await ev(() => { const c = document.getElementById('kitInk'); return !!c && !c.classList.contains('drawing') && getComputedStyle(c).pointerEvents === 'none'; }), 'Done keeps the ink and gives the page its clicks back');
  await ev(() => { document.getElementById('gtInk').click(); document.getElementById('kitClear').click(); document.getElementById('kitInkDone').click(); });
  ok(await ev(() => !document.getElementById('kitInk') && window.__daily.KIT.strokes.length === 0), 'Clear and Done remove the ink');

  await ev(() => window.__daily.goalGo('performer'));
  ok(await ev(() => document.getElementById('gtReplay').disabled), 'Studio Replay waits for a recording');
  const pref = await ev(() => { const d = window.__daily; return { mp4: d.srecMime(false, true), dflt: d.srecMime(false) }; });
  ok(!/mp4/.test(pref.dflt) || /mp4/.test(pref.mp4), 'Studio asks for MP4 first, where the browser has it (' + JSON.stringify(pref) + ')');
  await ev(() => { const c = document.createElement('canvas'); c.width = 64; c.height = 36; const s = c.captureStream(10), g = c.getContext('2d'); const mr = new MediaRecorder(s); const ch = []; mr.ondataavailable = e => ch.push(e.data); mr.onstop = () => window.__daily.kitKeep(new Blob([new Uint8Array(2000), ...ch], { type: 'video/webm' }), 'stage'); let i = 0; const iv = setInterval(() => { g.fillStyle = i++ % 2 ? '#f00' : '#00f'; g.fillRect(0, 0, 64, 36); }, 50); mr.start(); setTimeout(() => { clearInterval(iv); mr.stop(); }, 600); });
  ok(await poll(() => ev(() => !document.getElementById('gtReplay').disabled), 4000), 'a recording makes Studio Replay available');
  await ev(() => document.getElementById('gtReplay').click()); await wait(400);
  const rp = await ev(() => { const d = document.getElementById('kitReplayDlg'); return d && { open: d.open, video: !!d.querySelector('video[src^="blob:"]'), save: !!d.querySelector('#kitSave'), thumb: !!d.querySelector('#kitThumbFrame'), again: !!d.querySelector('#kitAgain') }; });
  ok(rp && rp.open && rp.video && rp.save && rp.thumb && rp.again, 'Studio Replay plays it back with Save, Thumbnail from this frame and Record again (' + JSON.stringify(rp) + ')');
  if (process.env.SHOTS) await p.screenshot({ path: process.env.SHOTS + '/replay.png' });
  const [dl] = await Promise.all([p.waitForEvent('download', { timeout: 5000 }).catch(() => null), ev(() => document.getElementById('kitSave').click())]);
  ok(dl && /_stage\.(webm|mp4)$/.test(dl.suggestedFilename()), 'Save puts the video on this device (' + (dl && dl.suggestedFilename()) + ')');
  await ev(() => document.getElementById('kitReplayDlg').close());
  const [th] = await Promise.all([p.waitForEvent('download', { timeout: 5000 }).catch(() => null), ev(() => document.getElementById('gtThumb').click())]);
  ok(th && /_thumbnail\.png$/.test(th.suggestedFilename()), 'Thumbnail saves a PNG of the stage (' + (th && th.suggestedFilename()) + ')');

  // screenshots of each workspace, when asked
  if (process.env.SHOTS) for (const g of ['songwriter', 'performer', 'practice', 'fullrig']) { await ev(g => window.__daily.goalGo(g), g); await wait(500); await p.screenshot({ path: process.env.SHOTS + '/' + g + '.png' }); }

  // the four buttons at the top right open the same kind of dialog
  const hubs = {};
  for (const [sel, id] of [['#wsBtn', 'workspace'], ['button[title^="Appearance"]', 'look'], ['.btn.icon[title="Settings"]', 'settings'], ['.btn.icon[title^="Help"]', 'help']]) {
    await p.click(sel); await wait(350);
    hubs[id] = await ev(id => { const d = document.getElementById(id), r = d.getBoundingClientRect(); return { open: d.open && d.tagName === 'DIALOG' && d.classList.contains('hub'), head: !!d.querySelector('.hub-h h2'), close: !!d.querySelector('.hub-x'), nav: d.querySelectorAll('.hub-nb').length, secs: d.querySelectorAll('.hub-sec').length, w: Math.round(r.width), h: Math.round(r.height), over: d.querySelector('.hub-body').scrollWidth - d.querySelector('.hub-body').clientWidth }; }, id);
    await p.keyboard.press('Escape'); await wait(250);
  }
  const hv = Object.values(hubs);
  ok(hv.every(x => x.open && x.head && x.close && x.nav >= 4 && x.nav === x.secs && x.over <= 1) && new Set(hv.map(x => x.w + 'x' + x.h)).size === 1, '▦ Workspace, ◐ Appearance, ⚙ Settings and ? Help are one kind of modal: same size, a header with ✕, a section list and cards (' + JSON.stringify(hubs) + ')');
  await p.click('.btn.icon[title^="Help"]'); await wait(300); await p.click('#help .hub-nb[data-sec="about"]'); await wait(800);
  ok(await poll(() => ev(() => { const d = document.getElementById('help'), a = d.querySelector('.hub-sec[data-sec="about"]').getBoundingClientRect(), b = d.querySelector('.hub-body').getBoundingClientRect(); return a.top < b.bottom - 40 && d.querySelector('.hub-nb.on').dataset.sec === 'about'; }), 6000), 'a section in the list scrolls into view and lights up');
  await p.keyboard.press('Escape'); await wait(200);
  await p.click('#wsBtn'); await wait(300);
  ok(await ev(() => document.querySelectorAll('#workspace .ws-card').length === 4 && document.querySelectorAll('#workspace .ws-card .ws-th').length === 4), 'Workspace shows the four goals as cards, each with a picture of its shape');
  await p.click('#workspace .ws-card[data-goal="practice"]'); await wait(400);
  ok(await ev(() => !document.getElementById('workspace').open && window.__daily.goalNow().id === 'practice'), 'choosing a card switches the goal and closes the dialog');
  // Appearance: light or dark first, then only that mode's palettes and looks
  await ev(() => window.__daily.setTheme('light')); await p.click('button[title^="Appearance"]'); await wait(300);
  const lk = async () => ev(() => { const d = document.getElementById('look'); return { dd: d.querySelectorAll('.lk-dd').length, mode: [...d.querySelectorAll('.lk-dd')].map(x => x.dataset.mode).join(), pals: d.querySelectorAll('.lk-pal').length, looks: [...d.querySelectorAll('.lk-look .lk-n')].map(x => x.textContent).join('|'), open: !!d.querySelector('.lk-dd[open]') }; });
  const L1 = await lk();
  ok(L1.dd === 1 && L1.mode === 'light' && L1.pals === 8 && !L1.open && !/Midnight|Studio night|Stage/.test(L1.looks), 'in Light, one closed dropdown holds the 8 light palettes, and only light looks are offered (' + JSON.stringify(L1) + ')');
  await p.click('#look .lk-mode button[data-t="dark"]'); await wait(300);
  const L2 = await lk();
  ok(L2.mode === 'dark' && L2.pals === 9 && /Midnight/.test(L2.looks) && !/Notebook/.test(L2.looks) && await ev(() => document.documentElement.dataset.theme === 'dark'), 'Dark switches the app and offers the 9 dark palettes and the dark looks (' + JSON.stringify(L2) + ')');
  await p.click('#look .lk-dds'); await p.click('#look .lk-pal[title="Plum"]'); await wait(300);
  ok(await ev(() => document.documentElement.dataset.palette === 'plum' && !!document.querySelector('#look .lk-dd[open]')), 'opening the dropdown and picking a palette applies it at once');
  await p.click('#look .lk-mode button[data-t="auto"]'); await wait(300);
  const L3 = await lk();
  ok(L3.dd === 2 && L3.mode === 'light,dark', 'System offers a daytime and a night palette (' + L3.mode + ')');
  await ev(() => { window.__daily.lookReset(); document.getElementById('look').close(); }); await wait(200);

  // a narrow laptop: the bar still fits (inactive goals fold to their icon)
  const n = await t.open({ w: 1280, h: 800, debug: true, init: firstVisit });
  const nf = await n.evaluate(() => { const b = document.getElementById('goalbar'), r = b.getBoundingClientRect(); return { over: b.scrollWidth - b.clientWidth, h: Math.round(r.height), right: [...b.querySelectorAll('button')].every(x => x.getBoundingClientRect().right <= r.right + 1) }; });
  ok(nf.over <= 1 && nf.right && nf.h < 90, 'at 1280 px the goal bar fits in two short rows (' + JSON.stringify(nf) + ')');
  if (process.env.SHOTS) await n.screenshot({ path: process.env.SHOTS + '/narrow.png' });

  // someone who has been here before keeps the workspace they had; a layout chosen before is kept; a phone has no goal bar
  const r = await t.open({ w: 1440, h: 900, debug: true });
  ok(await r.evaluate(() => window.__daily.CFG.ws === null && window.__daily.LAY.name !== 'Studio workspace'), 'a returning visitor keeps the workspace they had');
  const k = await t.open({ w: 1440, h: 900, debug: true, init: () => { try { localStorage.removeItem('fw.started'); if (!localStorage.getItem('fw.cfg')) localStorage.setItem('fw.cfg', JSON.stringify({ layout: { name: 'Arrange', flip: false, left: false, right: true } })); } catch (e) { } } });
  ok(await k.evaluate(() => window.__daily.LAY.name === 'Arrange' && window.__daily.CFG.ws === null), 'a layout chosen before is kept, not replaced by a goal');
  const m = await t.open({ w: 390, h: 844, mobile: true, debug: true });
  ok(await m.evaluate(() => { const b = document.getElementById('goalbar'); return !b || getComputedStyle(b).display === 'none'; }), 'a phone keeps its own navigation: no goal bar');
});
