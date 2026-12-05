---
title: "Delta Development: FOSS-centric сайт на Astro без Roots"
status: done
completed: 2026-12-05
rfc: ../rfc/archive/astro-foss-site.md
---

# Spec: Delta Development — FOSS-centric сайт на Astro

## Что сделано

Сайт `ddhq.site` — автономный статический проект на Astro 7, который собирается
только из содержимого репозитория. CMS, PHP, MySQL, lerd и Beget из проекта
удалены: каталог `roots/` больше не существует, `Makefile` содержит только
frontend-команды.

- **Позиционирование.** В корне лежит [MARKETING.md](../../MARKETING.md):
  миссия, аудитория, jobs to be done, определения пяти продуктов,
  направления услуг, принципы FOSS, рамка конкуренции, голос бренда, цели
  сайта и перечень неподтверждённых данных.
- **Контент.** Коллекция `products` в
  [src/content.config.ts](../../astro/src/content.config.ts) читается
  `glob()`-loader'ом, пять записей лежат в `src/content/products/`: idify,
  pimify, contentify, agiletracker, deltasite. Порядок задаётся полем `order`;
  сортировка —
  в [src/lib/products.ts](../../astro/src/lib/products.ts). Необязательные
  `status`, `repositoryUrl`, `docsUrl` не заполнены выдуманными значениями; у
  AgileTracker указан подтверждённый владельцем репозиторий.
- **Страницы.** `/`, `/products/`, `/products/idify/`, `/products/pimify/`,
  `/products/contentify/`, `/products/agiletracker/`, `/products/deltasite/`,
  `/services/`, `/services/consulting/`, `/about/`
  и `404`. `/open-source/` — статический redirect на `/about/#foss-centric`.
  Продуктовые страницы генерируются из коллекции через `getStaticPaths()`, а
  не из отдельных шаблонов.
- **Дизайн.** Одна светлая тема DaisyUI `ddhq` в
  [global.css](../../astro/src/styles/global.css): белый фон, чёрный текст,
  серые границы, акцент `#172554`. Общие layout, header/footer, примитивы
  (`Container`, `SectionHeading`, `ButtonLink`, `ProductCard`) и секции
  главной.
- **Паттерн страницы.** Каждая публичная страница — hero → секции с липким
  TOC → CTA; каталог — hero → секции с липким TOC → CTA. Паттерн описан в
  [DESIGN.md](../../DESIGN.md), реализован компонентами `PageHero`,
  `PageBody`, `PageToc`; оглавление липнет под шапкой на `xl` и подсвечивает
  активную секцию. `404` — документированное исключение.
- **Эксплуатация.** `npm ci` → `npm run check` → `npm run build` → статический
  `dist/`. Сборка дополнительно отдаёт `sitemap-index.xml` (интеграция
  `@astrojs/sitemap`, без `404` и `/open-source/`) и `robots.txt` из
  `astro/public/` со ссылкой на карту. Продакшен `https://ddhq.site` отдаётся
  GitHub Pages из зеркала
  `ddhq-projects/website` (Cloudflare впереди): workflow собирает `astro/` и
  публикует `astro/dist/`. Из корня репозитория `make deploy` проверяет,
  собирает и синхронизирует рабочее дерево в зеркало (`make deploy-dry` —
  без push). Скрипт Bunny (`make deploy-bunny` → `npm run deploy`) сохранён
  как альтернативный канал и сейчас не используется.

Проверено: чистая установка, `astro check` и `astro build` без ошибок;
`npm run preview` отдаёт `200` на всех страницах и `404` на неизвестном адресе;
на 360 px и десктопе нет горизонтального переполнения; клавиатурная навигация
проходит по skip-link, логотипу, меню и контенту с видимым focus.

## Ключевые решения

- **SSG без обязательного JS.** Нет SSR-адаптера, React-островов и
  темы-переключателя; мобильное меню — нативный `<details>`. Сборка не ходит в
  сеть. Единственный скрипт — scroll-spy в `PageToc` (прогрессивное улучшение
  активного пункта оглавления).
- **Один источник контента.** Продукты — Markdown рядом с кодом; смыслы,
  которых нет в подтверждённом виде, не превращаются в placeholder на странице.
- **Строгая схема.** Отсутствие обязательного поля или невалидный URL ломает
  `npm run check` и `npm run build` — проверено удалением `order` из записи.
- **Токены вместо утилитарной палитры.** Цвета заданы темой DaisyUI, поэтому
  `bg-primary`, `border-base-300` и т. п. дают единый вид на всех страницах.
- **Карточка продукта — один компонент.** `ProductCard` используется на
  главной, в каталоге и в блоке «Other products»; разметка не дублируется.
- **Метаданные в layout.** `BaseLayout` собирает `title`/`description`,
  canonical из `Astro.url` и `Astro.site`, OG/Twitter-теги; у 404 — `noindex`.
- **Изоляция от старого контура.** Конфликтующие RFC (Roots/Beget и
  WordPress JWT) перенесены в архив со статусом `superseded`; активные
  документы описывают только Astro-контур.

## Отклонения от RFC

- **TypeScript остался на 6.x.** В npm уже есть TypeScript 7, но
  `@astrojs/check` объявляет peer-диапазон `^5 || ^6`, поэтому lockfile
  разрешает 6.0.3.
- **Node.js `>=22.23.4`.** Нижняя граница поднята по `engines` Astro 7.4.14
  (в RFC было `>=22.12`).
- **`z` импортируется из `astro/zod`.** Реэкспорт `z` из `astro:content` в
  Astro 7 помечен deprecated; используется рекомендованный путь.
- **Canonical отсутствует на 404.** У страницы `noindex`; canonical на
  несуществующий адрес не выводится.
- **Focus-рамка вынесена из `@layer base`.** Иначе DaisyUI перекрывает её
  своим `currentColor`; у кнопок на синем блоке рамка светлая.
- **Обновлён `astro/README.md`.** Вместо starter-текста `npm create astro` —
  короткая ссылка на корневую документацию.
- **Удалены Beget-артефакты.** Удалены `.vscode/sftp.json`, пустой корневой
  `.env` с комментарием про sftp и skill `roots-ecosystem` (запись в
  `skills-lock.json` тоже убрана); `ddhq-site.code-workspace` больше не
  открывает `roots/web/app/plugins`.
- **`npm audit fix`.** `sharp` обновлён до 0.35.6 из-за CVE в librsvg; других
  изменений зависимостей нет.
- **Стек без внешних ссылок.** Laravel, PHP, Go, Rust, Jamstack, Astro,
  Next.js, React и shadcn/ui показаны как компетенции, без ссылок и обещаний
  поддержки в продуктах.
- **Добавлен паттерн страницы.** После приёмки владелец зафиксировал
  композицию «hero → секции с липким TOC → CTA» по мотивам Laravel Cloud и
  попросил описать её в `DESIGN.md`. Появились `PageHero`, `PageBody`,
  `PageToc`; единственное отклонение от «без клиентского JS» — небольшой
  `IntersectionObserver` в `PageToc` для активного пункта оглавления.
- **Внутренние страницы перестроены под паттерн.** Главная, каталог, страницы
  продуктов и Open Source получили hero, тело с TOC и завершающий CTA;
  промежуточный блок «Start with a product» на Open Source убран как дубль
  CTA. В [следующем RFC](../rfc/archive/products-services-about.md) Open Source
  заменён страницей About и статическим redirect, а главная получила второе
  направление Services.
- **Тексты продуктов описывают дизайн-цели, а не реализованные функции.**
  Протоколы, каналы и API не заявлены; статусы, лицензии и репозитории ждут
  подтверждения владельца.

## Известные ограничения / дальнейшие шаги

- Не подтверждены статусы зрелости, лицензии, URL репозиториев и документации
  продуктов — соответствующие поля и ссылки на сайте отсутствуют.
- Favicon'ы остались от starter-набора Astro; отдельного брендового набора и
  OG-изображения нет.
- CI/CD не настроен: проверки запускаются локально (`make check`, `make build`).
- Аналитики и сбора персональных данных нет; формы не добавлялись.
- Публикация в продакшен выполнена через GitHub Pages (зеркало
  `ddhq-projects/website`); Bunny CDN остаётся неиспользуемым альтернативным
  каналом — нужно либо оставить его как есть, либо убрать скрипт отдельным
  решением.
- Адрес `https://staging.ddhq.site` из README исторический и данным решением не
  проверялся.
- Локализация, блог, документация продуктов и личный кабинет остаются вне
  объёма v1.
