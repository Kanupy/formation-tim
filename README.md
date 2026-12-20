<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/logo-horizontal-sombre.svg">
    <img src="assets/logo-horizontal.svg" alt="Formation TIM : physiopathologie et codage PMSI" width="420">
  </picture>
</p>

# Formation TIM : physiopathologie et codage PMSI

Modules de formation destinés aux **techniciens de l'information médicale (TIM)**.
Chaque module associe :

1. une partie **physiopathologie**, pour comprendre la maladie et savoir lire un dossier médical ;
2. une partie **codage PMSI MCO** (CIM-10 FR, règles du guide méthodologique, impact sur le groupage) ;
3. des **schémas anatomiques** (SVG originaux) et des **arbres de décision** (Mermaid, affichés directement par GitHub) ;
4. des **cas pratiques** avec corrigés.

## Modules

| N° | Thème | État |
|----|-------|------|
| 01 | [Insuffisance cardiaque](modules/01-insuffisance-cardiaque/) | Version 1, à relire |
| 02 | [Troubles du rythme et de la conduction (focus FA)](modules/02-troubles-du-rythme/) | Version 1, à relire |

## Utilisation

- Lire les fichiers dans l'ordre de numérotation de chaque module.
- Les corrigés des exercices sont repliés (cliquer sur « Corrigé ») pour permettre l'auto-évaluation.
- Les passages marqués **⚠️ À vérifier** doivent être confrontés à la version en vigueur des référentiels ATIH (CIM-10 FR, guide méthodologique MCO, manuel des GHM) avant diffusion.

## Créer un nouveau module

Copier le dossier [`modules/_modele/`](modules/_modele/) et le renommer `NN-theme` (ex. `03-bpco`), puis l'ajouter au menu (`nav`) de `mkdocs.yml`. La date de dernière mise à jour s'affiche automatiquement sur le site, d'après l'historique git.

## Référentiels

- CIM-10 FR à usage PMSI (ATIH, édition de l'année en cours)
- Guide méthodologique de production des informations relatives à l'activité médicale et à sa facturation en MCO (ATIH, BO santé)
- Manuel des GHM, volume 2 (CMD 05 pour la cardiologie)
- Recommandations de la Société européenne de cardiologie (ESC) pour la physiopathologie et la prise en charge

> Support pédagogique : il ne remplace pas les référentiels officiels, qui font foi.
