# 4. Cas pratiques

Les cas sont fictifs. Pour chacun : quels sont le DP, le DR, les DAS et les actes ? Quelles CMA comptent ? Les corrigés suivent les règles du [chapitre 2](02-codage-pmsi.md).

---

## Cas 1 : une anémie qui cache autre chose

Homme de 66 ans, adressé pour fatigue et essoufflement. Hémoglobine à 6,9 g/dL, ferritine effondrée. Deux culots globulaires (moins d'une demi-masse sanguine). La coloscopie totale montre une tumeur du côlon ascendant. L'analyse conclut à un adénocarcinome infiltrant. Le scanner trouve trois « lésions secondaires hépatiques », confirmées par l'IRM. Le médecin écrit « anémie ferriprive par saignement chronique, cancer du côlon droit métastatique ». Séjour de 5 nuits.

<details>
<summary>Corrigé</summary>

- **DP** : **C18.2**. L'anémie a révélé le cancer : règle D1.
- **DAS** : **D50.0** (carence en fer par perte de sang chronique), **C78.7**.
- **DR** : aucun.
- **Actes** : **HHQE002** (coloscopie totale), **FELF011** (transfusion).

**Sévérité** : C78.7 est de niveau 2, mais il est **exclu** par le DP. C'est D50.0, de niveau 2, qui compte : racine **06M05**, GHM **06M052**.

> Sans cancer découvert, le DP aurait été l'anémie. Voir le [module 05](../05-anemies/README.md).

</details>

---

## Cas 2 : le « bilan » du cancer du sein

Femme de 58 ans. Un cancer du sein gauche (quadrant supéroexterne) a été diagnostiqué par biopsie en consultation. Elle est hospitalisée 2 nuits pour le bilan d'extension : scanner, scintigraphie osseuse, IRM. On trouve une métastase du fémur. Aucun traitement n'est commencé.

<details>
<summary>Corrigé</summary>

- **DP** : **C50.4**, le primitif. C'est le **bilan initial** d'extension : règle D9.
- **DAS** : **C79.5**. **DR** : aucun.
- GHM **09M101**. C79.5 est exclu par C50.4, et 2 nuits ne permettraient de toute façon aucun niveau supérieur.

**Les deux erreurs à éviter** :

- **C79.5 en DP** : ce serait juste pour une métastase découverte plus tard, pendant la surveillance (cas 6) ;
- **Z08.-** : il ne s'agit pas d'une surveillance, le traitement n'a pas commencé.

</details>

---

## Cas 3 : l'opération, puis la reprise

Femme de 49 ans, carcinome infiltrant du quadrant supéroexterne du sein droit.

**Séjour A** : tumorectomie et ganglion sentinelle. Résultat : « pT1c **N1**, marge en contact avec la tumeur ».

**Séjour B**, trois semaines plus tard : mastectomie partielle de reprise avec curage axillaire. Résultat : « absence de tumeur résiduelle, 0 ganglion envahi sur 11 ».

<details>
<summary>Corrigé</summary>

**Séjour A**

- **DP** : **C50.4**. **DAS** : **C77.3**, car « N1 » signale un ganglion envahi.
- **Actes** : **QEFA004** et **FCFA021** (ganglion sentinelle).

**Séjour B**

- **DP** : **C50.4** encore, même si la pièce ne contient plus de tumeur : règle T14.
- **Acte** : **QEFA008** (mastectomie partielle avec curage axillaire).

Les deux séjours vont dans une racine de chirurgie pour tumeur maligne du sein (**09C20**). C77.3 ne change pas le niveau : il est exclu par C50.4. On le code pour la vérité du dossier.

> Si les résultats arrivent après la sortie, on complète le résumé. Coder avant l'anatomopathologie, c'est risquer d'oublier C77.3.

</details>

---

## Cas 4 : une cure en hospitalisation

Homme de 71 ans, cancer du sigmoïde avec métastases hépatiques. Hospitalisé 5 nuits pour sa troisième cure de FOLFIRI, car il est très fatigué. Il pèse 58 kg pour 1,75 m (IMC 18,9) et a perdu 9 kg en six mois. La diététicienne écrit « dénutrition sévère » et met en place des compléments. Une anémie liée au cancer est surveillée.

<details>
<summary>Corrigé</summary>

- **DP** : **Z51.1**. **DR** : **C18.7**.
- **DAS** : **C78.7**, **E43**, **D63.0**.
- **Pas d'acte** CCAM pour la perfusion.

**Pourquoi E43 ?** Après 70 ans, un IMC **inférieur à 20** suffit à classer la dénutrition en sévère. Le critère étiologique est la pathologie maligne évolutive. La perte de poids (9 kg sur 67, soit 13 %) serait seulement « modérée », mais **un seul** critère sévère suffit.

**Sévérité**, avec Z51.1 en DP :

| DAS | Niveau | Compte ? |
|---|---|---|
| C78.7 | 2 | Non, exclu |
| D63.0 | 2 | Non, exclu |
| **E43** | 3 | **Oui** |

5 nuits permettent le niveau 3 : **17M063**, soit **5 501,05 €** contre 2 645,16 € en niveau 1.

> Une dénutrition **modérée** (E44.0) est aussi de niveau 3, mais elle est **exclue** par Z51.1. La précision du dossier est donc décisive.

</details>

---

## Cas 5 : la fièvre après la chimiothérapie

Femme de 52 ans, traitée pour un cancer du sein (quadrant supéroexterne). Dix jours après une cure de doxorubicine (une anthracycline), elle a 39,2 °C. Polynucléaires neutrophiles à 180/mm³, hémoglobine et plaquettes normales. Hémocultures, radiographie et analyse d'urines négatives. Mucite buccale douloureuse. Antibiotiques par voie veineuse et G-CSF. Sortie après 5 nuits. Le médecin conclut : « neutropénie fébrile sans foyer, mucite, après chimiothérapie ».

<details>
<summary>Corrigé</summary>

- **DP** : **D70**. C'est une complication du traitement (règle D7) et aucun foyer n'est retrouvé.
- **DAS** : **K12.3** (mucite), **C50.4**, **Y43.3** (médicament en cause).
- **Pas Z51.1** : aucune chimiothérapie n'a été donnée pendant ce séjour.
- **Pas D61.1** : une seule lignée est touchée.

**Sévérité** : K12.3, de niveau 2, compte. GHM **16M092**, soit **4 238,82 €**.

> **Et si la radiographie avait montré une pneumopathie ?** Hors soins critiques, DP **J18.9** (ou le germe), avec **D70** en DAS.

</details>

---

## Cas 6 : trois visites de surveillance

Une femme a été traitée pour un cancer du sein (quadrant supéroexterne) par chirurgie, chimiothérapie et radiothérapie. Il n'y avait pas de métastase. Elle est hospitalisée pour un bilan de surveillance. Que coder dans chaque version ?

- **A.** Le bilan est normal. L'oncologue écrit « cancer du sein, hormonothérapie en cours ».
- **B.** Le bilan est normal. L'oncologue écrit « antécédent de cancer du sein, en rémission complète ».
- **C.** La scintigraphie découvre une métastase vertébrale.
- **D.** La patiente était en rémission complète, traitement terminé. Une tumeur est réapparue dans la cicatrice du même sein.

<details>
<summary>Corrigé</summary>

| Version | DP | DR | DAS | Règle |
|---|---|---|---|---|
| **A** | **Z08.7** | **C50.4** | | S1 |
| **B** | **Z08.7** | **Z85.3** | | S1 |
| **C** | **C79.5** | | **C50.4** ou **Z85.3**, selon l'avis du médecin | SD1 |
| **D** | **C50.4** | | | SD2 |

**Z08.7**, car les traitements étaient **combinés**. Entre A et B, le TIM ne choisit pas : il suit ce que le médecin a écrit. Le nombre d'années écoulées n'entre pas en compte.

Une hospitalisation de surveillance doit rester **justifiée** : un bilan qui relève d'examens externes ne donne pas lieu à un séjour.

</details>

---

## Cas 7 : une paralysie qui s'installe

Homme de 74 ans, cancer de la prostate connu, sous hormonothérapie, sans métastase jusqu'ici. Ses jambes faiblissent depuis trois jours. L'IRM montre une métastase de la vertèbre T8 qui comprime la moelle épinière. Corticoïdes, avis du neurochirurgien, qui n'opère pas. Transfert en radiothérapie après 6 nuits.

<details>
<summary>Corrigé</summary>

- **DP** : **C79.5**. Un trouble neurologique chez un patient suivi pour un cancer fait découvrir une métastase : règle D7.
- **DAS** : **G95.2** (compression médullaire), **C61**.
- **Pas C61 en DP** : le primitif n'est ni découvert, ni en bilan initial, ni opéré, ni en récidive.

**Sévérité** : G95.2 est de niveau 3 et n'est pas exclu par C79.5. Racine **08M25**, GHM **08M253**.

> La même métastase dans l'espace épidural, sans atteinte de l'os, se coderait **C79.4**.

</details>

---

## Cas 8 : radiothérapie, deux patients, deux règles

Deux patientes opérées d'un cancer du sein (quadrant supéroexterne) reçoivent une radiothérapie externe **en ambulatoire** du sein et des ganglions.

- **Mme A** : scanner de préparation le **14 décembre 2026**, séances du 4 au 22 janvier 2027.
- **Mme B** : scanner de préparation le **11 janvier 2027**, séances du 25 janvier au 12 février 2027.

<details>
<summary>Corrigé</summary>

**Mme A : règles de 2026 jusqu'au bout**, car la préparation date de 2026.

- Préparation : DP **Z51.00**, DR **C50.4**.
- Séances : DP **Z51.01**, DR **C50.4**, avec les actes.

**Mme B : règles de 2027.**

- **Un seul RSS** pour tout l'épisode : DP **Z51.02**, DR **C50.4**.
- Le sein et ses ganglions forment **un** motif, donc **un** épisode.
- Variable « contexte postopératoire » : **oui**.

> La date des **séances** ne compte pas : les deux patientes sont irradiées en 2027.

</details>

---

## Cas 9 : la cure annulée

Homme de 63 ans, cancer du lobe supérieur du poumon droit, attendu en hôpital de jour pour sa chimiothérapie.

- **A.** La prise de sang montre des globules blancs trop bas. Il rentre chez lui, la cure est décalée d'une semaine.
- **B.** Il a de la fièvre et tousse. La radiographie montre une pneumopathie. Il est hospitalisé 5 nuits sous antibiotiques.

<details>
<summary>Corrigé</summary>

- **A** : **pas de RUM**. Une prise de sang ne suffit pas à faire un séjour.
- **B** : DP **J18.9** (ou le germe), DAS **C34.1** et **Z53.0**.

Dans les deux cas, **pas de Z51.1** : la chimiothérapie n'a pas été donnée.

> Dans la version B, si ce patient avait une métastase au foie, **C78.7** compterait comme CMA de niveau 2 : J18.9 ne l'exclut pas. C34.1 n'est jamais une CMA.

</details>

---

## Cas 10 : les derniers jours

Femme de 69 ans, cancer de la tête du pancréas avec métastases hépatiques et carcinose péritonéale. La RCP a arrêté la chimiothérapie. Elle est admise dans un **lit identifié** de soins palliatifs pour douleurs et vomissements. Morphine, soutien de la famille, évaluation quotidienne par l'équipe. Une détresse respiratoire conduit à une sédation proportionnée par midazolam, tracée au dossier. Décès après 9 nuits.

<details>
<summary>Corrigé</summary>

- **DP** : **Z51.5**. **DR** : **C25.0**.
- **DAS** : **C78.7**, **C78.6**, **Z51.86** (sédation proportionnée).
- GHM **23Z02Z**, sans niveau de sévérité. Vérifier que le **type d'autorisation** « lit identifié » est saisi : il change le tarif.

**Pas Z51.85** : ce code vise la sédation profonde et continue maintenue jusqu'au décès, avec sa procédure légale.

> C'est la **prise en charge** qui justifie Z51.5. Le même décès après une réanimation active pour embolie pulmonaire aurait eu **I26.-** en DP.

</details>

---

## Quiz express

1. Quel est le DP d'une séance d'immunothérapie par perfusion pour un cancer du poumon ?
2. Le bilan d'extension initial découvre une métastase cérébrale. Quel DP ?
3. Un cancer du côlon a été opéré il y a six ans. Est-ce automatiquement un antécédent ?
4. « Carcinome intracanalaire du sein, sans infiltration » : C50 ou D05.1 ?
5. Chimiothérapie arrêtée, puis séjour de soins de confort. Quel DP, quel DR ?
6. Avec Z51.1 en DP, laquelle compte : E43 ou E44.0 ?
7. Le bilan montre que la tumeur connue a grossi et le traitement est changé. Quel DP ?
8. Pose d'une chambre implantable lors d'un séjour dédié : quel DP ?
9. Neutropénie et anémie, plaquettes normales : D61.1 ?
10. Épisode de radiothérapie ambulatoire préparé en février 2027 : quel DP ?

<details>
<summary>Réponses</summary>

1. **Z51.1**, avec le cancer en DR.
2. Le **cancer primitif** (règle D9). C79.3 est en DAS.
3. **Non**. Seul le médecin qui soigne le patient décide.
4. **D05.1** : c'est un carcinome *in situ*.
5. **Z51.5**, avec le **cancer** en DR.
6. **E43**. E44.0 est exclue.
7. **Z08.-** : ce n'est ni une métastase nouvelle, ni une récidive.
8. **Z45.2**.
9. **Non** : il faut les **trois** lignées. On code D70 et l'anémie.
10. **Z51.02**.

</details>

➡️ Suite : [Références et glossaire](05-references.md)
