"""Catalogue des modules (modules/catalogue.yml) -> accueil et menu du site.

Appelé par preparer.sh, depuis la racine du dépôt, une fois build-docs/ rempli :
- remplace la section « ## Modules » de build-docs/index.md par des cartes : modules publiés
  groupés par domaine, puis modules à venir (« En préparation ») ;
- passe au bandeau (front matter) le nombre de modules publiés et leurs exemples de codes ;
- écrit mkdocs-site.yml (mkdocs.yml + menu généré), utilisé par `mkdocs build -f mkdocs-site.yml`.
"""
import html
import pathlib
import re
import sys

import yaml

RACINE = pathlib.Path(".")
CATALOGUE = RACINE / "modules" / "catalogue.yml"
INDEX = RACINE / "build-docs" / "index.md"

# Titres de menu des parties standard d'un module (voir modules/_modele/).
PARTIES = {
    "physiopathologie": "Physiopathologie",
    "codage-pmsi": "Codage PMSI",
    "arbres-decision": "Arbres de décision",
    "cas-pratiques": "Cas pratiques",
    "references": "Références et glossaire",
    "fiche-memo": "Fiche mémo",
}


def erreur(message):
    sys.exit(f"catalogue.yml : {message}")


def lire_catalogue():
    modules = yaml.safe_load(CATALOGUE.read_text(encoding="utf-8")) or []
    for m in modules:
        for champ in ("titre", "domaine", "resume"):
            if not m.get(champ):
                erreur(f"champ « {champ} » manquant pour {m}")
        if m.get("dossier"):
            if not m.get("numero"):
                erreur(f"« numero » manquant pour le module {m['dossier']}")
            if not (RACINE / "modules" / m["dossier"] / "README.md").is_file():
                erreur(f"dossier modules/{m['dossier']}/ introuvable (ou sans README.md)")
    connus = {m["dossier"] for m in modules if m.get("dossier")}
    for d in sorted((RACINE / "modules").iterdir()):
        if d.is_dir() and not d.name.startswith("_") and d.name not in connus:
            erreur(f"le dossier modules/{d.name}/ n'est pas déclaré : ajoutez-le au catalogue")
    return modules


def titre_page(fichier):
    nom = re.sub(r"^\d+-", "", fichier.stem)
    if nom in PARTIES:
        return PARTIES[nom]
    for ligne in fichier.read_text(encoding="utf-8").splitlines():
        if ligne.startswith("# "):
            return re.sub(r"^\d+\.\s*", "", ligne[2:]).strip()
    return nom.replace("-", " ").capitalize()


def menu(modules):
    nav = [{"Accueil": "index.md"}]
    for m in modules:
        if not m.get("dossier"):
            continue
        dossier = RACINE / "modules" / m["dossier"]
        pages = [f"modules/{m['dossier']}/README.md"]
        for f in sorted(dossier.glob("*.md")):
            if f.name != "README.md":
                pages.append({titre_page(f): f"modules/{m['dossier']}/{f.name}"})
        nav.append({f"Module {m['numero']} : {m['titre']}": pages})
    return nav


def relecture(m):
    """« Relu par X, le D » si le relecteur et la date sont tous deux connus."""
    if m.get("relecteur") and m.get("relu_le"):
        return f"Relu par {m['relecteur']}, le {m['relu_le']}"
    return ""


def carte(m):
    e = html.escape
    if m.get("dossier"):
        meta = " · ".join(e(x) for x in (m.get("duree"), m.get("etat"), relecture(m)) if x)
        return (
            f'<a class="tim-carte" href="modules/{e(m["dossier"])}/">'
            f'<span class="tim-carte__num">Module {e(m["numero"])}</span>'
            f'<span class="tim-carte__titre">{e(m["titre"])}</span>'
            f'<span class="tim-carte__resume">{e(m["resume"])}</span>'
            + (f'<span class="tim-carte__meta">{meta}</span>' if meta else "")
            + "</a>"
        )
    return (
        '<div class="tim-carte tim-carte--avenir">'
        f'<span class="tim-carte__num">{e(m["domaine"])}</span>'
        f'<span class="tim-carte__titre">{e(m["titre"])}</span>'
        f'<span class="tim-carte__resume">{e(m["resume"])}</span>'
        "</div>"
    )


def section_modules(modules):
    """Modules publiés groupés par domaine, puis modules à venir dans une seule grille."""
    publies = [m for m in modules if m.get("dossier")]
    a_venir = [m for m in modules if not m.get("dossier")]
    domaines = {}
    for m in publies:
        domaines.setdefault(m["domaine"], []).append(m)
    blocs = ["## Modules {#modules}\n"]
    for domaine, liste in domaines.items():
        blocs.append(f"### {domaine}\n")
        blocs.append('<div class="tim-cartes">\n' + "\n".join(carte(m) for m in liste) + "\n</div>\n")
    if a_venir:
        blocs.append("### En préparation {#a-venir}\n")
        blocs.append('<div class="tim-cartes tim-cartes--avenir">\n' + "\n".join(carte(m) for m in a_venir) + "\n</div>\n")
    return "\n".join(blocs) + "\n"


def main():
    modules = lire_catalogue()
    s = INDEX.read_text(encoding="utf-8")
    s, n = re.subn(r"^## Modules\n.*?(?=^## )", lambda _: section_modules(modules), s, count=1, flags=re.M | re.S)
    if n != 1:
        erreur("section « ## Modules » introuvable dans README.md")
    publies = [m for m in modules if m.get("dossier")]
    exemples = []
    for m in publies:
        ex = m.get("exemple")
        if not ex:
            continue
        if len(ex.get("code", [])) != len(ex.get("parties", [])) or not 2 <= len(ex["code"]) <= 3:
            erreur(f"exemple du module {m['numero']} : 2 ou 3 morceaux de code, autant de parties")
        exemples.append({"module": f"Module {m['numero']} : {m['titre']}", "lien": f"modules/{m['dossier']}/",
                         "morceaux": [{"code": c, "texte": t} for c, t in zip(ex["code"], ex["parties"])]})
    entete = yaml.safe_dump({"modules_publies": len(publies), "exemples": exemples}, allow_unicode=True, sort_keys=False)
    s = s.replace("template: home.html\n", "template: home.html\n" + entete, 1)
    INDEX.write_text(s, encoding="utf-8")

    for m in publies:
        if relecture(m):
            page = RACINE / "build-docs" / "modules" / m["dossier"] / "README.md"
            t = page.read_text(encoding="utf-8")
            ligne = f'<p class="tim-maj">{html.escape(relecture(m))}</p>'
            page.write_text(re.sub(r"^(# .*\n)", lambda x: x.group(1) + "\n" + ligne + "\n", t, count=1, flags=re.M), encoding="utf-8")

    (RACINE / "mkdocs-site.yml").write_text(
        "# Fichier généré par site-src/preparer.sh : ne pas modifier, ne pas versionner.\n"
        "INHERIT: mkdocs.yml\n"
        + yaml.safe_dump({"nav": menu(modules)}, allow_unicode=True, sort_keys=False),
        encoding="utf-8",
    )


if __name__ == "__main__":
    main()
