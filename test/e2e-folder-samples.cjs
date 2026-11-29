/* Samples in folder sync (2.88): two "computers" (browser contexts with their own storage) keep the Samples shelf in step through a folder (the origin-private file
   system stands in for a picked folder, and a cloud drive is played by copying one computer's folder over the other's). A sample is copied to the folder, comes in on
   the other computer, a rename follows, a half-copied file is left for later, and a delete here removes it from the folder. Nothing is merged and nothing leaves the folders. */
const { suite } = require('./lib.cjs');
suite('e2e-folder-samples', async t => {
  const { ok, wait, poll } = t, ev = (p, f, a) => p.evaluate(f, a);
  const pick = () => { window.showDirectoryPicker = async () => (await navigator.storage.getDirectory()).getDirectoryHandle('Cloud', { create: true }); window.__syncDelay = 1e9; };
  const A = await t.open({ init: pick }), B = await t.open({ init: pick });
  const dump = p => ev(p, async () => { const out = {}, walk = async (d, pre) => { for await (const [n, h] of d.entries()) { if (h.kind === 'directory') await walk(h, pre + n + '/'); else { const u = new Uint8Array(await (await h.getFile()).arrayBuffer()); let s = ''; for (let i = 0; i < u.length; i += 8192) s += String.fromCharCode.apply(null, u.subarray(i, i + 8192)); out[pre + n] = btoa(s); } } };
    await walk(await (await navigator.storage.getDirectory()).getDirectoryHandle('Cloud', { create: true }), ''); return out; });
  const mirror = async (from, to, skip) => { const files = await dump(from); if (skip) Object.keys(files).forEach(k => { if (skip.test(k)) delete files[k]; });
    await ev(to, async files => { const root = await navigator.storage.getDirectory(); try { await root.removeEntry('Cloud', { recursive: true }); } catch (e) { } const cloud = await root.getDirectoryHandle('Cloud', { create: true });
      for (const [p, b64] of Object.entries(files)) { let d = cloud; const parts = p.split('/'), n = parts.pop(); for (const x of parts) d = await d.getDirectoryHandle(x, { create: true }); const w = await (await d.getFileHandle(n, { create: true })).createWritable(); await w.write(Uint8Array.from(atob(b64), c => c.charCodeAt(0))); await w.close(); } }, files); };
  const sync = (p, why) => ev(p, async why => { await window.__daily.fsSync(why || 'poll'); }, why);
  const shelf = p => ev(p, async () => { const D = window.__daily; await D.rcfLoad(true); return D.RCF.items.map(m => m.name + '|' + m.kind + '|' + Math.round(m.dur * 10) / 10).sort(); });
  const lsS = files => Object.keys(files).filter(k => /\/samples\//.test(k)).map(k => k.split('/samples/')[1]).sort();
  const make = (p, id, name, kind, sec) => ev(p, async ({ id, name, kind, sec }) => { const D = window.__daily, sr = 44100, n = Math.round(sr * sec), a = new Float32Array(n); for (let i = 0; i < n; i++) a[i] = .4 * Math.sin(i / sr * 2 * Math.PI * 220); await D.rcfLoad(); await D.rcfSave({ id, name, kind, sr, dur: sec, marks: [.5], t: Date.now() }, a); }, { id, name, kind, sec });

  /* ---- A has two samples; choosing a folder copies them in ---- */
  await make(A, 'smpA1', 'Verse hum', 'vox', 2); await make(A, 'smpA2', 'Riff idea', 'gtr', 1.5);
  await ev(A, () => window.__daily.openSettings('folder')); await wait(400); await ev(A, () => document.getElementById('syncChoose').click());
  ok(await poll(() => ev(A, () => !!(window.__daily.CFG.fsync.last && window.__daily.CFG.fsync.last.files) && !window.__daily.SYNC.busy), 15000), 'choosing a folder runs the first sync');
  let FA = await dump(A);
  ok(JSON.stringify(lsS(FA)) === JSON.stringify(['smpA1.json', 'smpA1.wav', 'smpA2.json', 'smpA2.wav']), 'each sample is in the folder as a .json and a .wav (' + lsS(FA).join(', ') + ')');
  const w = Buffer.from(FA['the-daily.studio/samples/smpA1.wav'], 'base64'), j = JSON.parse(Buffer.from(FA['the-daily.studio/samples/smpA1.json'], 'base64').toString());
  ok(w.toString('ascii', 0, 4) === 'RIFF' && w.readUInt32LE(4) + 8 === w.length && Math.abs((w.length - 44) / 2 / w.readUInt32LE(24) - 2) < .05 && j.name === 'Verse hum' && j.kind === 'vox', 'the WAV is whole and as long as it was recorded, and the .json has its name and kind');

  /* ---- B picks the same folder (the cloud drive has brought it) and has the same shelf ---- */
  await mirror(A, B); await ev(B, () => window.__daily.openSettings('folder')); await wait(400); await ev(B, () => document.getElementById('syncChoose').click());
  ok(await poll(() => ev(B, () => !!(window.__daily.CFG.fsync.last && window.__daily.CFG.fsync.last.files) && !window.__daily.SYNC.busy), 15000), 'the second computer chooses the folder');
  ok(JSON.stringify(await shelf(B)) === JSON.stringify(['Riff idea|gtr|1.5', 'Verse hum|vox|2']), 'the same Samples shelf appears on the second computer (' + (await shelf(B)).join(', ') + ')');
  ok(await ev(B, async () => { const D = window.__daily; await D.rcfLoad(); const m = D.RCF.items.find(x => x.id === 'smpA1'); const pcm = await D.pdbGet('blobs', 'smp:a:smpA1'); return !!pcm && pcm.length === 88200 && m.marks[0] === .5; }), 'its audio and its flag came across whole');

  /* ---- a rename on B reaches A ---- */
  await ev(B, async () => { const D = window.__daily; await D.rcfLoad(); const m = D.RCF.items.find(x => x.id === 'smpA1'); m.name = 'Verse hum (final)'; m.mod = Date.now() + 5000; await D.pdbPut('blobs', m, 'smp:i:smpA1'); });
  await sync(B, 'now'); await mirror(B, A); await sync(A, 'now');
  ok((await shelf(A)).includes('Verse hum (final)|vox|2'), 'a rename on one computer follows to the other');

  /* ---- a new sample on B; the cloud drive brings the .json before the .wav ---- */
  await make(B, 'smpB1', 'Clap', 'vox', 1); await sync(B, 'now');
  await mirror(B, A, /smpB1\.wav$/); await sync(A, 'now');
  ok(!(await shelf(A)).some(x => /^Clap/.test(x)), 'a sample whose audio has not arrived yet is left for later (no half sample)');
  await mirror(B, A); await sync(A, 'now');
  ok((await shelf(A)).some(x => /^Clap\|vox\|1$/.test(x)), 'once the audio has arrived it comes in');

  /* ---- a delete here removes it from the folder ---- */
  await ev(A, async () => { await window.__daily.rcfDel('smpA2'); }); await sync(A, 'now'); FA = await dump(A);
  ok(!lsS(FA).some(x => /^smpA2/.test(x)) && lsS(FA).includes('smpA1.wav'), 'deleting a sample removes its files from the folder, and only that sample');
  ok(t.errs.length === 0, 'no errors (' + t.errs.length + ')');
});
