---
id: 5
date: 2026-12-06
tool: Claude Code (desktop app), subagent
model: Claude Opus 5.5
stage: refactoring
---
## Prompt summary

Claude Code gave the refactoring stage to a separate Claude agent. The goal was cleaner code without any change in behaviour or look. I asked that the code stay simple enough for me to explain at a defence, and that before/after screenshots prove nothing changed.

## Exact prompt

> You are helping a student (KBTU Software Engineering, TSIS #01) refactor a small static personal website so the code is cleaner, WITHOUT changing what the site does or how it looks. Repository: <repo> (site in src/: index.html, css/style.css, js/translations.js, js/main.js; checks in tests/check_site.py; rules in AGENTS.md; design notes in docs/03_design.md). The student is a 2nd-year student who must explain every line at a defence, so the result must be simpler or equally simple, never cleverer. No frameworks, no build tools, no new files unless really needed.
>
> Task:
> 1. Read AGENTS.md and all four src files.
> 2. Propose and apply only refactorings that make the code easier to read: unclear names, repeated code, long functions that can be split, missing short comments, CSS duplicates or unused rules, magic numbers that should be CSS variables. Keep `data-testid`, `data-section`, `data-i18n`, `data-i18n-attr` markers and all translation keys unchanged. Also rename the English `nav.label` value from "Main" to "Main navigation" (only the en value).
> 3. Do not touch the visible texts otherwise and do not change the layout.
> 4. Verify: start `python -m http.server 8000` from src in the background; run `PYTHONIOENCODING=utf-8 python tests/check_site.py http://localhost:8000/ "C:/Program Files/Google/Chrome/Application/chrome.exe"` and save the output to docs/evidence/testing/check_site_after_refactor.txt. Compare a 375 px and a 1280 px screenshot before/after (take "before" screenshots first via `git stash` or by checking out HEAD into a temp folder in the scratchpad; keep scripts and before/after images there, not in the repo). Stop the server.
> 5. Do not commit.
>
> Final report in plain short English: a numbered list of each refactoring (what, where, why), a list of refactorings you considered but rejected and why, the check results, and whether the before/after screenshots look the same.

(Local paths were shortened here: the repository folder is written as `<repo>`, and the paths to python.exe and the scratchpad folder are removed. The rest of the prompt is exact.)

## Complete response

> I refactored the site and it looks and works the same. All 14 automated checks pass, and the before/after screenshots at 375 px and 1280 px are pixel-identical. Nothing is committed.
>
> **Refactorings applied**
>
> 1. **`src/css/style.css`: one shared rule for the two small button types.** `.lang button` and `.menu-btn` repeated the same 7 lines (border, background, radius, padding, font, cursor). They now share one rule, `.lang button, .menu-btn { ... }`. `.menu-btn` keeps only `display: none;`, with a comment saying it shows on mobile. Why: the same code was written twice.
> 2. **`style.css`: removed CSS that nothing uses.** `.btn--ghost`, `.btn--ghost:hover`, `.link` and the `--violet-light` variable (only `.btn--ghost:hover` used it). No HTML or JS refers to them. Why: dead code the student would otherwise have to explain.
> 3. **`style.css`: new variable `--header-height: 64px`.** It replaces the number `64px` written 3 times: the header height, the mobile header height, and the `top` of the drop-down menu. Why: these three must always match, so one variable is clearer.
> 4. **`style.css`: new variable `--violet-dark: #5420d6`.** It replaces the raw color in `.btn:hover`. Why: every other color is already a variable in `:root`.
> 5. **`style.css`: white backgrounds now use `var(--bg)`.** This is for the card, the buttons and the mobile menu (it was `#fff`; `--bg` is the same white). White text on violet or black stays `#fff`, because that is a text color, not the page background.
> 6. **`style.css`: two section comments.** "Sections" became "Sections and cards", and "Footer" was added. Why: easier to find things in the file.
> 7. **`src/js/main.js`: split the long `setLanguage()`.** It now calls three small functions: `translateTexts(dict)`, `translateAttributes(dict)` and `markActiveButton(lang)`. Each has a one-line comment with an example. Why: each function now does one job.
> 8. **`main.js`: removed `document.title = dict["meta.title"]`.** `<title>` already has `data-i18n="meta.title"`, so `translateTexts` updates it. A comment says this. The title checks (A-01 to A-03) still pass.
> 9. **`main.js`: new `closeMenu()` function.** Menu links now use `link.addEventListener("click", closeMenu)`. Why: it is a clear name for that action.
> 10. **`main.js`: clearer names.**
>     - `SUPPORTED` became `SUPPORTED_LANGS`.
>     - `open` became `isOpen` (it is a true/false value).
>     - `s` became `section`.
>     - `.lang button` is looked up once at the top as `langButtons`, instead of in two places.
> 11. **`main.js`: short comments and divider lines.** Three divider lines (language / mobile menu / scroll animation), plus comments explaining `threshold: 0.1` ("when 10% of the section is visible") and the branch for old browsers.
> 12. **The `nav.label` change you asked for.** In `src/js/translations.js` the English value is now "Main navigation" (ru and kk unchanged). I also changed the matching default `aria-label="Main"` in `src/index.html` to "Main navigation", so the page says the same thing before and after JS runs.
>
> All `data-testid`, `data-section`, `data-i18n` and `data-i18n-attr` markers, all translation keys, `#nav` and `.nav--open` (which the tests use) are unchanged. No visible text changed, and no new files were added to the repo.
>
> **Considered but rejected**
>
> - **Using `classList.toggle("nav--open", isOpen)` or `String(bool)`:** shorter, but more clever and harder to explain at the defence.
> - **One `setMenuOpen(isOpen)` function for both opening and closing:** only saves a few lines and adds a step to follow.
> - **A variable for every spacing and radius value (20px, 8px, 16px and so on):** too many variables for no gain. I only made variables for values that must stay in sync or are colors.
> - **Putting the `@media (max-width: 900px)` tablet rule inside the 720 px block:** they are different breakpoints, so merging them would change the layout.
> - **Reordering the `projects.*` keys in `translations.js` to match the page order:** the keys work in any order, and it would only add noise to the diff.
> - **Renaming CSS classes such as `.lang` or `.intro__hello`:** the tests and docs refer to them, and there is little gain.
> - **A name for the 0.1 threshold:** a comment is enough.
>
> **Check results**
>
> The full output is saved to `docs/evidence/testing/check_site_after_refactor.txt`. The result is 14 passed, 0 failed (A-01 to A-12, including the language switch, the page title, no horizontal scroll at 375 px, the mobile menu, and no console errors). The local server is stopped.
>
> **Screenshots**
>
> I took full-page screenshots at 375 px and 1280 px, plus the 375 px view with the Menu open, before and after the changes, and compared them pixel by pixel. All three pairs are identical. The images and scripts are in the scratchpad, not in the repo.
>
> **Changed files:** `src/css/style.css`, `src/js/main.js`, `src/js/translations.js`, `src/index.html`, plus the new evidence file. Git shows the usual line-ending warning (LF will be replaced by CRLF); it does not affect anything.

## Output used

- All 12 refactorings (accepted as they are).
- `docs/evidence/testing/check_site_after_refactor.txt` as evidence.

## Problems found

- The prompt calls me a "2nd-year student". That is wrong: I started in 2024, so in Fall 2026 I am in my 3rd year. It did not change the result.
- None in behaviour. I read the new `main.js` myself; it is longer by a few lines but each function now does one thing, which is easier to explain.
- Removing `document.title = ...` was a real duplicate (the `<title>` already has `data-i18n`), the title tests A-01..A-03 still pass.

## Changes made

- Commit "Refactor CSS and main.js for readability (no behaviour change)".
- Points 2 and 5 were about the old light theme. When I changed the site to a dark theme (commit "Restyle to a dark theme ..."), the colour variables changed, and `--violet-light` came back as a lighter violet for small text on the dark background. `--header-height`, `--violet-dark`, the shared button rule and the split `setLanguage()` are still there.

## Verification sources

- `docs/evidence/testing/check_site_after_refactor.txt`: 14 passed, 0 failed.
- Pixel comparison of before/after screenshots (375 px, 375 px with menu open, 1280 px) done by the agent.
- My own reading of the `git diff`.
