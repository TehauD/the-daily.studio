# Legal pages: what is in them, and what only you can do

This is a maintainer note, not legal advice. For anything that matters (a dispute, a takedown you are unsure about, forming a company), a short consultation with a lawyer who handles software or creator businesses is worth the fee.

## Where the documents live

| Document | File | On the site |
| --- | --- | --- |
| Terms of service | [TERMS.md](../TERMS.md) | `/legal/#terms` |
| Privacy policy | [PRIVACY.md](../PRIVACY.md) | `/legal/#privacy` |
| Open-source licences | [LICENSE](../LICENSE), [THIRD_PARTY_NOTICES.md](../THIRD_PARTY_NOTICES.md), the font licences | `/legal/#licences` (and the older `#licence`, `#notices`, `#fonts`) |
| Community and sharing policy | [COMMUNITY.md](../COMMUNITY.md) | `/legal/#community` |
| Security and contact | [SECURITY.md](../SECURITY.md) | `/legal/#contact` |

`scripts/assemble.mjs` builds all five into the one page. `npm run audit` fails if a required part goes missing (the operator, acceptable use, suspension, indemnity, disputes, severability, the whole agreement, discontinuation, copyright complaints, children).

## Keeping the privacy claim current

The table under **How this is checked** in PRIVACY.md is not typed by hand. `npm run build:site && npm run verify:privacy` runs the privacy test in a real browser and, **only if every check passes**, records the result in `docs/verification.json` and writes the table. `npm run audit` fails if that file is not for the version being shipped, so a release cannot go out claiming a check it did not run. It is a step in [RELEASE.md](RELEASE.md).

The test covers the page in the browser. The Worker (Drops, song-link recordings, sign-in) has its own tests (`npm run test:worker`).

## What only you can do

1. **Project email addresses: done.** Cloudflare Email Routing forwards `tehau@`, `support@`, `legal@` and `privacy@` the-daily.studio to your own inbox, so your personal address is never published. The pages use **tehau@the-daily.studio** for legal, privacy and copyright matters (your name, so it reads as a person) and **support@the-daily.studio** for help. `legal@` and `privacy@` are not used in any page; if you ever stop wanting them, delete the rules in Cloudflare ▸ Email ▸ Routing rules. Leave the catch-all disabled, as it is, so strangers cannot guess addresses. To send *from* these addresses (not only receive), set up a send-as in your mail provider; replying from the personal address is fine for now.
2. **A DMCA designated agent (US).** Registering one with the US Copyright Office (about US$6, renewed every three years, done online) is what gives a service that hosts user content the "safe harbour" from liability for what users post. The pages say, truthfully, that no agent is registered yet. When you register, use `tehau@the-daily.studio` as the agent's contact, put the agent's name on the Security and contact table, and edit the sentence in COMMUNITY.md that says none is registered. An individual can register in their own name.
3. **Governing law.** TERMS.md says disputes are governed by "the law of the place where the operator is based". Replace that with the real place (state or country, and where the courts sit) once you have decided; it must be the place where you actually are, or the company's, if you form one.
4. **A lawyer's read.** Worth doing once before the audience grows, especially the terms, indemnity and the copyright process.

## Do you need an LLC?

Not to publish the site, the app or these documents; an individual can run a project like this, and the pages say so plainly. The question is liability. A sole proprietor is personally responsible for the project's debts and claims. A limited liability company (LLC) puts a legal wall between the project and your personal assets, for most ordinary claims, if it is run properly (a separate bank account, no mixing of money). It matters more as the project hosts other people's content (Drops), takes money or sponsors, or the audience grows. Costs and rules vary a great deal by state and country (formation and yearly fees, a registered agent, taxes), and an LLC does not replace the terms, takedown process or insurance. A reasonable path: keep publishing as yourself now, use a project email alias, register the DMCA agent, and form an entity (and move the repository, domain and Cloudflare account to it) when Drops or revenue grows. Ask a lawyer or accountant about your own state before you decide.
