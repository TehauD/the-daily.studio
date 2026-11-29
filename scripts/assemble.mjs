#!/usr/bin/env node
/* Builds the app, then copies exactly the files a static host should serve into ./dist (used by Cloudflare Workers Builds).
     npm run build:site */
import { cpSync, existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { PAGES, renderPage, SITE, apiCatalog, agentToolsJson } from './seo-pages.mjs';
import { backstagePages } from './backstage-pages.mjs';
import { pageMarkdown, homeMarkdown, llmsFull } from './markdown-pages.mjs';
import { minifyJS, minifyCSS, tokens } from './minify.mjs';
/** 2.65.1: a small page's one <script> and its <style> minified; the script's tokens must be the same before and after, or the build stops */
const sig = x => tokens(x).filter(t => t.t !== 'ws' && t.t !== 'nl').map(t => t.t + ':' + t.v).join('\u0001');
function minPage(src, what) {
  return src.replace(/<script>([\s\S]*?)<\/script>/, (all, js) => { const m = minifyJS(js); if (sig(m) !== sig(js)) throw new Error('minifying ' + what + ' changed its script'); return '<script>' + m + '</script>'; })
    .replace(/<style>([\s\S]*?)<\/style>/g, (all, css) => '<style>' + minifyCSS(css) + '</style>');
}
const root = join(dirname(fileURLToPath(import.meta.url)), '..'), out = join(root, 'dist');
execFileSync(process.execPath, [join(root, 'scripts', 'build.mjs')], { stdio: 'inherit' });
rmSync(out, { recursive: true, force: true }); mkdirSync(join(out, 'journal'), { recursive: true });
/* the page, its service worker and the rooms: the site's own lighter build (2.40, scripts/rooms.mjs); index.html in the repository stays one complete file */
execFileSync(process.execPath, [join(root, 'scripts', 'build.mjs'), '--site'], { stdio: 'inherit' });
for (const f of ['manifest.webmanifest', 'robots.txt', 'sitemap.xml', 'llms.txt', '404.html']) cpSync(join(root, f), join(out, f));
/* 2.53.1: files Cloudflare must never upload, even if one ended up here (the folder is built fresh, so this is a second guard) */
writeFileSync(join(out, '.assetsignore'), ['.env', '.env.*', '.dev.vars', '.dev.vars.*', '.git', '.wrangler', 'node_modules', '*.pem', '*.key', '*.p12', 'package.json', 'package-lock.json', 'wrangler.*'].join('\n') + '\n');
mkdirSync(join(out, 'data'), { recursive: true }); cpSync(join(root, 'data', 'rhymes.txt'), join(out, 'data', 'rhymes.txt'));      /* the lyric helper's words (2.58), fetched the first time it opens */
mkdirSync(join(out, '.well-known'), { recursive: true }); cpSync(join(root, '.well-known', 'security.txt'), join(out, '.well-known', 'security.txt'));      /* how to report a security problem (2.49.2) */
cpSync(join(root, 'icons'), join(out, 'icons'), { recursive: true });
/* 2.87.1: the two icon addresses browsers and crawlers try at the root before reading the page's <link>s; without them each visit was a 404 */
/* 2.87.1: the API catalog (RFC 9727) for the one API the studio has, the agent tools that run in the page, and their description */
writeFileSync(join(out, '.well-known', 'api-catalog'), apiCatalog()); writeFileSync(join(out, 'agent-tools.json'), agentToolsJson(JSON.parse(readFileSync(join(root, 'test', 'agent-contract.json'), 'utf8'))));
cpSync(join(root, 'icons', 'favicon.ico'), join(out, 'favicon.ico')); cpSync(join(root, 'icons', 'apple-touch-icon.png'), join(out, 'apple-touch-icon.png'));
if (existsSync(join(root, 'samples'))) cpSync(join(root, 'samples'), join(out, 'samples'), { recursive: true });
cpSync(join(root, 'journal', 'index.html'), join(out, 'journal', 'index.html'));
/* 2.50: the page that moves a journal from the old address (served at /journal/ on the site) and the one that receives it (served at /move/ on
   journal.<site>); each allows only its own script, by hash */
/* Drops (2.60): the public page and the owner's review page, each with one script allowed by its hash */
mkdirSync(join(out, 'drops', 'review'), { recursive: true });
for (const [f, to] of [['index.html', 'drops/index.html'], ['review.html', 'drops/review/index.html']]) {
  const src = minPage(readFileSync(join(root, 'drops', f), 'utf8'), 'drops/' + f), m = src.match(/<script>([\s\S]*?)<\/script>/); if (!m || !src.includes('__SCRIPT_HASH__')) throw new Error('drops/' + f + ' needs one <script> and the __SCRIPT_HASH__ placeholder');
  writeFileSync(join(out, to), src.replace('__SCRIPT_HASH__', 'sha256-' + createHash('sha256').update(m[1]).digest('base64')));
}
for (const f of ['moving.html', 'move.html']) {
  const src = minPage(readFileSync(join(root, 'journal', f), 'utf8'), 'journal/' + f), m = src.match(/<script>([\s\S]*?)<\/script>/); if (!m || !src.includes('__SCRIPT_HASH__')) throw new Error('journal/' + f + ' needs one <script> and the __SCRIPT_HASH__ placeholder');
  writeFileSync(join(out, 'journal', f), src.replace('__SCRIPT_HASH__', 'sha256-' + createHash('sha256').update(m[1]).digest('base64')));
}

/* /guide/: the public pages that say what the studio does (one question per page), each with its own title, description, canonical link and structured data.
   Written by scripts/seo-pages.mjs; the pictures are the small WebP files in site/img (see docs/OPERATIONS.md). */
{
  const pkg = JSON.parse(readFileSync(join(root, 'package.json'), 'utf8')), log = readFileSync(join(root, 'CHANGELOG.md'), 'utf8').match(/^## (\d+\.\d+\.\d+) — (\d{4}-\d{2}-\d{2})/m), modified = log ? log[2] : new Date().toISOString().slice(0, 10);
  for (const p of PAGES) {
    const dir = p.slug === 'guide' ? join(out, 'guide') : join(out, 'guide', p.slug); mkdirSync(dir, { recursive: true });
    writeFileSync(join(dir, 'index.html'), renderPage(p, { version: pkg.version, modified }));
    writeFileSync(join(dir, 'index.md'), pageMarkdown(p, { version: pkg.version, modified }));      /* 2.87.1: the same page as Markdown, for a request that asks for text/markdown */
  }
  writeFileSync(join(out, 'index.md'), homeMarkdown(pkg.version)); writeFileSync(join(out, 'llms-full.txt'), llmsFull(pkg.version, modified));
  if (existsSync(join(root, 'site', 'img'))) cpSync(join(root, 'site', 'img'), join(out, 'guide', 'img'), { recursive: true });
  /* the studio's own two fonts (the same files index.html embeds), so the guide pages look like the studio */
  mkdirSync(join(out, 'fonts'), { recursive: true }); for (const f of ['inter-latin-wght.woff2', 'montserrat-latin-wght.woff2']) cpSync(join(root, 'src', 'fonts', f), join(out, 'fonts', f));
}

/* /backstage/: the hidden pages for developers who found the door (scripts/backstage-pages.mjs), and /humans.txt. Not in the sitemap, noindex, and turned
   away in robots.txt; each page checks this browser for a Backstage pass before it shows anything. */
{
  const pkg = JSON.parse(readFileSync(join(root, 'package.json'), 'utf8')), log = readFileSync(join(root, 'CHANGELOG.md'), 'utf8').match(/^## (\d+\.\d+\.\d+) — (\d{4}-\d{2}-\d{2})/m);
  const build = (readFileSync(join(out, 'index.html'), 'utf8').match(/BUILD\s*=\s*'([0-9a-f]{7})'/) || [])[1] || 'dev';
  const { files } = backstagePages({ root, version: pkg.version, build, modified: log ? log[2] : new Date().toISOString().slice(0, 10), repo: SITE.repo, origin: SITE.origin, author: SITE.author + ' (' + SITE.authorAlt + ')' });
  for (const [rel, text] of files) { mkdirSync(dirname(join(out, rel)), { recursive: true }); writeFileSync(join(out, rel), text); }
}

/* /legal/: the licence, the third-party notices, the privacy statement and the two font licences as one plain page, so the notices travel with the site
   (the SIL Open Font Licence asks that its text accompany the fonts; MIT asks that the notice stay with the software). Built from the files in this repository. */
mkdirSync(join(out, 'legal'), { recursive: true });
{
  const repo = 'https://github.com/TehauD/the-daily.studio/blob/main/', slug = x => x.toLowerCase().replace(/[^a-z0-9 -]/g, '').trim().replace(/ +/g, '-');
  const rd = f => readFileSync(join(root, f), 'utf8'), esc = x => x.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const inline = x => esc(x).replace(/&lt;(https:\/\/[^\s&]+)&gt;/g, '<a href="$1" rel="noopener noreferrer">$1</a>').replace(/&lt;([a-z0-9._-]+@[a-z0-9.-]+\.[a-z]+)&gt;/g, '<a href="mailto:$1">$1</a>').replace(/`([^`]+)`/g, '<code>$1</code>').replace(/\*\*([^*]+)\*\*/g, '<b>$1</b>').replace(/\*([^*\s][^*]*)\*/g, '<i>$1</i>').replace(/\[([^\]]+)\]\(((?:https?:|#)[^)\s]+)\)/g, (_, t, u) => '<a href="' + u + '"' + (u[0] === '#' ? '' : ' rel="noopener noreferrer"') + '>' + t + '</a>').replace(/\[([^\]]+)\]\(([\w./-]+\.(?:md|txt))(#[\w-]+)?\)/g, (_, t, u, a) => '<a href="' + repo + u + (a || '') + '" rel="noopener noreferrer">' + t + '</a>').replace(/&lt;(https?:[^&\s]+)&gt;/g, '<a href="$1" rel="noopener noreferrer">$1</a>');
  const md = src => {   // the small subset these files use: headings, paragraphs, bullets, tables
    const lines = src.replace(/\r/g, '').split('\n'), o = []; let list = '', tbl = null, para = [];
    const flush = () => { if (para.length) { o.push('<p>' + inline(para.join(' ')) + '</p>'); para = []; } }, endList = () => { if (list) { o.push('</' + list + '>'); list = ''; } };
    const endTbl = () => { if (tbl) { o.push('<table>' + tbl.map((r, i) => '<tr>' + r.map(c => (i ? '<td>' : '<th>') + inline(c.trim()) + (i ? '</td>' : '</th>')).join('') + '</tr>').join('') + '</table>'); tbl = null; } };
    for (const l of lines) {
      let m;
      if (/^\s*\|.*\|\s*$/.test(l)) { flush(); endList(); const cells = l.trim().replace(/^\||\|$/g, '').split('|'); if (cells.every(c => /^\s*:?-{3,}:?\s*$/.test(c))) continue; (tbl = tbl || []).push(cells); continue; }
      endTbl();
      if ((m = /^(#{1,3})\s+(.*)$/.exec(l))) { flush(); endList(); o.push('<h' + (m[1].length + 1) + ' id="' + slug(m[2]) + '">' + inline(m[2]) + '</h' + (m[1].length + 1) + '>'); }
      else if ((m = /^\s*(?:([-*])|\d+\.)\s+(.*)$/.exec(l))) { flush(); const kind = m[1] ? 'ul' : 'ol'; if (list !== kind) { endList(); o.push('<' + kind + '>'); list = kind; } o.push('<li>' + inline(m[2]) + '</li>'); }
      else if (!l.trim()) { flush(); endList(); }
      else para.push(l.trim());
    }
    flush(); endList(); endTbl(); return o.join('\n');
  };
  const pre = t => '<pre>' + esc(t.trim()) + '</pre>';
  /* drops whole-line HTML comments (the verification markers) by line, not by pattern, so nothing like "<!<!---->--" can be left over; every other character goes through esc() anyway */
  const noComments = t => t.split('\n').filter(l => !(l.trim().startsWith('<!--') && l.trim().endsWith('-->'))).join('\n');
  const page = `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src 'unsafe-inline'; img-src data:; base-uri 'none'; form-action 'none'">
<meta name="robots" content="noindex"><title>Legal: terms, privacy, licences, community policy and contact — the-daily.studio</title>
<style>:root{color-scheme:light dark}body{margin:0;font:16px/1.55 system-ui,-apple-system,Segoe UI,Roboto,sans-serif;background:Canvas;color:CanvasText}main{max-width:820px;margin:0 auto;padding:24px 16px 64px}h1{font-size:26px;margin:.2em 0}h2{font-size:21px;margin:1.6em 0 .4em;padding-top:.6em;border-top:1px solid color-mix(in srgb,CanvasText 18%,transparent)}h3,h4{margin:1.2em 0 .3em}a{color:LinkText}code,pre{font:13px/1.45 ui-monospace,Menlo,Consolas,monospace}pre{white-space:pre-wrap;overflow-wrap:anywhere;background:color-mix(in srgb,CanvasText 7%,transparent);padding:12px;border-radius:8px}table{border-collapse:collapse;width:100%;font-size:14px;display:block;overflow-x:auto}th,td{border:1px solid color-mix(in srgb,CanvasText 22%,transparent);padding:6px 9px;text-align:left;vertical-align:top}nav a{margin-right:14px}</style></head><body><main>
<p><a href="../">← the-daily.studio</a></p><h1>Legal</h1><p>Terms, privacy, open-source licences, the community and sharing policy, and how to contact the person who runs this.</p>
<nav aria-label="Legal documents"><a href="#terms">Terms of service</a><a href="#privacy">Privacy policy</a><a href="#licences">Open-source licences</a><a href="#community">Community &amp; sharing</a><a href="#contact">Security &amp; contact</a></nav>
<section id="terms">${md(rd('TERMS.md').replace(/^# /, '## '))}</section>
<section id="privacy">${md(noComments(rd('PRIVACY.md')).replace(/^# /, '## '))}</section>
<section id="licences"><h2>Open-source licences</h2><p>The studio’s own code is MIT-licensed. Below: that licence, the third-party code, models and attribution, and the font licences.</p></section>
<section id="licence"><h2>Licence</h2>${pre(rd('LICENSE'))}</section>
<section id="notices">${md(rd('THIRD_PARTY_NOTICES.md').replace(/^# /, '## '))}</section>
<section id="fonts"><h2>Font licences</h2><h3>Inter</h3>${pre(rd('src/fonts/OFL-Inter.txt'))}<h3>Montserrat</h3>${pre(rd('src/fonts/OFL-Montserrat.txt'))}</section>
<section id="community">${md(rd('COMMUNITY.md').replace(/^# /, '## '))}</section>
<section id="contact">${md(rd('SECURITY.md').replace(/^# /, '## '))}</section>
</main></body></html>`;
  writeFileSync(join(out, 'legal', 'index.html'), page);
}
/* Response headers (Cloudflare _headers). The studio page gets the same policy as its <meta> CSP plus frame-ancestors, which only works as a header.
   The CSP is scoped to the studio page only: /journal/ carries its own policy in its own <meta>, and headers from several matching rules are combined. */
const html = readFileSync(join(out, 'index.html'), 'utf8'), m = html.match(/http-equiv="Content-Security-Policy" content="([^"]+)"/);
if (!m) throw new Error('index.html has no Content-Security-Policy meta; refusing to build a site without one');
const csp = m[1].trim().replace(/;$/, '') + "; frame-ancestors 'none'";
const common = `  X-Content-Type-Options: nosniff
  X-Frame-Options: DENY
  Referrer-Policy: no-referrer
  Strict-Transport-Security: max-age=31536000
  Cross-Origin-Opener-Policy: same-origin
  Permissions-Policy: microphone=(self), camera=(self), midi=(self), display-capture=(self), geolocation=(), payment=(), usb=(), serial=()`;
/* the Markdown twins are named one by one (a pattern in the middle of a path is not something every host reads the same way); /guide/* already gives them their cache rule */
const mdHeaders = ['/index.md', '/guide/index.md', ...PAGES.filter(p => p.slug !== 'guide').map(p => '/guide/' + p.slug + '/index.md')].map(u => u + '\n  Content-Type: text/markdown; charset=utf-8\n').join('');
writeFileSync(join(out, '_headers'), `/*
${common}
/
  Content-Security-Policy: ${csp}
  Cache-Control: no-cache, no-transform
  Vary: Accept
  Link: </.well-known/api-catalog>; rel="api-catalog"
/index.html
  Content-Security-Policy: ${csp}
  Cache-Control: no-cache, no-transform
/sw.js
  Cache-Control: no-cache
/manifest.webmanifest
  Cache-Control: no-cache
/journal/*
  Cache-Control: no-cache, no-transform
/legal/*
  Cache-Control: no-cache, no-transform
/guide/*
  Cache-Control: no-cache, no-transform
  Vary: Accept
${mdHeaders}/.well-known/api-catalog
  Content-Type: application/linkset+json
  Cache-Control: no-cache
/agent-tools.json
  Content-Type: application/json
  Cache-Control: no-cache
/llms-full.txt
  Content-Type: text/markdown; charset=utf-8
  Cache-Control: no-cache
/favicon.ico
  Cache-Control: public, max-age=604800
/apple-touch-icon.png
  Cache-Control: public, max-age=604800
/backstage/*
  Cache-Control: no-cache, no-transform
  X-Robots-Tag: noindex, nofollow
/humans.txt
  Cache-Control: no-cache
/icons/*
  Cache-Control: public, max-age=604800
/data/*
  Cache-Control: public, max-age=604800
/fonts/*
  Cache-Control: public, max-age=2592000
/rooms/*
  Cache-Control: public, max-age=31536000, immutable
/guide/img/*
  Cache-Control: public, max-age=604800
`);
console.log('dist/ ready');
