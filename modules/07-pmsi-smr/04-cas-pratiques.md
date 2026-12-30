# 4. Cas pratiques

Les corrigés sont repliés. Tous les dossiers sont fictifs. Les montants sont les tarifs publics **2026**, **hors coefficients**.

---

## Cas 1 : combien de RHS, combien de journées ?

Monsieur A. entre en SMR polyvalent le **jeudi 10 septembre 2026**. Il est muté en SMR du système nerveux, dans le même établissement, le **mardi 22**. Il rentre chez lui le **vendredi 2 octobre**. Il est resté en hospitalisation complète.

<details>
<summary>Corrigé</summary>

| Semaine | SMR polyvalent | SMR système nerveux |
|---|---|---|
| 7 au 13 septembre | 1 RHS (4 journées) | |
| 14 au 20 septembre | 1 RHS (7 journées) | |
| 21 au 27 septembre | 1 RHS (1 journée) | 1 RHS (6 journées) |
| 28 septembre au 4 octobre | | 1 RHS (4 journées) |

- **5 RHS** pour 4 semaines : la semaine de la mutation en compte deux.
- **1 seul séjour** : il n'a pas changé de type d'hospitalisation.
- **22 journées**. Le 22 septembre compte pour la seconde unité, où il dort. Le 2 octobre, jour de sortie, compte 0.
- Si Monsieur A. continuait en **hôpital de jour** le 5 octobre, ce serait un **nouveau séjour**.

</details>

---

## Cas 2 : permission, décès, jour de sortie

Complétez les journées de présence de la semaine (hospitalisation complète).

1. Madame E. part en permission samedi à 10 h et revient dimanche à 18 h. Elle est là les autres jours.
2. Monsieur F. décède jeudi à 15 h. Il était présent depuis des semaines.
3. Madame G. rentre chez elle vendredi à 11 h, après une séance de kinésithérapie à 9 h.

<details>
<summary>Corrigé</summary>

| | L | M | M | J | V | S | D | Total |
|---|---|---|---|---|---|---|---|---|
| 1. Mme E. | 1 | 1 | 1 | 1 | 1 | **0** | 1 | 6 |
| 2. M. F. | 1 | 1 | 1 | **1** | | | | 4 |
| 3. Mme G. | 1 | 1 | 1 | 1 | **0** | | | 4 |

- La règle est la présence **à minuit**. Mme E. n'a pas dormi là samedi.
- Le jour du **décès** compte 1, le jour de **sortie** compte 0.
- La séance de Mme G. **se code**, même si sa journée vaut 0.
- La permission de Mme E. dure moins de 48 heures : le séjour n'est pas interrompu.

</details>

---

## Cas 3 : choisir la MMP et l'AE

Donnez la MMP et l'AE de chaque semaine.

1. Rééducation après une prothèse de genou posée pour arthrose primaire du genou droit.
2. Rééducation d'une hémiplégie spastique, 2 mois après un infarctus cérébral embolique.
3. Appareillage après amputation de jambe, sur artériopathie avec gangrène.
4. Soins palliatifs d'un cancer du pancréas métastatique (primitif de la tête du pancréas).
5. La patiente a fini sa rééducation. Elle ne peut plus vivre seule à cause d'une maladie d'Alzheimer à début tardif, et attend seulement une place en EHPAD.

<details>
<summary>Corrigé</summary>

| | MMP | AE |
|---|---|---|
| 1 | **Z96.6**, implant articulaire | **M17.1**, gonarthrose primaire unilatérale (**obligatoire**) |
| 2 | **G81.1**, hémiplégie spastique | **I63.4** |
| 3 | **Z89.5**, absence acquise du membre inférieur au niveau du genou ou au-dessous | **I70.21** |
| 4 | **Z51.5**, soins palliatifs | **C25.0** |
| 5 | **Z75.1**, attente d'une place | **G30.1** |

- Dans les cas 1 et 3, le code Z décrit l'**état** sur lequel on travaille. L'AE dit **pourquoi**.
- En 5, Z75.1 convient parce que l'attente est la **seule** raison du séjour. S'il restait une rééducation active, l'état rééduqué resterait en MMP. L'AE est indispensable : Z75.1 seul n'oriente vers aucun groupe.
- Aucun code Z50.- : il est **interdit** en MMP.

</details>

---

## Cas 4 : une complication change-t-elle la MMP ?

Une patiente est en SMR après une prothèse de hanche posée pour fracture du col du fémur.

- **Semaine 1** : phlébite surale. Elle est traitée ; aucune rééducation n'est possible cette semaine-là.
- **Semaine 2** : la rééducation commence. Le traitement de la phlébite continue.

<details>
<summary>Corrigé</summary>

| | MMP | AE | DAS |
|---|---|---|---|
| Semaine 1 | **I80.2** | | |
| Semaine 2 | **Z96.6** | **S72.00** | **I80.2** |

- Semaine 1 : tout l'effort a porté sur la phlébite. Elle est la MMP.
- Semaine 2 : l'effort bascule vers la rééducation. La phlébite, toujours traitée, passe en DAS.
- Si la rééducation avait eu lieu **dès la semaine 1**, la phlébite n'aurait été qu'un DAS.
- **Effet sur le groupage** : si le séjour dure plusieurs semaines, Z96.6 + S72.00 reste majoritaire, donc GN 0831. Mais si elle sort **à la fin de la semaine 2**, il y a égalité : c'est le **premier** GN qui l'emporte, celui de la phlébite (0521).

Cet exemple est tiré du guide méthodologique SMR.

</details>

---

## Cas 5 : coter la dépendance

Voici les observations de la semaine pour Monsieur H.

- **Toilette** : il se lave seul au lavabo, où on l'a amené. **Habillage** : il met seul sa chemise ; l'aide-soignante lui enfile entièrement pantalon et chaussures.
- **Déplacements** : marche avec un déambulateur, un soignant à côté de lui sans le toucher. Mercredi, fatigué, il a été soutenu.
- **Repas** : mange seul.
- **Continence** : protections changées entièrement par l'équipe.
- **Comportement** : adapté. **Communication** : se fait comprendre si on l'aide à trouver ses mots, sans contact physique.

<details>
<summary>Corrigé</summary>

| Variable | Cote | Pourquoi |
|---|---|---|
| Habillage ou toilette | **4** | L'action la plus dépendante l'emporte : habillage du bas fait par un tiers |
| Déplacement | **3** | Le jour le plus dépendant : mercredi, avec contact |
| Alimentation | **1** | |
| Continence | **4** | Entièrement assurée par un tiers |
| Comportement | **1** | |
| Communication | **2** | Aide sans contact |

- Score **physique** : 4 + 3 + 1 + 4 = **12**. Score **cognitif** : 1 + 2 = **3**.
- Dans le GN 0831, 12 donne la lourdeur **B**. Une **moyenne** sur la semaine aurait donné moins, et aurait été fausse.

</details>

---

## Cas 6 : trouver le GME d'un AVC

Monsieur C., **62 ans**, hémiplégie spastique après infarctus cérébral embolique. Hospitalisation complète de **66 journées**, dont 48 du lundi au vendredi.

- Actes de réadaptation spécialisée : **2 880 points** au total.
- Dépendance maximale : physique **14**, cognitive **4**.
- DAS : dénutrition sévère (**E43**), infection urinaire (**N39.0**), épisode dépressif sévère (**F32.2**).

Pour le GN **0147**, les seuils sont de 600 points par séjour et 30 par jour. Une dépendance physique de 13 à 16 donne C jusqu'à 80 ans, et B à partir de 81 ans, en réadaptation spécialisée.

<details>
<summary>Corrigé</summary>

| Étage | Raisonnement | Résultat |
|---|---|---|
| GN | G81.1 et I63.4 | **0147** |
| Réadaptation | 2 880 ÷ 48 = **60** par jour ; 2 880 par séjour | **S** |
| Lourdeur | Physique 14, 62 ans | **C** |
| Sévérité | Aucun des trois DAS n'est une CMA en SMR | **1** |

- GME : **0147SC1**. Sa zone forfaitaire va de 64 à 70 jours : **16 441,25 €**.
- Le même patient à **85 ans** serait en **0147SB1**, dont la zone finit à 56 jours : 11 737,72 + 10 × 222,19 = **13 959,62 €**.
- Les trois DAS se codent quand même : ils ont été pris en charge.
- Une **escarre de stade 3** soignée aurait donné le niveau 2.

</details>

---

## Cas 7 : calculer un tarif, quatre durées

GME **0831SB1**. Zone forfaitaire de 22 à 42 jours, en trois paliers : 5 169,42 €, 6 416,71 €, 7 842,86 €. Zone basse : 5 169,42 €, supplément 234,97 €. Zone haute : supplément 183,49 €.

Calculez le tarif pour **18**, **30** et **50** journées, avec une sortie à domicile. Puis pour **5** journées avec **retour en MCO** par mutation (tarif journalier : 262,55 €).

<details>
<summary>Corrigé</summary>

| Durée | Zone | Calcul | Tarif |
|---|---|---|---|
| 18 | Basse | 5 169,42 − (22 − 18) × 234,97 | **4 229,54 €** |
| 30 | Forfaitaire, 2e semaine (29 à 35) | | **6 416,71 €** |
| 50 | Haute | 7 842,86 + (50 − 42) × 183,49 | **9 310,78 €** |
| 5, mutation | Moins de 8 jours | 5 × 262,55 | **1 312,75 €** |

Le mode de sortie change donc le tarif des séjours très courts : une **sortie** mal codée est une erreur de facturation.

</details>

---

## Cas 8 : un mois en hôpital de jour

Madame I. vient en hôpital de jour après une prothèse de genou pour arthrose (GN **0841**).

| Semaine | Venues | Points de réadaptation |
|---|---|---|
| 1 | 3 | 270 |
| 2 | 2 | 260 |
| 3 | 0 (vacances) | |
| 4 | 2 | 100 |

Combien de RHS ? Quel tarif ? Seuils : 60 et 120 points par jour. Tarifs : K 105,79 €, J 132,63 €, I 141,99 €.

<details>
<summary>Corrigé</summary>

| Semaine | Points par jour | GME | Tarif |
|---|---|---|---|
| 1 | 90 | **0841JA0** | 3 × 132,63 = 397,89 € |
| 2 | 130 | **0841IA0** | 2 × 141,99 = 283,98 € |
| 3 | | Pas de RHS | |
| 4 | 50 | **0841KA0** | 2 × 105,79 = 211,58 € |

- **3 RHS**, **un seul séjour** : l'absence d'une semaine ne l'interrompt pas.
- Total : **893,45 €**.
- Chaque semaine est groupée **seule**. Le « A0 » final est toujours le même : en temps partiel, ni lourdeur ni sévérité.
- Pour la semaine 4, vérifier avec l'équipe : prise en charge allégée, ou **actes non saisis** ?

</details>

---

## Cas 9 : le patient part quelques jours

Un patient est en SMR, en hospitalisation complète. Que faites-vous dans chaque situation ?

1. Il passe une journée dans un **autre établissement de SMR** pour un examen que vous ne faites pas.
2. Il va trois fois par semaine en **dialyse**, au centre MCO voisin, et revient le soir.
3. Il est hospitalisé en MCO pour pneumopathie du **5 au 8 mai**, puis revient chez vous pour finir la même rééducation.

<details>
<summary>Corrigé</summary>

1. **Prestation interétablissement.** Le séjour est suspendu, pas clos. Vous codez l'**acte** dans votre RHS et **Z75.80** en DAS. L'autre établissement vous facture ; son RHS porte les modes d'entrée et de sortie « 0 ».
2. **Prestation inter-activités.** Le centre MCO facture directement l'Assurance maladie. La séance **ne figure pas** dans votre RHS. L'**insuffisance rénale chronique**, elle, se code en DAS : elle pèse sur votre prise en charge.
3. L'absence dépasse 2 journées : **sortie**, puis **nouveau séjour**. L'interruption ne dépasse pas 5 jours et le projet est le même : **poursuite du même projet thérapeutique = 1**, si le médecin le confirme.

</details>

---

## Cas 10 : le passage à 2027

Vous préparez l'année 2027. Répondez à trois collègues.

1. « Le logiciel des kinésithérapeutes ne sera prêt pour le CSAR qu'en mars. C'est grave ? »
2. « Un acte CSARR du 1er juillet 2027, ça passe ? »
3. « La semaine du 28 décembre 2026 au 3 janvier 2027, je la mets dans l'envoi de décembre ou de janvier ? »

<details>
<summary>Corrigé</summary>

1. **Non, pas dans l'immédiat.** Le CSAR est la référence au 1er janvier, mais le CSARR reste accepté pour les actes réalisés **jusqu'au 27 juin 2027**. Il faut quand même un calendrier et une formation des équipes.
2. **Non.** Après le 27 juin 2027, un code CSARR met le séjour en erreur (**CM 90**), et il n'est pas payé.
3. **Dans les deux.** Sinon, le séjour complet est en erreur, et les journées d'hôpital de jour sont perdues.

</details>

---

## Cas 11 : une question de santé publique

Un interne extrait les données SMR d'une région pour l'année 2026. Il écrit : « La région a accueilli **9 000 patients**. Pour 3 000 d'entre eux, le motif principal est la *présence d'implants articulaires* (Z96.6). La rééducation après AVC est **insuffisante** : elle ne représente que 6 % des séjours. »

Son fichier contient 9 000 lignes, **une par RHA**. Que lui répondez-vous ?

<details>
<summary>Corrigé</summary>

- **9 000 RHA ne sont ni 9 000 séjours, ni 9 000 patients.** Il faut regrouper par numéro de séjour, puis par numéro de chainage anonyme.
- **Z96.6 n'est pas une maladie.** Il faut lire l'**AE** : fracture ou arthrose, ce ne sont ni les mêmes patients, ni les mêmes besoins.
- **6 % de quoi ?** Une part de séjours ne mesure pas l'accès à la rééducation. Il faut un **dénominateur** : les personnes hospitalisées pour AVC en MCO. Le chainage permet de voir combien passent ensuite en SMR, et en combien de temps.
- **Avant de comparer deux régions**, tenir compte de l'âge, du lieu de résidence (et non du lieu de soins), et de l'offre en hôpital de jour ou à domicile.
- **S'il poursuit en 2027**, prévenir de la rupture CSARR et CSAR pour toute analyse des actes.

</details>

---

## Vérifier ses acquis

<details>
<summary>1. Quelle est la période décrite par un RHS ?</summary>

Une semaine calendaire, du lundi au dimanche, dans une unité médicale.

</details>

<details>
<summary>2. La MMP peut-elle changer en cours de séjour ?</summary>

Oui. Elle se détermine chaque semaine, selon ce qui a mobilisé l'essentiel de l'effort de soins.

</details>

<details>
<summary>3. Quand remplit-on l'AE ?</summary>

Quand la cause de la MMP est différente de la MMP. Elle est obligatoire si la MMP est Z96.6.

</details>

<details>
<summary>4. Que signifient le « T » et le « C » de 0831TC1 ?</summary>

« T » : réadaptation globale importante. « C » : lourdeur la plus élevée, ici une dépendance physique de 13 à 16.

</details>

<details>
<summary>5. Une dénutrition sévère (E43) donne-t-elle le niveau 2 en SMR ?</summary>

Non : elle ne fait pas partie des CMA du SMR. On la code quand même si elle est prise en charge.

</details>

<details>
<summary>6. Un patient est habillé entièrement parce qu'il refuse de le faire. Quelle cote ?</summary>

4. On cote ce qu'il fait réellement, pas ce dont il serait capable.

</details>

<details>
<summary>7. Un même score de réadaptation sur un séjour deux fois plus long donne-t-il le même groupe ?</summary>

Pas forcément : le score par jour est divisé par deux et peut passer sous le seuil.

</details>

<details>
<summary>8. Les tarifs financent-ils tout le SMR ?</summary>

Non, environ la moitié. S'y ajoutent les dotations populationnelle et pédiatrique, les plateaux spécialisés, les missions, la qualité et les molécules onéreuses.

</details>

➡️ Suite : [Références et glossaire](05-references.md)
