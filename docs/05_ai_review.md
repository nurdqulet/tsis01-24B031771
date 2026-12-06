# AI workflow and agentic review

## Context given to the agent

The review was done by a separate Claude agent started from Claude Code (full prompt and answer: [ai/exchange-06.md](../ai/exchange-06.md)). The agent got:

- `AGENTS.md`: scope, conventions, acceptance criteria and the rule "no private data, no secrets";
- `docs/01_requirements.md`, `docs/requirements.csv` (FR, NFR, AC-01..AC-10) and `docs/02_content_privacy.md`;
- all files in `src/` and `tests/check_site.py`.

It was asked to review requirements, security/privacy and accessibility, to give file and line for every finding, and not to edit anything. I made every decision myself and applied the accepted changes after reading them.

Before the review, three other AI stages were done the same way: testing ([exchange-03](../ai/exchange-03.md)), debugging ([exchange-04](../ai/exchange-04.md)) and refactoring ([exchange-05](../ai/exchange-05.md)).

## Review findings

| ID | Suggestion | Decision | Reason | Evidence (commit, file, test) |
| --- | --- | --- | --- | --- |
| R-01 | Add a Privacy link to the nav (FR-11: links to every block) | Accepted | Real gap against a high-priority requirement, 4 lines | Commit "Apply AI review fixes…", `src/index.html` nav, key `nav.privacy`; A-01..A-03 check the new text in 3 languages |
| R-02 | Respect `prefers-reduced-motion` for smooth scroll and fade-in | Accepted | Accessibility, small CSS block | `src/css/style.css` (end of file) |
| R-03 | `scroll-margin-top` so the sticky header does not cover section titles | Accepted | Visible usability problem after a nav jump | `src/css/style.css`; A-11 now shows top=47 instead of -14 |
| R-04 | Clear `:focus-visible` outline on links and buttons | Accepted | Keyboard users could hardly see focus on violet buttons | `src/css/style.css` |
| R-05 | Save the language only when the visitor clicks a button | Corrected | The idea is right (on the first visit "en" was saved without a choice), but the suggested two-statement arrow function is harder to read. I made a named function `chooseLanguage(lang)` that calls `setLanguage` and `saveLang` | `src/js/main.js` `chooseLanguage`; A-07 still passes |
| R-06 | Check if InfinityFree sets a cookie; if yes, change the privacy text | Corrected | The domain was not active yet, so I could not check. Instead of "no cookies" the text now says the site itself sets no cookies and the free hosting may add a technical anti-bot cookie. This is true in both cases | `translations.js` key `privacy.text` (kk, ru, en) |
| R-07 | Escape key closes the mobile menu | Accepted | 3 lines, normal keyboard behaviour | `src/js/main.js` |
| R-08 | `aria-label` "GitHub (opens in a new tab)" on the GitHub link | Rejected | An `aria-label` replaces the visible link text for screen readers, so the visible text and the spoken text would differ; one extra translation key for little gain | — |
| R-09 | Test `rel="noopener"` on new-tab links and the `aria-expanded` toggle | Accepted (partly) | The `rel` check covers AC-08 and is cheap; the `aria-expanded` check was not added because A-11 already checks that the menu opens and closes | `tests/check_site.py` A-13 |
| R-10 | Darker border on unpressed language buttons | Rejected | The agent itself says WCAG is met because the buttons have text; it would change the look for no real gain | Contrast table in exchange-06 |
| R-11 | `alt=""` for the decorative big logo | Rejected | AGENTS.md and test A-06 require a non-empty alt; later I removed the logo image from the page anyway | — |
| R-12 | Explain that `http://www.w3.org/2000/svg` in the SVG is a namespace, not an asset | Rejected (no change) | It is not a request, so nothing to fix; I noted it for the defence | `src/img/logo.svg` |

Summary: 6 accepted (R-01, R-02, R-03, R-04, R-07, R-09 partly), 2 corrected (R-05, R-06), 4 rejected (R-08, R-10, R-11, R-12).

## What the AI missed

- The agent did not notice that the header overflowed at tablet width. I found it while checking R-01 at 721, 768, 900 and 1024 px. Fix: the mobile breakpoint moved from 720 px to 960 px, and a new test A-14 checks 768 px.
- The earlier AI drafts of the content had two projects that were only ideas (DocsLens, Deal Finder). I removed them after reading the site myself, and replaced the achievements with facts I can prove.
