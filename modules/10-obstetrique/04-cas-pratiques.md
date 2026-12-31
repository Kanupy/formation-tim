# 4. Cas pratiques

Les cas sont fictifs. Pour chacun : quels sont le DP, les DAS et les actes de la mère ? Que mettre dans le dossier de l'enfant ? Les corrigés suivent les règles du [chapitre 2](02-codage-pmsi.md).

---

## Cas 1 : un accouchement sans histoire

Femme de 28 ans, première grossesse, sans antécédent. Travail spontané à 39 SA + 4 jours. Péridurale. Naissance par voie basse, tête première, d'une fille de 3300 g. Périnée intact, pertes estimées à 200 mL. Sortie au troisième jour. L'enfant va bien et reste avec sa mère.

<details>
<summary>Corrigé</summary>

**Mère**

- **DP** : **O80.0**. Aucune maladie, aucune complication : c'est l'accouchement normal du guide.
- **DAS** : **Z37.0**.
- **Actes** : **JQGD010** (tête, un enfant, primipare), **AFLB010** (péridurale).
- **Âge gestationnel** : **39** (semaines révolues, pas 40). **Date des dernières règles** recalculée.
- Racine **14Z13**, niveau **A**.

**Enfant**

- **DP** : **Z38.0**. Mode d'entrée **N**. Poids 3300 g, âge gestationnel **39**.
- Racine **15M05** (groupe nouveau-nés 1).

> Une simple déchirure suturée aurait suffi à écarter O80.0 : le DP serait devenu O70.-.

</details>

---

## Cas 2 : ventouse et hémorragie

Femme de 31 ans, primipare, 40 SA + 2 jours. Anomalies sévères du rythme cardiaque fœtal à dilatation complète : ventouse au détroit inférieur. Garçon vivant de 3450 g. Périnée simple suturé (déchirure du deuxième degré). L'utérus reste mou après la délivrance : pertes mesurées à **1200 mL**. Révision utérine, oxytocine, sulprostone, ballon intra-utérin. Hémoglobine à 7,4 g/dL, deux culots globulaires (moins d'une demi-masse sanguine). Le médecin écrit « HPP sévère par atonie, anémie aiguë ». Sortie au cinquième jour.

<details>
<summary>Corrigé</summary>

- **DP** : **O68.0**, la raison de l'extraction instrumentale. O81.4 (accouchement par ventouse) est interdit en DP.
- **DAS** : **O72.10**, **O70.1**, **O99.0** + **D62**, **Z37.0**.
- **Actes** : **JQGD010**, **JQGD006** (détroit inférieur), **JMCA002**, **JNMD002** (révision utérine), **JNBD002** (ballon), **FELF011**.
- **Âge gestationnel** : 40.

**Pourquoi O72.10 ?** Atonie dans les 24 heures : quatrième caractère **1**. Plus de 1000 mL : cinquième caractère **0**.

**Effet** : O72.10 donne le niveau **C** (durée d'au moins 4 jours respectée) : **14Z13C**. Avec O72.18, le séjour serait resté en **A**. D62 et O99.0 ne changent rien, mais décrivent la réalité.

> Le DP O72.10 est aussi défendable si l'hémorragie est jugée comme le problème principal du séjour. Le groupage serait **le même**, car toutes les positions comptent en CMD 14. Se conformer à l'usage de votre DIM.

</details>

---

## Cas 3 : hospitalisée à 29 SA, puis rentrée chez elle

Femme de 33 ans, deuxième grossesse, 29 SA. Contractions régulières, col mesuré à 17 mm. Atosiban 48 heures, deux injections de bétaméthasone. Les contractions cessent. Retour à domicile au sixième jour avec suivi par une sage-femme. Diagnostic écrit : « MAP ».

<details>
<summary>Corrigé</summary>

- **DP** : **O60.0**, travail prématuré **sans accouchement**.
- **DAS** : **Z35.8**, indispensable à tout séjour pendant la grossesse.
- **Date des dernières règles** : oui. **Âge gestationnel** : la variable n'est exigée que dans le RUM de l'accouchement.
- **Pas de Z37**, pas d'acte d'accouchement.
- Racine **14Z16**, car le **DP** est O60.0.

> Si le col n'avait pas été modifié : **O47.0**, faux travail avant 37 SA.

</details>

---

## Cas 4 : HELLP syndrome et césarienne à 33 SA

Femme de 36 ans, deuxième enfant, sans hypertension connue. À 33 SA : tension 170/115, barre épigastrique, plaquettes à 68 G/L, ASAT et ALAT à cinq fois la normale. « HELLP syndrome ». Labétalol, sulfate de magnésium. Césarienne en urgence, **avant tout travail**. Fille vivante de 1500 g. La mère sort au septième jour. L'enfant est admise en réanimation néonatale pour une maladie des membranes hyalines.

<details>
<summary>Corrigé</summary>

**Mère**

- **DP** : **O14.2** (HELLP syndrome).
- **DAS** : **O60.3** (accouchement prématuré sans travail spontané), **Z37.0**.
- **Acte** : **JQGA004-12** (césarienne en urgence hors travail, un enfant, multipare).
- **Âge gestationnel** : 33.

**Effet** : O14.2 donne un niveau **B** pour une césarienne. L'âge gestationnel de 33 SA le fait passer en **C** : **14C08C**, avec un séjour de plus de 4 jours.

**Enfant**

- **DP** : **P22.0**, le problème qui motive l'admission en réanimation.
- **DAS** : **P07.1** (1000 à 2499 g), **P03.4** (née par césarienne), **P00.0** (hypertension de la mère).
- Poids 1500 g, âge gestationnel **33**, le même que chez la mère. Groupe nouveau-nés **7**, racine **15M11**.
- Pas de P05.- : aucun retard de croissance n'est écrit. Un poids bas s'explique ici par le terme, mais 1500 g à 33 SA mérite une question au pédiatre.

</details>

---

## Cas 5 : grossesse extra-utérine rompue

Femme de 27 ans, retard de règles, douleur brutale du bas-ventre, tension 85/50. Échographie : grossesse extra-utérine de la trompe droite, sang dans l'abdomen. Cœlioscopie en urgence : trompe rompue, **salpingectomie**. Deux culots (moins d'une demi-masse sanguine). Sortie au troisième jour. Le compte rendu conclut : « GEU rompue avec hémorragie ».

<details>
<summary>Corrigé</summary>

- **DP** : **O00.1**, grossesse tubaire. La **rupture** de la trompe est incluse dans ce code.
- **DAS** : **O08.1** (hémorragie sévère consécutive), car la CIM-10 demande un code O08.- pour toute complication d'une GEU. **D62** seulement si l'anémie aiguë est écrite par le médecin.
- **Actes** : **JJFC001** (salpingectomie par cœlioscopie), **FELF011**.
- **Pas de Z35, ni de Z37, ni de Z39.**
- Racine **14C09**, car le **DP** est O00.

> « Choc hémorragique » n'est pas écrit. Avec une tension à 85/50, on **demande** au médecin ; s'il confirme, **O08.3** s'ajoute.

</details>

---

## Cas 6 : interruption médicale de grossesse à 24 SA

Femme de 38 ans, deuxième grossesse, un enfant vivant. Trisomie 21 confirmée avec cardiopathie grave. IMG à 24 SA pour cause fœtale. Accouchement par voie basse, tête première, d'un enfant né sans vie de 610 g. Autopsie avec examen de l'encéphale. Sortie au troisième jour.

<details>
<summary>Corrigé</summary>

À partir de 22 SA, une IMG est un **accouchement** : pas de O04.

**Mère**

- **DP** : **O35.1** (anomalie chromosomique du fœtus). Une autre anomalie fœtale, comme la cardiopathie, se code **O35.8** en DAS.
- **DAS** : **Z37.11** (enfant unique mort-né, après IMG).
- **Acte** : **JQGD012** (multipare).
- **Âge gestationnel** : 24. **Date des dernières règles** recalculée.
- Racine **14Z10**.

**Enfant** : un RUM est obligatoire (24 SA, et 610 g).

- **DP** : **P95.+0**, à l'exclusion de tout autre.
- **DAS** : la cause, trisomie 21 **Q90.9** (faire préciser), et la cardiopathie **Q20 à Q24**.
- **Acte** : **JQQX003**. Poids : 610 g. Racine **15Z10**.

</details>

---

## Cas 7 : deux séjours autour d'une IVG

Femme de 24 ans. IVG médicamenteuse à 7 SA : premier médicament remis le 3 mars, second pris le 5 mars dans l'établissement, consultation de contrôle le 19 mars. **Le 25 mars**, elle revient pour des saignements abondants : rétention de débris, aspiration par révision utérine, une nuit de surveillance. Le médecin écrit « hémorragie sur rétention après IVG ».

<details>
<summary>Corrigé</summary>

**Premier séjour**

- **Un seul RUM**, entrée et sortie le **3 mars**, jour de remise du premier médicament.
- **DP** : **O04.90**. **Acte** : **JNJP001**. Date des dernières règles.
- GHM **14Z08Z**. Pas de Z64.0, abandonné pour l'orientation depuis 2023.

**Second séjour**

- **DP** : **O08.1**. La rétention est **compliquée** d'hémorragie : on quitte O04.4-.
- **Acte** : **JNMD001** (révision après **avortement**, et non JNMD002 qui suit un accouchement).
- **Pas de Z39** après une IVG.

> Rétention **simple**, sans hémorragie ni infection : le DP serait **O04.4-**.

</details>

---

## Cas 8 : fièvre au huitième jour

Femme de 30 ans, césarienne huit jours plus tôt dans la même maternité. Réadmise pour fièvre à 39,2 °C, douleurs pelviennes, pertes malodorantes. « Endométrite à *Escherichia coli* ». Créatinine normale, tension normale, pas de confusion. Antibiotiques intraveineux quatre jours. Son enfant, en bonne santé, reste avec elle.

<details>
<summary>Corrigé</summary>

**Mère**

- **DP** : **O85**. **DAS** : **B96.2** (germe), **Z39.08**.
- **Pas de Z37** : l'accouchement a eu lieu lors d'un autre séjour. Pas d'acte d'accouchement.
- Racine **14M02**.
- O85 porte le titre « sepsis puerpéral », mais inclut l'endométrite. Aucun organe n'est défaillant : on n'ajoute pas de défaillance, et on ne parle pas de sepsis au sens du module 06.

**Enfant** : s'il est hospitalisé avec sa mère, **Z76.2** en DP. **Pas de Z38** : ce code est réservé au séjour de naissance.

</details>

---

## Quiz express

1. Une naissance a lieu à 36 SA + 6 jours. Quel âge gestationnel saisir ?
2. Quel code est indispensable pour une hospitalisation pendant la grossesse ?
3. Peut-on mettre O82.0 en DP d'une césarienne programmée ?
4. Perte de 700 mL, bien tolérée, oxytocine seule. Quel cinquième caractère ?
5. Femme enceinte de 20 SA opérée d'une fracture du poignet. Où placer Z33 ?
6. Jumeaux nés par voie basse, mère multipare. Combien de codes d'accouchement ?
7. Un nouveau-né sain est né par césarienne. Quel DAS ajouter à Z38.0 ?
8. D62 augmente-t-il le niveau de sévérité d'un accouchement ?
9. Une femme accouche dans l'ambulance du SMUR. Quel DP à la maternité ?
10. Enfant né sans vie à 21 SA, pesant 520 g. Faut-il un RUM ?

<details>
<summary>Réponses</summary>

1. **36** : on compte en semaines révolues.
2. Un code **Z35.-**, en DP ou en DAS.
3. **Non** : O81.0 à O84.9 sont interdits en DP. Le DP est la raison, par exemple **O34.2**.
4. **8** (non sévère) : O72.18 si l'utérus était mou.
5. En **DAS**. Le DP est la fracture.
6. **Un seul** : **JQGD007**. En revanche, **deux** dossiers d'enfant, avec Z38.3.
7. **P03.4**.
8. **Non**, D62 ne figure pas dans les listes de l'accouchement.
9. **Z39.00**, avec **Z37.-** en DAS et **sans** acte d'accouchement.
10. **Oui** : 22 SA **ou** 500 g, un seul des deux critères suffit.

</details>

➡️ Suite : [Références et glossaire](05-references.md)
