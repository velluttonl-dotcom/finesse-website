#!/bin/sh
# Builds the site and publishes it to the gh-pages branch, which GitHub Pages serves.
# Run with: npm run deploy
#
# The site address is worked out from the "origin" remote (https://<owner>.github.io/<repo>/).
# For a custom domain, set both first, e.g.: SITE_URL=https://example.com BASE_PATH=/ npm run deploy
set -e
cd "$(dirname "$0")/.."

REMOTE=$(git remote get-url origin)
SLUG=$(printf '%s' "$REMOTE" | sed -E 's#^(git@github\.com:|https://github\.com/)##; s#\.git$##')
OWNER=${SLUG%%/*}
REPO=${SLUG##*/}
: "${SITE_URL:=https://$OWNER.github.io}"
: "${BASE_PATH:=/$REPO}"
export SITE_URL BASE_PATH

# Publish with the same name and address as this repository's commits.
NAME=$(git config user.name)
EMAIL=$(git config user.email)
REV=$(git rev-parse --short HEAD)

echo "Building for $SITE_URL$BASE_PATH"
npm run build
touch dist/.nojekyll

# One fresh commit holding the built site, kept in a temporary git folder outside the project.
TMP=$(mktemp -d)
trap 'rm -rf "$TMP"' EXIT
publish() { git --git-dir="$TMP/git" --work-tree=dist "$@"; }
publish init -q -b gh-pages
publish add -A
publish -c user.name="$NAME" -c user.email="$EMAIL" commit -q -m "Deploy $REV"
publish push -f "$REMOTE" gh-pages

echo "Published $REV to gh-pages. GitHub Pages updates within a minute or two."
