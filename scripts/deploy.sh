#!/bin/sh
# Builds the site and publishes it to the gh-pages branch, which GitHub Pages serves.
# Run with: npm run deploy
#
# Where the site lives:
# - With a file named CNAME at the top of the project (one line, the domain, e.g.
#   finesseproduction.eu) the site is built for https://<that domain>/ and the file is
#   published with it, which is how GitHub Pages knows the site's own domain.
# - Without it, the address comes from the "origin" remote: https://<owner>.github.io/<repo>/.
set -e
cd "$(dirname "$0")/.."

REMOTE=$(git remote get-url origin)
SLUG=$(printf '%s' "$REMOTE" | sed -E 's#^(git@github\.com:|https://github\.com/)##; s#\.git$##')
OWNER=${SLUG%%/*}
REPO=${SLUG##*/}
if [ -f CNAME ]; then
  DOMAIN=$(tr -d ' \r\n' < CNAME)
  : "${SITE_URL:=https://$DOMAIN}"
  : "${BASE_PATH:=/}"
fi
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
if [ -f CNAME ]; then cp CNAME dist/CNAME; fi

# One fresh commit holding the built site, kept in a temporary git folder outside the project.
TMP=$(mktemp -d)
trap 'rm -rf "$TMP"' EXIT
publish() { git --git-dir="$TMP/git" --work-tree=dist "$@"; }
publish init -q -b gh-pages
publish add -A
publish -c user.name="$NAME" -c user.email="$EMAIL" commit -q -m "Deploy $REV"
# The whole built site goes up in one push (over 100 MB), so send it in one buffered request
# rather than a slow chunked upload that GitHub may time out.
publish -c http.postBuffer=524288000 push -f "$REMOTE" gh-pages

echo "Published $REV to gh-pages. GitHub Pages updates within a minute or two."
