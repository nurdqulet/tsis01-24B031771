---
id: 2
date: 2026-12-06
tool: Claude (claude.ai desktop app)
model: Claude Opus 5.5
stage: implementation
---
## Prompt summary

I gave my group, major, completed subjects, projects, plans and contact preferences, and then asked Claude to write the site. After its first suggestions I asked to remove some personal content and keep only study and technical projects.

## Exact prompt

Message 1 (19:06):

> Группа: четверг, 14:00–17:00. Специальность — «Информационные системы», школа SITE, выпуск в 2028 году.
> Пройденные предметы: Principles of Programming 1 и 2, Algorithms and Data Structures, Web Development, Computer Architecture and Networks, Discrete Structures, Linear Algebra, Calculus 1 и 2, Databases.
> Хобби и внеучебные достижения: предложи, что можно написать, а я выберу.
> Проекты: командный проект по Basics of Information Systems и несколько небольших проектов, сделанных с вайб-кодингом.
> Планы: окончить университет, устроиться на работу и создать свой продукт.
> Контакты: только GitHub. Почту не публикую.
> Хостинг InfinityFree обязателен или можно GitHub Pages / GitLab? Публичный репозиторий на GitHub создам сам.

(Sent as a voice message. Here it is written as a clean transcript: I removed filler words, slips and repeats; the content is the same.)

Message 2 (19:09), shortened for privacy: I asked to remove some personal items Claude suggested, keep the site about study and technical projects, said that I will send the school name and GitHub later, and wrote "пока пиши код".

## Complete response

Answer to message 1 (19:06):

> Отлично, группа **Thu, 14 - 17**, начинаю. [Suggestions about hobbies, achievements and projects from my private notes were removed here for privacy.]
> **Хостинг:** в задании прямо написано «Use InfinityFree», так что создай аккаунт. Если до 23:00 не заработает HTTPS — подстрахуемся GitHub Pages.
> **Ответь только на 2 вопроса:** 1. Как называется школа, которую ты окончил, и в каком городе? 2028 — это выпуск из KBTU, верно? 2. Твой ник на GitHub?
> Пока жду — уже пишу сайт и документы.

Answer to message 2 (19:09):

> Понял: [личные пункты — removed for privacy] убираю. Сайт будет про учёбу, технические проекты и планы. «Школа информации» — это, скорее всего, факультет KBTU SITE (School of Information Technology and Engineering), его добавлю. Но по заданию нужна ещё и школа, которую ты окончил до университета, пришли её название, когда сможешь.

Generated code (first usable output): `src/index.html`, `src/css/style.css`, `src/js/translations.js`, `src/js/main.js`, `src/img/logo.svg`. Full copy: `docs/evidence/first-output/`. Screenshots: `docs/evidence/first-output-desktop.png`, `docs/evidence/first-output-mobile-kk.png`.

## Output used

- The whole first version of the site: one page, 8 `data-section` blocks, `data-i18n` keys, `translations.js` with kk/ru/en, `setLanguage()`.
- The requirements list and the design documents generated from the same context.

## Problems found

- Claude was not sure whether 2028 was my school or KBTU year; it is my KBTU graduation year.
- The first suggestions included personal items I do not want on the site.
- I asked Claude to suggest hobbies and achievements. Some of its ideas were general and could fit any student, so I did not take them as they were; I kept only things that are true about me.
- School name and GitHub link were left as placeholders `{{SCHOOL_..}}` / `{{GITHUB}}`.
- I did not see it at first, but two projects in this output (DocsLens and Deal Finder) were only my ideas. I found it later when I read the whole site.

## Changes made

- Removed some personal content (commit "Change content scope ...").
- Added SITE (School of Information Technology and Engineering) to the KBTU card.
- Kept the subject list to courses I am sure about.
- Put in the real school name and my GitHub link (commit "Add school name and GitHub link to the site and README").
- Later, after reading the site myself, I replaced DocsLens and Deal Finder with my real projects (commits "Update content after my review ..." and "Add Lost & Found, PhotoMeet and Mockup Fit projects ...").

## Verification sources

- My own knowledge of my study plan and projects.
- Screenshots of the page at 1280 px and 375 px (`docs/evidence/`).
- I read the Kazakh and Russian texts myself.
