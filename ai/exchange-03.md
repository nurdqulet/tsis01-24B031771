---
id: 3
date: 2026-12-06
tool: Claude Code (desktop app), subagent
model: Claude Opus 5.5
stage: testing
---
## Prompt summary

After the first version, I asked Claude Code to run the next stages: testing, debugging, refactoring and review. For each stage Claude Code wrote an English prompt and gave it to a separate Claude agent (a subagent). The prompt below is that text for the testing stage. The agent ran my Playwright check script, made mobile screenshots and looked for real defects. It was told not to change code.

## Exact prompt

> You are helping a student (KBTU Software Engineering, TSIS #01) test a small static personal website. Repository: <repo> (site in src/, automated check script in tests/check_site.py, requirements and acceptance criteria AC-01..AC-10 in docs/01_requirements.md and docs/requirements.csv, project rules in AGENTS.md).
>
> Task (testing stage, do NOT edit any file in src/ or tests/):
> 1. Start a local server: from the src folder run `python -m http.server 8000` in the background.
> 2. Run the automated checks: `python tests/check_site.py http://localhost:8000/ "C:/Program Files/Google/Chrome/Application/chrome.exe"` from the repo root. Save the full console output to docs/evidence/testing/check_site_local.txt.
> 3. Check the mobile version at 375x812: write a small Playwright script in the scratchpad (not in the repo) that takes full-page screenshots for kk, ru and en at 375 px and one desktop 1280 px screenshot, saved as docs/evidence/testing/mobile-375-kk.png, mobile-375-ru.png, mobile-375-en.png, desktop-1280-en.png. Look at the screenshots yourself.
> 4. Also read src/index.html, src/js/main.js, src/css/style.css and look for real problems a tester would notice: untranslated text when switching language, content hidden if JavaScript fails, accessibility labels that do not change with language, anything that overflows on 375 px. Only report problems you actually verified; do not invent any.
> 5. Stop the server.
>
> Final report (in English, plain and short): a table of every automated check with PASS/FAIL, what you saw in the mobile screenshots, and a numbered list of verified defects with file and line and how you confirmed each. Do not fix anything.

(Local paths were shortened here: the repository folder is written as `<repo>`, and the paths to python.exe and the scratchpad folder are removed. The rest of the prompt is exact.)

## Complete response

> All 14 automated checks pass and the mobile screenshots look fine. I found 4 real defects: 3 about accessibility text staying in English, and 1 where content disappears if JavaScript fails. I did not change anything in src/ or tests/, and the server is stopped.
>
> **Automated checks** (run against http://localhost:8000/ with Chrome; output saved to `docs/evidence/testing/check_site_local.txt`)
>
> | ID | Check | Result |
> |---|---|---|
> | A-01 | Switch to ru | PASS |
> | A-02 | Switch to kk | PASS |
> | A-03 | Switch to en | PASS |
> | A-04 | All `data-section` blocks exist | PASS |
> | A-05 | Charset, viewport and title | PASS |
> | A-06 | Images have alt and load | PASS |
> | A-07 | Language remembered after reload | PASS |
> | A-08 | No private data in page | PASS |
> | A-09 | External links use https | PASS |
> | A-10kk | No horizontal scroll at 375 px (kk) | PASS (scrollWidth=375) |
> | A-10ru | No horizontal scroll at 375 px (ru) | PASS (scrollWidth=375) |
> | A-10en | No horizontal scroll at 375 px (en) | PASS (scrollWidth=375) |
> | A-11 | Mobile menu goes to Projects and closes | PASS |
> | A-12 | No console errors, no 4xx/5xx, no http requests | PASS |
>
> Total: 14 passed, 0 failed. The first run saved the em dash in the A-05 title as a broken character because of the Windows console encoding. I re-ran it with `PYTHONIOENCODING=utf-8`, so the saved file is clean UTF-8. The results were the same both times.
>
> **Mobile and desktop screenshots** (`mobile-375-kk.png`, `mobile-375-ru.png`, `mobile-375-en.png`, `desktop-1280-en.png` in `docs/evidence/testing/`)
> - **Mobile, all three languages:** the header shows the logo, KK/RU/EN buttons (the active one in violet) and a translated Menu button.
> - **Layout:** cards are in one column and every section shows translated text. The long Kazakh and Russian headings wrap cleanly and nothing is clipped.
> - **Overflow:** no element goes past the right edge in any language.
> - **Menu:** when opened, it is a full-width list of six links under the header.
> - **Desktop 1280:** the nav is inline, the large N logo is in the intro, and the cards are in 2 and 3 columns. It looks correct.
>
> **Verified defects**
> 1. **The "Skip to content" link is never translated** (`src/index.html` line 12). It has no `data-i18n` and there is no key for it in `translations.js`. Confirmed with Playwright: after switching to kk and ru, its text is still "Skip to content".
> 2. **The logo link's screen-reader label stays in English** (`src/index.html` line 16, `aria-label="Nurdaulet — home"`). It has no `data-i18n-attr`. Confirmed: still English in kk and ru.
> 3. **The two image alt texts stay in English** (`src/index.html` lines 17 and 51), and so does the nav label `aria-label="Main"` (line 21). Confirmed: all three are unchanged in kk and ru. Only the language group's label is translated (to "Тіл" / "Язык").
> 4. **Content disappears if JavaScript fails or is off.**
>    - **Hidden sections:** `.reveal` sets `opacity: 0` (`src/css/style.css` line 158), and only `main.js` (lines 70–84) makes the sections visible.
>    - **Empty text:** 29 of the 55 translatable elements are empty in the HTML (`src/index.html` lines 76–129), so they rely on JavaScript to get any text.
>    - **Dead menu:** on mobile the Menu button still shows, but the nav stays hidden (`style.css` lines 168–170, opened only by `main.js` lines 58–61).
>
>    Confirmed by loading the page at 375 px with JavaScript disabled: all 7 sections had opacity 0 and the 29 elements were empty. The screenshot shows only the intro, a large blank area and the footer.
>
> I found nothing that overflows at 375 px.
>
> **Other files**
> - My Playwright script and the extra screenshots (JavaScript off, menu open, no scrolling) are in the scratchpad, not the repo.
> - `git status` shows changes to `README.md` and `submission/02_Source.txt` that I did not make. The only thing I added to the repo is the new `docs/evidence/testing/` folder.

## Output used

- Results of the 14 automated checks (all PASS) for `docs/04_testing.md` and `docs/tests.csv`.
- Screenshots in `docs/evidence/testing/`.
- The list of 4 defects became the input for the debugging stage (exchange-04).

## Problems found

- The first saved output had a broken em dash because of the Windows console encoding; the agent re-ran with UTF-8.
- The agent mentioned my own uncommitted changes in README and 02_Source.txt as "changes I did not make". That is correct: I made them myself before this run.

## Changes made

- No code changes in this stage (testing only).
- Note: these screenshots show the site as it was at that time (light theme, big N logo in the intro, 4 projects). The look and content changed later; screenshots of the final site are in `docs/evidence/final/`.

## Verification sources

- `docs/evidence/testing/check_site_local.txt` (raw console output of `tests/check_site.py`).
- I opened the screenshots `mobile-375-kk.png`, `mobile-375-ru.png`, `mobile-375-en.png` and `desktop-1280-en.png` myself.
- The four defects were confirmed again after the fix in exchange-04 (re-run of the checks).
