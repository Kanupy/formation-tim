# 4. Cas pratiques

Les corrigés sont repliés. Tous les dossiers sont fictifs. Les montants sont les tarifs publics **2026**, **hors coefficients**. Garder sous la main la [grille de l'IGS II](01-unites-et-igs.md#15-ligs-ii-mesurer-la-gravite).

---

## Cas 1 : calculer un IGS II

Femme de **76 ans**, admise en réanimation pour pneumonie. Sur les 24 premières heures :

- fréquence cardiaque de 88 à 128/min ; pression systolique de 84 à 135 mmHg ; température maximale 39,4 °C ;
- Glasgow le plus bas : 13, sans sédation ;
- VNI, PaO₂/FiO₂ le plus bas : 160 ; diurèse : 0,8 L ;
- urée 14 mmol/L ; leucocytes 22 G/L ; potassium 4,2 ; sodium 133 ; bicarbonates 18 ;
- pas d'ictère, pas de cancer ; pas d'intervention.

Calculer l'IGS II, puis l'IGS II hors âge.

<details>
<summary>Corrigé</summary>

| Ligne | Points | Ligne | Points |
|---|---|---|---|
| Fréquence 128 | 4 | Leucocytes 22 | 3 |
| Pression 84 | 5 | Potassium, sodium | 0 |
| Température 39,4 | 3 | Bicarbonates 18 | 3 |
| Glasgow 13 | 5 | Bilirubine | 0 |
| PaO₂/FiO₂ 160 sous VNI | 9 | Maladie chronique | 0 |
| Diurèse 0,8 L | 4 | Âge 76 | **16** |
| Urée 14 | 6 | Admission médicale | 6 |

- **IGS II : 64. Hors âge : 48.**
- Pour la fréquence et la pression, on ne prend ni la moyenne ni la valeur d'entrée, mais celle qui donne **le plus de points**.
- Sous oxygène simple, sans VNI ni CPAP, la ligne PaO₂/FiO₂ vaudrait 0 et l'IGS II serait de 55.

</details>

---

## Cas 2 : REA ou STF ?

Homme de 66 ans, **4 nuits** en réanimation pour pneumonie, sorti vivant de l'unité. IGS II : **38**. Actes codés : voie veineuse centrale (EPLF002), cathéter artériel (ENLF001), oxygène avec surveillance (GLLD017 × 4).

- **a.** Quel supplément, pour quel montant ?
- **b.** En relisant la feuille de surveillance, vous trouvez de la noradrénaline le premier jour, de 14 h à 23 h, non codée. Que se passe-t-il ?

<details>
<summary>Corrigé</summary>

- **a. STF × 4 = 2 012,16 €.** L'IGS II dépasse 15, mais aucun des actes codés n'est un acte marqueur.
- **b.** On ajoute **EQLF003 × 1**. Les deux conditions sont remplies : **REA × 4 = 4 138,72 €**, soit **+ 2 126,56 €**. Un seul jour d'amine suffit pour tout le passage.
- La noradrénaline explique aussi quelque chose : le patient était-il **en choc** ? Question à poser au médecin.
- Ce n'est pas de l'optimisation abusive : l'acte a eu lieu et il est tracé.

</details>

---

## Cas 3 : trois jours civils

Femme de 52 ans, IGS II **31**. Elle est intubée en réanimation le **lundi à 22 h** et extubée le **mercredi à 9 h**. PEP 5, FiO₂ 40 % pendant toute la durée. Aucune amine, aucune autre suppléance. Elle quitte l'unité le jeudi.

<details>
<summary>Corrigé</summary>

- PEP ≤ 6 et FiO₂ ≤ 60 % : **GLLD015**.
- « Par 24 heures » = par **jour civil** : lundi, mardi, mercredi, donc **GLLD015 × 3**.
- Trois réalisations de la liste 2 et IGS II d'au moins 15 : **REA × 3** (nuits de lundi, mardi, mercredi).
- Codée « deux fois, parce que 35 heures », la ventilation ne donnerait que des **STF**.
- Extubée le **mardi** à 23 h : 2 actes, donc STF.
- Si la PEP avait été montée à 8 le mardi : **GLLD008** ce jour-là, acte de la liste 1. Un seul aurait suffi.

</details>

---

## Cas 4 : quatre patients en USIP

L'unité est typée **24C**. Aucun ne vient de réanimation. Qui ouvre droit au STF ?

| | Patient | Motif | IGS II |
|---|---|---|---|
| **A** | 82 ans | Pancréatite biliaire (K85.1) | 24 |
| **B** | 58 ans | Embolie pulmonaire, cœur pulmonaire aigu à l'échographie (I26.0) | 17 |
| **C** | 66 ans | Suites de duodénopancréatectomie céphalique (HNFA007) | 14 |
| **D** | 45 ans | Pneumonie à pneumocoque (J13) | 23 |

<details>
<summary>Corrigé</summary>

- **A : non.** 24 − 18 = **6** hors âge. K85.1 est bien dans la liste 1, mais il faut au moins 7.
- **B : oui.** 17 − 7 = **10**, et **I26.0** est dans la liste 1. Codée **I26.9**, la réponse serait non.
- **C : oui.** 14 − 12 = 2, mais **HNFA007** est dans la **liste 2** : l'acte suffit.
- **D : oui.** 23 − 7 = **16** : au moins 15 hors âge, le diagnostic n'a plus d'importance. J13 n'est d'ailleurs pas dans la liste.
- En **réanimation**, A aurait passé le seuil d'IGS II, puisque l'âge y compte.

</details>

---

## Cas 5 : un parcours complet

Homme de 58 ans, pneumonie à pneumocoque compliquée d'un **SDRA** écrit par le réanimateur.

- **Réanimation (01A)**, 5 nuits : IGS II 41, intubé, PEP 10, FiO₂ 70 %.
- **USIP (24C)**, 3 nuits : IGS II 13, oxygène.
- **Pneumologie**, 4 nuits, puis domicile.

DP **J13** dans les trois RUM. DAS en réanimation : **J80**. Racine **04M05**. Donner le GHM et la valorisation.

<details>
<summary>Corrigé</summary>

- **GHM** : J80 est une CMA de niveau **4**, non exclue par J13. Durée totale de 12 nuits : **04M054, 7 979,51 €**. La borne haute (39) n'est pas atteinte.
- **Réanimation** : IGS II ≥ 15 et **GLLD008** (PEP > 6) : **REA × 5 = 5 173,40 €**.
- **USIP** : hors âge, 13 − 7 = 6. Cela ne suffit pas. Mais il vient **directement** d'une réanimation facturée en REA : **STF × 3 = 1 509,12 €**.
- **Total : 14 662,03 €.**
- On ne code pas J96.0- avec J80 : le SDRA l'exclut.
- **Effet domino** : si la ventilation avait été oubliée, la réanimation passait en STF. L'USIP perdait alors sa condition de transfert et, avec 6 points hors âge, **tout** supplément. Total : 7 979,51 + 5 × 503,04 = 10 494,71 €, soit **4 167,32 € de moins**.

</details>

---

## Cas 6 : compter les journées

Combien de suppléments ? On suppose que les conditions sont remplies.

- **a.** Entrée en réanimation le 3 mars, sortie vers la chirurgie le 8.
- **b.** Entrée le 3 mars, **décès** en réanimation le 8.
- **c.** Entrée en réanimation le 3, mutation en USIP le 6, retour à domicile le 8.
- **d.** Entrée en réanimation à 10 h, décès à 18 h le même jour.

<details>
<summary>Corrigé</summary>

- **a. 5 REA** (3, 4, 5, 6, 7). Le jour de sortie de l'unité n'est pas facturé.
- **b. 6 REA** : en cas de décès, le dernier jour compte.
- **c. 3 REA** (3, 4, 5) et **2 STF** (6, 7). Le 6 revient à l'USIP.
- **d. 1 REA.**

</details>

---

## Cas 7 : intoxication médicamenteuse

Homme de 34 ans, tentative de suicide aux **benzodiazépines**. Glasgow à 5 à l'arrivée. Intubé aux urgences **pour protéger ses voies aériennes**, puis réanimation. Ventilé sur **deux** jours civils, PEP 5, FiO₂ 30 %. Une **pneumopathie d'inhalation** est diagnostiquée et traitée. IGS II : 32. Sortie de réanimation après 2 nuits vers la médecine, avec avis psychiatrique.

Coder le RUM de réanimation et donner le supplément.

<details>
<summary>Corrigé</summary>

- **DP : T42.4** intoxication par benzodiazépines. En cas de tentative de suicide, le DP est dans le chapitre XIX de la CIM-10.
- **DAS** : **R40.28** coma ; **J69.0** pneumopathie d'inhalation ; **X61.-** auto-intoxication par psychotropes.
- **Pas de J96.0-** d'office : il a été intubé pour le coma. Si le médecin a écrit une insuffisance respiratoire aiguë après l'inhalation, on l'ajoute.
- **Pas de Z99.1.**
- **Actes** : intubation (GELD004 ou GELD002 selon le lieu), **GLLD015 × 2**.
- **Supplément : STF × 2 = 1 006,08 €.** Deux GLLD015 ne suffisent pas, et l'intubation n'est pas un acte marqueur.
- **CMA** : avec ce DP, ni R40.28 (niveau 3) ni J69.0 (niveau 4) n'ont d'effet. On les code quand même.

</details>

---

## Cas 8 : le réveil tardif

Femme de 63 ans, **hépatectomie droite** programmée par laparotomie (HLFA017) pour métastases hépatiques. Elle reste intubée 6 heures en USIP, le temps du réchauffement et du réveil. Puis surveillance simple. IGS II : 27. Le compte rendu d'USIP indique « insuffisance respiratoire post-opératoire, extubation à H6 ».

- **a.** J96.0- ou autre chose ?
- **b.** Quel supplément ?
- **c.** Que vérifier dans l'IGS II ?

<details>
<summary>Corrigé</summary>

- **a. J95.2** (chirurgie non thoracique), niveau 2. L'ATIH écarte J96.0 pour la ventilation du post-opératoire immédiat (AGORA n° 61357). Encore faut-il une dépendance réelle : une extubation simplement **prévue** quelques heures plus tard mérite une question au médecin.
- **b. STF** : HLFA017 est dans la **liste 2** de l'annexe 8. L'IGS II n'a pas à être discuté.
- **c.** Le **Glasgow** : sous anesthésie, on prend celui d'avant. L'**âge** : 12 points. Le **cancer métastatique** : 9 points. La **chirurgie programmée** : 0 point.

</details>

---

## Cas 9 : l'unité change de nom

Un hôpital sans réanimation a une surveillance continue typée **03A**. Son autorisation d'USIP dérogatoire prend effet le **1er juin 2026**. En septembre, le contrôle de gestion s'étonne : l'unité ne produit que des **SRC**.

<details>
<summary>Corrigé</summary>

- Le **fichier des unités médicales** n'a pas été mis à jour. À partir du 1er juin 2026 : **24D** (USIP **dérogatoire**, car il n'y a pas de réanimation sur le site). Ni 24C, ni 02D.
- On **conserve 03A** dans le fichier pour les séjours de janvier à mai.
- Chaque journée éligible vaut 503,04 € au lieu de 399,94 € : **+ 103,10 €**.
- Les conditions sont les mêmes avant et après. Les RUM sont corrects : l'erreur est **uniquement** dans le fichier de structure.
- À vérifier avec le bureau des entrées et l'ARS : la **date exacte** de notification.

</details>

---

## Cas 10 : trois semaines de réanimation

Homme de 61 ans, 24 jours de réanimation après une péritonite. Le compte rendu note : « tétraparésie flasque au réveil ; électromyogramme : **neuromyopathie de réanimation** ; kinésithérapie quotidienne ».

<details>
<summary>Corrigé</summary>

- Cinq codes, selon l'AGORA (n° 171654 et 239210) :
    1. **G62.8** neuropathie périphérique ;
    2. **G72.8** myopathie ;
    3. le **trouble moteur** : ici une tétraparésie flasque, **G82.31** (incomplète) ;
    4. **Y95** facteurs nosocomiaux ;
    5. **T81.8** autres complications d'un acte.
- C'est une complication apparue **pendant** le séjour : jamais le DP de ce RUM.
- Après un séjour aussi long, chercher aussi : **dénutrition**, **escarre** avec son stade, **delirium** (F05.0), **pneumonie sous ventilation**, anémie.

</details>

---

## Cas 11 : le contrôle

Séjour de **6 nuits** en réanimation après une chirurgie digestive programmée, chez un patient de 38 ans. IGS II codé : **34**. Un jour de noradrénaline à la sortie du bloc, bien tracé. Le contrôleur lit la feuille des 24 premières heures : Glasgow 3 **sous sédation**, 15 avant l'intervention. Il retire 26 points.

<details>
<summary>Corrigé</summary>

- Le contrôleur a raison : le Glasgow se cote **avant** la sédation. IGS II corrigé : 34 − 26 = **8**.
- L'acte marqueur est bon, mais l'IGS II est inférieur à 15 : **STF** et non REA.
- **Indu : 6 × (1 034,68 − 503,04) = 3 189,84 €.**
- **En prévention** : ajouter à la fiche d'IGS II une ligne « Glasgow avant sédation », et recalculer un échantillon de scores chaque mois. Un logiciel qui importe le Glasgow du moniteur refera la même erreur à chaque patient.

</details>

---

## Vérifier ses acquis

Répondre à voix haute, puis ouvrir.

<details>
<summary>1. Quelles sont les deux conditions du supplément REA chez l'adulte ?</summary>

Un IGS II d'au moins 15, et un acte de la liste 1 ou trois réalisations de GLLD015.

</details>

<details>
<summary>2. Un patient en réanimation ne les remplit pas. Que facture-t-on ?</summary>

Des STF.

</details>

<details>
<summary>3. L'intubation est-elle un acte marqueur ?</summary>

Non. C'est la ventilation qui compte, selon ses réglages.

</details>

<details>
<summary>4. Dans quelles unités retire-t-on les points de l'âge ?</summary>

En USIP et en surveillance continue. Pas en réanimation.

</details>

<details>
<summary>5. Où est enregistré le type d'autorisation de l'unité ?</summary>

Dans le fichier d'information des unités médicales, pas dans le RUM.

</details>

<details>
<summary>6. Quelle différence entre 24C et 24D ?</summary>

24C : USIP avec une réanimation sur le site. 24D : USIP dérogatoire, sans réanimation sur le site.

</details>

<details>
<summary>7. Quel Glasgow retient-on chez un patient sédaté ?</summary>

Celui d'avant la sédation.

</details>

<details>
<summary>8. Faut-il une condition de gravité pour le STF en USIC ?</summary>

Non. Les soins intensifs de spécialité y ont droit chaque jour.

</details>

➡️ Suite : [Références et glossaire](05-references.md)
