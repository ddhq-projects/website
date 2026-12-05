---
title: "Products и Services: два направления, AgileTracker и About"
status: done
completed: 2026-12-05
rfc: ../rfc/archive/products-services-about.md
---

# Spec: Products и Services — два направления, AgileTracker и About

> Каталог с тех пор вырос до пяти продуктов: Deltasite добавлен отдельным
> решением — [deltasite-product.md](deltasite-product.md).

## Что сделано

Сайт развит из продуктовой витрины в две равноправные точки входа — **Products**
и **Services** — и сохранил статическую архитектуру Astro 7 SSG.

- **MARKETING.md.** Позиционирование переписано: Delta Development —
  FOSS-centric инженерная команда, которая разрабатывает открытые продукты и
  оказывает инженерные услуги. Добавлены определения четырёх продуктов,
  четыре сервисных направления, обновлённые CTA и карта сайта; сохранены
  запреты на неподтверждённые клиентов, метрики, лицензии, SLA и сроки.
  AgileTracker публикуется как `AgileTracker`, slug — `agiletracker`.
- **Products.** Коллекция `products` содержит четыре записи:
  [idify](../../astro/src/content/products/idify.md),
  [pimify](../../astro/src/content/products/pimify.md),
  [contentify](../../astro/src/content/products/contentify.md) и
  [agiletracker](../../astro/src/content/products/agiletracker.md) с
  `order: 4` и подтверждённым `repositoryUrl`. Захардкоженные «три продукта»
  убраны из главной, каталога, footer и тел старых записей; списки строятся из
  `getProducts()`.
- **Services.** Новый типизированный источник
  [src/data/services.ts](../../astro/src/data/services.ts) питает секцию
  `ServicesSection` на главной и страницу
  [src/pages/services.astro](../../astro/src/pages/services.astro) с десятью
  якорными секциями: четыре инженерных направления — `maintenance`,
  `integration`, `modernization`, `development` — и шесть консультационных
  форматов — `consulting`, `code-review`, `performance`, `rescue`,
  `support-training`, `team-augmentation`. На главной через `featuredServices`
  показываются только четыре направления, `/services/` — все десять. Цен, SLA,
  сроков, кейсов и форм нет; страница заканчивается общим email-CTA. У
  Consulting есть отдельная страница
  [src/pages/services/consulting.astro](../../astro/src/pages/services/consulting.astro)
  (`/services/consulting/`), на которую ведёт необязательное поле
  `Service.detailHref`. Подробное состояние услуги — в
  [consulting-service.md](consulting-service.md).
- **About.** Новая страница [src/pages/about.astro](../../astro/src/pages/about.astro)
  объединяет `who-we-are`, `foss-centric`, `stack` и `take-part`. FOSS-смыслы
  и пять принципов перенесены из старой страницы Open Source в
  `PrinciplesSection`; стек — в `StackSection`. Истории компании, размера
  команды и юридических сведений нет.
- **Главная и навигация.** Hero предлагает два действия — **Explore products**
  и **Explore services** — и держит только заголовок, лид и кнопки: правой
  колонки с фактами нет, она оставлена пустой под будущие иллюстрации.
  В теле главной остались только секции Products и Services. Навигация header
  (desktop и `<details>`) — Products, Services, About, Contact; текущий раздел
  помечается `aria-current="page"`. Footer выводит четыре продукта, а в
  Company — Services, About и email.
- **Метаданные.** `site.title` и `site.description`, описания главной, каталога,
  Services и About больше не описывают сайт как каталог трёх продуктов;
  canonical и OG-данные собираются `BaseLayout`.
- **Документация.** Обновлены [MARKETING.md](../../MARKETING.md),
  [README.md](../../README.md), [AGENTS.md](../../AGENTS.md),
  [astro/AGENTS.md](../../astro/AGENTS.md), [DESIGN.md](../../DESIGN.md),
  [docs/specs/local-dev.md](local-dev.md) и
  [docs/specs/astro-foss-site.md](astro-foss-site.md).

## Ключевые решения

- **Два направления, одна архитектура.** Products и Services — равноправные
  сценарии, но технически это прежний Astro SSG без SSR, React-островов и
  новой клиентской логики. Единственный скрипт — прогрессивный scroll-spy в
  `PageToc`.
- **Продукты остаются Content Collection.** Новый продукт — Markdown-файл,
  страница `/products/<slug>/` появляется через `getStaticPaths()`. Внешний
  GitHub-загрузчик и CMS не добавлялись: сборка по-прежнему не ходит в сеть.
- **Услуги — один типизированный источник, не коллекция.** Все десять услуг
  живут в `Service[]`, который питает и главную, и `/services/`. Исключение —
  Consulting: у него есть длинная страница `/services/consulting/`, и
  необязательный `detailHref` связывает с ней карточку. Content Collection и
  динамический `/services/[slug]/` не создавались.
- **About как единый источник смыслов.** FOSS-подход, принципы и стек живут на
  `/about/`, а не дублируются на главной; `site.principles` и `site.stack`
  остаются типизированными источниками.
- **Старый URL сохранён.** `/open-source/` — статический redirect из
  `astro.config.mjs` на `/about/#foss-centric`; страница удалена, чтобы не
  поддерживать вторую копию About.
- **AgileTracker описан по README.** В запись попали только подтверждённые
  факты: PHP 8.3+, Laravel, Filament, SQLite/MySQL/PostgreSQL, задачи, эпики,
  проекты, доски, метки, комментарии с упоминаниями и роли. AI-агенты и
  внутренний scaffold в маркетинг не вынесены; статус, лицензия и документация
  не выдуманы.

## Отклонения от RFC

- **`/open-source/` — не отдельный `.astro`-файл, а конфигурационный
  redirect.** RFC допускал встроенное статическое перенаправление; выбран
  именно `redirects` в `astro.config.mjs`, поэтому исходная страница удалена.
  Собранный `dist/open-source/index.html` отдаёт `200` с meta-refresh.
- **Сетка продуктов — 2×2 вместо трёх колонок.** С четырьмя карточками
  `xl:grid-cols-3` оставлял одну карточку в одиночестве; главная и каталог
  используют `sm:grid-cols-2`.
- **Подпись бренда в header.** «FOSS-centric agency» заменена на
  «FOSS-centric engineering», чтобы не противоречить новому позиционированию
  (Delta Development — не студия заказной разработки).
- **Contact в навигации долгое время был якорем `/#contact`.** Отдельная
  страница контактов не создавалась, пока `ContactCta` был на каждой странице;
  решение пересмотрено в [contact-page.md](contact-page.md).
- **Нумерация секций услуг.** Секции `/services/` используют `eyebrow`
  `01`–`09`, чтобы однотипные блоки различались в TOC и визуально.

## Известные ограничения / дальнейшие шаги

- Автотестов маршрутов и вёрстки в проекте нет: проверка — `npm run check`,
  `npm run build`, `npm run preview` и ручные проверки из раздела «Тест
  инструкции» архивного RFC.
- Цены, формат сотрудничества, сроки реакции и SLA для Services не
  определены и не публикуются.
- Статусы зрелости, лицензии и документация продуктов, кроме репозитория
  AgileTracker, остаются неподтверждёнными и на сайте не выводятся.
- Отдельные страницы услуг и их Content Collection не создавались, кроме
  локальной страницы Consulting; при появлении длинных материалов у других
  услуг коллекцию можно добавить отдельным решением.
