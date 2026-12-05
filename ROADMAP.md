# ROADMAP

## Next

- [ ] what is next?

## Done

- [x] Главная: hero — только заголовок, лид и кнопки. Правая колонка с
  перечнем продуктов, услуг и контакта убрана (`Hero.astro`), место остаётся
  пустым под иллюстрации, которых пока нет; правило закреплено в `DESIGN.md`

- [x] `sitemap.xml` и `robots.txt`: подключён `@astrojs/sitemap` (в

  `astro/astro.config.mjs` уже задан `site`), карта и `robots.txt` отдаются из
  сборки — `sitemap-index.xml` со всеми публичными страницами без `404` и
  `/open-source/`, `robots.txt` в `astro/public/` со ссылкой на карту

- [x] Одна команда публикации: `make deploy` проверяет и собирает сайт,

  синхронизирует рабочее дерево в зеркало `ddhq-projects/website` и делает
  push; `make deploy-dry` показывает diff без отправки, Bunny остался
  отдельной целью `make deploy-bunny`

- [x] Deltasite добавлен пятым продуктом каталога:

  [deltasite.md](astro/src/content/products/deltasite.md), страница
  `/products/deltasite/`, обновлённые тексты каталога и `MARKETING.md` —
  [spec](docs/specs/deltasite-product.md)

- [x] Публикация на ddhq.site через GitHub Pages: зеркало

  [`ddhq-projects/website`](https://github.com/ddhq-projects/website),
  workflow `Deploy to GitHub Pages` собирает `astro/` и выкладывает `dist/`
- [x] Паттерн страницы hero → секции с липким TOC → CTA, описан в

  [DESIGN.md](DESIGN.md)
- [x] FOSS-centric версия сайта на Astro без Roots: три продукта, локальный

  контент, монохромная тема — [RFC](docs/rfc/archive/astro-foss-site.md)
- [x] `MARKETING.md` с позиционированием, аудиторией и правилами публикации
- [x] Удаление WordPress/Bedrock-контура и переход на один Node.js/Astro-контур
- [x] Makefile с командами frontend-разработки и Bunny-деплоя