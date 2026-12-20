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
# Accueil et menu générés depuis modules/catalogue.yml (cartes des modules, mkdocs-site.yml).
python3 site-src/catalogue.py
# Date de dernière mise à jour, tirée de l'historique git (automatique pour tout module) :
# - sous le titre du README de chaque module : dernier commit touchant le dossier du module ;
# - en bas de chaque page : dernier commit touchant le fichier source.
python3 - <<'PY'
import datetime, pathlib, re, subprocess
MOIS = ["janvier", "février", "mars", "avril", "mai", "juin", "juillet", "août",
        "septembre", "octobre", "novembre", "décembre"]
def date_git(chemin):
    d = subprocess.run(["git", "log", "-1", "--format=%cs", "--", str(chemin)],
                       capture_output=True, text=True).stdout.strip()
    j = datetime.date.fromisoformat(d) if d else datetime.date.today()
    return f"{'1er' if j.day == 1 else j.day} {MOIS[j.month - 1]} {j.year}"
for module in sorted(pathlib.Path("modules").iterdir()):
    if not module.is_dir() or module.name.startswith("_"):
        continue
    for source in sorted(module.glob("*.md")):
        cible = pathlib.Path("build-docs") / source
        s = cible.read_text(encoding="utf-8")
        if source.name == "README.md":
            ligne = f'<p class="tim-maj">Dernière mise à jour du module : <strong>{date_git(module)}</strong></p>'
            s = re.sub(r"^(# .*\n)", lambda m: m.group(1) + "\n" + ligne + "\n", s, count=1, flags=re.M)
        else:
            ligne = f'<p class="tim-maj tim-maj--page">Page mise à jour le {date_git(source)}</p>'
            s = s.rstrip("\n") + "\n\n" + ligne + "\n"
        cible.write_text(s, encoding="utf-8")
PY
# Le modèle de module n'est pas publié sur le site.
rm -rf build-docs/modules/_modele
sed -i 's#\[`modules/_modele/`\](modules/_modele/)#[`modules/_modele/`](https://github.com/Kanupy/formation-tim/tree/main/modules/_modele)#' build-docs/index.md
# Liens vers des dossiers : pointer vers leur README pour MkDocs.
sed -i -E 's#\]\((modules/[^)/]+)/\)#](\1/README.md)#g' build-docs/index.md
# Corrigés repliés : laisser MkDocs interpréter le Markdown à l'intérieur.
find build-docs -name '*.md' -exec sed -i 's#^<details>$#<details markdown="1">#' {} +
