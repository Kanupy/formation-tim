#!/usr/bin/env bash
# Prépare le dossier build-docs/ à partir du dépôt, pour MkDocs.
set -euo pipefail
cd "$(dirname "$0")/.."
rm -rf build-docs
mkdir -p build-docs/stylesheets
cp README.md build-docs/index.md
cp -r assets build-docs/assets
cp -r modules build-docs/modules
cp site-src/extra.css build-docs/stylesheets/extra.css
# Le modèle de module n'est pas publié sur le site.
rm -rf build-docs/modules/_modele
sed -i 's#\[`modules/_modele/`\](modules/_modele/)#[`modules/_modele/`](https://github.com/Kanupy/formation-tim/tree/main/modules/_modele)#' build-docs/index.md
# Liens vers des dossiers : pointer vers leur README pour MkDocs.
sed -i -E 's#\]\((modules/[^)/]+)/\)#](\1/README.md)#g' build-docs/index.md
# Corrigés repliés : laisser MkDocs interpréter le Markdown à l'intérieur.
find build-docs -name '*.md' -exec sed -i 's#^<details>$#<details markdown="1">#' {} +
