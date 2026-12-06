# Reflection (400-600 words)

## From first prompt to launch

My first prompt to Claude was a short list: my group, my subjects, my projects and my plans. For hobbies and achievements I asked Claude to suggest options. Claude quickly made a working one-page site with three languages, but the first version was not really "me". Two of the projects, DocsLens and Deal Finder, were only ideas that I never really built.

The biggest change from the first prompt to launch was in the content, not in the code. I removed things that were not true or that I did not want to show. I added my real school, the School-Lyceum of Information Technology No. 3 in Kyzylorda. I replaced the two idea projects with my real work: TulparCredit (our team project, where I did the repayment rules, the rules block and the ER diagram), Smart Campus, Lost & Found from Web Development, my Flutter app PhotoMeet and my Figma plugin Mockup Fit. Every project card now has a screenshot and a short "My part" line, so I can explain what exactly I did. I also added an achievements card with facts I can prove. I wrote the Kazakh text myself, because the generated Kazakh was understandable but sounded unnatural in some places.

I also made the site look like my design portfolio: a dark theme, my N logo and the Medeo Sans font. The code changed less. The structure stayed the same: `index.html`, `style.css`, `translations.js` and `main.js` with `setLanguage()`. The changes came from testing and review: translated accessibility labels, content visible without JavaScript, a Privacy link and reduced motion.

## What I verified

I ran the automated browser checks (`tests/check_site.py`) after every stage, and the results are saved in `docs/evidence/testing/`. The interesting lesson was that all 14 checks passed on the very first run, but the site still had real defects. The skip link and alt texts stayed in English, and without JavaScript the page was almost empty. The checks only test what I thought of in advance. The defects were found by reading the code and by trying unusual cases, such as JavaScript turned off.

I also found a bug that the AI review missed. After adding the Privacy link, I checked the page at 721, 768, 900 and 1024 px, and in Russian the header was wider than the screen. I fixed the breakpoint and added a check for 768 px. From the AI review I accepted six suggestions, corrected two and rejected four. For example, I rejected an `aria-label` on the GitHub link, because it would make the spoken text different from the visible text.

I also checked every sentence about me and cropped personal data out of the screenshots.

## Remaining limitations

- The InfinityFree subdomain took a long time to become active after I created the account, so the hosted checks were done late (see `06_deployment.md`).
- InfinityFree may add its own anti-bot cookie, which I do not control. The privacy text says this.
- If JavaScript fails in the middle of `main.js`, sections can still stay hidden. Only "JavaScript off" is fully covered.
- The automated tests check that the texts match the dictionary, not that the translations are good. A native speaker still has to read them.

## Next improvement

The next thing I would do is add a short project page for each project, with more screenshots and a link to the repository. I would also test the site with more people on different phones. In this project I learned that AI can write a site in minutes, but most of my time went into making it true, readable and checked.
