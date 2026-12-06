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

## Screenshots

<!-- HOSTED_SCREENSHOTS -->

## Checks on hosted site

<!-- HOSTED_CHECKS -->

## Hosting limitations

- After I created the account, the new subdomain showed the InfinityFree page "Domain not added to hosting account" for a long time, even though DNS already pointed to the server. InfinityFree warns that a new domain can take up to 72 hours.
- InfinityFree may add its own anti-bot JavaScript and cookie on the first visit. The site itself sets no cookies, and the Privacy block says this.
- Free plan: no server-side code is needed, so the limits on CPU and PHP do not matter for this static site.
