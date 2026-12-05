---
title: "MVP: продакшн-деплой — Roots на Beget (dash.ddhq.site) и Astro SSG на Bunny CDN (ddhq.site)"
status: superseded
created: 2026-08-28
completed: 2026-12-05
---

> **Архив. Объём Roots/Beget отменён.** Решение
> [astro-foss-site.md](astro-foss-site.md) убрало WordPress/Bedrock из проекта:
> у сайта один статический Astro-контур, CMS, PHP, MySQL и Beget больше не
> используются. Документ сохранён как история решения; действующих требований
> он не содержит.

# RFC: MVP — деплой Roots на Beget и Astro SSG на Bunny CDN

## Вводные

Локального инстанса WordPress у этого репозитория нет: `roots/vendor` и `roots/.env` отсутствуют, унаследованный от прежнего проекта конфиг lerd (`roots/.lerd.yaml` с доменом `wp-roots`) удалён, сайт в lerd не зарегистрирован. Astro-проект есть и собирается локально. MVP состоит из двух этапов: сначала поднять чистый локальный инстанс Bedrock на `dash-dd.localhost`, затем вывести обе части в продакшн — Roots как панель управления на `dash.ddhq.site` (Beget), а собранный Astro SSG на Bunny CDN под апекс-доменом `ddhq.site`. Вёрстку и функциональность не меняем.

## Назначение и цели

- Поднять воспроизводимый локальный контур `dash-dd.localhost`, от которого снимается дамп для продакшена.
- затем локальная астра - которая как то обращается к бэку через WP REST API - dash-dd.localhost

2м этапом отдельно - деплой в продакшн
- Получить работающий публичный контур: контент редактируется в WP на `dash.ddhq.site`, публика видит статику на `ddhq.site`.
- Зафиксировать воспроизводимую процедуру выкладки: одна команда для фронта, описанная последовательность для бэкенда.
- Проверить жизнеспособность связки «WP на shared-хостинге как headless CMS + статика на CDN» до того, как вкладываться в контент и личный кабинет.
- Развязать релизы: пересборка фронта не трогает бэкенд, обновление WP не роняет публичный сайт.

Заинтересованные стороны: владелец сайта (домены, доступы Beget и Bunny), разработчик (реализация и поддержка). Ревью — инициатор эксперимента.

## Предпосылки

- надо roots чтобы был развернут как панель управления сайтом тут dash.ddhq.site - хостинг бегет
- доступ к хостингу бегет будет тут .vscode/sftp.json - это для ./roots and dash.ddhq.site
- astro - это фронтенд - он будет задеплоен на Bunny Net CDN - as SSG

## Составляющие и особенности

### Границы MVP

| Часть | Решение MVP |
| --- | --- |
| Локальный бэкенд | Чистая установка Bedrock под lerd, домен `dash-dd.localhost`, framework `bedrock`, PHP 8.3, MySQL. |
| Бэкенд | `roots/` (Bedrock + Acorn, PHP 8.3) на Beget, домен `dash.ddhq.site`. |
| Фронтенд | Текущий Astro-проект без изменений вёрстки: главная `/` из последнего поста WP, DaisyUI. |
| Хостинг фронта | Bunny Storage Zone + Pull Zone, апекс `ddhq.site`, HTTPS от Bunny. |
| Не входит | Личный кабинет `/my` и JWT (см. `docs/rfc/simple-jamstack.md`), CI/CD, вебхуки на пересборку, миграция контента, многостраничность. |

### Локальный инстанс: dash-dd.localhost

Ставим с нуля, ничего не переносим из прежнего проекта:

- `composer install` в `roots/`, затем `lerd site link` с именем `dash-dd` (домен `dash-dd.localhost`), PHP 8.3, сервис MySQL. Конфиг `.lerd.yaml` создаётся заново этой командой.
- Framework `bedrock` в lerd уже определён (`public_dir: web`, лог `web/app/debug.log`) — доопределять не нужно. После `env setup` обязателен `framework setup`.
- `roots/.env` заполняется по `.env.example`: `WP_ENV=development`, `WP_HOME=http://dash-dd.localhost`, `WP_SITEURL=${WP_HOME}/wp`, креды MySQL от lerd, соли с roots.io/salts.html.
- Установка WP: `./vendor/bin/wp core install --allow-root` (глобальный `wp` здесь падает с PharException — только локальный бинарь из `roots/`).
- Acorn поверх Bedrock требует отдельного `useConfigPath` (`config/acorn`), иначе конфликтует с `config/application.php` — готовый фикс описан в `README.md`, переизобретать не нужно.
- Критерий готовности этапа: `http://dash-dd.localhost/wp/wp-admin/` открывается, `http://dash-dd.localhost/wp-json/wp/v2/posts` отдаёт JSON, `astro build` против этого адреса проходит.

### Окружение Beget (проверено по SSH)

Доступ: `ssh uptimizt@uptimizt.beget.tech` по ключу `~/.ssh/id_ed25519` (реквизиты в `.vscode/sftp.json`, файл в `.gitignore`). На сервере есть `git 2.39`, `composer`, `mysql`, `unzip`; квота 90 ГБ, занято 40 ГБ. Это меняет способ деплоя: код выкладываем `git pull` + `composer install` **на сервере**, а не заливаем `vendor/` по SFTP. SFTP остаётся для точечных правок и `.env`.

Три подводных камня, которые определяют все команды:

- **CLI-по-умолчанию — PHP 5.6.40.** Bedrock требует `>=8.3`. Каждая команда идёт через явный `/usr/local/bin/php8.3`.
- **Обёртка `/usr/local/bin/composer` запускает php5.6** (`exec /usr/bin/env php5.6 … composer-phar`) и на Bedrock упадёт на проверке платформы. Использовать `php8.3 /usr/local/bin/composer-phar install --no-dev --optimize-autoloader`.
- **Node.js на сервере нет.** Сборка Astro остаётся локальной — это подтверждает выбор Bunny как хостинга статики, серверная сборка невозможна в принципе.

### Бэкенд: раскладка Bedrock под Beget

Beget жёстко задаёт докрут домена как `~/<domain>/public_html`; сейчас там только парковочная заглушка. Docroot Bedrock — `web/`, поэтому:

- Код кладём в `~/dash.ddhq.site/bedrock/` (каталог `~/dash.ddhq.site/` доступен на запись — проверено), а `public_html` заменяем симлинком на `bedrock/web`. **Работоспособность симлинка как докрута на Beget не проверена — это первый шаг реализации.**
- Запасной вариант, если симлинк не отрабатывает: содержимое `web/` живёт прямо в `public_html`, а `vendor/`, `config/`, `composer.json` и `.env` — уровнем выше, в `~/dash.ddhq.site/`, вне публичного доступа. Пути в `web/wp-config.php` и `web/index.php` правятся на `../`.
- Админка Bedrock — на `/wp/wp-admin/`, а не `/wp-admin/`. Это ожидаемо, редиректы не настраиваем.
- `roots/.env` на сервере создаётся вручную (не из репозитория): `WP_ENV=production`, `WP_HOME=https://dash.ddhq.site`, `WP_SITEURL=https://dash.ddhq.site/wp`, реквизиты MySQL из панели Beget и свежие соли WP. Локальные соли и пароли в продакшн не переносятся. БД и её пользователь создаются в панели Beget — из CLI это недоступно.
- База переносится дампом из локальной MySQL (lerd). Замену домена делаем `wp search-replace` локально **до** дампа (`./vendor/bin/wp … --allow-root`), а не sed-ом по SQL — иначе поедут сериализованные значения в `wp_options`.
- WP REST API должен отвечать публично: `https://dash.ddhq.site/wp-json/wp/v2/posts` — 200 и JSON. Это единственный контракт, от которого зависит фронт.
- Каталоги `web/app/uploads` и `storage/` — записываемые; закешированные локальные пути Acorn (`storage/framework/cache`) на сервер не переносим.

### Фронтенд: Astro SSG на Bunny

Адрес API выносится в переменную окружения `PUBLIC_WP_API_URL` (локально `http://dash-dd.localhost`, в продакшене `https://dash.ddhq.site`) — `src/lib/wp.ts` больше не хардкодит хост. Значение читается на этапе сборки; это публичная конфигурация, не секрет.

Деплой — скрипт `astro/scripts/deploy-bunny.mjs`, вызываемый как `npm run deploy`:

1. `astro build` → `dist/`.
2. Рекурсивный обход `dist/` и `PUT` каждого файла в Bunny Storage API (`https://<region>.storage.bunnycdn.com/<zone>/<path>`) с заголовком `AccessKey: $BUNNY_STORAGE_KEY`.
3. Purge Pull Zone: `POST https://api.bunny.net/pullzone/<id>/purgeCache` с `AccessKey: $BUNNY_API_KEY`.

Секреты (`BUNNY_STORAGE_KEY`, `BUNNY_API_KEY`, `BUNNY_STORAGE_ZONE`, `BUNNY_PULLZONE_ID`) читаются из окружения / незакоммиченного `astro/.env`; в репозиторий попадает только `.env.example`. В `dist/` секретов быть не должно.

На стороне Bunny: Pull Zone с origin = Storage Zone, кастомный хост `ddhq.site`, Bunny SSL и force HTTPS. DNS апекса переводится на Bunny — сейчас `ddhq.site` тоже припаркован на Beget (`~/ddhq.site/public_html` с заглушкой), эту парковку после переключения можно не трогать, она перестанет получать трафик. `dash.ddhq.site` остаётся на Beget.

### Нефункциональные требования

- Публичный сайт отдаётся статикой; время до первого байта не зависит от доступности WP.
- Падение или обновление `dash.ddhq.site` не влияет на уже опубликованный `ddhq.site` — только блокирует следующую сборку.
- Обе площадки — только HTTPS. `dash.ddhq.site` закрывается от индексации явно через `robots.txt` (`bedrock-disallow-indexing` при `WP_ENV=production` не сработает по определению).

## Критерии приемки (checklist)

- [x] Локально: `dash-dd.localhost` зарегистрирован в lerd с PHP 8.3 и MySQL; сервис описан в `roots/.lerd.yaml`.
- [x] `http://dash-dd.localhost/wp/wp-admin/` открывается, `http://dash-dd.localhost/wp-json/wp/v2/posts` отдаёт JSON.
- [x] Локальная Astro-сборка использует `PUBLIC_WP_API_URL=http://dash-dd.localhost`: `npx astro check` и `npm run build` проходят, а `dist/index.html` содержит опубликованный пост.
- [ ] `https://dash.ddhq.site/wp/wp-admin/` открывается, логин админом проходит, PHP-ошибок в логе нет.
- [ ] `https://dash.ddhq.site/wp-json/wp/v2/posts?per_page=1` возвращает 200 и JSON с реальным постом; `curl -I` подтверждает HTTPS без редирект-петли.
- [ ] `vendor/`, `config/`, `composer.json` и `.env` недоступны по HTTP (проверено запросами: 403/404, не 200).
- [ ] `php8.3 /usr/local/bin/composer-phar install --no-dev` на сервере отрабатывает без ошибок платформы; `php8.3 vendor/bin/wp core version --allow-root` возвращает версию.
- [ ] `roots/.env` на сервере содержит продакшн-значения и свежие соли; локальные креды и `WP_ENV=development` на сервер не попали.
- [ ] `PUBLIC_WP_API_URL` вынесен в конфиг, `npx astro check` и `npm run build` проходят без ошибок с продакшн-значением.
- [ ] `npm run deploy` из чистого состояния собирает и заливает `dist/` в Bunny Storage и делает purge; повторный запуск идемпотентен.
- [ ] `https://ddhq.site/` открывается по HTTPS, отдаётся с Bunny (заголовок `server: BunnyCDN`), показывает реальный контент из WP и применённые стили DaisyUI.
- [ ] Сквозной сценарий: пост опубликован в админке на `dash.ddhq.site` → `npm run deploy` → изменение видно на `ddhq.site` после purge.
- [ ] Поиск по `dist/` и по репозиторию не находит `BUNNY_*` ключей, паролей и содержимого `.env`.
- [ ] Порядок команд, префикс `php8.3` и требуемые переменные окружения описаны в `README.md`.

## Дорожная карта

1. [x] Локально: `composer install` в `roots/`, `lerd site link` как `dash-dd` (PHP 8.3 + MySQL), `env setup`, `framework setup`.
2. [x] Заполнить `roots/.env`, выполнить `./vendor/bin/wp core install --allow-root`, применить фикс `useConfigPath` для Acorn, проверить админку и `/wp-json/`.
3. **Проверить симлинк-докрут**: на `dash.ddhq.site` подменить `public_html` симлинком на тестовый каталог с `index.php` и убедиться, что Beget его отдаёт. От результата зависит раскладка — основной вариант или запасной.
4. Beget: создать БД MySQL и пользователя в панели, выставить PHP 8.3 для домена.
5. Выложить код: `git clone` репозитория в `~/dash.ddhq.site/bedrock/`, затем `php8.3 /usr/local/bin/composer-phar install --no-dev --optimize-autoloader`.
6. Создать `roots/.env` на сервере (свежие соли, продакшн-домен, креды БД); импортировать дамп, снятый локально после `wp search-replace`.
7. Проверить админку и `/wp-json/`; закрыть служебные каталоги от HTTP, добавить `robots.txt`, выставить права на `uploads`/`storage`.
8. Вынести `PUBLIC_WP_API_URL` в конфигурацию Astro, собрать фронт против продакшн-API.
9. Bunny: создать Storage Zone и Pull Zone, привязать `ddhq.site`, включить SSL; перевести DNS апекса с Beget на Bunny.
10. Написать `scripts/deploy-bunny.mjs` и `npm run deploy`, выполнить первую выкладку, проверить purge.
11. Пройти чеклист приёмки, зафиксировать команды и подводные камни в `README.md`.

## Итого и рекомендации

Локальный инстанс поднимаем с нуля на `dash-dd.localhost`, а не восстанавливаем прежний `wp-roots` — переносить нечего, а имя домена должно совпадать с назначением. Далее рекомендуем разделить контуры физически: WP остаётся приватной панелью на shared-хостинге, публичный трафик целиком уходит на CDN. Наличие SSH на Beget позволяет держать бэкенд под git и не таскать `vendor/` по SFTP — это заметно упрощает обновления. Для MVP этого достаточно и без CI: ручной `npm run deploy` даёт воспроизводимость, а перенос того же скрипта в GitHub Actions — задача следующей итерации, когда появится автосборка по вебхуку из WP.

### Статус локального контура (2026-08-28)

Локальный контур поднят и проверен: lerd обслуживает Bedrock на PHP 8.3 с MySQL, WordPress доступен по `http://dash-dd.localhost/wp/wp-admin/`, а REST API возвращает опубликованный пост. Acorn загружается с отдельным `config/acorn`; повторная установка WP не требуется. Astro собирается статически против этого API. Продакшн-задачи из дорожной карты (Beget, Bunny, DNS, секреты и деплой) к этому этапу не относятся и остаются невыполненными.

## Открытые вопросы

- Что именно едет в продакшн-БД: дамп со свежесозданного локального `dash-dd` или чистая установка WP прямо на Beget? Второй вариант убирает `search-replace` и дамп целиком.
- Отдаёт ли Beget симлинк в качестве `public_html`? Ответ определяет раскладку каталогов (шаг 1 дорожной карты).
- Нужна ли базовая HTTP-авторизация или ограничение по IP перед `dash.ddhq.site` в дополнение к паролю WP?
- Где будут жить медиафайлы: остаются в `web/app/uploads` на Beget (тогда картинки на `ddhq.site` тянутся с бэкенда) или зеркалятся в Bunny Storage при сборке?
- Приватный ли репозиторий и как сервер будет к нему аутентифицироваться — deploy key на Beget или публичный клон?
