# Initial prompt and first usable output

Tool: Claude (claude.ai, desktop app), model Claude Opus 5.5. Date: 6 Dec 2026.

Before this prompt I uploaded to the same chat: the TSIS lesson slides (Lesson 14 PDF), the TSIS #01 Submission Guide PDF, the course repository template (zip) and the submission form. Claude had already listed the required blocks, the `data-testid` / `data-section` markers and the repository structure.

## Initial prompt (6 Dec 2026, 19:06, Russian)

> Группа: четверг, 14:00–17:00. Специальность — «Информационные системы», школа SITE, выпуск в 2028 году.
> Пройденные предметы: Principles of Programming 1 и 2, Algorithms and Data Structures, Web Development, Computer Architecture and Networks, Discrete Structures, Linear Algebra, Calculus 1 и 2, Databases.
> Хобби и внеучебные достижения: предложи, что можно написать, а я выберу.
> Проекты: командный проект по Basics of Information Systems и несколько небольших проектов, сделанных с вайб-кодингом.
> Планы: окончить университет, устроиться на работу и создать свой продукт.
> Контакты: только GitHub. Почту не публикую.
> Хостинг InfinityFree обязателен или можно GitHub Pages / GitLab? Публичный репозиторий на GitHub создам сам.

(Sent as a voice message. Here it is written as a clean transcript: I removed filler words, slips and repeats; the content is the same.)

## Correction sent at 19:09

I asked Claude to remove some personal content it had suggested and to keep the site about my study and technical projects. I also said that my school name will come later. (The exact text is not published because it is about private matters.)

## First usable output

- Code: `docs/evidence/first-output/` (copy of `src/` at that moment)
- Screenshots: `first-output-desktop.png` (EN) and `first-output-mobile-kk.png` (KK, 375 px)
- Known problems in the first output: school name was a placeholder (`{{SCHOOL_..}}`), GitHub link was a placeholder (`{{GITHUB}}`).
- Two projects in the first output (DocsLens, Deal Finder) were only my ideas, not things I really built. I noticed it later, when I read the whole site myself.

## How the final site differs from the first output

The first output is kept as it was. The final site (`src/`, screenshots in `docs/evidence/final/`) is different:

- real school name and GitHub link instead of placeholders;
- five real projects with screenshots and a "My part" line (TulparCredit, Smart Campus, Lost & Found, PhotoMeet, Mockup Fit) instead of the idea projects;
- an achievements card, a tools / "Learning now" block under the subjects;
- dark theme, my N logo in the header, Medeo Sans font;
- a Privacy link in the menu and the fixes from testing and review (exchanges 03-06).
