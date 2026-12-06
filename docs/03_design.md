# Design

## Sitemap and wireframes

- Sitemap: [diagrams/sitemap.mmd](diagrams/sitemap.mmd) (PNG: sitemap.png)
- Desktop wireframe: [diagrams/wireframe-desktop.svg](diagrams/wireframe-desktop.svg)
- Mobile wireframe: [diagrams/wireframe-mobile.svg](diagrams/wireframe-mobile.svg)

The site is one page with 8 blocks in this order: intro, education, subjects, activities, projects, plans, contact, privacy.

## UML diagrams

All sources are Mermaid (editable text):

- Sequence diagram, language switch: [diagrams/sequence-language-switch.mmd](diagrams/sequence-language-switch.mmd)
- Component diagram: [diagrams/component-diagram.mmd](diagrams/component-diagram.mmd)
- Use-case style diagram: [diagrams/use-case.mmd](diagrams/use-case.mmd)

## Architecture and page structure

Static website, no backend and no database. Files in `src/`:

| File | Role |
| --- | --- |
| `index.html` | Structure. Every content block is a `<section data-section="...">`. Every text element has `data-i18n="key"`. |
| `css/style.css` | All styles. Desktop first, mobile rules in `@media (max-width: 960px)`. |
| `js/translations.js` | All texts: object `TRANSLATIONS` with keys `kk`, `ru`, `en`. Same keys in each language. |
| `js/main.js` | `setLanguage(lang)`, mobile menu, scroll animation. |
| `img/logo.svg` | Simple "N" icon, used only as the browser tab icon (favicon). |
| `img/*.jpg` | Two compressed project screenshots, `loading="lazy"`. |

The hosting (InfinityFree) only serves these files over HTTPS. The content of `src/` is uploaded to `htdocs/`.

## Navigation

- Header is sticky. It has my name (link to the top), links to 7 blocks and 3 language buttons. (A logo image was removed after my review: it did not add information.)
- On screens up to 960 px the links are hidden behind the "Menu" button (`data-testid="menu"`). The language buttons stay visible outside the menu, so the visitor can always change the language.
- After a link in the mobile menu is clicked, the menu closes.

## Language switching

1. Each language button has `data-lang` and `data-testid="lang-kk|lang-ru|lang-en"`.
2. A click calls `setLanguage(lang)` in `main.js`.
3. `setLanguage` sets `<html lang>`, replaces `textContent` of every `[data-i18n]` element, updates attributes listed in `data-i18n-attr` (meta description, aria-label), the `<title>` and `aria-pressed` on the buttons.
4. The choice is saved in `localStorage` (key `lang`). Calls are inside `try/catch`, so the site still works if storage is blocked.
5. On page load the saved language is used, otherwise English.

The HTML already has English text, so the page is readable even before JavaScript runs.

## Storage

Only one value: the chosen language in `localStorage`. No cookies, no forms, no server data.

## Design decisions and trade-offs

**D-01. One page instead of several pages.**
- Chosen: one `index.html` with anchor links.
- Pros: language switching works in one place; nothing to keep in sync between pages; fast to build before the deadline; no broken links between pages.
- Cons: the page is long; each block does not have its own URL title; harder to grow later into a big site.

**D-02. Language switching with JavaScript and one translations file instead of three HTML copies (`/kk/`, `/ru/`, `/en/`).**
- Chosen: `data-i18n` keys + `translations.js`.
- Pros: one HTML structure, so all three languages always have the same blocks; texts are separate from layout (NFR-06); adding a fourth language means adding one object.
- Cons: search engines and visitors without JavaScript see only English; the text changes after the script loads.

**D-03. No framework (no React, no Bootstrap).**
- Pros: small size (NFR-05), no dependencies to check, I can explain every line.
- Cons: more CSS written by hand, no ready components.

### D-04. Dark theme with one violet accent (iteration 2)

- Chosen: near-black background (`#0d0d0e`), warm off-white text, violet `#6a2bff` only for buttons and small accents, pill-shaped buttons, big numbers in the intro, a small number (01, 02 ...) above each section title made with a CSS counter.
- Why: after my review the light version looked empty; I took the visual style I like in my own design work. No content or link from other sites was copied, only the style idea.
- Pros: more contrast and personality, the same CSS variables, so the change was mostly in `:root`.
- Cons: violet text is too dark on black, so small violet text uses a lighter `--violet-light` (#b9a2ff); screenshots needed a border to separate them from the dark cards.

## Reused components

No external libraries or images are used. The font is Medeo Sans (SIL Open Font License), the same as in my design portfolio. It is stored in `src/fonts/`, cut to only the letters the site uses (37 KB); if it does not load, the system font is used. The logo is my own SVG; the screenshots are from my own projects. See [LICENSES.md](../LICENSES.md).
