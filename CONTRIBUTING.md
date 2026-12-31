# Créer ou modifier un module

## Nouveau module

1. Copier le dossier [`modules/_modele/`](modules/_modele/) et le renommer `NN-theme` (ex. `06-bpco`).
2. Déclarer le module dans [`modules/catalogue.yml`](modules/catalogue.yml) (titre, domaine, résumé, dossier). Pour un module déjà annoncé « à venir », il suffit de compléter son entrée avec `numero`, `dossier`, `duree` et `etat`.
3. Ajouter sa ligne au tableau du [README](README.md).

Sur le site, la carte de l'accueil et le menu sont générés depuis le catalogue ; la date de dernière mise à jour est tirée de l'historique git.

## Relecture

Quand un module a été relu, compléter `relecteur` et `relu_le` dans le catalogue : la mention « Relu par … » s'affiche sur la carte et en tête du module. Tant que ces champs sont vides, rien n'est affiché.

## Arbres de décision

- Un arbre par question. Au-delà d'une dizaine de cases, découper en étapes (`### Étape 1`, `### Étape 2`).
- Le site propose chaque arbre « pas à pas », une question à la fois (affichage d'office sur téléphone). Il est construit à partir du même texte Mermaid : rien à écrire en plus.
- Pour que ce mode fonctionne : un seul point de départ, pas de boucle, les textes entre guillemets (`A["…"]`, `A(["…"])`, `A{"…"}`), et une réponse pour chaque cas, y compris « Non ».
- « Voir l'étape 2 », « voir 3.2 » ou « Voir « Carences » » dans une case devient un lien vers le titre correspondant.
- Le site ne réduit pas un arbre à moins de 80 % : plus large, il défile dans son cadre et s'ouvre en plein écran.

## Dessins

- Un dessin `images/x.svg` (1000 de large) s'accompagne d'une version verticale `images/x-mobile.svg` (400 de large, texte de 15 au moins). Le site l'affiche tout seul sur téléphone ; dans le Markdown, on n'insère que `images/x.svg`.
- Un code ou un seuil modifié dans un dessin doit l'être **dans les deux versions**.
- La balise `<svg>` porte `width` et `height` en plus de `viewBox` (par exemple `width="1000" height="620" viewBox="0 0 1000 620"`). Sans eux, le dessin s'affiche avec une largeur nulle ; la construction du site s'arrête si l'un manque.
- Les animations sont en CSS dans le SVG et s'arrêtent si le lecteur a réduit les animations (`prefers-reduced-motion`). Le site leur ajoute un bouton « Pause » : rien à écrire en plus.

## Fiche mémo

`06-fiche-memo.md` tient sur **une page A4** à l'impression : messages à retenir, codes clés, pièges, questions à poser au médecin.

## Voir le site en local

```bash
pip install "mkdocs-material>=9.5,<10"
./site-src/preparer.sh
mkdocs serve -f mkdocs-site.yml
```
