# Content, privacy and ethics

## Content inventory (kk, ru, en)

All texts are in `src/js/translations.js`. Each item exists in all three languages (same key).

| Block | Content | kk | ru | en | Source / owner |
| --- | --- | --- | --- | --- | --- |
| intro | Name, short text about study and interests, 3 short facts (KBTU, languages, technologies) | yes | yes | yes | Me |
| education | KBTU, SITE, Information Systems, 2024-2028; school, 2024 | yes | yes | yes | Me |
| subjects | 6 cards: PP1-2, ADS, Web Dev, Databases, Computer Architecture and Networks, math courses; tools I have worked with and an honest note about my level; what I learn now | yes | yes | yes | Me (course names from my study plan) |
| activities | Small tools with vibe coding (Figma plugins, Chrome extensions), design and posters, achievements | yes | yes | yes | Me |
| projects | TulparCredit (BIS team project), Smart Campus, Lost & Found (Web Development team project), PhotoMeet (Flutter lab), Mockup Fit (my Figma plugin); 5 screenshots and a "My part" line on every card | yes | yes | yes | Me; TulparCredit screenshot is team work |
| plans | Finish KBTU, front-end, product team, own product | yes | yes | yes | Me |
| contact | GitHub link | yes | yes | yes | Me |
| privacy | What the site stores and what is not published | yes | yes | yes | Me |
| logo | `img/logo.svg` (tab icon) and the same N mark inline in the header, from my design portfolio | — | — | — | Me |
| screenshots | `img/tulpar-dashboard.jpg`, `img/smart-campus.jpg`, `img/lost-and-found.jpg`, `img/photomeet.jpg`, `img/mockup-fit.jpg`, alt text in 3 languages | yes | yes | yes | From my course reports |
| page metadata | title, meta description | yes | yes | yes | Me |

No photos of people, certificates or external images are used. The screenshots come from my own course reports and projects. Lost & Found was run locally with made-up test items; the Mockup Fit screenshot uses a generated test picture, not client work. The TulparCredit screenshot was cropped so that the test client's name, IIN and the project's contacts are not visible.

## Public / private / omitted

| Detail | Decision | Why |
| --- | --- | --- |
| Full name | public | Needed to identify the author |
| University, school (faculty), major, years | public | Required by the assignment |
| Previous school name and year | public | Required by the assignment |
| Completed subjects (names only) | public | Required; no grades |
| Grades / GPA | omitted | Forbidden by the assignment, private |
| Phone number | omitted | Private, forbidden |
| Home address | omitted | Private, forbidden |
| Email | omitted | I chose not to publish it; GitHub is enough |
| Photo of me | omitted | My choice |
| Student ID | omitted from the site | Only in the repository name and the form, as required |
| Team members of the IS project | omitted | No permission to publish other people's names |
| Personal activities outside study | mostly omitted | Only interests related to study and design are shown |
| Test data in screenshots (client name, IIN, e-mail, phone) | cropped out | Even fictional identifiers should not look like real personal data |

## Permissions

No information or photos about other people are published. The team project is described only by my role, without names of my teammates. The TulparCredit screenshot shows the team's shared interface (no personal data); it is already public in our team's report and repository.

## Risk assessment: oversharing, copyright, false claims, bias, account security

| Risk | How I reduced it |
| --- | --- |
| Oversharing | Only study and project info. No phone, address, email, grades, documents or photos. Checked by a search in the code before release (see tests T-12). |
| Copyright | No external images or libraries. The font Medeo Sans is free (SIL Open Font License) and stored on my hosting, not loaded from another site. The tab icon and code are made for this project; the screenshots are from my own course work. LICENSES.md lists everything. |
| False claims | AI suggested some texts about me; I removed parts that I did not want or that were not exact. After my review I removed two projects (DocsLens, Deal Finder) that were only ideas, and changed the achievements to facts I can prove (the TulparCredit report lists my 11 tests). |
| Bias in generated text | AI first wrote more "selling" texts; I asked for simple, neutral texts. I checked that the three languages say the same thing and do not exaggerate. |
| Account security | No passwords, tokens or hosting logins in the repository or its history. The InfinityFree and GitHub accounts use my own passwords that are not in any file. No login on the site. |

## Contact method

Only a link to my GitHub profile (HTTPS, opens in a new tab). Visitors can see my public repositories there. No email, phone or contact form, so no personal data is collected.
