---
id: 6
date: 2026-12-06
tool: Claude Code (desktop app), subagent
model: Claude Opus 5.5
stage: review
---
## Prompt summary

Claude Code gave the review stage to a separate Claude agent ("agentic code review"). The agent read AGENTS.md, the requirements and the privacy document, then reviewed all site files against requirements, security/privacy and accessibility. It was told not to edit anything. My decisions on each suggestion are in `docs/05_ai_review.md`.

## Exact prompt

> You are an agentic code reviewer for a student's TSIS #01 project (KBTU Software Engineering): a static one-page personal website in kk/ru/en. Repository: <repo>. Read AGENTS.md (project rules and acceptance criteria), docs/01_requirements.md and docs/requirements.csv (FR, NFR, AC-01..AC-10), docs/02_content_privacy.md, then review src/index.html, src/css/style.css, src/js/main.js, src/js/translations.js and tests/check_site.py.
>
> This is a REVIEW ONLY. Do not edit, create or delete any file and do not commit.
>
> Review against three areas:
> 1. Requirements: is every FR/NFR/AC met by the code? Point to the exact requirement id.
> 2. Security and privacy: HTTPS-only links and assets, external links (rel attributes), no secrets, no private data (no phone, email, address, grades, documents, photos, names of other people), safe use of innerHTML/textContent, localStorage use.
> 3. Accessibility: semantic HTML, headings order, alt texts, labels, keyboard use of buttons and menu, aria-expanded/aria-pressed, focus visibility, color contrast of the violet #6a2bff on white and white on violet, reduced-motion preference for the scroll animation.
>
> Rules: only report what you verified by reading the code (give file:line). Keep each suggestion small; the student must explain every line at a defence. You may also include suggestions you think are optional or even not worth doing, but mark them as such.
>
> Final report in plain short English: a numbered list of suggestions R-01, R-02, ... each with: area, file:line, problem, suggested change (concrete), and your priority (must / should / optional). End with a short list of things that are already fine.

(Local paths were shortened here: the repository folder is written as `<repo>`, and the paths to python.exe and the scratchpad folder are removed. The rest of the prompt is exact.)

## Complete response

> I reviewed AGENTS.md, docs/01_requirements.md, docs/requirements.csv and docs/02_content_privacy.md, then read every line of src/index.html, src/css/style.css, src/js/main.js and tests/check_site.py, and checked src/js/translations.js with a short script (key parity, keys used in the HTML, risky values, contrast). I changed no files and made no commits.
>
> The site meets almost every requirement. There is one real gap (R-01, the nav has no Privacy link) and one accessibility gap (R-02, no reduced-motion handling). The rest are small or optional.
>
> **Suggestions**
>
> R-01 — Requirements (FR-11) — src/index.html:21-28
> - Problem: FR-11 says the nav links lead to every block. The nav only has education, subjects, activities, projects, plans and contact. Intro is reachable through the logo link (line 16), but nothing links to `#privacy`.
> - Change: add `<a href="#privacy" data-i18n="nav.privacy">Privacy</a>` after the Contact link. Add `"nav.privacy"` to en, ru and kk in translations.js (for example Privacy / Приватность / Құпиялылық). The test at tests/check_site.py:43 then checks it in all three languages automatically.
> - Priority: must (FR-11 is high priority). The other option is to change the FR-11 wording, but the link is a 4-line fix.
>
> R-02 — Accessibility — src/css/style.css:18 and 150
> - Problem: smooth scrolling and the fade/slide-in of `.reveal` sections always run. Nothing respects `prefers-reduced-motion`.
> - Change: add at the end of the file (it is not a mobile rule, so the single 720px block rule still holds):
>   `@media (prefers-reduced-motion: reduce) { html { scroll-behavior: auto; } .js .reveal { transition: none; transform: none; } }`
> - Priority: should.
>
> R-03 — Accessibility / usability (AC-07) — src/css/style.css:12, 49-51, 123
> - Problem: the header is sticky and 64px tall, and sections have 56px top padding. After a nav jump, the top 8px of the section heading sits under the header. Test A-11 passes only because it allows `top < 120`.
> - Change: add `section { scroll-margin-top: var(--header-height); }`.
> - Priority: should.
>
> R-04 — Accessibility (focus visibility) — src/css/style.css (no focus rules except line 45)
> - Problem: the outline is never removed, so browsers show their default focus ring, which is acceptable. On the violet `.btn` and the pressed language button that ring can be hard to see.
> - Change: `a:focus-visible, button:focus-visible { outline: 3px solid var(--black); outline-offset: 2px; }`
> - Priority: optional.
>
> R-05 — Privacy (AC-10 wording) — src/js/main.js:65 and 108
> - Problem: `setLanguage` always calls `saveLang`, so on a first visit `"en"` is written to localStorage before the visitor chooses anything. The privacy text says only "your chosen language" is saved.
> - Change: remove `saveLang(lang)` from `setLanguage` (line 65). Change line 69 to `btn.addEventListener("click", () => { setLanguage(btn.dataset.lang); saveLang(btn.dataset.lang); });`. Test A-07 still passes because it clicks RU first.
> - Priority: optional.
>
> R-06 — Privacy (AC-10 claim on the live site) — not verifiable from code
> - Problem: the privacy text (translations.js lines 65, 130, 195) says "no cookies". InfinityFree is often reported to add its own anti-bot JavaScript and a test cookie on first visit. I have not confirmed this for your account.
> - Change: open the deployed site in a private window and look at DevTools > Application > Cookies. If a cookie is there, say in the text and in the limitations that the host may set a technical cookie.
> - Priority: should (it is only a check).
>
> R-07 — Accessibility — src/js/main.js:79-87
> - Problem: the mobile menu cannot be closed with the Escape key. It works with Tab, Enter and Space, and aria-expanded is updated correctly.
> - Change: `document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeMenu(); });`
> - Priority: optional.
>
> R-08 — Accessibility — src/index.html:121
> - Problem: the GitHub link opens a new tab (`target="_blank"`) and screen readers are not told.
> - Change: add `aria-label` via `data-i18n-attr="aria-label:contact.githubLabel"` with "GitHub (opens in a new tab)" in all three languages.
> - Priority: optional.
>
> R-09 — Tests — tests/check_site.py:70-72 and 82
> - Problem: nothing tests the `rel` attribute on new-tab links (AC-08) or the `aria-expanded` toggle.
> - Change: after line 72, check that every `a[target=_blank]` has a `rel` containing `noopener`. After line 82, check that `aria-expanded` is `"true"`.
> - Priority: optional.
>
> R-10 — Accessibility (non-text contrast) — src/css/style.css:79 (`--border` #e6e6e9)
> - Problem: unpressed language and menu buttons have a 1.25:1 border on white. The button text identifies them, so this is acceptable under WCAG.
> - Change: you could use a darker border such as `#8a8a8f` for buttons only.
> - Priority: optional, probably not worth doing.
>
> R-11 — Accessibility — src/index.html:51
> - Problem: the big intro logo is decorative. Strictly, `alt=""` would be best practice, but AGENTS.md and test A-06 require a non-empty alt.
> - Change: none; keep it as it is.
> - Priority: not worth doing.
>
> R-12 — Security / HTTPS rule — src/img/logo.svg:1
> - Problem: it contains `xmlns="http://www.w3.org/2000/svg"`. That is an XML namespace name, not a request, so it is not a real `http://` asset. A grep for `http://` will still find it.
> - Change: none. Be ready to explain this at the defence.
> - Priority: not worth doing.
>
> **Already fine (verified)**
> - **FR-01, FR-02, AC-01 to AC-03, NFR-06:** all text comes from translations.js. The en, ru and kk dictionaries have the same 62 keys, every `data-i18n` and `data-i18n-attr` key in index.html exists, and no key is unused. `<html lang>` is set at main.js:61, and the `<title>` is translated too.
> - **FR-12, AC-09:** localStorage reads and writes are wrapped in try/catch, and the saved value is checked against `SUPPORTED_LANGS` (main.js:16-31).
> - **Safe DOM use:** only `textContent` and `setAttribute` are used. There is no `innerHTML`, `eval` or `document.write`.
> - **FR-03 to FR-10 and all 8 `data-section` blocks:** present. AC-04 (KBTU, SITE, Information Systems, the school) and AC-05 (4 projects, each with a description, no external links) are met.
> - **AC-08, NFR-03, NFR-04:** the only external link is `https://github.com/nurdqulet` with `rel="noopener noreferrer"`; no phone, email, address, grades, photos or other people's names appear in the source or translations; no secrets were found in src or tests; all assets use relative paths.
> - **NFR-05:** the whole page (HTML, CSS, JS and SVG) is about 36 KB.
> - **NFR-01, NFR-07:** the language buttons stay in the sticky header on mobile and desktop.
> - **Menu without JS:** without JS the links stay visible (style.css:160-162, `.js` gating); the hidden nav uses `display: none`, so its links cannot get focus.
> - **Accessibility basics:** skip link, `header`, `nav`, `main`, `section`, `article`, `footer`; headings go h1, h2, h3 in order; all `<img>` tags have translated alt text; the language buttons are real buttons with `lang` and `aria-pressed`; the menu button has `aria-controls` and `aria-expanded`.
> - **Contrast (computed):**
>
> | Pair | Ratio | Result |
> | --- | --- | --- |
> | violet #6a2bff on white / white on violet | 6.17:1 | passes AA |
> | hover #5420d6 with white | 8.22:1 | passes |
> | muted #6b6b6b on white | 5.33:1 | passes |
> | muted #6b6b6b on #f7f7f8 | 4.98:1 | passes |
> | text #2b2b2b on white | 14.16:1 | passes |

## Output used

- R-01, R-02, R-03, R-04, R-07 and R-09 were applied as suggested (R-09 only the `rel` check, as test A-13).
- R-05 and R-06 were applied in a corrected form (see `docs/05_ai_review.md`).
- R-08, R-10, R-11 and R-12 were rejected with reasons.

## Problems found

- The review did not notice that the header overflows at tablet width (721-900 px). I found it myself when I checked the new Privacy link at 721, 768, 900 and 1024 px: in Russian the page was 878 px wide on a 721 px screen. It existed before (771 px) and the 7th link made it worse.
- R-06 could not be checked at that moment because the InfinityFree domain was not active yet, so I changed the text to a statement that is true in both cases.
- R-11 and R-12 talk about the logo. Later I removed the logo images (my own content decision) and after that brought the N logo back as an inline SVG in the header, with `aria-hidden="true"` next to the visible name. So there is no logo `<img>` on the page and R-11 does not apply. `img/logo.svg` is still the tab icon, so R-12 is still true.
- The contrast table in the answer is for the old light theme. After the dark theme I checked the colours again with a small script; the new numbers are in `docs/05_ai_review.md`.
- The review says 4 projects (AC-05); the final site has 5.

## Changes made

- Commit "Apply AI review fixes: privacy nav link, reduced motion, focus outline, Escape closes menu, tablet breakpoint, new tests".
- Mobile breakpoint moved from 720 px to 960 px (my own fix for the tablet overflow), new test A-14 at 768 px.

## Verification sources

- `docs/evidence/testing/check_site_after_review.txt`: 16 passed, 0 failed (new checks A-13 and A-14 included).
- Width check at 721, 768, 900 and 1024 px in kk/ru/en: page width equals screen width.
- I read the diff myself.
