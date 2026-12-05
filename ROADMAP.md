# ROADMAP

## Next

- [ ] CI/CD на Sourcecraft: `npm ci`, `npm run check`, `npm run build` на каждый
      PR — [репозиторий](https://sourcecraft.dev/aahq/ddhq-site?rev=main)
- [ ] Подтвердить у владельца статусы, лицензии и публичные ссылки продуктов и
      добавить их в `astro/src/content/products/*.md` (см. `MARKETING.md`, раздел
      «Неподтверждённые данные»)
- [ ] Решить, нужна ли русская версия сайта и отдельный контентный контур для
      блога/документации

## Done

- [x] FOSS-centric версия сайта на Astro без Roots: три продукта, локальный
      контент, монохромная тема — [RFC](docs/rfc/archive/astro-foss-site.md)
- [x] `MARKETING.md` с позиционированием, аудиторией и правилами публикации
- [x] Удаление WordPress/Bedrock-контура и переход на один Node.js/Astro-контур
- [x] Makefile с командами frontend-разработки и Bunny-деплоя
