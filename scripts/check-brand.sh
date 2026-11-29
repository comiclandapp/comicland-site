#!/usr/bin/env bash
# Checks the vendored brand files (#292/#295) before a push to main, which
# publishes the site: every assets/brand copy must match assets/brand/BRAND.lock,
# the lock must list exactly the files present, and both pages must link the
# brand files with ?v=<lock version> and assets/site.css with ?v=<its own hash>.
# A failure means a copy was hand-edited or the lock is stale: in comicland-coord
# run brand/sync.sh <this repo> assets/brand (after committing brand/).
set -euo pipefail
cd "$(dirname "$0")/.."
lock=assets/brand/BRAND.lock
fail=0
version=$(awk '$1=="version"{print $2}' "$lock")
[ -n "$version" ] || { echo "FAIL $lock has no version"; exit 1; }
while read -r kind hash file; do
  [ "$kind" = sha256 ] || continue
  have=$(shasum -a 256 "assets/brand/$file" 2>/dev/null | cut -d' ' -f1 || true)
  [ "$have" = "$hash" ] || { echo "FAIL assets/brand/$file doesn't match BRAND.lock"; fail=1; }
done < "$lock"
listed=$(awk '$1=="sha256"{print $3}' "$lock" | LC_ALL=C sort)
present=$(cd assets/brand && ls | grep -vx BRAND.lock | LC_ALL=C sort)
[ "$listed" = "$present" ] || { echo "FAIL assets/brand has files the lock doesn't list, or misses some"; fail=1; }
site=$(shasum -a 256 assets/site.css | cut -c1-12)
for page in index.html privacy.html; do
  for f in tokens.css shell.css shell.js; do
    grep -q "assets/brand/$f?v=$version\"" "$page" || { echo "FAIL $page must link assets/brand/$f?v=$version"; fail=1; }
  done
  grep -q "assets/site.css?v=$site\"" "$page" || { echo "FAIL $page must link assets/site.css?v=$site"; fail=1; }
done
[ $fail = 0 ] && echo "OK brand $version, site.css $site"
exit $fail
