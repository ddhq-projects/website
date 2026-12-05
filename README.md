# Delta Development

Статический сайт Delta Development на Astro. Представляет три open-source продукта —
[idify](https://ddhq.site/products/idify/), pimify и contentify — и объясняет
подход команды к открытой разработке.

Сайт собирается в статический `dist/` и не зависит от CMS, PHP, базы данных
или локальной инфраструктуры. Контент лежит рядом с кодом в Markdown.

## Ссылки

- git — https://sourcecraft.dev/aahq/ddhq-site
- production — https://ddhq.site
- staging — https://staging.ddhq.site

## Быстрый старт

Нужен Node.js `>=22.23.4` и npm.

```bash
cd astro
npm ci          # только при первом запуске или после изменения package-lock.json
npm run dev     # dev-сервер на http://localhost:4321
```

Проверка и сборка:

```bash
npm run check   # astro check: типы и схема контента
npm run build   # статический сайт в astro/dist/
npm run preview # локальный просмотр собранного dist/
```

Сборка детерминирована: она читает только файлы репозитория и не обращается к
внешним API.

## Что на сайте

```text
/                      главная: продукты, принципы, стек, контакт
/products/             каталог трёх продуктов
/products/idify/       identity provider
/products/pimify/      product information management
/products/contentify/  content management
/open-source/          принципы и способы участия
```

Страница 404 отдаётся для неизвестных адресов. Header и footer общие для всех
страниц; каждая индексируемая страница имеет свои `title`, `description`,
canonical и OG-данные.

## Контент

Продукты хранятся в `astro/src/content/products/*.md` и описаны схемой в
`astro/src/content.config.ts`:

- обязательные поля — `name`, `category`, `tagline`, `description`, `order`;
- необязательные — `status`, `repositoryUrl`, `docsUrl`;
- основной текст и дизайн-цели продукта — в теле Markdown.

`order` задаёт порядок карточек явно. Ссылки на репозиторий и документацию
выводятся только при наличии валидного URL; статус не выдумывается. Новый
продукт добавляется Markdown-файлом, страница `/products/<slug>/` появляется
автоматически.

Настройки интерфейса — навигация, принципы, стек, email — лежат в
[`astro/src/data/site.ts`](astro/src/data/site.ts).

Смыслы, тон и запрет на неподтверждённые утверждения зафиксированы в
[MARKETING.md](MARKETING.md). Перед публикацией нового текста сверяйтесь с ним.

## Дизайн

Одна светлая тема: белый фон, чёрный текст, нейтральные серые границы и
тёмно-синий акцент `#172554` для ссылок, CTA и ключевых деталей. Токены
DaisyUI/Tailwind определены в
[`astro/src/styles/global.css`](astro/src/styles/global.css). Тёмной темы,
разноцветных статусов и декоративных градиентов нет; клиентский JavaScript не
подключается.

Страница строится по одному паттерну: **hero → секции с липким оглавлением →
CTA**. Структура, компоненты и правила описаны в [DESIGN.md](DESIGN.md).
Единственный скрипт на сайте — прогрессивное улучшение, которое подсвечивает
активную секцию в оглавлении; без JavaScript страница работает полностью.

## Публикация

Живой сайт `https://ddhq.site` отдаётся **GitHub Pages** из репозитория
[`ddhq-projects/website`](https://github.com/ddhq-projects/website), перед ним
стоит Cloudflare. Рабочий репозиторий — этот, а `website` — зеркало для сборки
и публикации.

Workflow `Deploy to GitHub Pages` в зеркале собирает `astro/`
(`npm ci`, `npm run check`, `npm run build`) и выкладывает `astro/dist/`.

Порядок публикации:

```bash
# 1. Проверить сборку здесь
cd astro && npm run check && npm run build && cd ..

# 2. Синхронизировать репозиторий в зеркало (без .git, .github, зависимостей и секретов)
tmp=$(mktemp -d)
git clone git@github.com:ddhq-projects/website.git "$tmp"
rsync -a --delete \
  --exclude '.git' --exclude '.github' \
  --exclude 'node_modules' --exclude 'dist' --exclude '.astro' \
  --exclude '.env' --exclude '.learnings' --exclude '*.code-workspace' \
  ./ "$tmp"/

# 3. Запустить деплой
cd "$tmp"
git add -A
git commit -m "Deploy site"
git push origin main
```

Push в `main` запускает GitHub Actions; через минуту изменения на
`https://ddhq.site`. HTML кешируется Cloudflare на 10 минут, статика — дольше.

Bunny-скрипт (`npm run deploy`) сохранён как альтернативный канал и в
продакшене сейчас не используется. Для него нужны `BUNNY_STORAGE_ZONE`,
`BUNNY_STORAGE_KEY`, `BUNNY_PULLZONE_ID`, `BUNNY_API_KEY` (и опциональный
`BUNNY_STORAGE_HOST`) в окружении, `astro/.env` или корневом `.env`; файлы
игнорируются Git.

## Структура

```text
.
├── astro/                 # Astro SSG: страницы, компоненты, контент
│   ├── src/content/       # Markdown-записи продуктов
│   ├── src/components/    # layout-примитивы и секции
│   ├── src/pages/         # маршруты
│   └── scripts/           # выгрузка в Bunny CDN
├── docs/
│   ├── rfc/               # RFC; завершённые — в archive/
│   └── specs/             # актуальное описание реализованного
├── MARKETING.md           # позиционирование, аудитория, тон
├── DESIGN.md              # паттерн страницы: hero → TOC + секции → CTA
├── AGENTS.md              # контекст для coding-агентов
├── ROADMAP.md
└── README.md
```

## Документация

- [MARKETING.md](MARKETING.md) — позиционирование и правила публикации.
- [DESIGN.md](DESIGN.md) — структура страницы, липкое оглавление, компоненты.
- [Локальная разработка](docs/specs/local-dev.md) — команды, контент, сборка.
- [Итоговая спецификация сайта](docs/specs/astro-foss-site.md) — что и как
  реализовано.
- [RFC в архиве](docs/rfc/archive/) — принятые решения, включая отменённые.
