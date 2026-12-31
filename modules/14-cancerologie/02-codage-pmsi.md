# 2. Codage PMSI en cancérologie

## 2.1 Une seule question : pourquoi ce séjour ?

Un même cancer donne des DP très différents au fil des mois. Le DP ne décrit pas « la maladie du patient », mais **le motif de ce séjour**.

![Parcours d'un patient atteint d'un cancer, avec le DP de chaque étape : tumeur pour le diagnostic, le bilan et la chirurgie, Z51.1 pour la chimiothérapie, Z51.01 ou Z51.02 pour la radiothérapie, Z08 pour la surveillance, Z51.5 pour les soins palliatifs](images/parcours-dp.svg)

| Étape | DP | DR | Règle du guide |
|---|---|---|---|
| Un symptôme fait découvrir le cancer | La **tumeur** | Aucun | D1 |
| Bilan initial d'extension | La **tumeur primitive**, quel que soit le résultat | Aucun | D9 |
| Chirurgie de la tumeur | La **tumeur** | Aucun | T3 |
| Chimiothérapie | **Z51.1** | La tumeur traitée | T1 |
| Radiothérapie | **Z51.00**, **Z51.01**, ou **Z51.02** en 2027 | La tumeur traitée | T1, T10 |
| Complication du cancer ou du traitement | La **complication** | Aucun | D7 |
| Surveillance sans rien de nouveau | **Z08.-** | Le cancer, ou **Z85.-** | S1 |
| Surveillance qui trouve une métastase | La **métastase** | Aucun | SD1 |
| Surveillance qui trouve une récidive | La **tumeur** | Aucun | SD2 |
| Soins palliatifs | **Z51.5** | Le cancer | T11 |

> 📖 **Guide méthodologique 2026** : le mot « bilan » est un « **faux ami** aux sens multiples ». Un « bilan » peut être un diagnostic, un bilan d'extension ou une surveillance. Il faut chercher **le but** du séjour, pas le mot.

## 2.2 Choisir le code de la tumeur

### D'abord le comportement

| Comportement | Codes | Exemple |
|---|---|---|
| **Maligne** | **C00 à C97** | Adénocarcinome infiltrant du sein : **C50.-** |
| ***In situ*** | **D00 à D09** | Carcinome intracanalaire du sein : **D05.1** |
| **Bénigne** | **D10 à D36** | Polype adénomateux du côlon : **D12.6** |
| **Évolution imprévisible ou inconnue** | **D37 à D48** | Polype de vessie : **D41.4** |

> ⚠️ **D37 à D48 n'est pas la case « on attend le résultat ».** « Imprévisible » est une vraie conclusion du pathologiste. « Inconnue » signifie qu'aucune analyse n'a pu trancher. Si l'anatomopathologie arrive après la sortie, on **attend** ou on **corrige** le résumé.

### Ensuite le siège précis

| Siège | Code | À repérer |
|---|---|---|
| Sein | **C50.-** | Quadrant : supéroexterne **C50.4** |
| Poumon | **C34.-** | Lobe supérieur **C34.1**, moyen **C34.2**, inférieur **C34.3** |
| Côlon | **C18.-** | Cæcum **C18.0**, ascendant **C18.2**, sigmoïde **C18.7** |
| Rectum | **C20** | Jonction rectosigmoïdienne : **C19** |
| Pancréas | **C25.-** | Tête **C25.0** |
| Prostate | **C61** | |
| Vessie | **C67.-** | Face, dôme, trigone |
| Lymphomes | **C81 à C86** | Type exact : grandes cellules B **C83.3** |
| Myélome | **C90.0** | |
| Leucémies | **C91 à C95** | Aiguë myéloblastique **C92.0** |

Trois précisions :

- **.8** sert à une tumeur à cheval sur **deux localisations contiguës** du même organe, sans qu'on sache d'où elle est partie.
- **.9** (sans précision) signale presque toujours un compte rendu qui n'a pas été lu.
- **C97** (tumeurs primitives multiples) est à éviter : on code **chaque cancer**.

## 2.3 Coder les métastases

| Siège | Code | À savoir |
|---|---|---|
| **Ganglions** | **C77.-** | Thorax **C77.1**, abdomen **C77.2**, aisselle **C77.3**, pelvis **C77.5** |
| **Poumon** | **C78.0** | |
| **Plèvre** | **C78.2** | Pleurésie maligne |
| **Péritoine** | **C78.6** | Carcinose, ascite maligne |
| **Foie** | **C78.7** | |
| **Cerveau, méninges** | **C79.3** | |
| **Autre partie du système nerveux** | **C79.4** | Épidurite rachidienne (AGORA n° 90259) |
| **Os, moelle osseuse** | **C79.5** | |
| **Surrénale** | **C79.7** | |
| **Peau** | **C79.2** | |

Quatre règles :

1. **Un code par siège.** « Métastases multiples » cache souvent trois ou quatre codes. **C79.9** est un dernier recours (AGORA n° 140468).
2. **Toujours avec le primitif.** On ajoute la tumeur d'origine si elle est encore active, ou **Z85.-** si le médecin la considère comme un antécédent.
3. **Primitif cherché et non trouvé** : **C80.0**. **C80.9** signifie seulement qu'on n'a aucune information.
4. **Un envahissement de voisinage n'est pas une métastase.** Un cancer du sigmoïde qui envahit la vessie reste **C18.7**.

## 2.4 Diagnostic et bilan d'extension

### Un symptôme révèle le cancer

Le DP est le **cancer**, pas le symptôme (règle D1). Le guide cite l'anémie ou l'occlusion qui révèle un cancer du côlon, et la confusion qui révèle une tumeur cérébrale. La complication révélatrice va en DAS si elle a été prise en charge.

### Le bilan initial

Le bilan d'extension qui suit la découverte a pour DP la **tumeur primitive**, dans trois cas : pendant le séjour du diagnostic, dans un **séjour distinct**, et même s'il **découvre une métastase**. Celle-ci est un DAS. Il n'y a pas de DR.

### On cherche, on ne trouve rien

| Situation | DP |
|---|---|
| Un symptôme, aucune cause trouvée | Le **symptôme** (règle D2) |
| Examen motivé par des antécédents **familiaux** de cancer, normal | **Z80.-** (règle D4) |
| Examen motivé par un antécédent **personnel** de cancer, normal | **Z85.-** (règle D4), ou **Z08.-** s'il s'agit d'une surveillance (règle S1) |
| PSA élevé, biopsies normales | L'anomalie qui a motivé l'examen : **R77.8** (AGORA n° 15289) |

> ⚠️ Les codes de dépistage **Z11 à Z13** ne conviennent pas à un patient qui a un signe ou un antécédent personnel. Ils visent le dépistage d'une personne sans problème.

## 2.5 Chirurgie et cathéters

### La tumeur opérée est le DP

On utilise **toute** l'information du séjour, y compris l'anatomopathologie. Exemple du guide : un adénome de prostate est opéré et l'analyse trouve un adénocarcinome. Le DP est le **cancer de la prostate**.

| Situation | DP | DR |
|---|---|---|
| Ablation de la tumeur | La tumeur | |
| **Reprise** : marges douteuses, curage dans un second temps | Le **cancer**, même si la nouvelle pièce ne contient plus de tumeur (règle T14) | |
| Reconstruction du sein après mastectomie pour cancer | **Z42.1** | **Z85.3** |
| Ablation **préventive**, personne à haut risque : sein / ovaires / digestif | **Z40.00** / **Z40.01** / **Z40.02** | |
| Ablation des ovaires pour traiter un cancer du sein hormonosensible | **Z40.01** | |
| Pose, ablation ou entretien d'une **chambre implantable** (séjour dédié) | **Z45.2** | Le cancer |
| Fermeture de colostomie | **Z43.3** | |

### Actes fréquents

| Geste | Acte |
|---|---|
| Biopsie du sein sous échographie | **QEHJ001** |
| Tumorectomie du sein, seule / avec curage axillaire | **QEFA004** / **QEFA001** |
| Mastectomie totale, seule / avec curage axillaire | **QEFA019** / **QEFA020** |
| **Ganglion sentinelle** (sein) | **FCFA021** |
| Lobectomie pulmonaire par thoracotomie | **GFFA013**, + **FCFA017** pour le curage |
| Colectomie droite / gauche par laparotomie, avec rétablissement | **HHFA009** / **HHFA006** |
| Coloscopie totale | **HHQE002** |
| TEP-scan du corps entier | **ZZQL016** |
| Pose / ablation d'une chambre implantable | **EBLA003** / **EBGA001** |
| Pose d'un cathéter central, PICC compris | **EPLF002** |
| Évacuation d'une ascite / d'une pleurésie sans guidage | **HPJB001** / **GGJB002** |

## 2.6 Chimiothérapie

### La règle

| | Code |
|---|---|
| **DP** | **Z51.1** |
| **DR** | La **tumeur traitée** |
| **DAS** | Les métastases, les complications, les comorbidités |

- **Séance ou hospitalisation complète** : le DP est le même.
- **Une seule cure** suffit : le DP reste Z51.1, même si le patient décède après la première.
- **« Chimiothérapie » a un sens large.** Z51.1 couvre les traitements de la **tumeur** par perfusion, « quels que soient les produits administrés » : thérapies ciblées et immunothérapies aussi. **Z51.2** vise les maladies **non tumorales**.
- **Pas d'acte CCAM** pour la perfusion. C'est donc le code Z51.1 qui porte l'information. Exception : la chimiothérapie dans le liquide céphalorachidien a son acte, **AFLB003**.

### En séance

- **Un RSS par séance**, avec un numéro administratif propre, pour relier les médicaments coûteux transmis dans FICHCOMP.
- Patient hospitalisé dans **le même établissement MCO** : pas de RSS de séance. On ajoute **Z51.1 en DAS** du séjour en cours.
- Patient hospitalisé en **SMR** ou en **psychiatrie** : l'unité MCO produit le RSS de séance.

### La cure n'a pas lieu

| Ce qui s'est passé | Codage |
|---|---|
| Prise de sang insuffisante, le patient rentre chez lui | **Pas de RUM** |
| Fièvre : une pneumopathie est trouvée et **traitée** | DP la pneumopathie, DAS **Z53.0** |
| Panne ou problème d'organisation | **Pas de RUM** |
| Hospitalisation justifiée, sans autre problème traité (rare) | DP **Z53.-** |

> 💡 **Éducation avant une chimiothérapie par comprimés** en hôpital de jour : **Z71.8** (AGORA n° 223941), et non Z51.1, car aucun traitement n'est administré.

## 2.7 Radiothérapie : les règles jusqu'à fin 2026

| Étape | DP | DR | Production |
|---|---|---|---|
| **Préparation** (scanner, calcul de dose) | **Z51.00** | La tumeur | Un RSS de préparation, clos à la fin du traitement |
| **Séance** d'irradiation | **Z51.01** | La tumeur | RSS de séances, avec les actes |
| **Curiethérapie**, irradiation en dose unique | **Z51.01** | La tumeur | Séjour (règle T10) |

Si le patient est hospitalisé pour une **autre raison**, l'irradiation se note en DAS (Z51.00 ou Z51.01), avec son acte.

## 2.8 Ce qui change en 2027

### Une réforme de la radiothérapie

Elle s'applique aux traitements dont la **première préparation** a lieu **à partir du 1er janvier 2027**.

| | Avant | À partir de 2027 |
|---|---|---|
| Unité de compte | La préparation, puis chaque séance | **L'épisode de soins entier** |
| Nombre de RSS | Un pour la préparation, d'autres pour les séances | **Un seul**, d'un seul RUM |
| **DP** | Z51.00, Z51.01 | **Z51.02** |
| **DR** | La tumeur | Le **motif** de l'irradiation : cancer, métastase ou symptôme |
| Paiement | À la préparation et à la séance | Un **forfait** par épisode (GHM 29Z02Z à 29Z36Z) |

L'épisode va de la préparation à la consultation de fin de traitement, ou à la dernière séance.

**Combien d'épisodes ?** Un par **motif** et par **technique** :

- plusieurs lésions dans un même organe : **un** épisode ;
- le sein et ses ganglions : **un** épisode ;
- une métastase osseuse **et** une métastase cérébrale : **deux** épisodes ;
- une préparation faite, mais une irradiation abandonnée : l'épisode donne quand même un RSS.

Nouvelles variables à recueillir : radiothérapie **postopératoire**, traitement **radiosensibilisant** associé, **nombre de tumeurs**, radiothérapie **adaptative**. Une chimiothérapie donnée en parallèle garde ses RSS de séances en **Z51.1**.

> ⚠️ **Deux régimes en même temps.** Un traitement commencé au plus tard le 31 décembre 2026 se termine avec les **anciennes** règles. Début 2027, les deux coexistent : c'est la **date de la première préparation** qui décide. De plus, si le patient est **hospitalisé pour** être irradié, on garde Z51.00 ou Z51.01 et les anciens actes.

### Le reste

Le guide 2027 est encore provisoire et le manuel des GHM 2027 n'est pas paru. Les racines, niveaux et tarifs de ce module sont ceux de **2026**.

## 2.9 Les complications

Un séjour **motivé** par une complication d'un cancer connu a pour DP **la complication** (règle D7). Le cancer passe en DAS. Exemple du guide : un patient suivi pour un cancer du poumon vient pour des douleurs thoraciques, le DP est la **douleur**.

> ⚠️ **Exception apparente.** Un trouble neurologique chez un patient atteint d'un cancer fait découvrir une métastase cérébrale : le DP est la **métastase**, car c'est elle, la complication.

### Complications des traitements

On ajoute le médicament en cause : **Y43.1** (antimétabolites, comme le 5-FU), **Y43.2** (produits naturels, comme les taxanes) ou **Y43.3** (autres, comme les platines et les anthracyclines).

| Situation | Code | CMA |
|---|---|---|
| **Neutropénie**, fébrile ou non | **D70** | 2 |
| **Aplasie**, trois lignées touchées | **D61.1** | 4 |
| Anémie due à la chimiothérapie | **D64.8** + Y43.- | 2 |
| Mucite buccale | **K12.3** | 2 |
| Diarrhée toxique | **K52.1** | 2 |
| Neuropathie | **G62.0** | 2 |
| Lyse tumorale | **E88.3** | 2 |
| Infection de chambre implantable | **T82.7** + germe | 4 |
| Pneumopathie aiguë / rectite / cystite radique | **J70.0** / **K62.7** / **N30.4** | 2 / non / non |
| Lymphœdème après mastectomie | **I97.2** | 2 |
| Tumeur devenue résistante au traitement | **U85** | non |

- **D70 ou D61.1 ?** D61.1 demande les **trois** lignées (AGORA n° 215488). Les deux ne s'additionnent pas : chacun annule l'effet de l'autre.
- **Neutropénie fébrile, aucun foyer trouvé** : DP **D70**.
- **Foyer trouvé**, par exemple une pneumopathie : hors soins critiques, le **foyer** est le DP et D70 est en DAS, comme dans le [module 06](../06-sepsis/README.md).
- **T82.7** s'applique aussi au PICC et à la voie centrale, voir le module 06.

### Complications du cancer

| Situation | Code | CMA |
|---|---|---|
| Dénutrition modérée / sévère | **E44.0** / **E43** | 3 / 3 |
| Cachexie | **R64** | 3 |
| Hypercalcémie **> 3 mmol/L** / autre | **E83.50** / **E83.58** | 3 / non |
| Compression médullaire | **G95.2** | 3 |
| Phlébite profonde / embolie pulmonaire | **I80.2** / **I26.9** | 3 / 3 |
| Pleurésie au cours d'une tumeur | **J91** + la tumeur | 2 |
| Anémie due à la tumeur | **D63.0** | 2 |
| Douleur chronique irréductible | **R52.18** | 2 |

> 💡 **Dénutrition.** « Pathologie maligne évolutive » est un critère étiologique : il reste à trouver un critère **phénotypique** (perte de poids, IMC, masse musculaire).
>
> | | Sévère (E43) | Modérée (E44.0) |
> |---|---|---|
> | Perte de poids en 1 mois | ≥ 10 % | ≥ 5 % et < 10 % |
> | Perte de poids en 6 mois | ≥ 15 % | ≥ 10 % et < 15 % |
> | IMC, avant 70 ans | ≤ 17 | > 17 et < 18,5 |
> | IMC, 70 ans et plus | < 20 | ≥ 20 et < 22 |
>
> Un **seul** critère sévère suffit. Le mot « dénutrition » doit figurer au dossier, écrit par un médecin ou un diététicien.

## 2.10 Surveillance, métastase nouvelle, récidive

### Rien de nouveau : Z08.-

| Traitement reçu | Code |
|---|---|
| Chirurgie | **Z08.0** |
| Radiothérapie | **Z08.1** |
| Chimiothérapie | **Z08.2** |
| Traitements **combinés** | **Z08.7** |
| Autres | **Z08.8** |

Le **DR** est le cancer s'il est encore considéré comme actif, ou **Z85.-** s'il est un antécédent. Z08 s'emploie pendant le traitement comme après.

> ⚠️ **Changer le traitement ne change pas le DP.** Si le bilan montre que la tumeur connue a grossi et que la chimiothérapie est modifiée, on reste en surveillance : **Z08.-**. Le guide exclut le cancer primitif en DP dans ce cas.

### Une métastase nouvelle : la métastase

Le DP est la **métastase découverte**, même si l'organe en contenait déjà une. Le primitif est en DAS.

### Une récidive : la tumeur

Trois conditions, **toutes** nécessaires :

1. le cancer n'était **pas métastatique** au départ ;
2. le traitement initial est **terminé** ;
3. le patient était en **rémission complète**.

### Quand le cancer primitif peut-il être DP ?

Diagnostic, bilan initial, traitement **unique** (chirurgie), récidive, poussée aiguë. En dehors de ces situations, un cancer primitif en DP doit alerter.

## 2.11 Cancer actif ou antécédent ?

> 📖 **Guide méthodologique 2026** : « il n'appartient pas au médecin responsable de l'information médicale ni au codeur de trancher entre cancer et antécédent de cancer. Ce diagnostic est de la compétence du **médecin qui dispense les soins** au patient. »

> ⚠️ **La règle des cinq ans n'existe pas.** Le guide précise qu'elle « n'a jamais figuré dans aucun document officiel » et qu'il ne faut plus s'y référer.

| Le médecin écrit | Code |
|---|---|
| « Cancer du sein **en cours** de traitement », « sous hormonothérapie adjuvante » | Le plus souvent **C50.-**, à confirmer |
| « **Antécédent** de cancer du sein, en rémission, guéri » | **Z85.3** |
| Une simple date : « cancer du sein 2019 » | **Demander** |

| Antécédent de cancer | Code |
|---|---|
| Tube digestif / foie et pancréas | **Z85.00** / **Z85.01** |
| Poumon, bronches | **Z85.1** |
| Sein | **Z85.3** |
| Organes génitaux (prostate comprise) | **Z85.4** |
| Voies urinaires | **Z85.5** |
| Leucémie | **Z85.6** |

On peut ajouter **Z92.3** (antécédent d'irradiation), **Z92.6** (de chimiothérapie) et **Z90.-** (absence d'organe).

## 2.12 Soins palliatifs

### Quand coder Z51.5

Le séjour a pour but des soins actifs et globaux qui visent à **soulager** et à accompagner, dans une maladie grave évolutive ou terminale. DP **Z51.5**, DR **la maladie**.

Trois idées fausses :

- **« Le patient est métastatique, donc Z51.5 »** : non. C'est la prise en charge qui compte.
- **« Il est décédé, donc Z51.5 »** : non. Un décès par embolie pulmonaire traitée activement n'est pas un séjour de soins palliatifs.
- **« L'équipe mobile est passée, donc DP Z51.5 »** : non. Si le séjour avait un autre motif, Z51.5 peut être un **DAS**.

Le dossier doit montrer la démarche : décision d'équipe, évaluation des symptômes, soins de confort, accompagnement des proches.

### Les sédations, en DAS

| Situation | Code |
|---|---|
| Sédation **profonde et continue** maintenue jusqu'au décès | **Z51.85** |
| Sédation **proportionnée** au symptôme | **Z51.86** |

La procédure suivie doit être écrite au dossier. Ces codes ne sont pas des CMA.

### Le lieu compte

Le GHM est **23Z02Z**, sans niveau de sévérité, ou **23Z02T** pour une très courte durée. Le tarif dépend du lieu : lit ordinaire, **lit identifié** de soins palliatifs, ou unité de soins palliatifs. Le type d'autorisation du lit doit donc être bien renseigné dans le RUM.

## 2.13 Les CMA : attention aux exclusions

La cancérologie est la spécialité où les exclusions surprennent le plus. Elles sont déclenchées par le **DP** comme par le **DR**.

> ⚠️ **Une métastase est CMA de niveau 2 (sauf C78.0 et C79.9), mais elle ne compte presque jamais dans un séjour de cancérologie.** Elle est annulée par un cancer en DP ou en DR, par **Z51.1**, **Z51.5**, **Z08.-**, **D70** et **D61.1**. Elle compte par exemple avec une pneumopathie (**J18.9**) en DP.

| DAS | Niveau | Avec le DP **Z51.1** |
|---|---|---|
| **D61.1** aplasie | 4 | Compte |
| **E43** dénutrition sévère | 3 | **Compte** |
| **E44.0** dénutrition modérée | 3 | **Ne compte pas** |
| **R64** cachexie, **E83.50** hypercalcémie, **G95.2** compression | 3 | Compte |
| **D70**, **K12.3**, **E88.3**, **J91**, **R52.18**, **D64.8**, **D62** | 2 | Compte |
| **T82.7** infection de chambre | 4 | Compte |
| **I80.2** phlébite, **I26.9** embolie, **Z51.5** | 3 | **Ne compte pas** |
| **D63.0**, **D50.0**, **G62.0**, métastases | 2 | **Ne compte pas** |

- **La plupart des cancers primitifs ne sont pas CMA** : sein (C50), poumon (C34), prostate (C61). Certains le sont au niveau 2 : pancréas (C25), ovaire (C56), rectum (C20), leucémie aiguë (C92.0).
- **Avec Z51.5 en DP**, le séjour n'a pas de niveau de sévérité.
- Un DAS qui ne compte pas se code **quand même** : il décrit le patient.
- La **durée** s'applique comme ailleurs : 3 nuits pour le niveau 2, 4 pour le niveau 3, 5 pour le niveau 4 (voir le [module 00](../00-pmsi-t2a/02-financement-t2a.md)).

## 2.14 Les GHM et les ordres de grandeur

| Séjour | Racine ou GHM |
|---|---|
| Chimiothérapie en séance | **28Z07Z** |
| Chimiothérapie avec nuitées : leucémie aiguë / autre tumeur | **17M05** / **17M06** |
| Cancer du sein, sans chirurgie / avec chirurgie | **09M10** / **09C18** à **09C20** |
| Cancer du poumon, métastase au poumon ou à la plèvre | **04M09** |
| Cancer du côlon, carcinose péritonéale | **06M05** |
| Pancréas, foie, métastase au foie | **07M06** |
| Métastase osseuse | **08M25** |
| Métastase cérébrale | **01M26** |
| Lymphome | **17M15** |
| Neutropénie | **16M09** |
| Surveillance négative | « Explorations et surveillance » de l'organe : **06M16Z**, **09M13Z** |
| Soins palliatifs | **23Z02** |

| Tarif public 2026, hors coefficients | Montant |
|---|---|
| Séance de chimiothérapie, **28Z07Z** | **464,40 €** |
| Chimiothérapie avec nuitées, **17M061** / **17M062** | 2 645,16 € / 3 427,09 € |
| **17M063** / **17M064** | 5 501,05 € / 10 205,79 € |
| Neutropénie, **16M091** / **16M092** | 1 677,46 € / 4 238,82 € |

Les médicaments de la **liste en sus** (beaucoup de thérapies ciblées et d'immunothérapies) sont remboursés à part, avec le bon code d'indication.

## 2.15 Les erreurs les plus fréquentes

| Erreur | Correction |
|---|---|
| Cancer en DP d'une cure de chimiothérapie | **Z51.1**, cancer en DR |
| Métastase en DP du bilan initial | Le **primitif** en DP, la métastase en DAS |
| Z08 alors qu'une métastase est découverte | La **métastase** en DP |
| « Récidive » alors que la maladie n'avait pas disparu | Surveillance **Z08.-** |
| Cancer passé en Z85 « parce que cinq ans » | L'avis du **médecin** |
| Métastase codée comme un primitif (C22 pour une métastase au foie) | **C78.7** + le primitif |
| Z51.5 pour tout patient métastatique ou décédé | Seulement si le séjour est une prise en charge **palliative** |
| D61.1 pour une neutropénie isolée | **D70** |
| Anémie révélatrice en DP | Le **cancer** découvert |
| Traitement de radiothérapie de 2027 codé Z51.01 en ambulatoire | **Z51.02**, un seul RSS |

➡️ Suite : [Arbres de décision](03-arbres-decision.md)
