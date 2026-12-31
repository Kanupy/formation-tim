# 2. La T2A : du séjour au tarif

> 📚 Tarifs **2026**, secteur public (« ex-DG »), hors coefficients : arrêté du 12 janvier 2026. Classification : manuel des GHM 2026. Ces montants changent chaque année : retenir le **mécanisme**, pas les chiffres.

## 2.1 Pourquoi la T2A ?

| Période | Principe | Limite |
|---|---|---|
| Jusqu'aux années 1980 | L'hôpital est payé selon le nombre et la durée des séjours | Garder les patients longtemps rapporte plus |
| À partir des années 1980 | **Dotation globale** : une enveloppe annuelle fixée d'avance | L'hôpital dont l'activité augmente n'est pas mieux financé |
| **2004-2008** | Passage progressif à la **T2A**, la tarification à l'activité : environ 10 % des recettes concernées en 2004, 100 % en 2008 | Incite à multiplier les séjours |
| Depuis **2025** | **Financement mixte** en trois compartiments (loi de financement de la sécurité sociale pour 2024, article 49) | Réforme en cours |

L'idée de la T2A : **à prise en charge comparable, tarif identique**, quelle que soit la durée réelle du séjour, dans certaines limites. Il faut donc savoir quelles prises en charge sont comparables. C'est le travail du PMSI.

## 2.2 La T2A n'est pas tout le financement

Depuis 2025, le financement des activités MCO par l'Assurance maladie combine :

| Compartiment | Il finance | Lien avec le codage |
|---|---|---|
| **Activité** | Les séjours (GHS), les séances, les suppléments, certains médicaments et dispositifs coûteux, les actes externes | **Direct** |
| **Objectifs de santé publique** (OSP) | La prévention, la qualité, la coordination des parcours | Indirect |
| **Missions spécifiques** (MS) | L'enseignement, la recherche, le recours, et des activités à maintenir quel que soit le volume | Indirect |

Les **urgences** relèvent des trois compartiments à la fois. D'autres champs ont leur propre modèle, comme la psychiatrie, le SMR et l'HAD.

**Et le patient ?** L'Assurance maladie ne paie pas tout. Restent à la charge du patient, ou de sa complémentaire, une part des frais de soins (le **ticket modérateur** ou une participation forfaitaire, selon les cas) et le **forfait journalier** : 23 € par jour en MCO depuis le 1er mars 2026. Il existe de nombreuses exonérations (affection de longue durée, maternité…).

## 2.3 Le groupage : du RSS au GHM

Un **GHM**, groupe homogène de malades, réunit des séjours qui se ressemblent **sur le plan médical** et **par leur coût**. Le classement est **automatique** : la **fonction groupage**, un logiciel de l'ATIH, pose toujours les mêmes questions dans le même ordre.

```mermaid
flowchart TD
    A(["RSS"]) --> B["1. Le DP oriente vers<br/>une catégorie majeure (CMD)"]
    B --> C{"2. Un acte classant ?"}
    C -- "Oui" --> D["Racine chirurgicale<br/>ou interventionnelle"]
    C -- "Non" --> E["Racine médicale,<br/>selon le DP"]
    D --> F["3. Âge, CMA, durée,<br/>mode de sortie"]
    E --> F
    F --> G["GHM"]
```

Quelques séjours échappent à cette logique : les transplantations (CMD 27), les séances (CMD 28) ou les polytraumatismes graves (CMD 26) sont repérés autrement que par le seul DP.

### Lire un numéro de GHM

Prenons **04M053** : pneumonies et pleurésies banales, âge supérieur à 17 ans, niveau 3.

| Caractères | Ici | Signification |
|---|---|---|
| 1 et 2 | **04** | **CMD** : appareil respiratoire |
| 3 | **M** | **M** médical, **C** chirurgical, **K** interventionnel (acte non opératoire), **Z** indifférencié |
| 4 et 5 | **05** | Numéro d'ordre |
| 6 | **3** | **Niveau de sévérité**, de 1 à 4 |

Les cinq premiers caractères forment la **racine** : **04M05**. Le sixième peut aussi être une lettre : **J** (ambulatoire), **T** (très courte durée), **E** (décès), **Z** (pas de niveaux), ou **A à D** (surtout obstétrique et nouveau-nés).

La version 2026 compte 2 629 GHM tarifés, répartis en 671 racines.

### Plusieurs unités : quel DP pour le séjour ?

Le TIM ne choisit pas : la fonction groupage retient **un** RUM.

1. D'abord, le premier RUM qui comporte un **acte opératoire** classant (hors actes mineurs).
2. Puis viennent quelques cas particuliers : soins palliatifs, sevrage, certains actes non opératoires.
3. Sinon, un système de **points de pénalité** favorise le **premier** RUM, en écartant ceux dont le DP est un symptôme, un code Z ou un code imprécis, et ceux de moins de 2 nuits.

Les DP des autres RUM deviennent des **diagnostics associés** du séjour. D'où l'importance d'un DP précis **dans chaque unité**.

## 2.4 Les CMA et les niveaux de sévérité

Certains diagnostics associés allongent et alourdissent nettement les séjours. Ce sont les **CMA**, complications ou morbidités associées. Chacune a un niveau : **2, 3 ou 4**. Le niveau 1 correspond aux séjours sans effet de CMA.

Pour qu'une CMA agisse, il faut **trois conditions** :

1. le code figure dans la **liste des CMA** et il est codé en **diagnostic associé** ;
2. il n'est **pas exclu** par le DP, le DR ou la racine ;
3. le séjour est **assez long** : au moins **3 nuits** pour le niveau 2, **4 nuits** pour le niveau 3, **5 nuits** pour le niveau 4. Sinon, on descend au niveau permis par la durée.

> ⚠️ **Les CMA ne s'additionnent pas.** C'est la plus élevée qui compte. Trois CMA de niveau 2 donnent un niveau 2.

### L'exemple de Mme L.

DP **J18.9**, 8 nuits, racine **04M05** ([dossier en 1.7](01-pmsi.md#17-un-dossier-pas-a-pas)).

| Ce qui est codé en DAS | Niveau CMA | GHM | Tarif 2026 |
|---|---|---|---|
| Rien | | 04M051 | 2 284,79 € |
| Diabète insulinotraité **E11.90** | 2 | 04M052 | 3 757,21 € |
| **E11.90** + insuffisance respiratoire aiguë **J96.00** | 3 | **04M053** | **5 289,02 €** |

![Tarif 2026 de la racine 04M05 selon le niveau de sévérité : 2 285 euros au niveau 1, 3 757 au niveau 2, 5 289 au niveau 3 et 7 980 au niveau 4](images/niveaux-severite.svg)

Même patiente, mêmes soins : un dossier mal résumé la fait paraître deux fois moins lourde qu'elle ne l'a été.

Et si elle était restée moins longtemps, avec les mêmes diagnostics ?

| Durée | Niveau atteint | Pourquoi |
|---|---|---|
| 4 nuits ou plus | 3 | La durée permet le niveau 3 |
| 3 nuits | 2 | Trop court pour le niveau 3 |
| 2 nuits | 1 | Trop court pour toute CMA |
| 0 ou 1 nuit | **04M05T** | GHM de très courte durée |

### Une CMA peut être sans effet

- **À cause du DP** : la fibrillation atriale persistante (**I48.1**, niveau 2) compte avec un DP de pneumopathie, mais **pas** avec un DP d'insuffisance cardiaque.
- **À cause de la racine** : le diabète **E11.90** compte en médecine, mais **pas** dans les racines chirurgicales.

### L'âge et le décès

Dans certaines racines, un âge **supérieur à 69 ans** ou **à 79 ans** fait gagner un niveau, si la durée le permet. L'annexe 3 du manuel des GHM (volume 1) donne la règle de chaque racine. L'âge n'agit pas dans 04M05. Un **décès** fait passer du niveau 1 au niveau 2 pour un séjour d'au moins 3 nuits.

> 💡 **On code ce qui est vrai et pris en charge, que cela compte ou non.** Une CMA exclue décrit quand même le patient, et elle servira à d'autres qu'au payeur.

## 2.5 Du GHM au GHS : calculer la valorisation

À chaque GHM correspond en général **un GHS**, groupe homogène de séjours, dont le **tarif** est fixé chaque année par arrêté. Certains GHM ont plusieurs GHS, par exemple les soins palliatifs selon le type d'unité.

> **Le GHM est une catégorie médicale. Le GHS est son prix.**

**Un seul GHS est facturé par séjour**, sauf exceptions, puis on ajuste.

### 1. Les séjours très longs ou très courts

Le tarif couvre toute durée comprise entre une **borne basse** et une **borne haute**.

| Situation | Ajustement | Exemple 2026 |
|---|---|---|
| Durée **supérieure à la borne haute** | On **ajoute** un supplément **EXH** par journée au-delà | 04M053, borne haute 23, séjour de 30 nuits : 5 289,02 + 7 × 168,16 = **6 466,14 €** |
| Durée **inférieure à la borne basse** | On **retire** un montant **EXB** par journée manquante, sauf décès | 08C474, borne basse 11, séjour de 7 nuits : 11 434,65 − 4 × 295,93 = **10 250,93 €** |

La durée se compte en **nuits** : le jour de sortie n'est pas compté. Une borne basse à 0 signifie qu'il n'y a pas de minoration. L'EXB prend parfois la forme d'un forfait.

### 2. Les suppléments journaliers

| Code | Supplément | Tarif public 2026, par jour |
|---|---|---|
| **REA** | Réanimation | 1 034,68 € |
| **STF** | Soins intensifs | 503,04 € |
| **SRC** | Surveillance continue | 399,94 € |
| **NN1** / **NN2** / **NN3** | Néonatalogie / avec soins intensifs / réanimation néonatale | 390,92 € / 586,35 € / 1 172,74 € |

Le passage dans l'unité ne suffit pas toujours : pour la réanimation et la surveillance continue, il existe des **critères** de gravité, de diagnostics ou d'actes. D'où l'importance de l'**IGS II** et des actes de suppléance. Sauf décès, le jour de sortie de l'unité n'est pas facturé. Le détail est dans le [module 09](../09-soins-critiques/README.md).

### 3. Les produits « en sus »

Certains médicaments et dispositifs implantables très coûteux ne sont pas compris dans le tarif. Ils sont inscrits sur la **liste en sus** et déclarés à part, dans des fichiers **FICHCOMP** pour le secteur public.

### 4. Les coefficients

Le montant est ensuite corrigé par des coefficients : **géographique** (Île-de-France + 7 %, Corse + 11 %, outre-mer davantage), revalorisations salariales, et coefficient **prudentiel** (0,7 % en 2026), une mise en réserve qui peut être rendue en fin d'année.

> 💡 Les calculs de ce module sont donc **hors coefficients** : ils ne donnent pas le montant versé au centime près.

### Public et privé

Les deux secteurs ont **la même classification** mais pas les mêmes tarifs. Dans le public, le GHS couvre aussi la rémunération des médecins. Dans les cliniques (« ex-OQN »), les **honoraires** sont facturés en plus. Comparer directement les deux tarifs n'a donc pas de sens.

## 2.6 Ambulatoire, hôpital de jour, séances

### La chirurgie ambulatoire

Le patient entre et sort le même jour : GHM en **J**. Souvent, le tarif est **le même** qu'au niveau 1 avec nuitées. Pour une cholécystectomie programmée, **07C14J** et **07C141** valent tous deux 2 724,82 €. C'est voulu, pour encourager l'ambulatoire.

### L'hôpital de jour de médecine

Sans nuitée, un GHS n'est facturable que sous conditions, fixées par l'**instruction « gradation »** du 10 septembre 2020 :

| Prise en charge sans acte classant ni anesthésie | Facturation |
|---|---|
| 1 ou 2 interventions | Soins **externes** : consultations et actes |
| **3** interventions coordonnées | GHS **intermédiaire** |
| **4** interventions ou plus, ou surveillance particulière, ou contexte patient (fragilité, handicap…) | GHS **plein** |

Un acte classant ou une anesthésie générale ou locorégionale ouvre droit au GHS plein. Chaque intervention doit être **tracée** dans le dossier.

### Les séances

Chimiothérapie, transfusion, aphérèse, oxygénothérapie hyperbare : ces venues répétées sont classées dans la **CMD 28**. Une séance de chimiothérapie pour tumeur (**28Z07Z**) vaut 464,40 €, sans niveau de sévérité. La dialyse chronique et la radiothérapie en sortent en 2027 (voir 2.10).

## 2.7 Les indicateurs utiles

| Indicateur | Question | Attention |
|---|---|---|
| **Case-mix** | Quels types de séjours prend-on en charge ? | À comparer entre services de même activité |
| **DMS**, durée moyenne de séjour | Combien de temps restent les patients ? | N'a de sens qu'à activité comparable |
| **IP-DMS**, indice de performance | Est-on plus long ou plus court que la moyenne nationale, **à GHM égal** ? | Inférieur à 1 : séjours plus courts. Dépend de la qualité du codage |
| **PMCT**, poids moyen du cas traité | Quelle est la recette moyenne par séjour ? | Monte aussi quand le codage s'améliore |
| **Part des niveaux 1 à 4** | Le codage décrit-il la lourdeur des patients ? | Un écart est une **question**, pas une preuve |
| **Exhaustivité et délai** | Tous les séjours sont-ils codés et envoyés ? | Un séjour non transmis n'est pas valorisé |

## 2.8 Les contrôles

L'Assurance maladie vérifie que la facturation correspond au dossier. C'est le **contrôle externe** de la T2A, organisé avec l'ARS.

1. L'**ARS** arrête un programme et avertit l'établissement.
2. Des **médecins-conseils**, aidés de TIM, recodent un échantillon de séjours à partir des dossiers.
3. La **concertation** : le médecin DIM défend le codage, pièces à l'appui.
4. En cas de désaccord, l'**unité de coordination régionale** tranche. Elle peut demander l'avis de l'ATIH.
5. Les sommes perçues à tort (**indus**) sont à rembourser. Une **sanction** financière peut s'ajouter.

> ⚠️ Le contrôleur ne demande pas « le patient avait-il cette maladie ? » mais « **qu'est-ce qui, dans le dossier, le prouve ?** ». Une dénutrition sans poids ni critère, une insuffisance respiratoire sans gaz du sang ni oxygène notés seront difficiles à défendre.

**Optimiser le codage** est légitime quand cela veut dire décrire complètement et exactement le séjour. Choisir un code **pour son tarif**, sans appui dans le dossier, est une fraude.

## 2.9 Les limites de la T2A

| Ce qu'elle a apporté | Ce qu'on lui reproche |
|---|---|
| Un financement qui suit l'activité réelle | Une incitation à **multiplier** les séjours et les actes |
| Une meilleure connaissance de l'activité et des coûts | Une moins bonne prise en compte de la **prévention**, de la coordination et du temps passé |
| Des règles communes au public et au privé | Des tarifs qui suivent parfois l'enveloppe nationale plutôt que les coûts |

Les tarifs dépendent en effet de l'**ONDAM**, l'objectif national de dépenses d'assurance maladie, voté chaque année par le Parlement. En 2026, l'évolution générale des tarifs MCO a été de **0 %**, hors mesures ciblées.

C'est pour corriger ces limites que le financement mixte a été introduit en 2025.

## 2.10 Ce qui change en 2027

Vérifié le 30 décembre 2026 sur les textes de l'ATIH (guide méthodologique 2027 provisoire, notice technique du 18 novembre 2026) :

| Sujet | Changement au 1er janvier 2027 |
|---|---|
| **Dialyse chronique** | Plus de RSS par séance : un RSS **par semaine calendaire**, DP **Z49.3** (voir le [module 04](../04-insuffisance-renale/02-codage-pmsi.md)) |
| **Radiothérapie** | Un RSS **par épisode de soins**, de la préparation à la fin du traitement, DP **Z51.02** |
| **Classification** | Nouvelle **CMD 29** pour ces deux prises en charge ; refonte des racines interventionnelles de l'appareil digestif (06K) |
| **Tarifs** | Nous n'avons pas trouvé de tarifs 2027 publiés au 30 décembre 2026. La loi de financement de la sécurité sociale pour 2027, votée en décembre, était encore devant le Conseil constitutionnel |

Le circuit RUM, RSS, RSA et les définitions du DP, du DR et des DAS **ne changent pas**.

## 2.11 Idées reçues

| On entend | En réalité |
|---|---|
| « Plus on code, plus ça rapporte » | Seule la CMA la plus élevée joue, si elle n'est pas exclue et si la durée suffit |
| « Le DP, c'est la maladie la plus grave » | C'est ce qui a **motivé l'admission** dans l'unité |
| « Le DP, c'est le motif écrit aux urgences » | Il est déterminé **à la sortie**, avec tous les résultats |
| « GHM et GHS, c'est pareil » | Le GHM classe, le GHS paie |
| « Un séjour long rapporte plus » | Pas entre les deux bornes : le tarif est le même |
| « Un séjour en réanimation est toujours payé en plus » | Seulement si les critères du supplément sont remplis |
| « Le TIM peut déduire un diagnostic de la biologie » | Le diagnostic revient au **médecin** ; le TIM pose la question |
| « Si ça ne change pas le tarif, inutile de coder » | Le PMSI sert aussi à la santé publique et au pilotage |

➡️ Suite : [Arbres de décision](03-arbres-decision.md)
