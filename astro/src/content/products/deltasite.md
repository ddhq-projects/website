---
name: "Deltasite"
category: "Website analytics"
tagline: "One honest view of how your sites are doing."
description: "Deltasite is Delta Development's website analytics dashboard: traffic, search and AI visibility from several sources in one place, with the change against the previous month."
order: 5
---

Deltasite is our website analytics dashboard. It puts the metrics that say how a site is doing — traffic, search visibility and AI citations — next to each other, month by month, with the change against the previous period.

## The problem it addresses

Understanding a site rarely means looking at one number. Pageviews live in one analytics account, impressions and clicks in a search console, citations in another tool, and the numbers that matter to the business in a spreadsheet. Each service shows its own absolute value in its own interface, with its own idea of a period. Comparing this month with the last one means opening several tabs and doing the arithmetic by hand.

Deltasite keeps that comparison once: a project, a month, a value and its delta to the month before. The sources stay separate — Google and Yandex measure traffic independently and are never added together — and every value says where it came from and when it was last refreshed.

## Design goals

- **Change is the point.** A value is shown with its delta and its history, not on its own. The question is whether the site is growing, not what a counter says today.
- **Sources keep their meaning.** Google Analytics and Yandex Metrika, Search Console and Webmaster, AI Overview citations and LLM mentions are reported in their own columns. No synthetic total.
- **Month as the unit of history.** Six completed months plus the current month, marked as still in progress, so an unfinished period is never compared as if it were closed.
- **Manual values are part of the model.** Metrics that no API provides — leads, calls, editorial output — are entered by hand and sit beside the automated ones instead of in a separate table.
- **Data quality is visible.** Every connection has a state, every value has a refresh time, and a missing value stays missing instead of turning into zero.
- **A small portfolio, read quickly.** The dashboard and the project page are built to be checked in a few minutes, not to replace a full analytics or SEO suite.

## Who it is for

People and small teams responsible for one or more sites who want a regular, honest read on how those sites are doing: owners of small businesses and content projects, independent makers, SEO specialists and marketers with their own portfolio, and small studios that report on client sites after launch. They already use Google Analytics, Search Console, Yandex Metrika or Yandex Webmaster, and do not want to open all of them to assemble one answer.

## Where it fits

Deltasite is part of the Delta Development product family, but it takes a different angle: idify, pimify, contentify and AgileTracker are layers a platform builds and runs, while Deltasite watches what those sites produce once they are live. It is independent of the other products and works with any site whose sources it can read.
