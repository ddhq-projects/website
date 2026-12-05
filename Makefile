.DEFAULT_GOAL := help

.PHONY: help dev down check build preview deploy deploy-dry deploy-bunny

help:
	@printf '%s\n' \
	  'make dev          Start the Astro dev server' \
	  'make down         Stop the background dev server' \
	  'make check        Type-check the project and its content schema' \
	  'make build        Build the static site into astro/dist/' \
	  'make preview      Preview the built site locally' \
	  'make deploy       Build and publish to production (GitHub Pages mirror)' \
	  'make deploy-dry   Verify and show what make deploy would publish' \
	  'make deploy-bunny Build and publish dist/ to Bunny CDN (alternative channel)'

dev:
	cd astro && npx astro dev

down:
	cd astro && npx astro dev stop

check:
	cd astro && npm run check

build:
	cd astro && npm run build

preview:
	cd astro && npm run preview

# Production is GitHub Pages from the ddhq-projects/website mirror: this target
# verifies the site, mirrors the working tree there and pushes, which triggers
# the deploy workflow. See scripts/deploy-pages.sh.
deploy:
	./scripts/deploy-pages.sh

deploy-dry:
	./scripts/deploy-pages.sh --dry-run

# Alternative channel. Needs BUNNY_STORAGE_ZONE, BUNNY_STORAGE_KEY,
# BUNNY_PULLZONE_ID and BUNNY_API_KEY in astro/.env, the root .env or the
# environment (see astro/.env.example). No Bunny zone exists for ddhq.site yet.
deploy-bunny:
	cd astro && npm run deploy
