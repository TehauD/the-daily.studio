#!/usr/bin/env node
/* Release audit: licences, provenance and network surface. Run after `npm run build:site`:  npm run audit
   It compares what is REALLY shipped (dist/, the lockfile, src/, samples/) with what the documents say
   (docs/LICENSING.md, THIRD_PARTY_NOTICES.md, PRIVACY.md) and fails when they disagree:
     · no runtime dependencies; every development dependency under a permissive licence
     · every file in dist/ is in the register; no audio, video, raster image or binary blob hides inside the pages
     · every font has its licence text; every sample track has a licence line
     · every host named anywhere in the source is known; the only hosts the page can LOAD from are the two MediaPipe ones, and the notices say so
     · every place the code can make a network request is one we know about (a new one fails until it is reviewed)
     · no over-claiming phrases ("100% private", "completely offline", ...)
   What it cannot do is watch a browser. For that, test/e2e-privacy.cjs counts real requests. */
import { createHash } from 'node:crypto';
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { dirname, join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';
const root = join(dirname(fileURLToPath(import.meta.url)), '..'), dist = join(root, 'dist');
let bad = 0; const ok = (c, m) => { console.log((c ? 'ok   ' : 'FAIL ') + m); if (!c) bad++; return c; };
const rd = f => readFileSync(join(root, f), 'utf8'), has = f => existsSync(join(root, f));
const walk = d => readdirSync(d, { withFileTypes: true }).flatMap(e => e.isDirectory() ? walk(join(d, e.name)) : [join(d, e.name)]);
const pkg = JSON.parse(rd('package.json')), lock = JSON.parse(rd('package-lock.json')), ver = pkg.version;

/* ---------- 1 · dependencies ---------- */
console.log('\nDependencies');
ok(!Object.keys(pkg.dependencies || {}).length && !Object.keys(pkg.optionalDependencies || {}).length && !Object.keys(pkg.peerDependencies || {}).length, 'package.json has no runtime dependencies');
const entries = Object.entries(lock.packages || {}).filter(([k]) => k);
const runtime = entries.filter(([, v]) => !v.dev && !v.devOptional);
ok(runtime.length === 0, 'the lockfile has no runtime packages' + (runtime.length ? ': ' + runtime.map(([k]) => k).join(', ') : ''));
const OK_LIC = new Set(['MIT', 'MIT-0', 'ISC', 'BSD-2-Clause', 'BSD-3-Clause', 'Apache-2.0', 'BlueOak-1.0.0', 'CC0-1.0', '0BSD', 'Unlicense']);
const lic = new Map(), unknown = [], odd = [];
for (const [k, v] of entries) {
  let l = v.license; if (!l && has(join(k, 'package.json'))) { try { const p = JSON.parse(rd(join(k, 'package.json'))); l = p.license || (p.licenses || []).map(x => x.type).join(' OR '); } catch { } }
  if (!l) { unknown.push(k); continue; } (lic.get(l) || lic.set(l, []).get(l)).push(k);
  if (!String(l).split(/\s+(?:OR|AND)\s+|[()]/).map(x => x.trim()).filter(Boolean).every(x => OK_LIC.has(x))) odd.push(k + ' (' + l + ')');
}
ok(unknown.length === 0, 'every package states a licence' + (unknown.length ? ' · missing: ' + unknown.join(', ') : ' (' + entries.length + ' packages)'));
ok(odd.length === 0, 'every licence is permissive: ' + [...lic].map(([l, a]) => l + ' ' + a.length).join(', ') + (odd.length ? ' · NOT ALLOWED: ' + odd.join(', ') : ''));

/* ---------- 2 · what ships, against the register ---------- */
console.log('\nShipped files');
const reg = rd('docs/LICENSING.md'), tokens = new Set([...reg.matchAll(/`([^`\n]+)`/g)].map(m => m[1]));
const covered = rel => tokens.has(rel) || [...tokens].some(t => t.endsWith('/') && rel.startsWith(t));
if (!ok(existsSync(dist), 'dist/ exists (run npm run build:site first)')) { console.log('\n' + bad + ' check(s) failed'); process.exit(1); }
const files = walk(dist).map(f => relative(dist, f).split('\\').join('/')).filter(f => f !== '.assetsignore'),      /* Wrangler reads it and never uploads it */
      loose = files.filter(f => !covered(f));
ok(loose.length === 0, files.length + ' shipped files are all in docs/LICENSING.md' + (loose.length ? ' · not listed: ' + loose.join(', ') : ''));
const served = (reg.split(/^## What the site serves$/m)[1] || '').split(/^### /m)[0], named = [...served.matchAll(/^\|\s*((?:`[^`]+`(?:,\s*)?)+)\s*\|/gm)].flatMap(m => [...m[1].matchAll(/`([^`]+)`/g)].map(x => x[1]));
const stale = named.filter(t => !t.endsWith('/') && !files.includes(t) && !/^(Path)$/.test(t));
ok(stale.length === 0, 'every file the register names is really shipped' + (stale.length ? ' · missing: ' + stale.join(', ') : ''));
ok(reg.includes('v' + ver), 'the register was audited for this version (v' + ver + ')');

/* pages: nothing hidden inside */
const pages = files.filter(f => /\.html$/.test(f));
for (const f of pages) {
  const s = readFileSync(join(dist, f), 'utf8'), uris = [...s.matchAll(/data:([a-z0-9.+\-/]+)[;,]/gi)].map(m => m[1].toLowerCase());
  const banned = uris.filter(u => /^(audio|video)\/|^image\/(png|jpe?g|gif|webp|avif|bmp)|octet-stream|wasm|zip/.test(u));
  ok(banned.length === 0, f + ': no embedded audio, video, raster image or binary (' + [...new Set(uris)].join(', ') + (banned.length ? ' · BANNED ' + banned.join(', ') : '') + ')');
  const blobs = [...s.matchAll(/[A-Za-z0-9+/=]{4000,}/g)].map(m => Buffer.from(m[0], 'base64')), kinds = blobs.map(b => b.subarray(0, 4).toString('latin1') === 'wOF2' ? 'font' : /^\s*<!doctype html/i.test(b.subarray(0, 64).toString('utf8')) ? 'page' : 'UNKNOWN');
  const inner = blobs.filter((_, i) => kinds[i] === 'page').map(b => b.toString('utf8')).join('\n');   // an embedded page (The Daily's About) gets the same scrutiny as the page around it
  ok(!kinds.includes('UNKNOWN'), f + ': every long encoded blob is a font or an embedded first-party page (' + (kinds.join(', ') || 'none') + ')');
  ok(!/<script[^>]+\bsrc=|<link[^>]+href=["']?https?:|<img[^>]+src=["']?https?:|<iframe|data:(audio|video|image\/(png|jpe?g|gif|webp))/i.test(inner), f + ': the embedded page loads nothing from anywhere');
  ok(!/<script[^>]+\bsrc=|<link[^>]+rel=["']?(stylesheet|preload|modulepreload)[^>]+href=["']?https?:/i.test(s), f + ': no external script or stylesheet tag');
}
const ws = readdirSync(join(root, 'src/fonts')).filter(f => /\.woff2$/.test(f));
const idx = readFileSync(join(dist, 'index.html'), 'utf8'), one = readFileSync(join(root, 'index.html'), 'utf8');
ok((one.match(/data:font\/woff2/g) || []).length === ws.length, 'the single-file index.html embeds exactly the ' + ws.length + ' fonts in src/fonts');
ok(!/data:font\/woff2/.test(idx) && ws.every(w => idx.includes('url(fonts/' + w + ')') && files.includes('fonts/' + w)), 'the site’s page uses the same ' + ws.length + ' fonts as files from this site (2.40)');
/* rooms: every one the page can load is shipped, from this site, with its hash */
{ const m = idx.match(/ROOM\.files=(\{[^}]*\});ROOM\.sri=(\{[^}]*\})/), rf = m ? JSON.parse(m[1]) : {}, rs = m ? JSON.parse(m[2]) : {}, list = Object.values(rf);
  ok(list.length > 0 && list.every(f => /^rooms\/[a-z]+\.[0-9a-f]{8}\.js$/.test(f) && files.includes(f)) && files.filter(f => f.startsWith('rooms/')).every(f => list.includes(f)), 'the page’s rooms are exactly the shipped rooms/ files, all from this site (' + list.join(', ') + ')');
  ok(Object.entries(rf).every(([id, f]) => rs[id] === 'sha384-' + createHash('sha384').update(readFileSync(join(dist, f))).digest('base64')), 'each room’s sha384 in the page matches the file');
  for (const f of list) { const c = readFileSync(join(dist, f), 'utf8'); ok(!/https?:\/\//.test(c.replace(/'https?:\/\/[^']*'|"https?:\/\/[^"]*"|`[^`]*`/g, '')) && !/\bimport\(|importScripts|new WebSocket|sendBeacon/.test(c), f + ': reaches no other site (no import, socket or beacon)'); } }

/* fonts */
console.log('\nFonts');
const notices = rd('THIRD_PARTY_NOTICES.md');
for (const w of ws) {
  const name = w.split('-')[0], OFL = 'src/fonts/OFL-' + name[0].toUpperCase() + name.slice(1) + '.txt';
  ok(has(OFL) && /SIL OPEN FONT LICENSE/i.test(rd(OFL)), name + ': licence text present (' + OFL + ')');
  ok(tokens.has('src/fonts/' + w) && new RegExp(name, 'i').test(notices) && /Copyright\b.*Project Authors/.test(rd(OFL).split('\n')[0]), name + ': in the register and the notices, copyright line present');
}
ok(files.includes('legal/index.html') && /SIL OPEN FONT LICENSE/.test(readFileSync(join(dist, 'legal/index.html'), 'utf8')) && /MIT License/.test(readFileSync(join(dist, 'legal/index.html'), 'utf8')), 'the site carries its own licence, notices and font licences at /legal/');

/* samples */
console.log('\nSample tracks');
const AUDIO = /\.(m4a|mp3|wav|ogg|oga|opus|flac|aac|webm|mp4|aif|aiff)$/i, sf = has('samples') ? readdirSync(join(root, 'samples')) : [], sa = sf.filter(f => AUDIO.test(f));
const sl = has('samples/LICENSE.md') ? rd('samples/LICENSE.md') : '', unlisted = sa.filter(f => !sl.includes(f));
ok(unlisted.length === 0, sa.length ? sa.length + ' sample track(s), each with a licence line in samples/LICENSE.md' + (unlisted.length ? ' · missing: ' + unlisted.join(', ') : '') : 'no audio is shipped');
const mf = JSON.parse(rd('samples/manifest.json')); ok((mf.tracks || []).length === sa.length, 'samples/manifest.json lists exactly the tracks present (' + (mf.tracks || []).length + ')');
const anyAudio = walk(root).filter(f => !/node_modules|[\\/]dist[\\/]|[\\/]test[\\/]|[\\/]\.git[\\/]/.test(f) && AUDIO.test(f));
ok(anyAudio.length === sa.length, 'no stray audio files anywhere else in the repository' + (anyAudio.length !== sa.length ? ': ' + anyAudio.map(f => relative(root, f)).join(', ') : ''));

/* ---------- 3 · hosts and network call sites ---------- */
console.log('\nNetwork surface');
const LOAD = ['cdn.jsdelivr.net', 'storage.googleapis.com'];                       // the only hosts the page may fetch from, only after a yes
const CONNECT = ['api.github.com'];                                                  // only if the person connects GitHub or opens the community gallery (part 74)
const LINKS = ['the-daily.studio', 'journal.the-daily.studio', 'github.com', 'www.linkedin.com', 'www.instagram.com', 'developers.google.com', 'www.w3.org', 'cash.app', 'venmo.com'];   // links the person clicks, or XML namespaces; never loaded (cash.app, venmo.com: a $cashtag or @name in the tip jar becomes a link there, for the audience to follow)
const srcFiles = [...readdirSync(join(root, 'src/parts')).filter(f => /\.js$/.test(f)).map(f => 'src/parts/' + f), 'src/body.html', 'src/styles.css', 'scripts/build.mjs'].filter(has);
const seen = new Map();
for (const f of srcFiles) for (const m of rd(f).matchAll(/https?:\/\/([a-z0-9.-]+)/gi)) { const h = m[1].toLowerCase().replace(/\.$/, ''); (seen.get(h) || seen.set(h, new Set()).get(h)).add(f.replace('src/parts/', '')); }
const unknownHosts = [...seen.keys()].filter(h => !LOAD.includes(h) && !CONNECT.includes(h) && !LINKS.includes(h) && h !== 'localhost');
ok(unknownHosts.length === 0, 'every web address in the source is a known host (' + [...seen.keys()].sort().join(', ') + ')' + (unknownHosts.length ? ' · NEW: ' + unknownHosts.map(h => h + ' in ' + [...seen.get(h)].join(', ')).join('; ') : ''));
const meta = (idx.match(/http-equiv="Content-Security-Policy" content="([^"]+)"/) || [])[1] || '', cspHosts = [...new Set(meta.match(/https:\/\/[a-z0-9.-]+/g) || [])].map(h => h.slice(8)).sort();
ok(cspHosts.join() === [...LOAD, ...CONNECT].sort().join(), 'the security policy lets the page connect to exactly ' + LOAD.concat(CONNECT).join(', ') + ' (' + cspHosts.join(', ') + ')');
ok(/default-src 'self'/.test(meta) && !/\*/.test(meta.replace(/\*\//g, '')), 'the security policy has no wildcard host');
const priv = rd('PRIVACY.md');
ok(CONNECT.every(h => priv.includes(h) && reg.includes(h)), 'PRIVACY.md and the register name ' + CONNECT.join(', ') + ' and when it is used');
ok(LOAD.every(h => priv.includes(h) && notices.includes(h === 'cdn.jsdelivr.net' ? 'jsDelivr' : 'Google') && reg.includes(h)), 'PRIVACY.md, the notices and the register all name both hosts');
const mpv = (rd('src/parts/09d-camfx.js').match(/tasks-vision@(\d+\.\d+\.\d+)/) || [])[1];
ok(mpv && notices.includes(mpv) && reg.includes(mpv), 'the MediaPipe version in the code (' + mpv + ') is the one in the notices and the register');
ok(['hand_landmarker.task', 'selfie_segmenter.tflite'].every(m => srcFiles.some(f => rd(f).includes(m)) && notices.includes(m) && reg.includes(m)), 'both model files named in the code are in the notices and the register');
ok(/mpConsent\(\)/.test(rd('src/parts/09d-camfx.js')) && /mpConsent\(\)\.then/.test(rd('src/parts/09d-camfx.js')), 'the only loader of MediaPipe asks first (mpConsent)');

/* every place the code can reach the network or load code from elsewhere */
const KNOWN = [
  [/^09d-camfx\.js$/, /import\('https:\/\/cdn\.jsdelivr\.net\/npm\/@mediapipe\/tasks-vision@\d+\.\d+\.\d+\/vision_bundle\.mjs'\)/, 'MediaPipe code, after consent'],
  [/^20-samples\.js$/, /fetch\('samples\//, 'sample list and tracks, same site'],
  [/^19-touch\.js$/, /serviceWorker\.register\('sw\.js'\)/, 'offline copy, same site'],
  [/^16-stems\.js$/, /new Worker\(url\)/, 'stem worker from a blob made in the page'],
  [/^85-stretch\.js$/, /new Worker\(url\)/, 'speed & key worker from a blob made in the page'],
  [/^00-rooms\.js$/, /createElement\('script'\)/, 'a room of the studio, from this site, checked by its hash (2.40)'],
  [/^74-github\.js$/, /fetch\(GH_API \+ path|fetch\('\/auth\/github\/refresh'/, 'GitHub, only after you connect it or open the gallery; the renewal is this site'],
  [/^63d-lyrichelp\.js$/, /fetch\(LH\.url\)/, 'the lyric helper’s word list (data/rhymes.txt), this site only, when the helper opens (2.58)'],
  [/^39d-drops\.js$/, /fetch\('\/drops\/api\/put'/, 'a song you choose to drop: this site only, for review, then public for 7 days (2.60)'],
  [/^89b-sendrec\.js$/, /fetch\('\/share\/(put|delete|report)?'/, 'recordings sent with a song link: this site only, sealed in the browser first, only when you tick it (2.54)'],
];
const NET = /createElement\(['"`]script['"`]\)|\bfetch\(|XMLHttpRequest|new WebSocket|EventSource\(|sendBeacon|importScripts\(|(?<![\w.$])import\(|new Worker\(|serviceWorker\.register|\.src\s*=\s*['"`]https?:/;
const hits = [], strange = [];
for (const f of srcFiles.filter(x => x.endsWith('.js'))) rd(f).split('\n').forEach((line, i) => {
  const code = line.replace(/\/\*.*?\*\//g, '').replace(/^\s*\/\/.*$|^\s*\*.*$/, ''); if (!NET.test(code)) return;
  const name = f.replace('src/parts/', ''), k = KNOWN.find(([fr, re]) => fr.test(name) && re.test(code)); k ? hits.push(name + ':' + (i + 1) + ' ' + k[2]) : strange.push(name + ':' + (i + 1) + '  ' + code.trim().slice(0, 110));
});
ok(strange.length === 0, hits.length + ' network or code-loading call sites, all known' + (strange.length ? ' · NEW (review, then add to KNOWN and to the privacy statement): \n    ' + strange.join('\n    ') : ''));

/* ---------- 4 · wording ---------- */
console.log('\nWording');
const OVER = /\b(100\s?% (private|offline|local|secure|safe)|completely offline|zero (network|requests)|never (connects|touches the network)|air-?gapped|military-grade|bank-level|gdpr[- ]compliant|totally private)\b/i;
const say = [...srcFiles, 'README.md', 'PRIVACY.md', 'SECURITY.md', 'docs/USER_GUIDE.md', 'docs/HOSTING.md', 'docs/SECURITY_MODEL.md'].filter(has), over = [];
for (const f of say) rd(f).split('\n').forEach((l, i) => { const m = OVER.exec(l); if (m) over.push(f + ':' + (i + 1) + ' "' + m[0] + '"'); });
ok(over.length === 0, 'no over-claiming phrases in the app text or documents' + (over.length ? ' · ' + over.join('; ') : ''));
ok(/does not operate user accounts, advertising, behavioural analytics/i.test(priv) && /can be sent over the network/i.test(priv) && /What is kept/i.test(priv), 'PRIVACY.md says what is processed, what can be transmitted and what is retained');
ok(!/collects nothing/i.test(priv), 'PRIVACY.md does not say the site "collects nothing" (it does say what Cloudflare, GitHub and the hosted features hold)');

/* ---------- 4b · the legal documents ---------- */
console.log('\nLegal documents');
{
  const terms = rd('TERMS.md'), comm = has('COMMUNITY.md') ? rd('COMMUNITY.md') : '', sec = rd('SECURITY.md'), legal = has('dist/legal/index.html') ? rd('dist/legal/index.html') : '';
  ok(/## Who runs this/.test(terms) && /Tehau DeBarthe/.test(terms) && /independent developer/.test(terms) && /Security and contact/.test(terms), 'the terms say who operates the service and where to reach them');
  const need = [['acceptable use', /## Using the service/], ['suspension', /## Suspension and removal/], ['indemnity', /## Claims about what you share \(indemnity\)/], ['disputes and governing law', /## Disputes and governing law/], ['severability', /## If part of these terms does not work/], ['entire agreement', /## The whole agreement/], ['termination or discontinuation', /## If a feature, or the service, ends/], ['governing law named (Kansas)', /governed by the laws of the State of Kansas/], ['no warranty', /## No warranty\n\nthe-daily\.studio and its hosted features are provided "as is" and "as available"/], ['limitation of liability', /## Limitation of liability\n\nTo the extent permitted by law, the operator is not liable for indirect, incidental, special, consequential, or punitive damages/], ['ownership of user content', /You keep ownership of content you create or upload/], ['copyright takedown by email', /Copyright complaints\.\*\* If you believe material on the service infringes your copyright, email <tehau@the-daily\.studio>/]];
  const missing = need.filter(([, re]) => !re.test(terms)).map(([n]) => n);
  ok(missing.length === 0, 'the terms cover acceptable use, suspension, indemnity, disputes, severability, the whole agreement and discontinuation' + (missing.length ? ' · MISSING: ' + missing.join(', ') : ''));
  ok(/## Copyright complaints/.test(comm) && /Counter-notice/.test(comm) && /Repeat infringers/.test(comm) && /## How review and removal work/.test(comm), 'the community and sharing policy covers review, reports, copyright complaints, counter-notices and repeat infringers');
  ok(/## Who is responsible, and how to reach them/.test(priv) && /## Children/.test(priv) && /not directed at children under 13/.test(priv), 'the privacy statement names the person responsible and says how children are handled');
  ok(/Who to contact, and how/.test(sec) && /advisories\/new/.test(sec) && /copyright complaint/i.test(sec) && /privacy request/i.test(sec), 'SECURITY.md lists where to send security reports, privacy requests and copyright complaints');
  const mails = [...new Set((terms + priv + comm + sec).match(/[a-z0-9._-]+@the-daily\.studio/g) || [])].sort();
  ok(mails.length > 0 && mails.every(m => /^(tehau|support)@/.test(m)) && /tehau@the-daily\.studio/.test(sec) && /tehau@the-daily\.studio/.test(comm) && /tehau@the-daily\.studio/.test(priv), 'the legal documents give one contact address for legal, privacy and copyright matters and one for help (' + mails.join(', ') + ')');
  ok(['terms', 'privacy', 'licences', 'community', 'contact'].every(id => new RegExp('<section id="' + id + '">').test(legal)) && /id="licence"/.test(legal) && /id="notices"/.test(legal) && /id="fonts"/.test(legal), 'the legal page has all five destinations (terms, privacy, licences, community, contact), and the old licence, notices and fonts anchors still work');
  /* the privacy claim is only as current as its last verification */
  const { readVerification, withTable } = await import('./privacy-block.mjs'), vf = readVerification(root);
  ok(!!vf && vf.version === ver, 'the privacy verification (docs/verification.json) is for this version' + (vf ? ' (it says ' + vf.version + ', this is ' + ver + ')' : ' (there is none)') + (vf && vf.version === ver ? '' : ' · run: npm run build:site && npm run verify:privacy'));
  ok(withTable(priv, vf) === priv, 'the table under “How this is checked” in PRIVACY.md is the recorded result, not hand-edited · run: npm run verify:privacy');
}

/* ---------- 5 · the repository (2.87.2): the CI that runs on a public repository ---------- */
console.log('\nRepository');
{
  const wfDir = '.github/workflows', wfs = has(wfDir) ? readdirSync(join(root, wfDir)).filter(f => /\.ya?ml$/.test(f)) : [], uses = [];
  wfs.forEach(f => rd(wfDir + '/' + f).split('\n').forEach((l, i) => { const m = /^\s*-?\s*uses:\s*(\S+)/.exec(l); if (m && !m[1].startsWith('./')) uses.push([f + ':' + (i + 1), m[1]]); }));
  const loose = uses.filter(([, u]) => !/@[0-9a-f]{40}$/.test(u));
  ok(uses.length > 0 && loose.length === 0, uses.length + ' workflow actions, each pinned to a full commit' + (loose.length ? ' · NOT PINNED: ' + loose.map(([w, u]) => w + ' ' + u).join('; ') : ''));
  ok(wfs.every(f => /^permissions:/m.test(rd(wfDir + '/' + f))), 'every workflow sets its token permissions at the top (read-only unless a job asks for more)');
  ok(wfs.every(f => !/pull_request_target|workflow_run/.test(rd(wfDir + '/' + f).replace(/^\s*#.*$/gm, ''))) && wfs.every(f => !/\bsecrets\./.test(rd(wfDir + '/' + f).replace(/^\s*#.*$/gm, ''))), 'no workflow runs a change from a fork with the repository\u2019s secrets (no pull_request_target, workflow_run or secrets)');
  ok(has('.github/CODEOWNERS') && /advisories\/new|private vulnerability/i.test(rd('SECURITY.md')) && has('docs/REPO_SECURITY.md'), 'CODEOWNERS, the reporting route in SECURITY.md and the settings guide (docs/REPO_SECURITY.md) are in the repository');
}

console.log('\nShipped files:');
for (const f of files.sort()) console.log('  ' + String(statSync(join(dist, f)).size).padStart(9) + '  ' + f);
console.log(bad ? `\n${bad} check(s) failed` : '\naudit passed'); process.exit(bad ? 1 : 0);
