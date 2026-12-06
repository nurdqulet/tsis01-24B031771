# Testing, security and quality

All test cases are in [tests.csv](tests.csv) (17 rows, every AC-01..AC-10 covered at least once, 3 FAIL rows with their fix and re-test).

## Automated checks

Script: `tests/check_site.py` (Python + Playwright, real Chrome). Run:

```
cd src
python -m http.server 8000
python tests/check_site.py http://localhost:8000/ "C:/Program Files/Google/Chrome/Application/chrome.exe"
```

| Check | What it tests | Requirement |
| --- | --- | --- |
| A-01..A-03 | Click RU / KK / EN: every `data-i18n` text equals the dictionary, `<html lang>` and `<title>` change | FR-01, FR-02, AC-01..AC-03 |
| A-04 | All 8 `data-section` blocks exist | FR-03..FR-10 |
| A-05 | `meta charset`, viewport, meaningful title | NFR-08 |
| A-06 | Every image has alt and loads | NFR-02 |
| A-07 | Language is remembered after reload | FR-12, AC-09 |
| A-08 | No phone / e-mail / GPA in the page | NFR-03 |
| A-09 | External links use HTTPS | NFR-04, AC-08 |
| A-10kk/ru/en | No horizontal scroll at 375 px | NFR-01, AC-06 |
| A-11 | 375 px: Menu → Projects, menu closes | FR-11, AC-07 |
| A-12 | No console errors, no 4xx/5xx, no `http://` requests | NFR-04 |
| A-13 | New-tab links have `rel="noopener"` (added after AI review R-09) | AC-08 |
| A-14 | No horizontal scroll at 768 px in kk/ru/en (added after I found the tablet bug) | NFR-01 |

Runs (raw output in `docs/evidence/testing/`):

| Run | When | Result |
| --- | --- | --- |
| `check_site_local.txt` | First run, testing stage (exchange-03) | 14 passed, 0 failed |
| `check_site_after_fix.txt` | After debugging (exchange-04) | 14 passed, 0 failed |
| `check_site_after_refactor.txt` | After refactoring (exchange-05) | 14 passed, 0 failed, screenshots pixel-identical |
| `check_site_after_review.txt` | After review fixes (exchange-06), with A-13, A-14 | 16 passed, 0 failed |
| `check_site_local_final.txt` | Final local version (content changes, screenshots) | 16 passed, 0 failed |
| Hosted site | see [06_deployment.md](06_deployment.md) | see there |

Screenshots: `mobile-375-kk.png`, `mobile-375-ru.png`, `mobile-375-en.png`, `desktop-1280-en.png`, `nojs-375-after-fix.png`.

All automated checks passed from the first run, but the checks did not cover everything. The real defects were found by reading the code and by extra checks (see below).

## Manual user testing

I prepared a checklist for testers: KK / RU / EN switch, horizontal scroll on the phone, Menu → Projects, language after reload, GitHub link, project screenshots, "what was inconvenient".

Not done. I did not test the site with another person before the deadline, so there are no results here. This is a gap in my testing: the site was checked only by the automated script, the AI agents and me.

## Defects and corrections

| Defect | Found by | Fix | Re-test |
| --- | --- | --- | --- |
| Skip link, logo aria-label, nav aria-label and two alt texts stayed in English in kk/ru | AI testing agent (exchange-03), code reading | `data-i18n` / `data-i18n-attr` + new keys (exchange-04) | T-05 PASS |
| Without JavaScript all sections were invisible (`opacity: 0`), 29 texts empty, menu could not open | AI testing agent, page with JS disabled | `js` class on `<html>`, English text in HTML, nav visible without JS | T-16 PASS |
| Nav had no link to Privacy (FR-11) | AI review R-01 | Added link + `nav.privacy` key | A-01..A-03 PASS |
| Header wider than the screen at 721–900 px in ru/kk | Me, width check while testing R-01 | Mobile breakpoint 720 → 960 px, new check A-14 | T-10 PASS |
| Language "en" was saved on the first visit without a choice | AI review R-05 | `chooseLanguage()` saves only on click | A-07 PASS |
| Two projects were only ideas, achievements were missing | Me, reading the site | Removed DocsLens and Deal Finder, added achievements I can prove | T-07 PASS |

## HTTPS, input validation, secrets, authentication, failure handling, backup

- **HTTPS:** the site is served from `https://nurdaulet-24b031771.free.nf/` (Let's Encrypt certificate for `*.free.nf`, valid to 20 Feb 2027). All assets are relative paths; the only external link is `https://github.com/nurdqulet`. Check A-12 fails on any `http://` request.
- **Input validation:** the site has no forms and no user input. The only stored value is the language; on load it is checked against `["kk", "ru", "en"]` before use (`getSavedLang()`), so a changed localStorage value cannot break the page.
- **Safe DOM:** texts are inserted only with `textContent` and `setAttribute`, never `innerHTML`, so a translation string cannot run code.
- **Secrets:** no passwords, API keys, tokens or hosting logins in the repository or in its history (checked with `git log -p | grep -i -E "password|token|api_key|secret"`). The InfinityFree username is not in the repository.
- **Authentication:** none (`has_auth: false`). There is no private area, so there is nothing to protect with a login.
- **Failure handling:** if JavaScript does not run, the page is still readable in English with a visible nav (T-16). If localStorage is blocked, `try/catch` keeps the page working, only the language is not remembered.
- **Backup:** the full source is in the public GitHub repository with tag `v1.0`; the hosting can be restored by uploading `src/` again. A local copy of the repository is kept on my computer.
