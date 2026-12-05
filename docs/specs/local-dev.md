# Локальная разработка

Сайт — статический проект на Astro в `astro/`. Для разработки нужен только
Node.js `>=22.23.4` и npm: ни CMS, ни PHP, ни MySQL, ни lerd не требуются.

```text
Браузер → npm run dev (Astro dev server)
              или
npm run build → astro/dist/ → статический хостинг (Bunny CDN)
```

## Запуск

```bash
cd astro
npm ci      # при первом запуске или после изменения package-lock.json
npm run dev
```

Dev-сервер выводит адрес в терминал (обычно <http://localhost:4321>). Если
нужен фоновый режим:

```bash
npx astro dev --background
npx astro dev status
npx astro dev stop
npx astro dev logs
```

Из корня репозитория те же действия доступны через `make dev` и `make down`.

## Проверка и сборка

```bash
cd astro
npm run check    # astro check: типы и валидация схемы контента
npm run build    # статическая сборка в astro/dist/
npm run preview  # просмотр собранного сайта
```

Сборка не обращается к сети и не зависит от внешних сервисов. Если схема
продукта нарушена (нет обязательного поля, `order` не число, невалидный URL),
`check` и `build` завершаются ошибкой — это ожидаемое поведение.

После сборки проверьте маршруты:

```bash
curl -s -o /dev/null -w '%{http_code}\n' http://localhost:4321/
curl -s -o /dev/null -w '%{http_code}\n' http://localhost:4321/products/
curl -s -o /dev/null -w '%{http_code}\n' http://localhost:4321/products/idify/
curl -s -o /dev/null -w '%{http_code}\n' http://localhost:4321/open-source/
curl -s -o /dev/null -w '%{http_code}\n' http://localhost:4321/unknown/
```

Ожидаемо: `200` для существующих страниц и `404` для неизвестного адреса.

## Контент

- Продукты — `astro/src/content/products/idify.md`, `pimify.md`,
  `contentify.md`.
- Схема — `astro/src/content.config.ts`.
- Навигация, принципы, стек, email — `astro/src/data/site.ts`.
- Публичные тексты сверяются с [MARKETING.md](../../MARKETING.md).

Порядок карточек задаётся полем `order`, а не именем файла. Необязательные
`status`, `repositoryUrl`, `docsUrl` остаются пустыми, пока нет подтверждённых
данных; ссылки и статусы не придумываются.

## Публикация

Продакшен `https://ddhq.site` — GitHub Pages из репозитория
[`ddhq-projects/website`](https://github.com/ddhq-projects/website) за
Cloudflare. Этот репозиторий — источник, `website` — зеркало: workflow
`Deploy to GitHub Pages` собирает `astro/` и публикует `astro/dist/`.

```bash
cd astro && npm run check && npm run build && cd ..

tmp=$(mktemp -d)
git clone git@github.com:ddhq-projects/website.git "$tmp"
rsync -a --delete \
  --exclude '.git' --exclude '.github' \
  --exclude 'node_modules' --exclude 'dist' --exclude '.astro' \
  --exclude '.env' --exclude '.learnings' --exclude '*.code-workspace' \
  ./ "$tmp"/
cd "$tmp" && git add -A && git commit -m "Deploy site" && git push origin main
```

После пуша Actions собирает сайт; HTML на Cloudflare кешируется на 10 минут.

Альтернативный канал — Bunny CDN (`npm run deploy`): собирает `dist/`,
выгружает в Storage и сбрасывает кеш Pull Zone. Нужны `BUNNY_STORAGE_ZONE`,
`BUNNY_STORAGE_KEY`, `BUNNY_PULLZONE_ID`, `BUNNY_API_KEY` и, при
необходимости, `BUNNY_STORAGE_HOST` — в окружении, `astro/.env` или корневом
`.env` (оба игнорируются Git). Сейчас этот канал не используется.
