# Security policy and contact

Last updated 28 November 2026.

the-daily.studio is mostly a page that runs in your browser. It has a small server side on this site (a Cloudflare Worker) for the hosted features only: Sign in with GitHub, recordings sent with a song link, and Drops. The relevant risks are **what the page can access** (microphone, camera, MIDI, local storage), **what it loads**, and **what the Worker holds**. The only other sites the page can reach are jsDelivr and Google storage (only after the visitor agrees to a one-time MediaPipe download) and GitHub's API (only after you connect GitHub); see [docs/SECURITY_MODEL.md](docs/SECURITY_MODEL.md).

## Who to contact, and how

The project is run by **Tehau DeBarthe** (TehauD), an independent developer. Email is read by one person, as time allows.

| About | Route |
| --- | --- |
| **A security problem** | GitHub's private **Report a vulnerability** form: <https://github.com/TehauD/the-daily.studio/security/advisories/new> |
| **A privacy request** (see, correct or delete what the site holds about you) | Email <tehau@the-daily.studio> with "Privacy request" as the subject. Your own recordings can also be removed with **Take them back** in the send window |
| **A copyright complaint**, or a counter-notice | Email <tehau@the-daily.studio> with "Copyright" as the subject and the details listed in the [community and sharing policy](#community); or **⚑ Report** on the drop or in the song link's window |
| **Legal or terms questions** | Email <tehau@the-daily.studio> |
| **A report about a drop or a shared recording** | **⚑ Report** in the app, which tells the operator what the item is and what you typed |
| **Help, questions and feedback** | Email <support@the-daily.studio>, or open an issue at <https://github.com/TehauD/the-daily.studio/issues> for anything that is not private |

Messages are read by one person, as time allows, usually within a few days. Please do not put private details in a public issue. For anything that could be used against you or someone else, use the private routes.

## Supported versions

Security fixes go to the latest release on `main`.

## Reporting a vulnerability

Please **do not open a public issue** for a security problem. Use GitHub's **Report a vulnerability** button on the repository's *Security* tab (private vulnerability reporting). Include the browser, steps to reproduce and the impact. You will get an acknowledgement within a few days.

## Scope notes

* The page makes no third-party requests by default. Optional camera features (hand tracking, person cut-out) load MediaPipe from jsDelivr and Google storage when you enable them (see `docs/HOSTING.md` to self-host the files). A hash-based Content-Security-Policy is built into the page (and sent as a header by the deployed site, with framing denied), so only the shipped script can run. Microphone access is never requested until you press a button, and Ctrl/Cmd + . stops all audio and releases it. See `docs/SECURITY_MODEL.md` for the full model.
* Project files you import (JSON, WAV, MP3, presets) are parsed locally. A malformed file should produce an error message, never code execution; please report any case where it does.
* Saved data lives in the browser's local storage and IndexedDB for the site's origin. Anyone with access to your browser profile can read it.
* On the Worker side, in scope: the share, drop and sign-in routes, their limits, and what they store (see [PRIVACY.md](PRIVACY.md) items 4, 6 and 7). Please do not test against other people's data, and please do not run load tests against the live site.
