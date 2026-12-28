#!/bin/sh
# Run after changing style.css or site.js. Puts a short hash of each file into its link on every page,
# so browsers fetch the new file instead of mixing a new page with an old saved one.
cd "$(dirname "$0")" || exit 1
for f in style.css site.js; do
  v=$(git hash-object "$f" | cut -c1-8)
  for p in *.html; do
    sed "s#\"\(/\{0,1\}\)$f[^\"]*\"#\"\1$f?v=$v\"#" "$p" >"$p.tmp" && cat "$p.tmp" >"$p" && rm "$p.tmp"
  done
done
