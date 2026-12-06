# TSIS #01 personal website

## Student

- Name: Zhaksylyk Nurdaulet
- Student ID: 24B031771
- Group: Thu, 14 - 17
- Course: Software Engineering, KBTU, Fall 2026

## Links

- Website: https://nurdaulet-24b031771.free.nf/
- Repository: https://github.com/nurdqulet/tsis01-24B031771
- Release: tag `v1.0`
- Vibe-coding platform: Claude (claude.ai)

## Scope

A one-page personal website in Kazakh, Russian and English with 8 blocks: intro, education, subjects, activities, projects, plans, contact, privacy. Static HTML, CSS and JavaScript, no backend, no login, no forms. Requirements are in `docs/01_requirements.md` and `docs/requirements.csv`.

## How to run

Locally: open `src/index.html` in a browser, or run a small server:

```
cd src
python -m http.server 8000
```

and open http://localhost:8000.

Automated checks (needs Python and Playwright):

```
pip install playwright
python -m playwright install chromium
python tests/check_site.py http://localhost:8000/
```

Deploy: upload everything inside `src/` to `htdocs/` on InfinityFree (File Manager), then open the HTTPS address. Details in `docs/06_deployment.md`.

## Repository map

```
README.md, AGENTS.md, LICENSES.md, submission.json
src/                  website files (index.html, css/, js/, img/)
tests/check_site.py   automated browser checks
docs/                 requirements, privacy, design, testing, AI review, deployment, reflection, checkpoints
docs/requirements.csv, docs/tests.csv
docs/diagrams/        Mermaid sources, sitemap, wireframes
docs/evidence/        screenshots, initial prompt, first output
ai/                   AI exchanges (exchange-01.md ... exchange-06.md)
submission/           01_Report.pdf, 02_Source.txt, 03_AI_Evidence.pdf, 04_Demo.txt, 05_presentation.pptx
```

> This repository is public. Never commit passwords, tokens, test logins or private data.
> Every hosting platform and public URL used in this project must work over HTTPS.

> In submission.json, `group` must be exactly one of: `Tue, 13 - 16`, `Tue, 16 - 19`, `Thu, 14 - 17`.
