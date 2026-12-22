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
- Le site ne réduit pas un arbre à moins de 80 % : plus large, il défile dans son cadre et s'ouvre en plein écran.

## Fiche mémo

`06-fiche-memo.md` tient sur **une page A4** à l'impression : messages à retenir, codes clés, pièges, questions à poser au médecin.

## Voir le site en local

```bash
pip install "mkdocs-material>=9.5,<10"
./site-src/preparer.sh
mkdocs serve -f mkdocs-site.yml
```
