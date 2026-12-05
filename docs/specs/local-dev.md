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

```bash
cd astro
npm run deploy
```

Команда собирает сайт и выгружает `dist/` в Bunny Storage, затем сбрасывает
кеш Pull Zone. Нужны переменные `BUNNY_STORAGE_ZONE`, `BUNNY_STORAGE_KEY`,
`BUNNY_PULLZONE_ID`, `BUNNY_API_KEY` и, при необходимости,
`BUNNY_STORAGE_HOST`. Источники по приоритету: окружение, `astro/.env`,
корневой `.env` (оба игнорируются Git). Шаблон — `astro/.env.example`.
Публикация в продакшен — отдельное действие владельца.
