# Delta Development — контекст для coding-агентов

Статический сайт Delta Development на Astro: два направления — витрина
open-source продуктов (idify — identity provider, pimify — PIM, contentify —
content management, AgileTracker — task and project management, Deltasite —
website analytics) и инженерные услуги (maintenance, integration, modernization,
development) вместе с консалтингом от технического вопроса до
дизайн-документа. CMS, PHP, MySQL и lerd в проекте не используются.

## Структура

```text
./astro          # единственный исполняемый проект: Astro 7, SSG, Tailwind 4, DaisyUI 5
./docs/rfc       # RFC; завершённые — в docs/rfc/archive/
./docs/specs     # актуальное описание реализованного
./MARKETING.md   # позиционирование, аудитория, тон, запрет на неподтверждённые факты
./DESIGN.md      # паттерн страницы: hero → секции с липким TOC → CTA
```

## Команды

Из `astro/`:

```bash
npm ci            # установка зависимостей
npm run dev       # dev-сервер, в фоне: npx astro dev --background
npm run check     # astro check (типы + схема контента)
npm run build     # статическая сборка в dist/
npm run preview   # просмотр собранного dist/
npm run deploy    # build + выгрузка в Bunny CDN (альтернативный канал)
```

Публикация в продакшен — из корня репозитория: `make deploy` (см. раздел
«Публикация»).

## Контент и тексты

- Продукты — `astro/src/content/products/*.md`, схема —
  `astro/src/content.config.ts` (Astro Content Collections, `glob()`-loader).
- `order` обязателен: порядок `getCollection()` не гарантирован.
- Необязательные `status`, `repositoryUrl`, `docsUrl` не заполняются
  выдуманными значениями; ссылки выводятся только при валидном URL.
- Настройки интерфейса — `astro/src/data/site.ts`; инженерные услуги —
  `astro/src/data/services.ts` (один типизированный источник для главной и
  `/services/`).
- Любой новый публичный текст сверяется с `MARKETING.md`, особенно с разделом
  «Неподтверждённые данные». Клиенты, метрики, лицензии, статусы зрелости,
  протоколы и ссылки на несуществующие репозитории не публикуются.

## Архитектурные ограничения

- Только SSG: без SSR-адаптера, без React/Next.js-островов и без
  обязательного клиентского JS. Мобильное меню — нативный `<details>`.
- Страницы собираются по паттерну из [DESIGN.md](DESIGN.md): hero →
  `PageBody` (липкий `PageToc` + секции) → `ContactCta`. Исключение —
  `/contact/`: email уже в теле страницы, поэтому её завершает `ExploreCta` —
  призыв к продуктам и услугам. Единственный скрипт — прогрессивное
  улучшение, подсвечивающее активную секцию в TOC; без него страница работает
  полностью.
- Сборка не должна обращаться к сети: никаких CMS/REST-запросов и внешних
  контентных API.
- Одна светлая тема: белый фон, чёрный текст, серые границы, акцент
  `#172554`. Тёмная тема и переключатель не добавляются.
- Компоненты — Astro + TypeScript. Повторяющиеся блоки выносятся в
  `astro/src/components/`, а не копируются между страницами.
- Проверка изменений: `npm run check` и `npm run build`; маршруты
  просматриваются через `npm run preview`.

## Публикация

- Продакшен `https://ddhq.site` — GitHub Pages из зеркала
  `ddhq-projects/website` (перед ним Cloudflare); workflow собирает `astro/`.
  Публикация — `make deploy` из корня (`scripts/deploy-pages.sh`): проверка,
  сборка, синхронизация в зеркало и push; `make deploy-dry` показывает diff
  без отправки. Подробности — в [README](README.md), раздел «Публикация».
- Bunny CDN (`make deploy-bunny` → `npm run deploy`) — альтернативный канал,
  в продакшене не используется: зон Bunny для `ddhq.site` нет. Секреты не
  попадают в Git: `astro/.env` и корневой `.env` игнорируются.

## Документация

Проект ведётся по DD-SDD: RFC в `docs/rfc/`, итоговое состояние — в
`docs/specs/`. Завершённый RFC переносится в `docs/rfc/archive/` и остаётся
историей решения; актуальные требования живут в `docs/specs/` и в этом файле.
