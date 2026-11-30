# Cloudflare setup checklist

Everything the site owner does in Cloudflare (and GitHub) to run the-daily.studio, in order, from 2.53.1. Each step says where to click and how to check it worked. The background is in [HOSTING.md](HOSTING.md), [GITHUB.md](GITHUB.md) and [SECURITY_MODEL.md](SECURITY_MODEL.md).

**What needs the Worker, and what doesn't:**

| Feature | Needs Cloudflare setup? |
| --- | --- |
| Song links (▶ Play it, writing together by passing a song back and forth), the share page, chord sheets with a QR code | **No.** The song is inside the link; no server sees it. Works as soon as the site is live. |
| GitHub sync, **Share looks and rigs**, the community gallery, with a pasted token | **No.** The browser talks to GitHub directly. |
| **Sign in with GitHub** (one click instead of a token) | **Yes:** a GitHub App, two Worker secrets and the app's public id in the code (Part D). |
| The Daily at `journal.the-daily.studio` | The custom domain (Part B). |
| **Drops** (2.60): finished songs public for 7 days, after your review | **Yes, when you want it:** a public R2 bucket, its address, and the steps in Part H. Off until then. |
| **Send with recordings** (2.54): takes travel with a song link for 7 days | **Yes:** an R2 bucket with a 7-day rule, bound to the Worker as `SHARES` (Part G). Uses Sign in with GitHub (Part D). |

---

## Part A: Builds and deploys

**Workers & Pages ▸ the-daily-studio ▸ Settings ▸ Build**

| Setting | Value |
| --- | --- |
| Git repository | `TehauD/the-daily.studio` |
| Production branch | `main` |
| Build command | `npm run build:site && npm run verify:site` |
| Deploy command | `npx wrangler@4 deploy` |
| Non-production branch builds | off. Since 2.53.1 versions have no preview address (`preview_urls: false`), so a branch build has nothing to open; test locally with `npx wrangler dev`. |
| Build variables | none needed |

- `@4` makes sure the deploy uses Wrangler 4. `run_worker_first` as a list needs 4.20 or later; with an older Wrangler the deploy fails rather than serving a wrong site.
- `verify:site` is the gate: if it fails, the deploy stops and the previous version stays live.

**Check:** after merging to `main`, the build log ends with `site verified`, `audit passed` and a deployed version. Then `https://the-daily.studio/humans.txt` shows the new version and build.

## Part B: Domains and DNS

**Workers & Pages ▸ the-daily-studio ▸ Settings ▸ Domains & Routes**
- [ ] `the-daily.studio`: Custom domain.
- [ ] `journal.the-daily.studio`: Custom domain.
- [ ] **No `workers.dev` route.** The deploy turns it off (`workers_dev: false`). If the dashboard still lists one after the first 2.53.1 deploy, disable it there.
- [ ] **Preview URLs: off** (the deploy turns them off too).

**the-daily.studio ▸ DNS ▸ Records**
- [ ] The two custom domains show as Worker records (Cloudflare makes them; don't edit them).
- [ ] **Delete anything else that points somewhere**: old GitHub Pages `A`/`AAAA` records (`185.199.108–111.153`), a `CNAME` to `*.github.io`, a `CNAME` to `*.azurewebsites.net`, or any record you don't recognise. A leftover record pointing at a service you no longer own can be taken over by someone else.
- [ ] `www`: either leave it out (it doesn't resolve today), or add it as a custom domain and a redirect rule (*Rules ▸ Redirect Rules*: hostname equals `www.the-daily.studio` → `https://the-daily.studio${path}`, 301).
- [ ] Keep `TXT` records for email (SPF, DKIM, DMARC) if you use the domain for email. If you don't, add `v=spf1 -all` and `_dmarc` with `v=DMARC1; p=reject` so no one can send mail as the domain.

**SSL/TLS**
- [ ] *Overview*: **Full (strict)**.
- [ ] *Edge Certificates*: **Always Use HTTPS** on; **Minimum TLS Version 1.2**; **TLS 1.3** on. Leave HSTS off here: the site already sends `Strict-Transport-Security` itself.

**GitHub:** in the repository's *Settings ▸ Pages*, make sure Pages is **off** (no source). Then nothing else serves the repository's files.

## Part C: Security settings

**Security ▸ WAF**
- [ ] *Managed rules*: turn on the **Cloudflare Free Managed Ruleset** (or the full managed ruleset on a paid plan).
- [ ] *Rate limiting rules* ▸ Create rule (the free plan includes one):
  - Name: `auth`
  - If: URI Path starts with `/auth/`
  - Same characteristics: IP
  - When rate exceeds: **20 requests per 10 seconds**
  - Then: **Block** for 10 seconds
  
  A person signing in makes two or three requests, so only scripts hit this.
- [ ] *Custom rules* (2.69) ▸ Create rule: blocks the usual scanner-bait paths at Cloudflare's edge, before the Worker ever runs. It is wider than the Worker's list (`worker/honeypot.mjs`), because a rule here can match any part of a path or its ending, while the Worker only sees the exact paths and folders listed in `wrangler.jsonc`:
  - Name: `honeypot-block`
  - Use the **Expression Editor** (not the dropdown builder) and paste:
    ```
    (
      lower(http.request.uri.path) contains "/.env"
      or lower(http.request.uri.path) contains "/.git"
      or lower(http.request.uri.path) contains "/.svn"
      or lower(http.request.uri.path) contains "/.hg"
      or lower(http.request.uri.path) contains "/.docker"
      or lower(http.request.uri.path) contains "/.aws"
      or lower(http.request.uri.path) contains "/.ssh"
      or lower(http.request.uri.path) contains "/.terraform"
      or lower(http.request.uri.path) contains "/.vscode"
      or lower(http.request.uri.path) contains "/.idea"
      or lower(http.request.uri.path) contains "/.ds_store"
      or lower(http.request.uri.path) contains "/.htaccess"
      or lower(http.request.uri.path) contains "/.htpasswd"
      or lower(http.request.uri.path) contains "/wp-"
      or lower(http.request.uri.path) contains "/xmlrpc.php"
      or lower(http.request.uri.path) contains "/phpmyadmin"
      or lower(http.request.uri.path) contains "/adminer"
      or lower(http.request.uri.path) contains "/cgi-bin"
      or lower(http.request.uri.path) contains "/web-inf"
      or lower(http.request.uri.path) contains "/vendor/phpunit"
      or lower(http.request.uri.path) contains "/telescope/requests"
      or lower(http.request.uri.path) contains "/actuator"
      or lower(http.request.uri.path) contains "/_profiler"
      or lower(http.request.uri.path) contains "/server-status"
      or lower(http.request.uri.path) contains "/server-info"
      or lower(http.request.uri.path) contains "/id_rsa"
      or lower(http.request.uri.path) in {"/api/config" "/config" "/config.json" "/config.yml" "/config.js"}
      or ends_with(lower(http.request.uri.path), ".php")
      or ends_with(lower(http.request.uri.path), ".asp")
      or ends_with(lower(http.request.uri.path), ".aspx")
      or ends_with(lower(http.request.uri.path), ".jsp")
      or ends_with(lower(http.request.uri.path), ".cgi")
      or ends_with(lower(http.request.uri.path), ".sql")
      or ends_with(lower(http.request.uri.path), ".sql.gz")
      or ends_with(lower(http.request.uri.path), ".sqlite")
      or ends_with(lower(http.request.uri.path), ".sqlite3")
      or ends_with(lower(http.request.uri.path), ".bak")
      or ends_with(lower(http.request.uri.path), ".backup")
      or ends_with(lower(http.request.uri.path), ".old")
      or ends_with(lower(http.request.uri.path), ".orig")
      or ends_with(lower(http.request.uri.path), ".swp")
      or ends_with(lower(http.request.uri.path), ".zip")
      or ends_with(lower(http.request.uri.path), ".tar.gz")
      or ends_with(lower(http.request.uri.path), ".tgz")
      or ends_with(lower(http.request.uri.path), ".7z")
      or lower(http.user_agent) contains "tlm-audit-scanner"
    )
    ```
  - Then: **Block**.
  - **What it matches:** hidden tooling folders and files (`/.env`, `/.git`, `/.svn`, `/.aws`, `/.ssh`, `/.vscode`, `/.DS_Store`, `/.htaccess`…), WordPress and PHP stacks (`/wp-`, `xmlrpc.php`, phpMyAdmin, Adminer, phpunit), Java and server-status endpoints (`/actuator`, `/web-inf`, `/server-status`), a few config paths (`/config`, `/config.json`, `/api/config`), and anything *ending* in a file type this site never serves (`.php`, `.asp`, `.jsp`, `.sql`, `.bak`, `.zip`, `.tar.gz`…). It also blocks one known abusive scanner by its User-Agent (`tlm-audit-scanner`). The path is lower-cased first, so `/.ENV` and `/WP-Login.php` match too.
  - **What it leaves alone:** `/.well-known/` (security.txt and similar) stays open on purpose, and none of the site's own 98 or so paths match; the list was simulated against every page, guide, room, data file and font in `dist/` before it was written down. If a new page or file type of your own ever matches, remove that clause.
  - **Size:** the expression is about 2.6 KB; Cloudflare's limit is 4,096 characters. If the editor ever complains (or you add more), split it into two rules (the `ends_with` lines and the User-Agent clause in a second one called `honeypot-block-2`), which costs one more of the free plan's slots.
  - **Optional:** if your plan offers it, wrap the path in `url_decode(...)` (`lower(url_decode(http.request.uri.path))`) so encoded forms (`%2e%65nv`) match as well; the Free plan does not always allow it.
  - This uses 1 of the free plan's 5 Custom Rule slots (checked against Cloudflare's current docs, November 2026); the `/auth/` rate limit above is a separate quota (1 of 1 on Free) and doesn't compete with it.
  - **What this changes:** with the rule on, anything it matches is blocked at the edge and never reaches the Worker, so the tarpit in `worker/honeypot.mjs` (and its auto-block, Part I) does not run for those requests. Both are still worth keeping: the Worker's list is the fallback if the rule is ever off or edited, it also feeds `scan-guard` (Part J), which scores what an address asks for, and the auto-block extends the same protection to repeat visitors.
  - **Check, after saving:** `curl -sI https://the-daily.studio/.env` and `curl -sI https://the-daily.studio/anything.php` should both show `403` immediately (no multi-second wait, unlike the tarpit), and `curl -sI https://the-daily.studio/.well-known/security.txt` should not be blocked. Then watch *Security ▸ Events* for a day: every row from this rule should be a probe, not a person.

**Security ▸ Bots**
- [ ] **Bot Fight Mode: off**, and **JavaScript detections: off**. They inject a script and set a `cf_clearance` cookie, which the privacy policy says the site doesn't do. The WAF and rate limit above cover abuse.
  If the browser console shows red errors saying an *inline script* or `static.cloudflareinsights.com/beacon.min.js` violates the Content-Security-Policy, that is Cloudflare adding its detection script or Web Analytics beacon to the page (the studio adds neither). Since 2.84 the site sends `Cache-Control: no-transform` on its pages, which tells Cloudflare to leave them alone; these two switches (and Web Analytics' automatic setup, below) are the surest fix.

**Analytics & Logs ▸ Web Analytics**
- [ ] Turn off the **automatic setup** for the-daily.studio. It injects a beacon script, which the site's policy blocks with console errors. Cloudflare's own request counts stay available without it.

**Network Error Logging:** if your plan shows it (*Speed* or *Network*), turn it off. The privacy policy doesn't mention it.

**Check:**
```bash
curl -sI https://the-daily.studio/ | grep -iE "set-cookie|content-security|strict-transport"
```
This should show the policy and HSTS, and no `set-cookie`.

## Part D: Sign in with GitHub (the Worker's sharing route)

1. **Create the GitHub App:** github.com ▸ *Settings ▸ Developer settings ▸ GitHub Apps ▸ New GitHub App*.
   - GitHub App name: e.g. `the-daily.studio`. The slug is the last part of its page address.
   - Homepage URL: `https://the-daily.studio/`
   - Callback URL: `https://the-daily.studio/auth/github/callback`
   - **Expire user authorization tokens:** on.
   - Request user authorization during installation: off.
   - **Webhook:** untick *Active*.
   - Repository permissions: **Contents: Read and write**. Metadata: Read-only is added automatically. Add *Administration: Read and write* only if you want the app to create people's private repository for them.
   - Account permissions: none.
   - Where can this GitHub App be installed: **Any account**.
2. **Make a client secret** on the app's page (*Client secrets ▸ Generate*). Copy it once; GitHub won't show it again. Also note the **Client ID** (starts `Iv23`).
3. **Give the Worker its secrets.** Use either way; both store them encrypted in Cloudflare and never in the repository.
   - Dashboard: *Workers & Pages ▸ the-daily-studio ▸ Settings ▸ Variables and Secrets ▸ Add*. Type **Secret** (not Text), name `GITHUB_CLIENT_ID`, then again for `GITHUB_CLIENT_SECRET`. Deploy when asked.
   - Or from a terminal signed in to Cloudflare:
     ```bash
     npx wrangler@4 secret put GITHUB_CLIENT_ID
     ```
     ```bash
     npx wrangler@4 secret put GITHUB_CLIENT_SECRET
     ```
   Secrets survive later deploys. Never paste them into chat, a commit, `wrangler.jsonc` or a build variable.
4. **Put the public parts in the page** (done in 2.53.1: `Iv23liTjqEBQsgmGaE1Q`, `tehaud-the-daily-studio`): `src/parts/01-core.js` → `ghApp: { clientId: 'Iv23…', slug: 'your-app-slug' }`. Then `npm run build`, commit and merge. These two values are public (they appear in the sign-in address); the secret is the only private part.
5. **Check:**
   ```bash
   curl -sI "https://the-daily.studio/auth/github/callback" | grep -i location
   ```
   - Before the secrets are set, this shows `/#gh-error=not-set-up`.
   - Afterwards it shows `/#gh-error=no-code`, which means the Worker is ready.

   Then in the studio: *Settings ▸ GitHub ▸ Sign in with GitHub*, approve, follow *give it access on GitHub* and choose only the studio repository. *Share looks and rigs* and *Community looks and rigs* then work without a token.

**If you think the secret has leaked:** generate a new client secret on GitHub, put it in Cloudflare (step 3), then delete the old one on GitHub. People stay signed in; their tokens renew with the new secret.

## Part E: Account safety

- [ ] **Two-factor authentication** with an authenticator app or security key on Cloudflare, GitHub and the email account behind both.
- [ ] Cloudflare *Manage Account ▸ Audit Log*: no changes you didn't make.
- [ ] Cloudflare *My Profile ▸ API Tokens*: delete tokens you don't use. Workers Builds makes its own; keep that one.
- [ ] *Manage Account ▸ Members*: only you.
- [ ] GitHub *Settings ▸ Security log*, *Applications* and *Developer settings ▸ Personal access tokens*: nothing unexpected.
- [ ] Repository *Settings ▸ Code security*: **private vulnerability reporting** on (`security.txt` points to it), **secret scanning** and **push protection** on.
- [ ] Look at *Security ▸ Events* now and then. 404s for `/.env` and `/wp-login.php` are routine internet background noise, not a targeted attack.

## Part F: After each deploy

```bash
for p in /.env /.git/config /.dev.vars /wrangler.jsonc /package.json /.wrangler/; do printf '%s ' "$p"; curl -s -o /dev/null -w '%{http_code}\n' "https://the-daily.studio$p"; done
```
Each should print `404`. The release check (`verify:site`) already refuses to deploy any of these; this is the outside view.

## Part G: Send with recordings (R2)

The Worker keeps the sealed recordings people send with song links. You can't open them; the key is only in the links.

1. **R2 ▸ Create bucket.** Any name, for example `the-daily-shares`. Location: automatic.
2. **The bucket ▸ Settings ▸ Object lifecycle rules ▸ Add rule:** delete objects **7 days** after upload, for the whole bucket (no prefix). The Worker also refuses anything older, so a day's delay in the rule doesn't matter.
3. **Bind it to the Worker.** `wrangler.jsonc` lists it under `r2_buckets` with the binding name `SHARES` and your bucket's name (`thedaily`, since 2.54.0), so every deploy keeps it. Adding it in the dashboard only would be undone by the next deploy.
   **Keep the bucket private.** Under *Settings*: **Public access** off, no **r2.dev** address, and no **Custom Domain**. Only the Worker should read and write it; it applies the 7 days, the limits and the checks.
4. **Check, after the deploy:**
   ```bash
   curl -s -X POST -H "Origin: https://the-daily.studio" https://the-daily.studio/share/put -w " %{http_code}\n"
   ```
   It should print `{"error":"sign-in"} 401`. If it says `not-set-up` (503), the binding is missing.

**What it costs:** R2's free allowance is 10 GB stored, 1 million uploads and 10 million downloads a month, and downloads are free. The Worker refuses anything past 200 sends and 3 GB a day, and the 7-day rule deletes old ones, so at most about 21 GB is ever stored: roughly $0.20 a month above the free allowance in the worst case.
- Set a **billing notification** (*Manage Account ▸ Billing ▸ Notifications*) at, say, $1, so you hear about anything unusual.
- The Worker stays on the free plan.

**Reports:** a **⚑ Report** lands in the bucket under `reports/<day>/` as a small JSON file. It holds:
- the share's name;
- the reason;
- the GitHub account number it came from;
- the link's key, if the reporter allowed it.

Check that folder now and then (*R2 ▸ the bucket ▸ Objects*). Reports are deleted after 7 days like everything else.
- **To remove a share:** delete its object (`<day>/<hash>/<id>`; the share's name in the report is the same with dots for slashes).
- **To listen first** (only if the report includes the key): in the studio, 🔗 Send any song and copy its link. Add `&r=<share name>.<key>` to the end and open it. The recordings come in with that song.
- **To stop an account:** the account number is GitHub's (`https://api.github.com/user/<number>` shows who). There's no block list yet; ask me to add one if it's ever needed.

## Part H: Drops (switch on when you're ready)

Drops makes music public, so do the first two steps before switching it on.

1. **Before launch (not Cloudflare):**
   - **Register a copyright (DMCA) agent** at copyright.gov ("DMCA designated agent"; $6, renew every 3 years). Use a P.O. box or mail-forwarding address, not your home: the directory is public.
   - **Set up a takedown email**, for example `abuse@the-daily.studio` with Cloudflare Email Routing (*Email ▸ Email Routing*, free, forwarding to your inbox). Tell me the address and I'll add it to `security.txt`, the terms and the Drops page.
2. **R2 ▸ Create bucket:** `thedaily-drops` (any name; tell me if it's different).
   - *Settings ▸ Object lifecycle rules:* delete after **7 days**.
   - *Settings ▸ Custom Domains ▸ Add:* `drops.the-daily.studio`. This is the one bucket that's meant to be public. Leave the r2.dev address off.
3. **Tell me when it's done.** I'll switch it on in `wrangler.jsonc`: the `DROPS` binding, and `DROPS_URL` set to `https://drops.the-daily.studio`. Your GitHub account number (13037814) is already there as `OWNER_GITHUB_ID`, and only that account can review.
4. **Check after the deploy:**
   ```bash
   curl -s https://the-daily.studio/drops/api/list
   ```
   This should print `{"drops":[]}` (not `not-set-up`).

**Reviewing:** open **https://the-daily.studio/drops/review/** in the browser where you're signed in to the studio with GitHub. Listen to each waiting drop, then **Approve** (public for 7 days) or **Reject** (deleted). **Take it down** removes a live one.
- **Reports:** they land in the private bucket under `reports/drops/`.
- **Pace:** drops wait until you decide. Up to 100 can wait at once, and each account can send 3 a day.

## Part I: Honeypot auto-block (optional, 2.69.1)

The honeypot (`worker/honeypot.mjs`, Part C above and SECURITY_MODEL.md "Scanner and bot traffic") tarpits scanner-bait paths by default. This switches on the extra step: after 3 hits from the same IP inside an hour, that IP is added to the zone's **IP Access Rules** — a real block, not just a few seconds' delay — using Cloudflare's own API. It costs nothing extra (KV's free tier is generous; the API calls are a handful a day at most) and needs no plan upgrade.

1. **Create a KV namespace:**
   ```bash
   npx wrangler@4 kv namespace create HONEY_KV
   ```
   This prints an `id`. Add it to `wrangler.jsonc`, uncommenting the line already there just after `r2_buckets`:
   ```jsonc
   "kv_namespaces": [ { "binding": "HONEY_KV", "id": "<the id it printed>" } ],
   ```
2. **Make a scoped API token** (not your Global API Key — that can do anything on your whole account, and should never be used here): *My Profile ▸ API Tokens ▸ Create Token ▸ Create Custom Token*.
   - Permissions: **Zone ▸ Firewall Services ▸ Edit**.
   - Zone Resources: **Specific zone ▸ the-daily.studio** only.
   - No account-level permissions, no other zones. If this token ever leaked, the most it could do is add or remove IP Access Rules on this one zone — nothing else.
3. **Find your Zone ID:** Cloudflare dashboard ▸ the-daily.studio ▸ Overview, right-hand side, **Zone ID**. It's not secret on its own (it's visible to anyone who can see the dashboard), but it's stored as a Worker secret here anyway, the same way `GITHUB_CLIENT_ID` is (Part D) — one consistent place for everything Cloudflare-account-specific, never in `wrangler.jsonc` or the repository.
4. **Give the Worker its secrets:**
   ```bash
   npx wrangler@4 secret put CF_API_TOKEN
   ```
   ```bash
   npx wrangler@4 secret put CF_ZONE_ID
   ```
   Never paste either into chat, a commit, `wrangler.jsonc` or a build variable.
5. **Deploy.** Without all three of `HONEY_KV`, `CF_API_TOKEN` and `CF_ZONE_ID`, the honeypot stays a tarpit only — nothing breaks if you set up only one or two of them.
6. **Check:** hit a honeypot path three times in under an hour (`curl` is enough; it doesn't need to look like a scanner) and then check *Security ▸ WAF ▸ Tools ▸ IP Access Rules* for a new entry noted `honeypot: repeat scanner probes (auto, <date>)`.

**Maintenance this needs, since nothing here expires the block on its own:** IP Access Rules don't auto-expire, and residential/mobile IPs get reassigned over time, so a block made today could eventually sit on someone who was never the scanner. Look at the list now and then (same as the R2 reports in Part G) and remove entries that are old enough that you no longer trust them to still be the same visitor. This is a deliberate choice to keep the mechanism simple rather than add a second moving part (a Cron Trigger, a stored timestamp per entry) for a problem that's cheap to handle by occasionally looking.

**What it costs:**
- **Storage:** about 3–4 MB per drop for 7 days, so a few hundred drops a week is still inside R2's free 10 GB.
- **Plays:** served from the bucket's own address through Cloudflare's cache, so they don't count as Worker requests, and R2 doesn't charge for downloads.
- **The list:** one Worker request per page view, cached for a minute.

## Part J: Scan guard, a rotating block list for scanners (optional, tooling)

`scripts/scan-guard.mjs` is a small command-line tool, not part of the site or the Worker. It watches Cloudflare's own request analytics for scanners and keeps the worst ones blocked in a few custom-rule **slots**, one IP per rule, reusing the slots as scanners come and go. It is for when the plan only allows a handful of custom rules (the free plan allows 5), so a block list has to rotate.

**How it recognises a scanner:** by *what* an address asks for, not how much. Each address's refused (4xx) requests in the last 15 minutes are scored by endpoint: a path on the honeypot list (`.env`, `.git`, `wp-login.php`, `phpmyadmin`…) is 5 points, another well-known probe kind (`cgi-bin`, `actuator`, a backup file, an admin panel) is 3, an ordinary missing path is 1 (up to 20). Each different path counts once, so a stale bookmark or one broken file asked for a thousand times never scores much, while an address that tries a dozen different well-known paths reaches the threshold of 20 in a single sweep. The report names the kinds it saw (`wordpress×2 secrets×3 git/svn×1`).

**How the slots work:** the rule is the only state. Each one is named `scan-guard ip=… since=… seen=… score=… why=…`, and the tool never reads or changes a rule whose description does not start with `scan-guard` (so `honeypot-block` from Part C is safe).
- A free slot takes a new scanner at once.
- With all slots full, a new scanner takes over the **quietest** blocked one, but only if that block is at least 10 minutes old (no thrashing). If every slot holds a scanner that is still active, the newcomer waits, unless it scores at least 1.5× the holder.
- A blocked address that asks for nothing for an hour is released, so a reassigned address is not blocked forever (unlike the Part I IP Access Rules).
- More than 5 scanners at once will let a sixth through for a while; the tool is meant to slow a sweep down, not to be a complete wall. Cloudflare's managed rules, the rate limit and the Part I auto-block are all still doing their own work beside it.

**Set it up (dry run first):**
1. **A scoped token** (My Profile ▸ API Tokens ▸ Create Custom Token): **Zone ▸ Zone WAF ▸ Edit** and **Zone ▸ Analytics ▸ Read**, this one zone only. Use a different token from Part I's.
2. **Slots:** the free plan's 5 custom rules include `honeypot-block` if you made it in Part C. Either run with `--slots 4`, or leave 5 if you did not.
3. **Try it, it writes nothing.** Put the two values in your shell first (so the token does not end up on a command line in your history):
   ```bash
   read -rs CF_API_TOKEN && export CF_API_TOKEN CF_ZONE_ID=<the zone id> SCAN_GUARD_ALLOW=<your.ip,another.ip>
   ```
   ```bash
   node scripts/scan-guard.mjs
   ```
   It prints how many addresses had refused requests, the highest scores and what it *would* do. `SCAN_GUARD_ALLOW` keeps your own address from ever being blocked.
4. **Turn it on:** add `--apply`. Add `--watch 60` to keep it running and checking every minute, or run it from cron / a scheduled task every 5 minutes.
5. **Check:** *Security ▸ WAF ▸ Custom rules* shows the `scan-guard …` rules; the description says what each address tried.

**What it can and cannot see:** only web requests that pass through Cloudflare. It will not see raw port scans against other services, and IPv6 scanners are blocked by their /64 (one host is usually given a whole /64). Tests: `npm run test:scanguard` (no network).

## Part K: Markdown for AI assistants and Content Signals (free, 2.87.1)

Cloudflare's *Agent Readiness* scan (AI Crawl Control) asks for two things on the Quick Wins list. Both can be done on the free plan; the paid *Markdown for Agents* toggle is not needed.

**Content Signals: nothing to do.** `robots.txt` carries `Content-Signal: search=yes, ai-input=yes, ai-train=no` (search and AI answers allowed, training not), matching the crawler rules under it. Leave **Enable Bot Preference Sync** off: it would put Cloudflare's own block above ours. These are preferences; a crawler can ignore them.

**Markdown negotiation: one Transform Rule.** Every page already has a Markdown twin made at build time from the same text as the HTML (`/index.md`, `/guide/index.md`, `/guide/<topic>/index.md`, and the whole guide in `/llms-full.txt`), and each page links its twin with `<link rel="alternate" type="text/markdown">`. What is left is sending a request that says `Accept: text/markdown` to the twin:

1. *Rules ▸ Overview ▸ Create rule ▸ URL Rewrite Rule* (the free plan allows several).
2. Name: `markdown for agents`. **Custom filter expression** (Edit expression), paste:
   ```
   (http.request.headers["accept"][0] contains "text/markdown") and (http.request.uri.path eq "/" or starts_with(http.request.uri.path, "/guide/")) and ends_with(http.request.uri.path, "/")
   ```
3. **Path ▸ Rewrite to… ▸ Dynamic**, paste `concat(http.request.uri.path, "index.md")`. Leave the query string alone. Deploy.
4. **Check:**
   ```bash
   curl -sI -H "Accept: text/markdown" https://the-daily.studio/guide/ | grep -i "content-type\|vary"
   ```
   It should say `content-type: text/markdown` and `vary: Accept`. Without the header the same address still answers with HTML. Then press **Rescan** in *AI Crawl Control ▸ Agent Readiness*.

**API catalog (RFC 9727): nothing to do.** `/.well-known/api-catalog` is served as `application/linkset+json`, and the front page points to it with a `Link: </.well-known/api-catalog>; rel="api-catalog"` header. It lists the one API the studio has: the agent tools that run in the page (WebMCP and `window.dailyStudio`). Its `service-desc` is `/agent-tools.json` (the tool names and required inputs, the file the tests hold the studio to), not an OpenAPI document, because there is no HTTP API to describe, and its `service-doc` links the guide for assistants and `docs/AGENT_API.md`. There is no `status` entry: the page is the service. The Worker's own routes (sign-in, sharing, Drops) belong to the app and are deliberately not offered as an API. Check:
```bash
curl -sI https://the-daily.studio/.well-known/api-catalog | grep -i "content-type"
```

**Left alone on purpose:** an *MCP server card* and OAuth discovery describe a remote server, and the studio has none: its tools run in the visitor's browser and the MCP bridge on the visitor's own machine. Publishing them would say something untrue. The scan may keep those at zero.

**The "unsuccessful" crawler requests** (AI Crawl Control ▸ Overview) are not blocks: they are 404s and redirects on addresses crawlers guess. 2.87.1 serves `/favicon.ico`, `/apple-touch-icon.png` and `/llms-full.txt`, which were the common ones; the rest (`/ads.txt`, `/feed`, `/rss.xml`, WordPress paths) rightly stay 404, and a redirect from `/guide` to `/guide/` is normal.
