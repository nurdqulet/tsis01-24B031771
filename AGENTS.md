# Agent instructions

## Scope

Personal one-page website for the TSIS #01 assignment. Content: intro, education, subjects, activities, projects, plans, contact, privacy. Languages: kk, ru, en. Static files only (no backend, no login, no forms, no frameworks).

Do not add: phone number, address, email, grades, documents, photos, names of other people, any secret or password.

## Commands

- Run locally: `cd src && python -m http.server 8000`
- Automated checks: `python tests/check_site.py http://localhost:8000/`
- Deploy: copy the contents of `src/` to `htdocs/` on InfinityFree.

## Conventions

- All visible text lives in `src/js/translations.js`. Never hard-code text only in one language. Every key must exist in `kk`, `ru` and `en`.
- In HTML, text elements get `data-i18n="block.item"`; attributes get `data-i18n-attr="attr:key"`.
- Every content block is `<section data-section="NAME">` with NAME from: intro, education, subjects, activities, projects, plans, contact, privacy.
- Language buttons keep `data-testid="lang-kk|lang-ru|lang-en"`; the mobile menu button keeps `data-testid="menu"`.
- Plain CSS in `src/css/style.css`, variables in `:root`, mobile rules in one `@media (max-width: 720px)` block.
- All links and assets use HTTPS or relative paths. No `http://`.
- Every `<img>` has a meaningful `alt`.
- Commit messages: short imperative sentence ("Add ...", "Fix ...").

## Acceptance criteria

The change is done when:

- `tests/check_site.py` passes on the local and on the deployed site.
- Clicking KK, RU and EN changes all text and `<html lang>`.
- At 375 px width there is no horizontal scroll.
- All 8 `data-section` blocks exist.
- Page has `<meta charset="utf-8">`, viewport meta and a meaningful `<title>`.
- No private data and no secrets in the repository.

- Public repository: no secrets or private data.
- All hosting platforms, URLs and assets use HTTPS.
