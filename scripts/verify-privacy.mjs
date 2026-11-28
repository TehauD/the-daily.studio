#!/usr/bin/env node
/* npm run verify:privacy: run the privacy test against this build and, only if every check passes, record the result
   (docs/verification.json) and write it into the "How this is checked" table in PRIVACY.md.
   Run after `npm run build:site`. Release checklist: docs/RELEASE.md. */
import { spawnSync } from 'node:child_process';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const r = spawnSync(process.execPath, [join(root, 'test', 'e2e-privacy.cjs')], { cwd: root, stdio: 'inherit', env: { ...process.env, RECORD_VERIFICATION: '1' } });
if (r.status !== 0) { console.error('\nThe privacy test did not pass, so nothing was recorded.'); process.exit(r.status || 1); }
console.log('\nRecorded in docs/verification.json and PRIVACY.md.');
