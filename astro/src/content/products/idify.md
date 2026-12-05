---
name: "idify"
category: "Identity provider"
tagline: "One account layer for every application you run."
description: "idify is Delta Development's identity provider: a single place for accounts, sessions and access across the applications an organisation runs."
order: 1
---

idify is our identity provider. It owns accounts, sessions and access decisions, so the applications around it do not each have to grow their own.

## The problem it addresses

Every organisation ends up with the same mess: a user table in the admin panel, a second one in the customer portal, a third one in the internal tool nobody remembers building. Someone leaves, and the accounts stay behind. Somebody joins, and three teams add them by hand. Access rules live in code, in a spreadsheet and in one person's memory at the same time.

An identity provider exists to end that. It is the one place where an account is created, a session begins and access is decided — and every other application asks it instead of guessing.

## Design goals

- **One source of truth.** Accounts, sessions and roles live in idify, not in every application that happens to need a login.
- **Clear boundaries.** Applications delegate authentication and keep their own business logic; neither has to duplicate the other.
- **Standards at the edge.** The interfaces between idify and the applications around it follow open, documented standards, so a client does not need a custom integration for every service.
- **Self-hosting that is not an afterthought.** Identity data is sensitive by nature. idify is designed to run on infrastructure you control, without asking a vendor for permission.
- **Away from lock-in.** Accounts, roles and audit history should be exportable in a form you can read and move.

## Who it is for

Teams that run more than one application and are tired of maintaining identity three times over: platform teams inside a company, product teams with a growing set of internal tools, and organisations that need their own account layer without handing it to a third party.

## Where it fits

idify is part of the Delta Development product family. pimify organises product information, contentify manages structured content, AgileTracker tracks the work, and idify is the account layer they — and everything else you run — can share. Deltasite reports on how the sites you run perform over time.
