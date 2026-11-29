/* Samples in the backup (2.88): "Back up all songs" carries the Samples shelf (samples.json and samples/<id>.wav), and importing that zip puts the samples back,
   once: restoring twice never doubles them. The microphone is Chromium's fake device; nothing leaves the page. */
const { suite } = require('./lib.cjs');
suite('e2e-samples-backup', async t => {
  const { ok, wait, poll, BASE } = t, p = await t.open({ boot: false, w: 1280, h: 900, debug: true }), ev = (f, a) => p.evaluate(f, a);
  await p.goto(BASE + (BASE.includes('?') ? '&' : '?') + 'debug'); await wait(3000);
  // ---- record one sample and keep it
  await p.click('#bootRec'); await wait(400); await p.click('#rfMain .rf-primary'); await poll(() => ev(() => !!document.querySelector('#rfMain .rf-stop')), 9000, 150); await wait(2200);
  await p.keyboard.press('Space'); await poll(() => ev(() => !!document.querySelector('#rfMain .rf-wave')), 5000, 100);
  await p.fill('#rfName', 'Backup me'); await p.click('#rfMain .rf-primary:not(#rfPlay)'); await poll(() => ev(() => !!document.getElementById('rfShelf')), 6000, 150);
  ok(await ev(() => document.querySelectorAll('#rfShelf .rf-item').length === 1), 'one sample is on the shelf');
  await p.keyboard.press('Escape'); await wait(300);
  // ---- the backup carries it
  const [dl] = await Promise.all([p.waitForEvent('download', { timeout: 30000 }), ev(() => window.__daily.projExportAll())]);
  const file = t.path.join(t.os.tmpdir(), 'samples-backup-' + process.pid + '.zip'); await dl.saveAs(file); const buf = t.fs.readFileSync(file), b64 = buf.toString('base64');
  const z = await ev(async b => { const u = Uint8Array.from(atob(b), c => c.charCodeAt(0)), zz = await window.__daily.zipRead(new File([u], 'b.zip')), keys = [...zz.keys()], j = zz.get('samples.json') ? JSON.parse(new TextDecoder().decode(await zz.get('samples.json').get())) : null; return { keys, list: j && j.samples.map(s => [s.name, s.kind, s.file]) }; }, b64);
  ok(z.keys.includes('samples.json') && z.list && z.list.length === 1 && z.list[0][0] === 'Backup me' && /^samples\/.+\.wav$/.test(z.list[0][2]) && z.keys.includes(z.list[0][2]), 'the backup zip has samples.json and the sample as a WAV (' + z.keys.filter(k => /^samples/.test(k)).join(', ') + ')');
  // ---- delete it, then restore
  await p.click('#bootSamples'); await poll(() => ev(() => !!document.getElementById('rfShelf')), 4000, 100); await p.click('#rfShelf .rf-del'); await p.click('#rfShelf .rf-del'); await wait(500);
  ok(await ev(() => /Nothing recorded yet/.test(document.getElementById('rfShelf').textContent)), 'the sample is deleted from the shelf');
  await p.keyboard.press('Escape'); await wait(300);
  await ev(async b => { const u = Uint8Array.from(atob(b), c => c.charCodeAt(0)); await window.__daily.projImport(new File([u], 'b.zip')); }, b64); await wait(1500);
  await p.click('#bootSamples').catch(() => { }); const back = await poll(() => ev(() => !!document.getElementById('rfShelf')), 4000, 100) && await ev(() => [...document.querySelectorAll('#rfShelf .rf-nm')].map(x => x.value));
  ok(back && back.length === 1 && back[0] === 'Backup me', 'importing the backup puts the sample back, with its name (' + JSON.stringify(back) + ')');
  ok(await ev(() => !!document.querySelector('#rfShelf .rf-pbtn')), 'and it plays from the shelf');
  await p.keyboard.press('Escape'); await wait(300);
  // ---- restoring again never doubles it
  await ev(async b => { const u = Uint8Array.from(atob(b), c => c.charCodeAt(0)); await window.__daily.projImport(new File([u], 'b.zip')); }, b64); await wait(1500);
  await p.click('#bootSamples').catch(() => { }); await poll(() => ev(() => !!document.getElementById('rfShelf')), 4000, 100);
  ok(await ev(() => document.querySelectorAll('#rfShelf .rf-item').length === 1), 'importing it a second time does not add it again');
  ok(t.errs.length === 0, 'no errors (' + t.errs.length + ')');
});
