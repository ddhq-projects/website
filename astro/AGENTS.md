# Astro frontend

Статический сайт Delta Development (Astro 7 + TypeScript + Tailwind 4 + DaisyUI 5).
Корневой [README](../README.md) описывает проект целиком; здесь — то, что
нужно при работе именно с `astro/`.

## Команды

```bash
npm ci
npm run dev      # http://localhost:4321
npm run check    # astro check
npm run build    # dist/
npm run preview  # просмотр dist/
npm run deploy   # build + Bunny CDN (альтернативный канал, не продакшен)
```

Dev-сервер удобно держать в фоне: `npx astro dev --background`, управление —
`astro dev stop`, `astro dev status`, `astro dev logs`.

## Устройство

```text
src/
├── components/     # Container, ButtonLink, ProductCard, PageHero/PageBody/PageToc, секции
├── content/        # продукты в Markdown (коллекция products)
├── content.config.ts
├── data/site.ts    # навигация, принципы, стек, email
├── data/services.ts # четыре инженерных направления и шесть консультационных форматов
├── layouts/BaseLayout.astro
├── lib/products.ts # сортировка коллекции по order
├── pages/          # /, /products/, /products/[slug]/, /services/, /services/consulting/, /contact/, /about/, /404
└── styles/global.css # тема DaisyUI и типографика
```

- Контент продуктов — `src/content/products/*.md`; схема — `content.config.ts`.
  Новый файл автоматически создаёт `/products/<slug>/` через `getStaticPaths()`.
- Тема и токены — `global.css` (`@plugin "daisyui/theme"`): белый фон, чёрный
  текст, акцент `#172554`. Других акцентов и тёмной темы нет.
- Клиентского JavaScript нет, кроме прогрессивного scroll-spy в `PageToc`;
  мобильное меню — `<details>`.
- Страницы идут по паттерну из [DESIGN.md](../DESIGN.md): hero →
  `PageBody` (`PageToc` + секции) → `ContactCta`. Скрипт в `PageToc.astro`
  только подсвечивает активную секцию; без JS всё работает.
- Сборка статическая и сетевая независимость обязательна: никаких запросов к
  CMS или внешним API.
- Публичные тексты сверяются с [MARKETING.md](../MARKETING.md).

## Перед коммитом

```bash
npm run check && npm run build
```

Проверьте маршруты через `npm run preview`, включая 404 на неизвестном адресе.
