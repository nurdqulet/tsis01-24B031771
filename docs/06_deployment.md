# Deployment and launch

## Hosting platforms (all must use HTTPS)

| Platform | What it hosts | HTTPS |
| --- | --- | --- |
| InfinityFree (free plan, free subdomain) | The website (`src/` uploaded to `htdocs/`) | Yes: Let's Encrypt certificate for `*.free.nf`, valid until 20 Feb 2027 (checked with `openssl s_client`) |
| GitHub | Public repository with source code and documents | Yes |

No paid hosting or domain was bought.

## Public URL

https://nurdaulet-24b031771.free.nf/

## Release tag

`v1.0` on GitHub: https://github.com/nurdqulet/tsis01-24B031771/releases/tag/v1.0 (the full commit SHA is in the submission form).

## Launch date

6 December 2026.

## Upload steps

1. Created an InfinityFree account and the free subdomain `nurdaulet-24b031771.free.nf`.
2. Opened File Manager, went to `htdocs/`, removed the default file.
3. Uploaded a zip of `src/` and extracted it. The first zip was made with PowerShell `Compress-Archive` and stored paths with `\` (Windows style). The Linux server extracted only `index.html`. I rebuilt the zip with forward slashes (`css/style.css`), and then all 7 files were extracted.
4. Result in `htdocs/`: `index.html`, `css/`, `js/`, `img/`.
5. Final version: I uploaded a new zip with the dark theme, the font and five screenshots (12 files, now also `fonts/`). After that my browser still showed the old light version from its cache; `Ctrl+Shift+R` showed the new one.

## Screenshots

Taken from the hosted site with Chrome on 6 Dec 2026, about 23:00:

![Hosted, desktop 1280 px, EN](evidence/final/hosted-desktop-1280-en.png)

![Hosted, mobile 375 px, KK](evidence/final/hosted-mobile-375-kk.png)

![Hosted, mobile 375 px, menu open, RU](evidence/final/hosted-mobile-375-menu-ru.png)

## Checks on hosted site

- `tests/check_site.py https://nurdaulet-24b031771.free.nf/` with Chrome: **16 passed, 0 failed** (kk/ru/en switching, all 8 sections, no horizontal scroll at 375 and 768 px, mobile menu, images load, no console errors, no 4xx, no `http://` requests). Raw output: `docs/evidence/testing/check_site_hosted.txt`.
- The hosted page has the final look (dark background, N logo in the header) and the Medeo Sans font loads.
- Cookies after the first visit: only `__test` on `nurdaulet-24b031771.free.nf`. This is the InfinityFree anti-bot cookie; the site itself sets none. So the Privacy text (review R-06) is correct.
- A plain `curl` request to the same address got the InfinityFree page "Domain not added to hosting account", while Chrome got the site. I think this is the anti-bot check or the new-domain delay; for a normal visitor with a browser the site works.

## Hosting limitations

- After I created the account, the new subdomain showed the InfinityFree page "Domain not added to hosting account" for a long time, even though DNS already pointed to the server. InfinityFree warns that a new domain can take up to 72 hours.
- InfinityFree may add its own anti-bot JavaScript and cookie on the first visit. The site itself sets no cookies, and the Privacy block says this.
- Free plan: no server-side code is needed, so the limits on CPU and PHP do not matter for this static site.
