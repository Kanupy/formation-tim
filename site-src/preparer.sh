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
mkdir -p build-docs/javascripts && cp site-src/codes.js build-docs/javascripts/codes.js
# Accueil : le bandeau (site-src/overrides/home.html) remplace le logo et le titre du README.
python3 - <<'PY'
import re
p = "build-docs/index.md"
s = open(p, encoding="utf-8").read()
s = re.sub(r'^<p align="center">.*?</p>\s*', "", s, flags=re.S)
s = re.sub(r'^# .*\n', "# Présentation\n", s, count=1, flags=re.M)
s = s.replace("(Mermaid, affichés directement par GitHub)", "(Mermaid)")
open(p, "w", encoding="utf-8").write("---\ntemplate: home.html\ntitle: Accueil\n---\n\n" + s)
PY
# Le modèle de module n'est pas publié sur le site.
rm -rf build-docs/modules/_modele
sed -i 's#\[`modules/_modele/`\](modules/_modele/)#[`modules/_modele/`](https://github.com/Kanupy/formation-tim/tree/main/modules/_modele)#' build-docs/index.md
# Liens vers des dossiers : pointer vers leur README pour MkDocs.
sed -i -E 's#\]\((modules/[^)/]+)/\)#](\1/README.md)#g' build-docs/index.md
# Corrigés repliés : laisser MkDocs interpréter le Markdown à l'intérieur.
find build-docs -name '*.md' -exec sed -i 's#^<details>$#<details markdown="1">#' {} +
