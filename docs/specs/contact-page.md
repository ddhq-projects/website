---
title: "Contact — отдельная страница контактов"
status: done
completed: 2026-12-05
---

# Spec: Contact — отдельная страница контактов

## Что сделано

Контакт из якоря `/#contact` на главной стал отдельной страницей `/contact/`.
Страница отвечает только за контакт — прямой email и подсказку, что написать —
и завершается CTA о продуктах и услугах.

- **Страница.** [src/pages/contact.astro](../../astro/src/pages/contact.astro)
  собрана по общему паттерну: `PageHero` (eyebrow `Contact`, один `h1`) →
  `PageBody` с TOC → `ExploreCta`. Секций две:
  - `email` — «Write to us directly»: `SectionHeading` и кнопка
    `mailto:m@ddhq.site`; формы и поля ввода отсутствуют;
  - `what-to-include` — четыре пункта письма: проблема, система, ограничения,
    желаемый результат.
- **CTA.** Новый
  [ExploreCta.astro](../../astro/src/components/ExploreCta.astro) — тёмно-синий
  блок в стиле `ContactCta`, но вместо второго email: `Explore products` и
  `Explore services`, ссылки на пять продуктов (`getProducts()`) и четыре
  инженерных направления (`featuredServices`). Названия и порядок берутся из
  источников, а не хардкодятся.
- **Навигация.** `site.nav` ведёт на `/contact/` вместо `/#contact`, поэтому
  `SiteHeader` помечает пункт `aria-current="page"`; кнопка `Get in touch` в
  desktop-шапке и мобильном меню ведёт на страницу, а не сразу в `mailto`.
  В footer в блок Company добавлена ссылка Contact.
- **Метаданные.** У страницы собственные `title` `Contact` и `description`;
  canonical и OG-данные собирает `BaseLayout`.
- **Документация.** Обновлены [DESIGN.md](../../DESIGN.md) (исключение в
  разделе CTA и разделе исключений), [MARKETING.md](../../MARKETING.md)
  (карта сайта), [README.md](../../README.md), [AGENTS.md](../../AGENTS.md),
  [astro/AGENTS.md](../../astro/AGENTS.md) и
  [products-services-about.md](products-services-about.md).

## Ключевые решения

- **Email в теле, продукты и услуги в CTA.** Стандартный `ContactCta` на
  странице контактов повторял бы email второй раз. Поэтому страница
  заканчивается `ExploreCta`: адрес уже есть в первой секции, а закрывающий
  блок отправляет читателя к продуктам и услугам — «about top services and
  products».
- **Две секции, а не одна.** `PageBody`/TOC применяется с двух секций
  (DESIGN.md); email и «что включить в письмо» — разные вопросы, поэтому
  страница остаётся в общем паттерне, а не превращается в одноколоночный
  лендинг.
- **Статическая форма не добавлялась.** По MARKETING.md сайт не собирает
  персональные данные и CTA — письмо на `m@ddhq.site`; `mailto` сохраняет это
  ограничение и не тянет клиентский JS.
- **Старый якорь не ломается.** `ContactCta` сохраняет `id="contact"`, так что
  внешние ссылки на `/#contact` продолжают работать.

## Известные ограничения / дальнейшие шаги

- Сроки ответа, формы обратной связи и SLA не публикуются (MARKETING.md).
- Отдельные контактные каналы (мессенджеры, соцсети) не добавлялись: на сайте
  есть только email.
- Проверка — `npm run check`, `npm run build`, `npm run preview`; вручную:
  `/contact/` на 1280px+ (липкий TOC, активный пункт), 360px (без
  переполнения), пункт Contact в header и footer, ссылки `ExploreCta`.
