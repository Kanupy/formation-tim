# 4. Cas pratiques

Pour chaque cas : proposer **DP, DR, DAS**, les **actes** principaux et, quand c'est demandé, la **racine de GHM** attendue. Les corrigés sont repliés. Tous les dossiers sont fictifs.

---

## Cas 1 : une découverte brutale

Homme de 19 ans, sans antécédent. Depuis trois semaines, soif intense, perte de 7 kg. Admis pour vomissements et respiration ample, **conscient**. Glycémie 4,8 g/L, cétonémie 6 mmol/L, pH 7,18, bicarbonates 9 mmol/L. Insuline IV, remplissage pour une hypovolémie, potassium. Anticorps anti-GAD positifs. Conclusion : « **acidocétose inaugurale d'un diabète de type 1**, hypovolémie ». Sortie à J6 sous insuline.

<details>
<summary>Corrigé</summary>

- **DP : E10.1** diabète sucré de type 1, avec acidocétose.
- **DAS : E86** hypovolémie, écrite et traitée.
- **Pas de E87.2** : l'acidose diabétique est exclue de ce code. **Pas de E10.0** : il n'y a pas de coma.
- **CMA** : E86 est de niveau 2, et E10 n'est pas dans sa liste d'exclusion n° 381.
- **Racine : 10M08** Acidocétose et coma diabétique.

</details>

---

## Cas 2 : l'insuline du séjour

Femme de 72 ans, diabète de type 2 traité par **metformine**. Hospitalisée 7 jours pour pneumopathie sans germe retrouvé. La metformine est suspendue et remplacée par de l'**insuline** pendant 5 jours. Ordonnance de sortie : reprise de la metformine, pas d'insuline. Courrier : « diabète de type 2 **déséquilibré** par l'infection, insulinothérapie transitoire ».

<details>
<summary>Corrigé</summary>

- **DP : J18.9** pneumopathie, sans précision.
- **DAS : E11.98** diabète de type 2 non insulinotraité, sans complication.
- **Pas E11.90** : l'insuline n'a servi que pendant le séjour (guide, page 88).
- **« Déséquilibré »** ne change pas le 4ᵉ caractère : c'est .9.
- **CMA** : E11.98 n'en est pas une. E11.90, codé à tort, aurait compté avec J18.9 : c'est l'erreur recherchée par les contrôles.
- Discussion : si l'ordonnance de sortie comportait une insuline **à poursuivre**, E11.90 serait le bon code.

</details>

---

## Cas 3 : un malaise à domicile

Homme de 83 ans, diabète de type 2 sous **gliclazide**, pris comme prescrit. Trouvé confus et en sueur par sa fille, glycémie 0,35 g/L. Le SAMU injecte du glucose : il redevient lucide en quelques minutes. Surveillance 3 jours, arrêt du gliclazide. Conclusion : « **hypoglycémie sévère sous sulfamide**, sans coma ».

<details>
<summary>Corrigé</summary>

- **DP : E16.0** hypoglycémie médicamenteuse, sans coma : complication du traitement d'une maladie connue (règle D7).
- **DAS : E11.98** ; **Y42.3** insuline et hypoglycémiants oraux, au cours de leur usage thérapeutique.
- **Pas de E15** : ce code est réservé au patient **non** diabétique.
- **Racine : 10M16** Troubles métaboliques, âge supérieur à 17 ans.
- Discussion 1 : avec un **coma** écrit, le DP deviendrait **E11.08** (+ Y42.3) et la racine 10M08.
- Discussion 2 : s'il avait pris **trois comprimés par erreur**, ce serait une intoxication accidentelle : **DP T38.3**, avec X44.-, E16.0 et E11.98 en DAS.

</details>

---

## Cas 4 : le pied

Homme de 66 ans, diabète de type 2 sous insuline depuis 8 ans. **Mal perforant plantaire** sous le gros orteil droit, connu depuis deux mois, avec polynévrite diabétique. Pouls présents, écho-doppler normal. L'IRM et la biopsie osseuse transcutanée (sans guidage) affirment une **ostéite aiguë** à staphylocoque doré sensible. **Amputation du gros orteil**. Séjour de 14 jours.

<details>
<summary>Corrigé</summary>

- **DP : L97** ulcère du membre inférieur (AGORA n° 21745).
- **DAS : G63.2\*** polynévrite diabétique ; **E11.40†** type 2 insulinotraité, avec complications neurologiques ; **M86.17** autre ostéomyélite aiguë, cheville et pied (AGORA n° 34936) ; **B95.6** staphylocoque doré.
- **Pas de E11.50** ni I79.2 : les artères sont normales. **Pas de R02** : aucune nécrose n'est décrite.
- **Actes : NZFA010** amputation d'un orteil ; **NZHB001** biopsie d'un os du membre inférieur, transcutanée sans guidage.
- **CMA** : M86.17 est de niveau **4**, et L97 n'est pas dans sa liste d'exclusion n° 266. Oublier l'ostéite, c'est perdre l'essentiel de la gravité du séjour.
- **Racine** : avec l'amputation, une racine **chirurgicale** de la CMD 09 (à lire sur le groupeur). Sans acte classant : 09M06 Ulcères cutanés.

</details>

---

## Cas 5 : le bilan annuel

Femme de 38 ans, diabète de type 1 depuis 15 ans, sous pompe à insuline. Hôpital de jour programmé pour bilan : prise de sang, rétinographie, consultation du diabétologue, de la diététicienne et de la podologue. **Tout est normal.** Le débit de base de la pompe est un peu modifié.

<details>
<summary>Corrigé</summary>

- **DP : Z09.8** examen de contrôle après d'autres traitements pour d'autres affections (📌 règle de l'établissement, règle S1 du guide).
- **DR : E10.9** diabète de type 1, sans complication.
- **DAS : Z96.4** possible, pour la pompe.
- **Acte : BGQP007** rétinographie en couleur.
- **Pas de diabète en DP** : modifier un débit pendant un séjour de surveillance fait partie de la surveillance (guide, page 135).
- **Racine : 10M13** Explorations et surveillance pour affections endocriniennes et métaboliques (choisie par le DR).
- Discussion : si la rétinographie **découvrait** une rétinopathie diabétique, la surveillance deviendrait positive (règle SD1) : DP **H36.0\*** ou **E10.3†** selon la prise en charge, l'autre en DAS.

</details>

---

## Cas 6 : la mise sous insuline

Homme de 58 ans, diabète de type 2, obésité avec IMC à 42 kg/m², hypertension traitée. HbA1c à 11,2 % malgré trois antidiabétiques bien pris et adaptés en ville. Hospitalisé 5 jours : arrêt des sulfamides, passage à un schéma de **quatre injections d'insuline par jour**, éducation, bilan des complications (normal), avis diététique. Sortie avec l'insuline.

<details>
<summary>Corrigé</summary>

- **DP : E11.90** diabète de type 2 **insulinotraité**, sans complication. L'insuline est poursuivie à la maison.
- **Pourquoi pas un code Z ?** L'adaptation en ville a échoué, le patient passe à plusieurs injections par jour, et toute la prise en charge est réévaluée : c'est la situation décrite par le guide, page 133.
- **DAS : E66.06** obésité due à un excès calorique, IMC de 40 à moins de 50, si le médecin retient cette origine ; **I10** hypertension.
- **CMA** : E66.06 est de niveau 2 et compte avec ce DP.
- **Racine : 10M02** Diabète, âge supérieur à 35 ans.
- Discussion : si l'on avait seulement augmenté la dose d'une insuline déjà en place, sans critère du guide, le DP serait **Z09.8**.

</details>

---

## Cas 7 : plusieurs atteintes, un seul motif

Femme de 70 ans, diabète de type 2 sous insuline depuis 12 ans. Hospitalisée 9 jours pour **décompensation cardiaque gauche**, FEVG 35 %. Le courrier mentionne : « **néphropathie diabétique**, MRC stade 4 ; **rétinopathie diabétique** traitée par laser en 2024 ». La créatinine est suivie chaque jour, l'insuline adaptée. L'œil n'a fait l'objet d'aucun soin ni examen.

<details>
<summary>Corrigé</summary>

- **DP : I50.12** insuffisance ventriculaire gauche, FEVG inférieure à 40 % (voir le [module 01](../01-insuffisance-cardiaque/02-codage-pmsi.md)).
- **DAS : E11.20†** + **N08.3\*** + **N18.4** : la néphropathie est surveillée.
- **Rétinopathie** : non prise en charge pendant le séjour, elle ne répond pas à la définition du DAS. On ne code pas E11.30 ni H36.0.
- **Pas de E11.70** « complications multiples ».
- **CMA** : E11.20 et N08.3 (niveau 2) comptent avec I50. N18.4 n'est pas une CMA.

</details>

---

## Cas 8 : sous corticoïdes

Homme de 74 ans, sans diabète connu, hospitalisé 6 jours pour **exacerbation de BPCO**, traité par prednisone. Au 3ᵉ jour, glycémies entre 2,2 et 2,8 g/L, quelques doses d'insuline. HbA1c 5,6 %. Glycémies normales à la sortie. Courrier : « **hyperglycémie transitoire sous corticoïdes** ».

<details>
<summary>Corrigé</summary>

- **DP : J44.1** maladie pulmonaire obstructive chronique avec épisodes aigus, sans précision (si aucune infection des voies respiratoires basses n'est retenue).
- **DAS : R73.9** hyperglycémie, sans précision ; **Y42.0** glucocorticoïdes, au cours de leur usage thérapeutique.
- **Pas de E13.-** : le médecin n'a pas retenu un diabète.
- Discussion : s'il avait conclu à un « **diabète cortico-induit** », on aurait codé **E13.9** + **Y42.0** (AGORA n° 255286). Ni E13.9 ni R73.9 ne sont des CMA.

</details>

---

## Quiz express

1. Type 2 sous insuline depuis 5 ans, sans complication : quel code ?
2. Que signifie le 5ᵉ caractère 8 de E11 ?
3. « Diabète de type 1 décompensé », sans autre précision : quel code ?
4. Cétose sans acidose dans un type 1 : quel code ?
5. Coma hypoglycémique chez une diabétique : pourquoi pas E15 ?
6. Quels sont les trois codes du mal perforant plantaire dans un type 2 sous comprimés ?
7. Néphropathie diabétique, type 1, stade 3 : quels codes ?
8. Gangrène d'un orteil par artériopathie diabétique, type 2 sous insuline : quels codes ?
9. E10.9 est-il une CMA ? Et E11.90 ?
10. Un patient sous sémaglutide hebdomadaire est-il « insulinotraité » ?

<details>
<summary>Réponses</summary>

1. **E11.90**.
2. Non insulinotraité, **ou sans précision**.
3. **E10.9**, après avoir demandé au médecin sur quel mode.
4. **E10.1** (AGORA n° 91484).
5. E15 est réservé au patient **non diabétique** ; on code **E1x.0** + Y42.3.
6. **L97** + **G63.2\*** + **E11.48†**.
7. **E10.2†** + **N08.3\*** + **N18.3**.
8. **E11.50†** + **I79.2\*** (pas R02).
9. E10.9 : **non**. E11.90 : **oui**, niveau 2.
10. **Non** : c'est un analogue du GLP-1, pas une insuline.

</details>

➡️ Suite : [Références et glossaire](05-references.md)
