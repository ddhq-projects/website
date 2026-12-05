#!/usr/bin/env bash
# Publish this repository to the GitHub Pages mirror that serves https://ddhq.site.
#
# The working repository is the source of truth; the `ddhq-projects/website`
# mirror only builds and publishes. This script mirrors the working tree into a
# fresh clone of the mirror and pushes the result, which triggers the
# `Deploy to GitHub Pages` workflow there.
#
# Usage:
#   ./scripts/deploy-pages.sh            # verify, sync, commit and push
#   ./scripts/deploy-pages.sh --dry-run  # verify and sync, show the diff, do not push
#
# Environment overrides:
#   DEPLOY_MIRROR_URL     git URL of the mirror (default: SSH of ddhq-projects/website)
#   DEPLOY_MIRROR_BRANCH  branch in the mirror (default: main)

set -euo pipefail

MIRROR_URL="${DEPLOY_MIRROR_URL:-git@github.com:ddhq-projects/website.git}"
MIRROR_BRANCH="${DEPLOY_MIRROR_BRANCH:-main}"
SITE_URL="https://ddhq.site"

SOURCE_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
DRY_RUN=0

for argument in "$@"; do
	case "$argument" in
		--dry-run) DRY_RUN=1 ;;
		-h|--help)
			awk 'NR > 1 { if ($0 !~ /^#/) exit; sub(/^# ?/, ""); print }' "${BASH_SOURCE[0]}"
			exit 0
			;;
		*)
			echo "Unknown argument: $argument (expected --dry-run or --help)" >&2
			exit 2
			;;
	esac
done

command -v rsync >/dev/null 2>&1 || {
	echo "rsync is required to publish the site." >&2
	exit 1
}

if [ ! -d "$SOURCE_DIR/astro" ]; then
	echo "Could not find astro/ next to scripts/ in $SOURCE_DIR." >&2
	exit 1
fi

WORK_DIR="$(mktemp -d "${TMPDIR:-/tmp}/ddhq-site-deploy.XXXXXX")"
MIRROR_DIR="$WORK_DIR/mirror"

cleanup() {
	rm -rf "$WORK_DIR"
}
trap cleanup EXIT

if [ -n "$(git -C "$SOURCE_DIR" status --porcelain 2>/dev/null)" ]; then
	echo "Note: the working tree has uncommitted changes; they will be published as-is." >&2
fi

echo "==> Verifying the site"
(
	cd "$SOURCE_DIR/astro"
	npm run check
	npm run build
)

echo "==> Cloning $MIRROR_URL"
git clone --quiet --depth 1 --branch "$MIRROR_BRANCH" "$MIRROR_URL" "$MIRROR_DIR"

echo "==> Mirroring the working tree"
rsync -a --delete \
	--exclude '.git' \
	--exclude '.github' \
	--exclude 'node_modules' \
	--exclude 'dist' \
	--exclude '.astro' \
	--exclude '.env' \
	--exclude '.learnings' \
	--exclude 'tmp' \
	--exclude '*.code-workspace' \
	--exclude '.DS_Store' \
	"$SOURCE_DIR/" "$MIRROR_DIR/"

if [ -z "$(git -C "$MIRROR_DIR" status --porcelain)" ]; then
	echo "Mirror already matches the working tree; nothing to deploy."
	exit 0
fi

SOURCE_SHA="$(git -C "$SOURCE_DIR" rev-parse --short HEAD 2>/dev/null || echo "unknown")"
if [ -n "$(git -C "$SOURCE_DIR" status --porcelain --untracked-files=no 2>/dev/null)" ]; then
	SOURCE_SHA="$SOURCE_SHA+dirty"
fi

if [ "$DRY_RUN" -eq 1 ]; then
	echo "==> Dry run: changes that would be deployed"
	git -C "$MIRROR_DIR" status --short
	git -C "$MIRROR_DIR" diff --stat
	echo "Dry run finished; nothing was committed or pushed."
	exit 0
fi

echo "==> Committing and pushing"
git -C "$MIRROR_DIR" add -A
git -C "$MIRROR_DIR" commit --quiet -m "Deploy site from $SOURCE_SHA"
git -C "$MIRROR_DIR" push --quiet origin "HEAD:$MIRROR_BRANCH"

echo "Pushed to $MIRROR_URL ($MIRROR_BRANCH)."
echo "GitHub Actions now builds astro/ and publishes $SITE_URL; HTML there is cached for 10 minutes."
