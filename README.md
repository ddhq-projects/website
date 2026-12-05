# DDHQ website

Source code for **[ddhq.site](https://ddhq.site)** — the public one-page site of Delta Development Headquarters, a small development team.

This is not a product, a blog, or an app. It is a business card: one scroll that answers four questions in about ten seconds — who we are, what we do, what we work with, and how to reach us.

## What's on the page

| Section | What it says | Component |
| --- | --- | --- |
| Hero | Who we are and the main call to action | `src/components/Hero.astro` |
| What we do | Websites, web apps, automation, AI & chatbots | `src/components/Services.astro` |
| Stack | The technologies we use every day | `src/components/Stack.astro` |
| Contact | Email only — no forms, no backend | `src/components/Contact.astro` |

The header with anchor navigation lives in `src/components/Header.astro`. `src/components/Projects.astro` is kept for a future projects section but is not rendered on the page yet.

Everything is assembled in a single file: `src/pages/index.astro`.

## Stack

- [Astro](https://astro.build) 6 — static site generator, no client-side framework
- [Tailwind CSS](https://tailwindcss.com) 3.4 + [DaisyUI](https://daisyui.com) 4.12 — styling and components
- TypeScript for the few scripts that need it

The build output is plain static HTML in `dist/`, deployed to GitHub Pages.

## Run it locally

You need Node.js 22+ and [pnpm](https://pnpm.io).

```sh
pnpm install     # or: make install
pnpm dev         # or: make dev — http://localhost:4321
pnpm build       # or: make build — production build into dist/
pnpm preview     # or: make preview — serve the built site
```

`make help` lists all available commands.

## Deploy

Pushing to `main` triggers the GitHub Actions workflow in `.github/workflows/`, which builds the site and publishes it to GitHub Pages. The domain is pinned by `public/CNAME` (`ddhq.site`).

There is also a manual escape hatch — `make deploy` builds the site and pushes `dist/` to the `gh-pages` branch with `gh-pages`. Use it only if the Actions pipeline is unavailable.

## Repo layout

```
src/pages/index.astro    the whole page
src/components/          one file per section
src/styles/global.css    fonts and Tailwind entry point
public/                  CNAME and static files
docs/                    RFCs and design notes
```

## Editing content

Text lives directly in the section components — there is no CMS and no content collection, on purpose. To change what the site says, edit the component and open a PR.

Two documents define how the site should look and sound:

- **`DESIGN.md`** — colors, typography, spacing. Match it when adding anything visual.
- **`MARKETING.md`** — who we speak to, brand voice, and the list of words we don't use.

Background on why the site looks the way it does is in `docs/rfc-mvp-onepage.md`. Planned work is tracked in `ROADMAP.md`.

## Contact

The only contact channel is **m@ddhq.site**. No forms, no analytics scripts, no tracking pixels.
