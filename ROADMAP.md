# ROADMAP

## Next

- [ ] `sitemap.xml` и `robots.txt`: подключить `@astrojs/sitemap` (в
      `astro/astro.config.mjs` уже задан `site`) и отдать карту из сборки
- [ ] Заполнять `status`, `repositoryUrl` и `docsUrl` в
      `astro/src/content/products/*.md` только по подтверждённым данным — сейчас
      ссылка есть только у AgileTracker (см. `MARKETING.md`, раздел
      «Неподтверждённые данные»)

## Done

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
