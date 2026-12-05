.DEFAULT_GOAL := help

.PHONY: help dev down check build preview deploy

help:
	@printf '%s\n' \
	  'make dev       Start the Astro dev server' \
	  'make down      Stop the background dev server' \
	  'make check     Type-check the project and its content schema' \
	  'make build     Build the static site into astro/dist/' \
	  'make preview   Preview the built site locally' \
	  'make deploy    Build and publish dist/ to Bunny CDN'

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

# Needs BUNNY_* settings in astro/.env (see astro/.env.example). Publishing to
# production is an owner action; the command itself does not run on its own.
deploy:
	cd astro && npm run deploy
