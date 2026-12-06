# Requirements baseline

Machine-readable list: [requirements.csv](requirements.csv) (12 FR, 8 NFR, 8 US, 10 AC).

## Target audience

- Teacher and classmates in the Software Engineering course
- Other people who want to know about my studies and projects
- Visitors who read Kazakh, Russian or English

## User goals

- Quickly understand who I am: Information Systems student at KBTU
- See my education, subjects, activities, projects and plans
- Find a way to contact me without seeing private data
- Read everything in their own language, on a phone or a computer

## Scope

One-page static website with 8 blocks: intro, education, subjects, activities, projects, plans, contact, privacy. Three languages: kk, ru, en. Hosted on InfinityFree over HTTPS.

## Constraints

- Deadline: 06.12.2026 23:59 (GMT+5), very short time
- Free hosting only (InfinityFree), no paid domain, no paid AI subscription
- Plain HTML, CSS and JavaScript so I can explain all the code
- Public repository: no secrets and no private data

## Risks

| Risk | What I do |
| --- | --- |
| Not enough time before the deadline | Small scope, one page, no login, no forms |
| InfinityFree panel or SSL is slow (other students had panel downtime on 3-4 Dec) | Register early; GitHub Pages as a backup and note it in limitations |
| Wrong or unnatural Kazakh translation | I read all Kazakh text myself and fix it |
| AI writes false claims about me | I check every sentence about me is true |
| Private data leaks | No phone, address, grades or photos of documents |

## Exclusions

- No login or private area (no authentication)
- No contact form, no database, no backend
- No photo of me
- No personal details beyond study (I decided to keep the site about study and technical projects)
- No grades, phone number, address or email

## Backlog and iterations

| Priority | Item | Iteration |
| --- | --- | --- |
| high | FR-01, FR-02 language switch | 1 |
| high | FR-03 to FR-11 content blocks and navigation | 1 |
| high | NFR-01, NFR-02, NFR-07 responsive and accessible | 1 |
| high | NFR-04, NFR-08 HTTPS and UTF-8 on the deployed site | 2 |
| low | FR-12 remember language | 2 |
| medium | Fixes from testing and AI review | 2 |

Iteration 1 (6 Dec, about 19:00-20:30): requirements, design, first version with Claude.
Iteration 2 (6 Dec, about 20:30-23:30): tests, AI review fixes, deployment, report.

What changed after supervision: see [08_checkpoints.md](08_checkpoints.md).

### Backlog change in iteration 1

After the first draft I removed some personal items and an external link from the content. I want the site to be only about my study and technical projects. FR-07 and FR-09 stayed, but AC-05 and AC-08 were changed: projects have no external links, and the only contact is GitHub.
