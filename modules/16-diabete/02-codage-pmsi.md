# 2. Codage PMSI MCO du diabète

> 📚 Vérifié sur les référentiels **2026** : CIM-10 FR à usage PMSI, **guide méthodologique MCO 2026** (BO du 29 avril 2026), **manuel des GHM 2026** (volume 1 : annexe des CMA et listes d'exclusion ; volume 2 : racines), **CCAM descriptive à usage PMSI 2026** et **CoCoA 2026** (Solimed) pour les consignes AGORA. Les points marqués **📌** sont des règles de l'établissement.

## 2.1 Un code qui se construit

Le code du diabète répond à trois questions, dans l'ordre :

| Question | Caractère | Exemple : **E11.40** |
|---|---|---|
| Quel **type** ? | Les trois premiers | **E11** : type 2 |
| Quelle **complication** ? | Le 4ᵉ | **.4** : complications neurologiques |
| Type 2 seulement : **insuline au long cours** ? | Le 5ᵉ | **0** : insulinotraité |

### Le type

| Diabète | Catégorie | Remarque |
|---|---|---|
| **Type 1**, juvénile, sujet à cétose | **E10** | |
| **Type 2**, **même traité par insuline** | **E11** | CoCoA : « insulino-nécessitant », « insulino-traité », « insulino-requérant » se codent E11 |
| De malnutrition | **E12** | Exceptionnel en France |
| **Autre cause précisée** : corticoïdes, mucoviscidose, maladie du pancréas, origine mitochondriale | **E13** | Voir 2.8 |
| **Type non précisé** | **E14** | À éviter : interroger le médecin |

**Ce qui n'est pas dans E10-E14 :**

| Situation | Code |
|---|---|
| Diabète pendant la grossesse, l'accouchement ou les suites de couches | **O24.-** |
| Diabète du nouveau-né | **P70.2** |
| Hyperglycémie après ablation du pancréas | **E89.1** |
| Prédiabète, tolérance altérée au glucose | **R73.0** |
| Hyperglycémie sans diagnostic de diabète, résistance à l'insuline | **R73.9** |
| Diabète **insipide** : une autre maladie, sans rapport avec le sucre | **E23.2**, N25.1 |

### Le quatrième caractère

| 4ᵉ | Complication | À associer |
|---|---|---|
| **.0** | Coma | Voir 2.3 |
| **.1** | Acidocétose, **ou cétose sans acidose** | |
| **.2†** | Rénales | **N08.3\*** |
| **.3†** | Oculaires | **H36.0\*** rétinopathie, **H28.0\*** cataracte |
| **.4†** | Neurologiques | **G63.2\***, **G59.0\***, **G99.0\***, **G73.0\*** |
| **.5** | Vasculaires périphériques, gangrène, ulcère | **I79.2\*** |
| **.6** | Autres complications précisées | **M14.2\***, **M14.6\*** |
| **.7** | Multiples | Rarement utile, voir 2.4 |
| **.8** | Non précisées | Imprécis : interroger le médecin |
| **.9** | Sans complication | |

> ⚠️ **« Déséquilibré » n'est pas une complication.** Le « diabète décompensé », sans autre indication, se code **.9** (consigne reprise par CoCoA). Une HbA1c à 11 % ne change pas le code. Si le médecin a écrit « décompensé », lui demander **sur quel mode** : cétose, acidocétose, hyperosmolarité ?

## 2.2 E11 : insulinotraité ou non ?

| 5ᵉ caractère | Sens |
|---|---|
| **0** | Type 2 **insulinotraité** |
| **8** | Type 2 **non insulinotraité, ou sans précision** |

> 📖 **Guide méthodologique 2026, page 88** : ces codes « sont réservés au diabète de type 2 insulinotraité **au long cours**. Ils ne doivent pas être employés lorsqu'un évènement ponctuel exige, pendant une hospitalisation, un bref remplacement d'un traitement antidiabétique oral par l'insuline, par exemple pour une anesthésie. »

| Avant l'entrée | Pendant le séjour | À la sortie | 5ᵉ caractère |
|---|---|---|---|
| Insuline | Insuline | Insuline | **0** |
| Comprimés | Insuline | **Insuline sur l'ordonnance** | **0** |
| Comprimés | Insuline | Comprimés | **8** |
| Analogue du GLP-1 injectable, seul | | | **8** : ce n'est pas une insuline |

> 💡 **C'est l'erreur qui se voit en contrôle.** E11.90 est une CMA de niveau 2, E11.98 n'en est pas une. La preuve est dans l'**ordonnance de sortie** ou le traitement d'entrée : la vérifier à chaque fois.

## 2.3 Les urgences

### Acidocétose et cétose

- **Acidocétose** : **E10.1**, **E11.10**, **E11.18**, **E13.1**. Le guide la cite en exemple de la **règle D6** (page 124) : la poussée aiguë a son propre code, qui est le DP.
- **Cétose sans acidose** : même code, 4ᵉ caractère **.1** (AGORA n° 91484).
- **Pas de E87.2** (acidose) en plus : la CIM-10 en exclut l'acidose diabétique.
- Avec un **coma** : **.0**, qui comprend le coma « avec ou sans acidocétose ».

On ajoute la cause si elle est prise en charge (infection), et les troubles associés retenus par le médecin : hypovolémie **E86**, hypokaliémie **E87.6-**, insuffisance rénale aiguë (fonctionnelle : **R39.2**, organique : **N17.-**, voir le [module 04](../04-insuffisance-renale/02-codage-pmsi.md)).

### Syndrome hyperglycémique hyperosmolaire

- Avec **coma** écrit : **E11.00** ou **E11.08**. Le coma « hyperosmolaire » est une inclusion du 4ᵉ caractère .0.
- Hypernatrémie supérieure à 150 mmol/L : ajouter **E87.00** ; hyperosmolarité sans ce seuil : **E87.08**.

> 📌 **Règle de l'établissement : hyperosmolarité sans coma.** Le caractère .0 s'intitule « avec coma », et nous n'avons pas trouvé de consigne nationale pour un patient conscient. On code **E11.60 ou E11.68** (autres complications précisées) + **E87.00 ou E87.08**. Devant une somnolence ou une confusion, demander au médecin s'il retient un coma.

### Hypoglycémie

| Situation | Codes |
|---|---|
| Diabétique, traitement pris **correctement**, **sans coma** | **E16.0** + **Y42.3** (insuline et antidiabétiques oraux) + le diabète |
| Diabétique, avec **coma** | **E1x.0** + **Y42.3** |
| Erreur de dose, geste volontaire | **T38.3** en DP + **X44.-** (accident) ou **X64.-** (volontaire), l'hypoglycémie et le diabète en DAS |
| Non diabétique, coma | **E15** |
| Non diabétique, sans coma | **E16.0** (médicament), **E16.1**, **E16.2** |

> 📖 **AGORA n° 271531 (février 2026)** : pour l'hypoglycémie causée par l'insuline chez un diabétique, « le code E16.0 est justifié ».

> 📌 **Coma hypoglycémique d'un diabétique : jamais E15**, qui s'intitule « coma hypoglycémique **non diabétique** ». La version de l'OMS range ce coma sous le 4ᵉ caractère **.0**. La version française 2026 ne le cite pas explicitement à cet endroit : **E1x.0** est la règle de l'établissement.

> 📖 **Effet indésirable ou intoxication ?** Guide, pages 89-90. Traitement bien pris : on code l'**effet**, plus un code **Y**. Erreur ou prise volontaire : c'est une **intoxication**, code **T** en DP, et l'effet en DAS.

## 2.4 Les complications chroniques : dague et astérisque

Le diabète est la **cause** (dague †), l'atteinte d'organe est la **manifestation** (astérisque \*).

> 📖 **Guide méthodologique, page 64** : « les deux codes doivent être enregistrés dans le RUM ». En DP ou en DR, on place « celui qui correspond le plus précisément à la prise en charge », l'autre va en diagnostic associé.

| Atteinte écrite par le médecin | Diabète | Manifestation | À compléter par |
|---|---|---|---|
| Néphropathie diabétique | **E1x.2†** | **N08.3\*** | Le stade **N18.-** |
| Rétinopathie diabétique | **E1x.3†** | **H36.0\*** | Décollement de rétine par traction : + **H33.4** (AGORA n° 119404) ; hémorragie du vitré : + **H43.1** |
| Cataracte **diabétique** | **E1x.3†** | **H28.0\*** | |
| Polynévrite, neuropathie des jambes | **E1x.4†** | **G63.2\*** | |
| Atteinte d'un seul nerf | **E1x.4†** | **G59.0\*** | |
| Neuropathie végétative (autonome) | **E1x.4†** | **G99.0\*** | Gastroparésie : + **K31.8** (AGORA n° 72416) |
| Amyotrophie diabétique | **E1x.4†** | **G73.0\*** | |
| Artériopathie des membres inférieurs diabétique | **E1x.5†** | **I79.2\*** | |
| Arthropathie / pied de Charcot | **E1x.6†** | **M14.2\*** / **M14.6\*** | |

> ⚠️ **Il faut un lien écrit.** Cataracte de l'âge, insuffisance rénale d'une autre cause, polynévrite alcoolique : ces maladies existent aussi chez les diabétiques. Sans le mot « diabétique » ou une conclusion claire, on interroge le médecin.

### Plusieurs complications : pas de .7 par réflexe

Un patient a une néphropathie **et** une rétinopathie : on code les **deux couples** (E11.20 + N08.3, E11.30 + H36.0).

Le 4ᵉ caractère **.7** (multiples) ne sert, pour l'affection principale, que si **aucune** complication ne domine la prise en charge (consigne reprise par CoCoA). Si l'une d'elles motive le séjour, c'est elle que l'on code en premier.

### Et le cœur, le cerveau ?

L'infarctus, l'AVC et l'insuffisance cardiaque **ne sont pas** des complications « .5 », réservées aux vaisseaux **périphériques**. On les code pour eux-mêmes, avec le diabète en plus. Une ischémie myocardique **silencieuse** se code **I25.6**.

## 2.5 Le pied diabétique

| Situation | Codes |
|---|---|
| **Mal perforant plantaire** | **L97** + **G63.2\*** + **E1x.4†** (AGORA n° 21745) |
| Mal perforant **nécrosé** | + **R02** (AGORA n° 120773 et 188973) |
| Mal perforant avec **ostéite** | + **M86.-** (AGORA n° 34936), siège **7** : cheville et pied ; + le germe B95-B98 |
| Ulcère **artériel** ou **gangrène** diabétique | **E1x.5†** + **I79.2\*** ; ajouter **L97** si l'ulcère est décrit |
| Pied **mixte** (nerfs et artères) | Les deux séries |
| Pied de **Charcot** | **E1x.6†** + **M14.6\*** |
| Infection de la peau autour : érysipèle / phlegmon | **A46** / **L03.1** |

Dans le mal perforant plantaire, le **code principal est L97** (AGORA n° 21745), quand c'est la plaie qui motive le séjour.

> ⚠️ **R02 et diabète.** La CIM-10 exclut de R02 la gangrène du diabète, codée **E1x.5**. L'exception d'AGORA concerne la **nécrose d'un mal perforant plantaire** (L97 + R02). Une nécrose d'orteil par artériopathie diabétique reste **E1x.5**.

> ⚠️ **Escarre du talon** : un diabétique alité peut avoir une escarre, codée **L89.-**, exclue de L97. Faire préciser.

## 2.6 Le diagnostic principal

| Situation | DP | DR ou DAS |
|---|---|---|
| **Découverte** d'un diabète | **Le diabète**, avec sa complication s'il y en a une (règle D1) | |
| **Acidocétose**, **coma** | **E1x.1**, **E1x.0** (règle D6) | La cause déclenchante |
| **Hypoglycémie** du traitement | **E16.0** (règle D7) | Le diabète, **Y42.3** |
| **Complication** chronique qui motive le séjour : plaie, poussée de rétinopathie | **La complication** (règle D7), dague ou astérisque selon la prise en charge | L'autre code du couple |
| Diabète **déséquilibré** avec **rupture dans la prise en charge** (voir ci-dessous), même lors d'un bilan | **Le diabète** | Les complications prises en charge |
| **Bilan** d'un diabète connu, sans affection nouvelle **ni rupture** | 📌 **Z09.8** (règle S1) | **DR** : le diabète |
| **Bilan** qui découvre une complication | **La complication** (règle SD1) | Le diabète en DAS |
| Diabétique hospitalisé pour **autre chose** | Cet autre motif | Le diabète en **DAS** |

> 📖 **Le diabète stable est un DAS.** Guide, page 66 : « diabétique stable hospitalisé pour un autre motif principal : le diabète est un DAS car glycémie et glycosurie sont surveillées et le traitement est poursuivi ».

### Diabète déséquilibré, bilan : trois questions

« Hospitalisé pour bilan de diabète déséquilibré » ne donne pas le DP. Trois séjours très différents portent ce titre. On pose les questions **dans l'ordre** :

| Question | Si oui : DP | Ailleurs |
|---|---|---|
| **1.** Le séjour découvre-t-il une **nouvelle complication** du diabète, ou l'**affection qui le déséquilibre** (une infection, par exemple) ? | **Cette complication ou cette affection** (règle SD1 ou D1) | Diabète en **DAS**, avec les autres complications prises en charge |
| **2.** Y a-t-il une **rupture dans la prise en charge**, au sens du guide (voir ci-dessous) ? | **Le diabète** | Complications prises en charge en **DAS** |
| **3.** Ni l'un ni l'autre : le bilan est **négatif** | 📌 **Z09.8** (règle S1) | Diabète en **DR**, complications prises en charge en **DAS** |

> 📖 **Un bilan peut donc avoir le diabète en DP.** En règle générale, adapter un traitement pendant une surveillance ne permet pas de coder la maladie en DP. Le guide (page 136) prévoit une exception : « la nécessité d'une rupture de la prise en charge globale avec changement thérapeutique chez les patients diabétiques ». Le séjour équivaut alors à un **traitement unique**, même s'il était programmé et intitulé « bilan ».

#### Question 1 : une affection nouvelle

Le DP est la **manifestation** découverte : **G99.0\*** neuropathie végétative, **H36.0\*** rétinopathie, **N08.3\*** néphropathie. Le code du diabète avec la même complication (**E1x.4†**, **E1x.3†**, **E1x.2†**) va en DAS.

> ⚠️ Une complication **déjà connue** avant le séjour n'est pas une découverte. Et une affection trouvée par hasard, **sans rapport** avec le diabète, reste un DAS : le bilan est alors négatif (guide, page 136).

#### Question 2 : la rupture dans la prise en charge

Le guide (pages 132-133) demande **trois conditions ensemble** :

1. l'adaptation du traitement **en ville n'a pas suffi** ;
2. la stratégie change, avec **au moins un** des critères du tableau ;
3. **toute** la prise en charge est réévaluée pendant le séjour : alimentation, autosurveillance, traitement oral ou injectable associé à l'insuline, comorbidités.

| Critère | Ce que le TIM cherche dans le dossier |
|---|---|
| Passage à **plusieurs injections d'insuline par jour**, ou à une **pompe** | Ordonnances d'entrée et de sortie |
| **Échec** d'un schéma à plusieurs injections, à reconsidérer | Traitement d'entrée, conclusion du diabétologue |
| Insuline **débutée ou modifiée** chez un patient **à haut risque**, c'est-à-dire avec au moins un des points suivants : | |
| • syndrome coronaire aigu ou AVC de **moins d'un an** | Date de l'événement |
| • rétinopathie préproliférante sévère, ou proliférante non stabilisée | Fond d'œil, avis ophtalmologique |
| • DFG **inférieur à 30 mL/min** (MDRD ou CKD-EPI) | Biologie |
| • antécédent d'hypoglycémies **sévères**, **répétées** (plus de 4 par semaine) ou **non perçues** | Interrogatoire, carnet, lecteur de glycémie |
| • **grossesse** chez une patiente diabétique de type 1 ou 2 | Le DP relève alors du chapitre O, voir plus bas |
| • **précarité et isolement social** | Évaluation sociale |

**Ce n'est pas une rupture**, sauf si un critère du tableau est rempli :

- augmenter les doses du traitement déjà en place ;
- ajouter une injection quotidienne d'insuline aux comprimés ;
- mettre en place peu à peu le traitement de sortie.

> 📖 Guide, page 133 : « Il ne peut pas s'agir seulement, au cours du séjour, de modifications posologiques progressives du traitement antérieur, ou de la mise en place progressive du traitement avec lequel le patient quittera l'unité. »

> 💡 **Première administration d'un traitement au long cours.** Le guide (page 132) assimile aussi au traitement unique l'hospitalisation **nécessitée** par la première prise d'un médicament qui sera poursuivi. Exemple : un type 2 connu, suivi par un régime seul, chez qui le séjour institue le premier traitement oral. Le DP est le diabète.

#### Question 3 : le bilan négatif

- 📌 **Règle de l'établissement : Z09.8** en DP et le diabète en **DR**, comme dans le [module 04](../04-insuffisance-renale/02-codage-pmsi.md).
- **Z71.3** Surveillance et conseils diététiques est possible en DP quand le séjour a **pour objet la prise en charge diététique**. Le guide (page 134) le cite pour les affections métaboliques, et la CIM-10 y inclut le diabète sucré. L'évaluation par la diététicienne doit figurer au dossier.
- Le DR décrit le diabète **tel qu'il est**. 📌 Un patient qui a déjà une complication chronique n'a plus un diabète « sans complication » : on n'utilise pas **.9**.

> ⚠️ **Le DP se choisit sur le dossier, jamais sur le tarif.** Z09.8, Z71.3 et le diabète ne donnent pas le même GHM (voir 2.10). Le critère de rupture ou la prise en charge diététique doivent pouvoir se montrer en cas de contrôle.

### Pompe à insuline

| Situation | DP | Ailleurs |
|---|---|---|
| Mise sous pompe d'un patient **déséquilibré** (critère de rupture) | **Le diabète** | **Z96.4** |
| Mise sous pompe ou réglage chez un patient **non déséquilibré** | **Z45.1** Ajustement et entretien d'une pompe à perfusion | Le diabète en **DR** |

Z45.1 comprend la mise en place et l'ablation de la pompe (guide, page 98).

### Grossesse

**O24.0** (type 1), **O24.1** (type 2), **O24.4** (diabète gestationnel). E10 et E11 excluent le diabète au cours de la grossesse ; on peut les ajouter en DAS à O24.0 ou O24.1 pour décrire une complication. Voir le [module 10](../10-obstetrique/02-codage-pmsi.md).

## 2.7 Les actes

| Acte | Code CCAM |
|---|---|
| Rétinographie sans injection | **BGQP007** |
| Angiographie du segment postérieur à la fluorescéine | **EBQF004** |
| Laser de la rétine, par séance (transpupillaire) | **BGNP004** |
| Mesure transcutanée de l'oxygène (TcPO2) au repos | **GLQP013** |
| Biopsie d'un os du membre inférieur, transcutanée sans guidage | **NZHB001** |
| Détersion mécanique d'un ulcère, sous anesthésie, moins de 30 cm² / 30 à 200 cm² | **QZJP001** / **QZJP003** |
| Amputation d'**un** orteil / de **plusieurs** orteils | **NZFA010** / **NZFA004** |
| Amputation du médiopied ou de l'avant-pied, sans / avec stabilisation de l'arrière-pied | **NZFA005** / **NZFA013** |
| Amputation transtibiale / transfémorale | **NZFA002** / **NZFA007** |
| Greffe de pancréas / de pancréas et de rein | **HNEA900** / **HNEA002** |

Le contrôle de la glycémie au bout du doigt, l'éducation thérapeutique et la pose d'une pompe à insuline externe n'ont pas de code dans la CCAM descriptive 2026 : ils se décrivent dans le dossier.

## 2.8 Autres diabètes et situations voisines

| Situation | Codes |
|---|---|
| **Diabète cortico-induit** | **E13.9** sans complication, plutôt que E13.8 (AGORA n° 255286) + **Y42.0** glucocorticoïdes |
| **Hyperglycémie** sous corticoïdes, **sans** diabète retenu | **R73.9** + **Y42.0** |
| Diabète de la **mucoviscidose** | **E13.-** (AGORA n° 89264) + E84.- |
| Diabète de la **pancréatite chronique** | **E13.-** + **K86.0** ou K86.1 |
| Après **pancréatectomie** | **E89.1** |
| Diabète **MODY** | CoCoA le range sous **E13** (AGORA n° 59391) |
| Diabète d'origine **mitochondriale** | **E13.-** + **E88.8** |
| Abcès cutané au site d'une **pompe à insuline**, à staphylocoque doré | **L02.2** + **T81.4** + **B95.6** (AGORA n° 239988) |
| Porteur d'une pompe à insuline | **Z96.4** |

## 2.9 Niveaux de sévérité (CMA) en 2026

Source : annexes 4 et 5 du manuel des GHM 2026, volume 1.

| Code | Niveau |
|---|---|
| **E10.0** à **E10.8** | **2** |
| **E10.9** type 1 sans complication | **non CMA** |
| **E11.00** à **E11.90** : tous les codes finissant par **0** (insulinotraité) | **2** |
| E11.08, E11.18, E11.28, E11.38, E11.48 | **2** |
| **E11.58, E11.68, E11.78, E11.88, E11.98** | **non CMA** |
| E13.1 à E13.7 ; E14.1 à E14.4 | **2** |
| E13.0, E13.8, E13.9 ; E14.0, E14.5 à E14.9 | **non CMA** |
| **N08.3**, **H36.0**, **G63.2**, G59.0, **G99.0**, **I79.2**, M14.2, **M14.6** | **2** |
| H28.0, G73.0 | non CMA |
| **E16.0**, E16.1, E16.2 | **2** |
| **E15** coma hypoglycémique non diabétique | **3** |
| E86 ; E87.08 / **E87.00** | 2 / **3** |
| **L97**, **R02**, A46, L03.1 | **3** |
| **M86.1-** ostéomyélite aiguë (dont pied, M86.17) | **4** |

> 💡 **Surprise : E11.90 compte, E10.9 ne compte pas.** Un type 2 sous insuline sans complication est une CMA, un type 1 sans complication n'en est pas une. On ne change pas de code pour autant : le type vient du médecin.

### Les exclusions

| DAS | DP qui annulent la CMA (extraits) | DP avec lesquels elle compte (exemples) |
|---|---|---|
| **E11.90** (liste n° 1011) | **Tous les diabètes** et E16.0 (E10 à E16) ; O24 ; I10 ; I20 à I25, dont **I21 infarctus** ; I70 ; Z51 ; Z71.3 ; toute racine **chirurgicale** | I50, I63, J18, J44, S72, L97, N10 |
| **E11.20** (liste n° 939), avec complication rénale | E10 à E16 ; I25 ; O24 ; racine 11M15 | I21, I50, J18, N18 |
| **G63.2** (liste n° 514), **H36.0** (n° 584), **N08.3** (n° 89) | E10 à E14 | L97, I50, J18 |
| **L97** (liste n° 800) | **E10.9, E11.9-**, L55 à L99, R02, Z51 | E1x.4, E1x.5, M86, G63.2 |
| **M86.17** (liste n° 266) | M86 | L97, E1x.4, E1x.5 |

> 💡 **E11.90 dans un séjour opératoire** : il est sans effet dans **toutes** les racines chirurgicales (liste de racines n° 43). E11.40 ou E11.50, justifiés par une vraie complication, n'ont pas cette limite.

> 💡 **Durée minimale** : une CMA de niveau 2 n'a d'effet qu'à partir de **3 jours**, le niveau 3 de 4 jours, le niveau 4 de 5 jours.

> En **SMR**, la liste des CMA est différente : E11.90 n'en est pas une. Voir le [module 07](../07-pmsi-smr/01-pmsi-smr.md).

## 2.10 Groupage

Le manuel des GHM classe le diabète compliqué dans la CMD de **l'organe atteint** :

| DP | Racine |
|---|---|
| **E1x.0**, **E1x.1** | **10M08** Acidocétose et coma diabétique |
| **E1x.6**, **E1x.7**, **E1x.9** | **10M02** Diabète, âge supérieur à 35 ans ; **10M03** âge inférieur à 36 ans |
| **E1x.2**, N08.3 | **11M15** Autres affections des reins et des voies urinaires d'origine diabétique (plus de 17 ans) |
| **E1x.3**, H36.0, H28.0 | **02M07** Autres affections oculaires d'origine diabétique (plus de 17 ans) |
| **E1x.4**, G63.2 | **01M11** Affections des nerfs crâniens et rachidiens |
| **E1x.5**, I79.2 | **05M12** Troubles vasculaires périphériques |
| **L97** | **09M06** Ulcères cutanés |
| M14.6 | **08M10** Maladies osseuses et arthropathies spécifiques |
| **E16.0**, E15 | **10M16** Troubles métaboliques (plus de 17 ans) |
| **Z09.8** + DR **E1x.9** | **10M13** Explorations et surveillance pour affections endocriniennes et métaboliques |
| **Z45.1** | **05M17** Autres affections de l'appareil circulatoire |
| G99.0 | **01M12** Autres affections du système nerveux |
| Z71.3 | **23M06** Autres facteurs influant sur l'état de santé |
| T38.3 | **21M10** Effets toxiques des médicaments (plus de 17 ans) |

> 💡 Avec un DP **Z09.8**, c'est le **DR** qui choisit la CMD. Un DR E1x.3 (œil) envoie le séjour en CMD 02, un DR E1x.9 en CMD 10. Le DR se choisit sur le motif du bilan, pas sur le résultat du groupage.

## 2.11 Ce qui change en 2027

Vérifié le 31 décembre 2026 sur les versions provisoires :

- **guide méthodologique MCO 2027** : les passages sur le diabète sont identiques à 2026 ;
- **CIM-10 FR 2027** : aucun code du diabète n'est modifié ; les quatre codes ajoutés concernent la dialyse et la radiothérapie ;
- **manuel des GHM 2027** : pas encore paru à notre connaissance. Les niveaux de CMA et les racines de ce module sont ceux de **2026**.

## 2.12 Erreurs fréquentes

| Erreur | Correction |
|---|---|
| Type 2 sous insuline codé E10 | **E11.-0** |
| E11.90 pour une insuline donnée seulement pendant le séjour | **E11.98** |
| E11.90 pour un analogue du GLP-1 injectable | **E11.98** |
| « Déséquilibré » codé .8 ou .6 | **.9** |
| E1x.2 sans N08.3, ou N08.3 sans E1x.2 | Toujours les **deux** codes |
| .7 dès qu'il y a deux complications | Un couple de codes **par complication** |
| Mal perforant plantaire codé E1x.5 seul | **L97 + G63.2 + E1x.4** |
| Gangrène diabétique codée R02 seul | **E1x.5** + I79.2 |
| E87.2 en plus d'une acidocétose diabétique | **E1x.1** suffit |
| E15 chez un diabétique | **E16.0**, ou **E1x.0** en cas de coma |
| Diabète en DP pour un simple bilan annuel | **Z09.8**, diabète en DR |
| Z09.8 par réflexe, alors que le bilan a conduit à une **rupture** de prise en charge | **Le diabète** en DP |
| Diabète en DP parce qu'on a augmenté les doses | **Z09.8**, diabète en DR |
| Diabète gestationnel codé E14 | **O24.4** |

➡️ Suite : [Arbres de décision](03-arbres-decision.md)
