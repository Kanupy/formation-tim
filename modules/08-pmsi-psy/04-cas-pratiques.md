# 4. Cas pratiques

Les corrigés sont repliés. Tous les dossiers et tous les montants sont fictifs ; les pondérations sont celles de 2026, secteur **ex-DAF**.

---

## Cas 1 : combien de séjours, combien de séquences ?

Mme B. est hospitalisée à temps plein, en soins libres, du 20 mars au 12 avril 2027, dans la même unité. Dès le 13 avril, elle vient en hôpital de jour **chaque mardi**, toute la journée, jusqu'au 22 juin.

<details>
<summary>Corrigé</summary>

- **2 séjours** : passer du temps complet au temps partiel ferme le premier.
- **Séjour 1, 2 séquences** : du 20 au 31 mars (**11** journées), puis du 31 mars au 12 avril (**12** journées).
- **Séjour 2, 3 séquences** : du 13 au 30 avril (**3** venues), du 30 avril au 31 mai (**4** venues), du 31 mai au 22 juin (**4** venues).
- Total : **5 RPS**. Les dates des 11 venues vont dans le **FICHCOMP temps partiel**.

</details>

---

## Cas 2 : de la contrainte au CMP

M. C. est admis à temps plein le 5 mai à la demande d'un tiers, en urgence. Le 12 mai, la mesure est levée et il accepte de rester. Il sort le 20 mai. Une infirmière du CMP le reçoit le 27 mai.

Et si, au lieu de lever la mesure, le psychiatre avait mis en place un **programme de soins** à la sortie ?

<details>
<summary>Corrigé</summary>

- **1 séjour, 2 séquences** : du 5 au 12 mai, mode légal **7** ; du 12 au 20 mai, mode légal **1**.
- **1 RAA** le 27 mai : forme d'activité **30**, acte **E**, lieu **L01**, modalité **P**, intervenant **I**, mode légal **1**.
- **Avec un programme de soins** : il reste en soins sans consentement. Une seule séquence en mode 7, et le RAA du CMP est aussi en mode **7**.
- Dans les deux cas, le **forfait** « demande d'un tiers » de la file active est acquis une fois pour l'année.

</details>

---

## Cas 3 : permission, fugue, retour

Trois patients hospitalisés à temps plein quittent l'unité le 10 juin :

- **a.** M. D. part en permission et revient le 12 ;
- **b.** Mme E. fugue et revient le 12 ;
- **c.** M. F. fugue le matin et revient le soir même.

<details>
<summary>Corrigé</summary>

- **a. Le séjour continue.** On retire les jours de permission du nombre de journées de présence.
- **b. Deux séjours.** Le premier est clos le 10, mode de sortie **4** (sans autorisation). Le retour ouvre un nouveau séjour, mode d'entrée **8**.
- **c. Un seul séjour** : sorti et réadmis le même jour calendaire.

</details>

---

## Cas 4 : le diagnostic arrive après un mois

Une étudiante de 20 ans est hospitalisée du 14 septembre au 19 octobre. En septembre, le dossier note « hallucinations auditives, bilan en cours », sans diagnostic. Le 9 octobre, le psychiatre écrit : « schizophrénie paranoïde, premier épisode ». Il traite aussi une dépendance au cannabis.

<details>
<summary>Corrigé</summary>

- **Séquence 1**, du 14 au 30 septembre : DP **R44.0**. Au terme de la séquence, aucun diagnostic n'est posé : on code le symptôme.
- **Séquence 2**, du 30 septembre au 19 octobre : DP **F20.0**, avec un 5e caractère pour l'évolution. Ici **F20.09**, période d'observation trop brève, si le médecin le confirme. Diagnostic associé : **F12.2-**, dépendance au cannabis.
- En octobre, on **n'ajoute pas** R44.0 : les hallucinations font partie de la maladie.
- **F99** en septembre aurait été une double erreur : trop vague, et non valide pour la qualité du codage.
- Ce n'est **pas** au TIM d'écrire « schizophrénie » en septembre, même si le tableau l'évoque.

</details>

---

## Cas 5 : après une tentative de suicide

M. G., 45 ans, a pris des **benzodiazépines** chez lui. Il passe 3 jours en médecine, dans un autre hôpital, puis est transféré en psychiatrie. Diagnostic : épisode dépressif sévère, sans symptômes psychotiques, premier épisode. Il exprime encore des idées suicidaires. Il vit seul.

- **a.** Que codez-vous ?
- **b.** Il recommence dans l'unité, avec des benzodiazépines cachées. Que change-t-on ?

<details>
<summary>Corrigé</summary>

**a.**

- DP **F32.2** épisode dépressif sévère sans symptômes psychotiques.
- Associés : **Z91.50** (antécédent de moins d'un mois, lésions déjà traitées), **X61.0** (auto-intoxication par psychotropes, au domicile), et **Z60.20** si l'isolement pèse sur la prise en charge.
- **Pas de T42.4** : l'intoxication a été traitée en médecine.
- **Pas de R45.8** : la CIM-10 l'exclut quand un trouble mental explique les idées suicidaires.
- Mode d'entrée **7** (transfert), provenance **1** (MCO).

**b.** L'intoxication est maintenant **prise en charge** : on ajoute **T42.4** et **X61.2** (le 2 indique l'hôpital). Z91.50 et X61.0 restent justifiés pour le premier geste.

</details>

---

## Cas 6 : la même journée, deux prises en charge

Peut-on recueillir les deux, une seule, ou aucune ?

1. Hôpital de jour le matin, psychologue du CMP l'après-midi.
2. Hôpital de jour toute la journée, et entretien avec l'assistante sociale du CMP à 11 h, pendant la venue.
3. Hospitalisation à temps plein, et visite de l'infirmière du CMP dans l'unité.
4. Accueil familial thérapeutique, et visite de l'infirmière qui suit la famille d'accueil.
5. Hospitalisation en cardiologie, et avis du psychiatre de liaison.

<details>
<summary>Corrigé</summary>

1. **Les deux** : une demi-journée dans le RPS, et un RAA.
2. **La venue seule** : l'acte a lieu pendant le même temps.
3. **Le séjour seul** : jamais d'acte ambulatoire pendant un temps plein du même établissement.
4. **Les deux** : le RPS décrit l'accueil par la famille, le RAA l'acte de l'équipe (forme d'activité 33, soins à domicile).
5. **Les deux, dans deux champs** : un RUM en MCO, et un RAA en psychiatrie, forme d'activité **31**, lieu **L09**. Cet acte n'entre pas dans la file active financée.

</details>

---

## Cas 7 : acte ou pas acte ?

Donner la lettre EDGARX, ou « pas d'acte ».

1. L'assistante sociale remplit seule un dossier d'allocation aux adultes handicapés pour un patient incapable de le faire.
2. L'infirmier part du domicile du patient et fait les courses **avec** lui.
3. La psychologue reçoit les parents d'un enfant suivi, sans l'enfant.
4. Un thérapeute reçoit un couple.
5. L'infirmière se rend au domicile, le patient n'est pas là.
6. La secrétaire appelle pour confirmer un rendez-vous.
7. L'équipe passe en revue les 25 patients de l'unité, comme chaque lundi.
8. L'équipe se réunit avec l'école, à une date prévue, pour redéfinir le projet de soins d'**une** adolescente.
9. L'interne cherche par téléphone un lit pour un patient des urgences.

<details>
<summary>Corrigé</summary>

1. **D**, lieu **LNA**. Elle agit **à la place** du patient.
2. **A**, lieu **L07** : c'est le lieu de départ. Il agit **avec** le patient.
3. **EA**, au nom de l'enfant.
4. **G** : par convention, la thérapie de couple est un groupe.
5. **Pas d'acte** : l'activité n'a pas été réalisée.
6. **Pas d'acte** : appel d'organisation, et personnel administratif.
7. **Pas d'acte** : c'est le fonctionnement régulier de l'unité.
8. **R**, lieu **LNA**, si la réunion est consignée. L'enseignant n'est pas compté parmi les intervenants.
9. **Pas d'acte** : chercher un lit n'incombe pas au patient, ce n'est donc pas une démarche.

</details>

---

## Cas 8 : l'isolement ne se compte pas comme la présence

Un patient en soins sans consentement est hospitalisé à temps plein du 6 au 10 novembre. Il est en chambre d'isolement tous les jours, plusieurs heures de suite, du 6 au 10 compris.

Combien de journées de présence ? Combien de jours d'isolement ? Le logiciel signale une incohérence : faut-il corriger ?

<details>
<summary>Corrigé</summary>

- Présence : 10 − 6 = **4 journées** (présence à minuit).
- Isolement : 6, 7, 8, 9 et 10 = **5 jours calendaires**.
- **Pas d'erreur** : c'est l'exemple même du guide. Les deux unités de compte sont différentes.
- Chaque jour ne compte que si l'isolement a duré au moins **2 heures** en continu, avec dates et horaires au dossier.
- Le détail des mesures va aussi dans le **FICHCOMP** isolement et contention.

</details>

---

## Cas 9 : les points d'une patiente

Mme H., 29 ans, est suivie par un hôpital public (ex-DAF). Dans l'année :

- 40 jours à temps plein, dont une partie en soins pour **péril imminent** ;
- 20 **demi-journées** d'hôpital de jour ;
- au CMP et à domicile : 9 actes **E** ou **G**, dont **3 à domicile**, et 2 **démarches**.

**a.** Combien de points pour l'hospitalisation ? **b.** Quel palier et quelles majorations pour l'ambulatoire ? **c.** L'établissement a 40 000 points, le secteur 20 millions, l'enveloppe est de 1 milliard d'euros. Quelle dotation ? Et l'année suivante, si l'établissement **et** le secteur font 5 % de points en plus, à enveloppe égale ?

<details>
<summary>Corrigé</summary>

**a.** 40 × 1,000 + 2,804 + 20 × ½ × 0,712 = 40 + 2,804 + 7,12 = **49,924 points**.

**b.** 9 actes E, G, A : **palier 3** (7 à 12). Majorations :

- **hors lieux de soins** : 20 % du palier × 3/9, soit environ **6,7 %** du palier ;
- **coordination** : 2 actes D, au premier seuil (1 à 2) ;
- pas de majoration intensive : il faudrait au moins 15 actes en 3 semaines.

**c.** 1 milliard × 40 000 ÷ 20 000 000 = **2 millions d'euros**. L'année suivante : 42 000 ÷ 21 000 000 donne la **même part**, donc toujours **2 millions**, pour 5 % d'activité en plus.

**À retenir** : le diagnostic ne change rien au calcul. L'âge, la forme d'activité, le mode légal, les journées et les actes, si.

</details>

---

## Cas 10 : par quoi commencer ?

Un hôpital peut recevoir jusqu'à 100 000 € de dotation qualité du codage, soit **20 000 € par indicateur**. Ses résultats :

| Indicateur | Résultat | Seuils et part du gain |
|---|---|---|
| Chainage, patients hospitalisés | 97 % | 90 % : 100 % · 40 % : 50 % · en dessous : 0 |
| Chainage, ambulatoire seul | 55 % | 70 % : 100 % · 40 % : 50 % · 4 % : 30 % · en dessous : 0 |
| Diagnostic principal valide | 93 % | 95 % : 100 % · 80 % : 50 % · 50 % : 30 % · en dessous : 0 |
| Code postal valide | 96 % | 90 % : 100 % · en dessous : 0 |
| Venues RPS et FICHCOMP | 10 000 dans les RPS, 7 000 dans le FICHCOMP | 75 % : 100 % · 10 % : 50 % · en dessous : 0 |

Combien reçoit-il ? Que proposez-vous ?

<details>
<summary>Corrigé</summary>

- Concordance des venues : 1 − 3 000 ÷ 10 000 = **70 %**.
- Gain : 20 000 + 10 000 + 10 000 + 20 000 + 10 000 = **70 000 €**, avant le partage des sommes non distribuées.
- **D'abord le diagnostic principal** : il manque 2 points. Lister les patients dont **tous** les DP de l'année sont vides ou en F09, F69, F89, F99, puis interroger les équipes. Un seul DP valide dans l'année suffit.
- **Puis les venues** : 3 000 venues sans détail. Chercher une unité ou un mois non saisi.
- **Enfin le chainage ambulatoire**, le plus long : recueillir le numéro de sécurité sociale dès le premier rendez-vous au CMP, avec le bureau des entrées (VID-IPP).
- Ce qu'on ne fait **pas** : remplacer F99 par un code précis sans l'avis du médecin.

</details>

---

## Cas 11 : combien de personnes dépressives ?

*Cas destiné surtout aux internes de santé publique.* Une élue demande : « Combien de personnes sont suivies pour dépression dans le département ? » Un collègue additionne les patients avec un DP F32 ou F33 dans les RPS et dans les RAA des établissements du département.

Quelles critiques faites-vous, et que proposez-vous ?

<details>
<summary>Corrigé</summary>

- **Doubles comptes** : le même patient est souvent dans les RPS **et** les RAA, et parfois dans deux établissements. Il faut le **numéro anonyme**, dont la qualité est plus faible en ambulatoire.
- **Grands absents** : les patients suivis par leur **médecin généraliste** ou un psychiatre libéral, sans doute les plus nombreux, l'essentiel de l'ambulatoire des cliniques, et les séjours pour dépression **en MCO**.
- **Codes** : F32 et F33 oublient les dépressions du trouble bipolaire (**F31.3 à F31.5**) et les troubles de l'adaptation (**F43.2**). À inclure ou non, mais à **écrire**.
- **Position** : une dépression peut être en diagnostic associé.
- **Qualité** : 3 % des actes ambulatoires de 2025 n'ont pas de DP au plan national, et davantage dans certains établissements.
- **Lieu** : raisonner sur le lieu de **résidence**, pas sur l'établissement.
- **Réponse honnête** : « nombre de résidents **pris en charge par les établissements de psychiatrie** avec un diagnostic de dépression », en complétant avec les remboursements du SNDS et des enquêtes en population.

</details>

---

## Vérifier ses acquis

Répondre à voix haute, puis ouvrir.

<details>
<summary>1. Quels sont les quatre changements qui ouvrent une nouvelle séquence ?</summary>

Le mois civil, l'unité médicale, la forme d'activité, le mode légal de soins.

</details>

<details>
<summary>2. Quelle est la définition du DP dans un RPS ?</summary>

Le diagnostic ou motif qui a mobilisé l'essentiel de l'effort de soins pendant la séquence.

</details>

<details>
<summary>3. Quelle différence entre une démarche et un accompagnement ?</summary>

La démarche est faite **à la place** du patient, en son absence. L'accompagnement est fait **avec** lui.

</details>

<details>
<summary>4. Un patient à temps plein va voir sa psychologue au CMP du même établissement. Que recueille-t-on ?</summary>

Le séjour seulement : pas de RAA pendant un temps plein.

</details>

<details>
<summary>5. Pourquoi éviter F99 en diagnostic principal ?</summary>

Il n'apprend rien, et il ne compte pas comme un DP valide.

</details>

<details>
<summary>6. Un établissement gagne 3 % de points. Sa dotation file active augmente-t-elle ?</summary>

Pas forcément : cela dépend des points des autres et du montant de l'enveloppe nationale.

</details>

<details>
<summary>7. Dans un hôpital public, quel est le plus gros compartiment ?</summary>

La dotation populationnelle : 85 % de l'ensemble DotPop et DFA.

</details>

<details>
<summary>8. Un diagnostic plus grave augmente-t-il la recette ?</summary>

Non. Il n'y a ni GHM ni CMA. Le diagnostic compte pour la connaissance, et par sa présence et sa précision pour la qualité du codage.

</details>

➡️ Suite : [Références et glossaire](05-references.md)
