/* The "How this is checked" table in PRIVACY.md, written from docs/verification.json (which the privacy test writes, only when every check passed).
   One place builds the table, so the test that writes it and the audit that checks it can never disagree.  */
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const START = '<!-- verification:start -->', END = '<!-- verification:end -->';

export function readVerification(root) {
  const f = join(root, 'docs', 'verification.json');
  if (!existsSync(f)) return null;
  try { return JSON.parse(readFileSync(f, 'utf8')); } catch { return null; }
}

/** the Markdown table for a recorded result (or a plain "not verified yet" when there is none) */
export function verificationTable(v) {
  if (!v) return '| Check | Result |\n| --- | --- |\n| Automated privacy test | Not run yet for this page |';
  return [
    '| Check | Result |', '| --- | --- |',
    '| Application version | ' + v.version + ' |',
    '| Last verified | ' + v.date + ' |',
    '| Automated privacy test | Passed (' + v.checks + ' checks, ' + v.browser + ') |',
    '| Network allowlist | Passed: a whole session made no request to any site outside the list above |',
    '| Storage audit | Passed: only the app’s own `fw.*` keys and databases, and no cookies |',
    '| Camera and hand tracking | Passed: they ask before anything is downloaded, and “no” stays offline |',
  ].join('\n');
}

/** PRIVACY.md with the block between the markers replaced by the table */
export function withTable(text, v) {
  const a = text.indexOf(START), b = text.indexOf(END);
  if (a < 0 || b < a) throw new Error('PRIVACY.md has no verification markers');
  return text.slice(0, a + START.length) + '\n' + verificationTable(v) + '\n' + text.slice(b);
}

export function syncPrivacy(root) {
  const f = join(root, 'PRIVACY.md'), cur = readFileSync(f, 'utf8'), next = withTable(cur, readVerification(root));
  if (next !== cur) writeFileSync(f, next);
  return next !== cur;
}

export function recordVerification(root, { version, checks, browser }) {
  const v = { version, date: new Date().toISOString().slice(0, 10), checks, browser, result: 'passed' };
  writeFileSync(join(root, 'docs', 'verification.json'), JSON.stringify(v, null, 2) + '\n');
  syncPrivacy(root);
  return v;
}
