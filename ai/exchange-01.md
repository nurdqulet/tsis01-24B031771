---
id: 1
date: 2026-12-06
tool: Claude (claude.ai desktop app)
model: Claude Opus 5.5
stage: planning
---
## Prompt summary

I uploaded the TSIS slides, the submission guide, the repository template and the form, and asked what exactly has to be done, whether it is a website about me, and whether it can be done with vibe coding.

## Exact prompt

Attachments: `TSIS.html` (the submission form page), `tsis01-template_1.zip`, `TSIS_01_Submission_Guide_1.pdf`, `Lesson_14_-_Software_Engineering_-_TSIS_01.pdf`, two screenshots of the Teams post about corrected instructions.

> Это проект TSIS #01 по Software Engineering. Объясни, что нужно сделать. Правильно я понимаю, что нужен сайт про себя: учёба, достижения и так далее? Можно ли сделать его с помощью вайб-кодинга?

(Sent as a voice message. Here it is written as a clean transcript: I removed filler words, slips and repeats; the content is the same.)

## Complete response

> Да, нужен личный сайт про тебя. Но сам сайт — это примерно треть работы. Остальное — инженерная документация вокруг него, и преподаватель прямо пишет, что сайт без неё считается незаконченным.
>
> **Что нужно сдать**
>
> **1. Сайт на трёх языках (kk / ru / en)**, на хостинге InfinityFree по HTTPS. Обязательные разделы: Intro, Education (KBTU, специальность, школа), Subjects, Activities, Projects, Plans, Contact и privacy.
> Сайт проверяет скрипт, поэтому нужны технические метки: кнопки `data-testid="lang-kk/ru/en"`, атрибуты `data-section="..."`, смена `<html lang>`, отсутствие горизонтального скролла на ширине 375 px и alt у всех картинок. Телефон, оценки и документы публиковать нельзя.
>
> **2. Публичный GitHub-репозиторий `tsis01-24B031771`** по шаблону. В нём должны быть: `docs/` (требования: минимум 8 FR, 6 NFR, 6 user stories с acceptance criteria; приватность; дизайн с диаграммами Mermaid; 12+ тестов; AI-ревью; деплой; рефлексия на 400–600 слов), `ai/` (минимум 6 реальных диалогов с ИИ), `submission/` (`01_Report.pdf`, `03_AI_Evidence.pdf`, `05_presentation.pptx` и ещё два txt). Коммиты постепенно, и тег `v1.0`.
>
> **3. Форма в Teams:** ID, ФИО, группа, ссылка на сайт, ссылка на репо, SHA коммита, платформа.
>
> **Можно ли успеть.** Да, если делать вместе. [...] Я быстро напишу код сайта, все документы, CSV, диаграммы, отчёты в PDF и презентацию. Но кое-что можешь сделать только ты: аккаунт InfinityFree (зарегистрируйся прямо сейчас — SSL и DNS для нового поддомена иногда активируются не сразу), GitHub-репо, коммиты и push, тест с другим человеком (это должно быть по-настоящему). Правила требуют записывать только реальные тесты, реальные диалоги с ИИ и реальные checkpoints. Наш диалог можно использовать как AI exchanges, платформа в форме — «Claude».
>
> **Что мне нужно от тебя:** группа; специальность и школа; 5–8 пройденных предметов; хобби, достижения; проекты; планы; контакт (не телефон); фото (если не против).
>
> [A few concrete suggestions from my private notes were removed here for privacy.]

## Output used

- The list of required blocks and technical markers (became FR-01 to FR-11 and the AGENTS.md conventions).
- The repository structure and the list of submission files.
- The plan: start InfinityFree early, I do accounts, push and real testing.

## Problems found

- The answer suggested publishing a photo; I decided not to.
- It suggested contact options I don't want to publish (email, social media).

## Changes made

- No photo, no email; contact is only GitHub (FR-09, AC-08).

## Verification sources

- `TSIS_01_Submission_Guide_1.pdf` (pages 1-4): repository structure, file formats, website rules.
- `Lesson_14_-_Software_Engineering_-_TSIS_01.pdf`: required content, 8 tasks, InfinityFree.
- Teams post of the teacher (screenshots): corrected instructions, resubmit.
