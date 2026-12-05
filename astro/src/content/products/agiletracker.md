---
name: "AgileTracker"
category: "Task and project management"
tagline: "Tasks, epics and projects that stay in view."
description: "AgileTracker is Delta Development's task tracker and project management tool: one model for tasks, epics and projects, built on PHP, Laravel and Filament."
order: 4
repositoryUrl: "https://github.com/ddhq-projects/agiletracker"
---

AgileTracker is our task tracker and project management tool. It holds the work a team plans and does — tasks, epics and projects — in one model and one interface.

## The problem it addresses

Work rarely disappears. It moves between a task list, a spreadsheet of epics, a board someone drew on a wall and a chat thread about the same ticket. The tools that should hold the plan each keep a slice of it, and the links between a project, its epics and the tasks under them live in people's heads.

A tracker should keep the structure once, then show it the way a team actually works: as a list, as a board, or as a single item with its history.

## Design goals

- **One item model.** Tasks, epics and projects are the same record with different types and a parent link, so a task can become an epic or move under another project without a migration between tables.
- **Hierarchy that stays visible.** Project, epic and task are explicit relations, not a naming convention that the next person has to decode.
- **Boards as a view.** A board owns its columns and the cards placed in them, so the same item can appear on more than one board for different audiences.
- **Collaboration in the record.** Labels, comments and mentions sit next to the work they describe instead of living in a separate conversation.
- **Roles that are enforced.** Admin, manager and member each get a defined set of permissions on the panel, rather than a shared password and trust.
- **Self-hosted by default.** The data belongs to the team using it; AgileTracker runs on PHP, Laravel and Filament against SQLite, MySQL or PostgreSQL on infrastructure you control.

## Who it is for

Teams that plan work in more than one place: product and delivery teams with a backlog of epics and tasks, internal teams that need a tracker without a per-seat contract, and organisations that want their planning data to stay on their own servers.

## Where it fits

AgileTracker is part of the Delta Development product family. idify handles accounts and access, pimify keeps the product catalogue consistent, contentify handles what a team publishes, and AgileTracker keeps track of the work that connects them. Deltasite reports on how the sites you run perform over time.
