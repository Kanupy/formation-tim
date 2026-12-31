# 4. Cas pratiques

Pour chaque cas : proposer **DP, DAS**, les **actes** principaux et la **racine de GHM** attendue. Les corrigés sont repliés. Tous les dossiers sont fictifs.

---

## Cas 1 : une pneumopathie, un germe

Femme de 71 ans, hospitalisée 6 nuits en médecine pour fièvre et toux. Aux urgences, en air ambiant : SaO₂ 86 %, PaO₂ 54 mmHg, PaCO₂ 34 mmHg. Scanner : foyer du lobe inférieur gauche, petit épanchement pleural. Antigène urinaire **pneumocoque positif**. Courrier : « pneumopathie à pneumocoque avec **insuffisance respiratoire aiguë** ». Oxygène aux lunettes, amoxicilline.

<details>
<summary>Corrigé</summary>

- **DP : J13** pneumonie due à *Streptococcus pneumoniae*. L'insuffisance respiratoire est révélatrice de l'infection : elle va en DAS (règle D1).
- **DAS : J96.00** insuffisance respiratoire aiguë de type I hypoxique : elle est écrite, le critère en air ambiant est rempli, le CO₂ n'est pas élevé. **J90** pour l'épanchement s'il est mentionné par le médecin.
- **Pas de B95.3** : J13 nomme déjà le pneumocoque.
- **CMA** : J96.00 (niveau 3) et J90 (niveau 2) comptent avec un DP J13.
- **Racine : 04M05**, niveau 3 (6 nuits : la durée le permet).

</details>

---

## Cas 2 : BPCO surinfectée et VNI

Homme de 68 ans, BPCO connue, fumeur dépendant. Essoufflement et crachats purulents depuis 3 jours. Radiographie : **pas de foyer**. Gaz du sang en air ambiant : PaO₂ 48 mmHg, PaCO₂ 68 mmHg, pH 7,28. Courrier : « **exacerbation de BPCO surinfectée** avec insuffisance respiratoire aiguë hypercapnique et acidose respiratoire ». VNI au masque 6 heures le premier jour, 5 heures le deuxième. Séjour de 7 nuits en pneumologie.

<details>
<summary>Corrigé</summary>

- **DP : J44.0** maladie pulmonaire obstructive chronique avec infection aiguë des voies respiratoires inférieures.
- **DAS : J96.01** insuffisance respiratoire aiguë de type II hypercapnique ; **E87.2** acidose ; **F17.2** dépendance au tabac si elle est prise en charge.
- **Pas de J20.9** : la CIM-10 exclut J44.0 et J44.1 du groupe J20-J22 (voir la réserve en [2.3](02-codage-pmsi.md#23-bpco-et-asthme)). **Pas de J44.1** en plus.
- **Pas de J96.1-** : aucune insuffisance respiratoire **chronique** n'est écrite.
- **Acte : GLLD019**, au moins 2 heures cumulées sur 12 heures, à coder pour chaque période qui remplit la condition.
- **CMA** : J96.01 (3) et E87.2 (2) comptent avec un DP J44.0.
- **Racine : 04M20**, niveau 3.

</details>

---

## Cas 3 : BPCO et pneumopathie, trois patients

Trois patients ont une BPCO connue et un **foyer de pneumopathie** au scanner. Seul le courrier change.

- **Patient A** : « insuffisance respiratoire aiguë hypoxique sur **décompensation de BPCO**, pneumopathie sans germe retrouvé ». PaO₂ 51 mmHg en air ambiant, PaCO₂ 40 mmHg. Le séjour est centré sur la détresse respiratoire. 6 nuits.
- **Patient B** : « **pneumonie à pneumocoque** avec exacerbation de BPCO ». SaO₂ à 93 % en air ambiant. Le séjour est centré sur l'infection. 5 nuits.
- **Patient C** : « pneumopathie à ***Haemophilus influenzae*** chez un patient porteur d'une BPCO ». Aucune exacerbation écrite, SaO₂ à 94 % en air ambiant. 4 nuits.

<details>
<summary>Corrigé</summary>

- **Patient A** : DP **J44.1** ; DAS **J18.9** et **J96.00**. J96.00 (niveau 3) compte, J18.9 ne compte pas. **Racine 04M20**, niveau 3.
- **Patient B** : DP **J13** ; DAS **J44.1**. J44.1 ne compte pas. **Racine 04M05**, niveau 1.
- **Patient C** : DP **J14** ; DAS **J44.0**. J44.0 ne compte pas. **Racine 04M05**, niveau 1.
- **Pas de J96.0-** pour B et C : rien n'est écrit et la saturation dépasse 90 %. **Pas de B95.3 ni de B96.3** : J13 et J14 nomment le germe.
- Leçon : la BPCO et la pneumopathie se codent **toutes les deux**. Le contexte clinique choisit le DP, jamais les CMA.
- Ces trois codages suivent les **propositions** d'une réponse AGORA, et non une consigne ferme : voir [2.3](02-codage-pmsi.md#23-bpco-et-asthme).

</details>

---

## Cas 4 : fausse route

Homme de 86 ans, maladie de Parkinson, hospitalisé 9 nuits en gériatrie. Fièvre après un repas, SaO₂ 84 % en air ambiant. Courrier : « **pneumopathie d'inhalation**, détresse respiratoire aiguë, **confusion** due à l'infection, dénutrition sévère traitée par compléments ». L'orthophoniste confirme les troubles de la déglutition.

<details>
<summary>Corrigé</summary>

- **DP : J69.0** pneumopathie due à des aliments et des vomissements.
- **DAS : J96.00** (« détresse respiratoire » écrite et saturation inférieure à 90 % ; **J96.09** en l'absence de mesure du CO₂) ; **F05.0** pour la confusion ; **E43** dénutrition sévère ; **G20** maladie de Parkinson ; **R13** dysphagie.
- **CMA** : avec un DP J69.0, **J96.0- et F05.0 ne comptent pas**. C'est **E43** (niveau 3) qui décrit la gravité. Ses critères diagnostiques doivent être dans le dossier.
- **Racine : 04M07** infections et inflammations respiratoires, niveau 3.
- Piège : coder J18.9 « pour que J96.0- compte » serait faux. L'inhalation est écrite.

</details>

---

## Cas 5 : embolie pulmonaire, un mot qui change tout

Femme de 59 ans, admise 5 nuits en **unité de soins intensifs** pour douleur thoracique et malaise. Angioscanner : embolie pulmonaire bilatérale, **ventricule droit dilaté**. Échographie du cœur : hypertension pulmonaire, troponine élevée. PA 125/75. Doppler : phlébite de la veine **poplitée**. Courrier : « embolie pulmonaire de risque intermédiaire élevé ».

<details>
<summary>Corrigé</summary>

- **Question au médecin** : s'agit-il d'un **cœur pulmonaire aigu** ? Le TIM ne le déduit pas seul d'une image.
- S'il confirme : **DP I26.0** ; sinon, **I26.9**.
- **DAS : I80.2** phlébite d'autres vaisseaux profonds des membres inférieurs.
- **Pas de R57.8** : la pression est normale, il n'y a pas de choc.
- **Actes** : **ECQH010** angioscanner, **DZQM006** échographie du cœur, **EJQM003** doppler veineux.
- **CMA** : I80.2 (niveau 3) est **exclue** par le DP I26.-. Le séjour est au niveau 1, sauf autre CMA.
- **Racine : 04M10**, avec I26.0 comme avec I26.9.
- **Pourquoi poser la question ?** I26.0 est dans la liste des diagnostics du supplément de soins intensifs, I26.9 non (voir le [module 09](../09-soins-critiques/02-supplements-et-codage.md)).

</details>

---

## Cas 6 : embolie après une prothèse

Homme de 66 ans, opéré d'une prothèse de genou il y a 12 jours, **réhospitalisé** en médecine pour essoufflement. Angioscanner : embolie pulmonaire droite, sans retentissement sur le cœur. Doppler normal. Courrier : « embolie pulmonaire **post-opératoire** ». Anticoagulant, sortie après 3 nuits.

<details>
<summary>Corrigé</summary>

- **DP : I26.9** embolie pulmonaire sans mention de cœur pulmonaire aigu : on code d'abord la nature de la complication.
- **DAS : T84.8** autres complications de prothèses, implants et greffes orthopédiques internes ; **Y83.1** intervention avec implantation d'une prothèse interne.
- **Pas de T81.7** : la consigne reprise par CoCoA l'écarte pour une prothèse articulaire.
- **Racine : 04M10.**

</details>

---

## Cas 7 : pneumopathie à l'hôpital, trois unités

Femme de 63 ans. **RUM 1**, chirurgie digestive : colectomie pour cancer du côlon. Au 4ᵉ jour : fièvre, foyer au scanner. « **Pneumopathie postopératoire nosocomiale** ». Au 6ᵉ jour, mutation en **réanimation** pour **SDRA** : intubation, ventilation avec PEP à 12 pendant 5 jours civils, décubitus ventral. Lavage bronchioloalvéolaire : *Pseudomonas aeruginosa*. Pas de sepsis selon le réanimateur. **RUM 3** : retour en chirurgie.

<details>
<summary>Corrigé</summary>

- **RUM 1** : DP = le **cancer du côlon**, motif de l'intervention. DAS **J15.1** pneumopathie due à *Pseudomonas*, **T81.4**, **Y83.-**, **Y95**. Le germe est connu avant la clôture du dossier : on ne garde pas J18.9.
- **RUM 2, réanimation** : DP **J15.1** : le SDRA est la conséquence, l'infection est la cause (règle D1). DAS **J80**, **T81.4**, **Y83.-**, **Y95**, et le cancer s'il est pris en charge.
- **Pas de J96.0-** : J80 suffit, la CIM-10 exclut le SDRA de J96. **Pas de B96.5** : J15.1 nomme le germe.
- **Actes** : **GELD004** ; **GLLD004** pour les jours avec décubitus ventral, **GLLD008** pour les autres jours (PEP supérieure à 6) ; **GEQE009** lavage chez un patient intubé.
- **CMA** : J80 (niveau 4) compte avec un DP J15.1.
- **RUM 3** : ne garder que ce qui est encore pris en charge.
- La règle de l'établissement « choc ou sepsis en DP en soins critiques » **ne s'applique pas** : il n'y a ni choc, ni sepsis.

</details>

---

## Cas 8 : trois petits séjours

- **A.** Homme de 55 ans, une nuit pour **polysomnographie** devant des ronflements. Résultat : syndrome d'apnées du sommeil.
- **B.** Femme de 70 ans, BPCO avec insuffisance respiratoire chronique connue, 2 nuits **programmées** pour **mise en place d'une VNI** à domicile. PaO₂ habituelle 52 mmHg, PaCO₂ 56 mmHg.
- **C.** Homme de 77 ans, cancer du poumon connu, hospitalisé pour **évacuer un épanchement pleural** qui l'essouffle. Ponction évacuatrice, 1 nuit.

<details>
<summary>Corrigé</summary>

- **A.** DP **Z04.801** examen et mise en observation pour polysomnographie, imposé quel que soit le résultat ; DR **G47.3** apnée du sommeil. Acte : **AMQP010** et suivants selon la durée et la vidéo.
- **B.** DP **Z46.8** mise en place et ajustement d'autres appareils précisés ; DR **J96.110** insuffisance respiratoire chronique obstructive de type II hypercapnique ; DAS **J44.9** ou **J44.8**. **Pas de J96.0-** : rien d'aigu. (AGORA n° 26590.)
- **C.** DP **J91\*** épanchement pleural au cours de maladies classées ailleurs : l'épanchement est le motif du séjour, et le cancer est classé hors du chapitre J ; DAS **C34.-**, et **C78.2** si une métastase pleurale est affirmée. Acte : **GGJB002** évacuation.

</details>

---

## Quiz express

1. « Désaturation à 87 % en air ambiant », sans autre mention : J96.0- ?
2. BPCO avec crachats purulents, radiographie sans foyer : quel code ?
3. Pneumopathie à légionelle : quel code ?
4. Pneumopathie d'inhalation en DP : J96.00 compte-t-elle comme CMA ?
5. SDRA et insuffisance respiratoire aiguë écrits dans le même RUM : quels codes ?
6. Embolie pulmonaire à 30 semaines de grossesse : quel code ?
7. Grippe A confirmée avec pneumopathie : J09, J10.0 ou J11.0 ?
8. PaO₂ basse et PaCO₂ haute chez un insuffisant respiratoire chronique : un ou deux codes J96.1- ?
9. Racine d'une pneumopathie à staphylocoque : 04M05 ou 04M07 ?
10. Asthme aigu grave avec insuffisance respiratoire aiguë : quel DP ?
11. BPCO et pneumopathie dans le même séjour : un code ou deux ?

<details>
<summary>Réponses</summary>

1. **Non** : il manque la mention d'une insuffisance ou d'une détresse respiratoire aiguë. Interroger le médecin.
2. **J44.0**.
3. **A48.1**.
4. **Non** : le DP J69.0 l'exclut. On la code quand même.
5. **J80** seul.
6. **O88.2**.
7. **J10.0**. J09 est réservé aux virus zoonotiques ou pandémiques, J11.0 à la grippe sans virus identifié.
8. **Un seul**, la forme dominante : hypercapnique en principe (AGORA n° 97289).
9. **04M07**, comme *Klebsiella* et *Pseudomonas*.
10. **J46**, avec J96.0- en DAS si les critères sont réunis.
11. **Deux** : J44.0 ou J44.1, et la pneumopathie. Le DP dépend de la situation clinique.

</details>

➡️ Suite : [Références et glossaire](05-references.md)
