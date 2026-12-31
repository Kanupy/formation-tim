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
mkdir -p build-docs/javascripts && cp site-src/codes.js site-src/schemas.js build-docs/javascripts/
# Chaque dessin doit déclarer sa taille (width et height sur <svg>) : sans elle, le navigateur
# lui donne une largeur nulle dans son cadre et le dessin disparaît de la page.
python3 - <<'PY'
import pathlib, re, sys
sans = [str(f) for f in sorted(pathlib.Path("modules").glob("*/images/*.svg"))
        if not re.search(r"\swidth=", re.search(r"<svg\b[^>]*>", f.read_text(encoding="utf-8")).group(0))]
if sans:
    sys.exit("Dessins sans width/height sur <svg> :\n  " + "\n  ".join(sans))
PY
# Mermaid est servi par le site, dans une version fixée et contrôlée : les réseaux qui bloquent
# les serveurs extérieurs affichent quand même les arbres.
python3 - <<'PY'
import base64, hashlib, io, pathlib, sys, tarfile, urllib.request
VERSION = "11.17.2"
SHA512 = "V6K3C8EBdEsPFZXSKMJe6ppQOENxuHARr9GvHX4hh47lAbhMRD9qf4oEK7LoaRQxULMa80/qt5gHO73aCleBBg=="
cache = pathlib.Path(".cache") / f"mermaid-{VERSION}.tgz"
if not cache.is_file():
    cache.parent.mkdir(exist_ok=True)
    url = f"https://registry.npmjs.org/mermaid/-/mermaid-{VERSION}.tgz"
    cache.write_bytes(urllib.request.urlopen(url, timeout=60).read())
octets = cache.read_bytes()
if base64.b64encode(hashlib.sha512(octets).digest()).decode() != SHA512:
    cache.unlink()
    sys.exit("mermaid : empreinte inattendue, archive refusée")
with tarfile.open(fileobj=io.BytesIO(octets)) as t:
    for source, cible in (("dist/mermaid.min.js", "mermaid.min.js"), ("LICENSE", "mermaid.LICENSE.txt")):
        pathlib.Path("build-docs/javascripts", cible).write_bytes(t.extractfile("package/" + source).read())
PY
# Accueil : le bandeau (site-src/overrides/home.html) remplace le logo et le titre du README.
# Pas de menu latéral sur ordinateur : les cartes en tiennent lieu (le menu ☰ du téléphone reste).
python3 - <<'PY'
import re
p = "build-docs/index.md"
s = open(p, encoding="utf-8").read()
s = re.sub(r'^<p align="center">.*?</p>\s*', "", s, flags=re.S)
s = re.sub(r'^# .*\n', "# Présentation\n", s, count=1, flags=re.M)
s = s.replace(" (Mermaid, affichés directement par GitHub)", "").replace(" (SVG originaux)", "")
s = s.split("<!-- depot -->")[0]  # la suite ne concerne que le dépôt, pas les TIM
s = re.sub(r"^> (📌 .*)$", r'<p class="tim-avis" markdown="1">\1</p>', s, count=1, flags=re.M)
open(p, "w", encoding="utf-8").write("---\ntemplate: home.html\ntitle: Accueil\nhide:\n  - navigation\n---\n\n" + s)
PY
# Accueil et menu générés depuis modules/catalogue.yml (cartes des modules, mkdocs-site.yml).
python3 site-src/catalogue.py
# Mise en page propre au site : arbres sur toute la largeur avec un sommaire en tête, fiches mémo imprimables.
python3 - <<'PY'
import pathlib, re
from markdown.extensions.toc import slugify
for p in pathlib.Path("build-docs/modules").glob("[0-9]*/*.md"):
    s = p.read_text(encoding="utf-8")
    if p.name.endswith("arbres-decision.md"):
        titres = re.findall(r"^## (.+)$", s, flags=re.M)
        sommaire = "".join(f"- [{t}](#{slugify(t, '-')})\n" for t in titres)
        s = s.replace("\n## ", "\n" + sommaire + "\n## ", 1)
        s = "---\nhide:\n  - toc\n---\n\n" + s
    elif p.name.endswith("fiche-memo.md"):
        titre, corps = s.split("\n", 1)
        s = f'---\nhide:\n  - toc\n---\n\n{titre}\n\n<div class="tim-memo" markdown="1">\n{corps}\n</div>\n'
    p.write_text(s, encoding="utf-8")
PY
# Dessins : si images/x-mobile.svg existe, les téléphones l'affichent à la place de images/x.svg.
python3 - <<'PY'
import pathlib, re
for p in pathlib.Path("build-docs/modules").glob("[0-9]*/*.md"):
    def deux_versions(m):
        # Dessin animé : schemas.js lui ajoute un bouton « Pause ».
        if "@keyframes" in (p.parent / f"images/{m[1]}.svg").read_text(encoding="utf-8"):
            m = {0: m[0] + '{ data-anime="1" }', 1: m[1]}
        if not (p.parent / f"images/{m[1]}-mobile.svg").is_file():
            return m[0]
        # Une page x.md est servie dans le dossier x/ : le chemin écrit en HTML remonte d'un cran.
        return f'<picture><source media="(max-width: 600px)" srcset="../images/{m[1]}-mobile.svg">{m[0]}</picture>'
    s = p.read_text(encoding="utf-8")
    p.write_text(re.sub(r"!\[[^\]]*\]\(images/([\w-]+)\.svg\)", deux_versions, s), encoding="utf-8")
PY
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
# Liens vers des dossiers : pointer vers leur README pour MkDocs.
sed -i -E 's#\]\((modules/[^)/]+)/\)#](\1/README.md)#g' build-docs/index.md
# Corrigés repliés : laisser MkDocs interpréter le Markdown à l'intérieur.
find build-docs -name '*.md' -exec sed -i 's#^<details>$#<details markdown="1">#' {} +
