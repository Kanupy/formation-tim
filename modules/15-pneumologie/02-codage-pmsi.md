# 2. Codage PMSI MCO en pneumologie

> 📚 Vérifié sur les référentiels **2026** : CIM-10 FR à usage PMSI, **guide méthodologique MCO 2026** (BO du 29 avril 2026), **fascicule de codage ATIH « Maladies infectieuses »** (mise à jour 2023), **manuel des GHM 2026** (annexes des CMA et listes d'exclusion ; CMD 04), **CCAM descriptive à usage PMSI 2026** et **CoCoA 2026**. Les numéros AGORA cités sont ceux repris par CoCoA, sauf la réponse sur BPCO et pneumopathie (2.3).

## 2.1 La règle de départ : la maladie d'abord, la gravité ensuite

Un essoufflement qui amène aux urgences est un **symptôme**. Si le séjour en trouve la cause, la **cause** est le DP.

> 📖 **Guide méthodologique 2026, règles D1 et D7** : une **détresse respiratoire révélatrice d'une infection pulmonaire** relève de la situation de diagnostic. « Le DP est l'infection pulmonaire. »

L'insuffisance respiratoire aiguë (**J96.0-**) se place donc presque toujours en **DAS**, derrière la pneumopathie, la BPCO ou l'embolie qui l'explique.

| Motif d'entrée | Diagnostic retenu | DP | DAS |
|---|---|---|---|
| Fièvre et toux | Pneumopathie à pneumocoque | **J13** | |
| Détresse respiratoire | Pneumopathie sans germe | **J18.9** | **J96.0-** si les critères sont réunis |
| Essoufflement | Exacerbation de BPCO | **J44.1** ou **J44.0** | **J96.0-** si les critères sont réunis |
| Douleur thoracique | Embolie pulmonaire | **I26.-** | |
| Essoufflement | Aucune cause trouvée | Le symptôme : **R06.0** | |

## 2.2 Les pneumopathies

### Choisir le code selon le germe

| Germe ou contexte | Code | CMA 2026 |
|---|---|---|
| **Pneumocoque** | **J13** | 3 |
| ***Haemophilus influenzae*** | **J14** | 4 |
| ***Klebsiella*** / ***Pseudomonas*** | **J15.0** / **J15.1** | 4 |
| **Staphylocoque** | **J15.2** | 4 |
| Streptocoque B / autres streptocoques | **J15.3** / **J15.4** | 4 |
| ***Escherichia coli*** / autres Gram négatif | **J15.5** / **J15.6** | 4 |
| ***Mycoplasma pneumoniae*** | **J15.7** | 2 |
| Autres bactéries / bactérie non précisée | **J15.8** / **J15.9** | 3 / 2 |
| *Chlamydia* | **J16.0** | 3 |
| **Légionelle** | **A48.1** (et non J15.8) | 3 |
| **Virus** : VRS / métapneumovirus / autre | **J12.1** / **J12.3** / **J12.8** | 2 |
| **Pneumocystose** | **B48.5† + J17.2\*** | 4 et 3 |
| **Aspergillose** invasive / autre pulmonaire | **B44.0** / **B44.1** | 4 / 2 |
| **Inhalation** (« fausse route ») | **J69.0** | 4 |
| **Sans germe** : bronchopneumopathie / lobaire / autre / SAI | **J18.0** / **J18.1** / **J18.8** / **J18.9** | 2 |

- **Le code qui nomme le germe suffit** : pas de B95 à B98 en plus. Une pneumopathie à *Mycoplasma* se code J15.7, sans B96.0.
- **Grippe, COVID-19, tuberculose, coqueluche** ont leurs propres codes : voir plus bas.
- **Bactérie résistante** : on ajoute le code U82 ou U83 si la résistance est **mentionnée par le laboratoire** et qu'elle a **changé le traitement** ou imposé un isolement spécifique. Exemple : pneumopathie à staphylocoque doré résistant à la méticilline, **J15.2 + U82.100**.

> ⚠️ **J18.9 est un code d'attente.** Avant de le garder, relire les crachats, les antigènes urinaires, les PCR et les hémocultures, y compris les résultats arrivés **après la sortie**. Le médecin doit retenir le germe comme responsable : un germe isolé dans un crachat peut être un simple portage.

### Ne pas confondre les étages

| Diagnostic écrit | Code | CMA |
|---|---|---|
| Bronchite aiguë, encombrement bronchique | **J20.-** | 2 (J20.1 : 3) |
| Infection respiratoire basse, sans précision | **J22** | non |
| Pneumopathie | **J12 à J18** | 2 à 4 |
| Abcès du poumon avec pneumopathie | **J85.1** | 4 |
| Pyothorax (empyème) sans fistule | **J86.9** + germe | 4 |

« Infection pulmonaire » ou « surinfection » sans autre détail : **demander** s'il s'agit d'une bronchite ou d'une pneumopathie.

### La pneumopathie d'inhalation

**J69.0** comprend la pneumopathie « par aspiration » d'aliments, de salive, de vomissements, ou sans précision.

- Le mot **« inhalation »** ou « fausse route » doit être écrit par le médecin. Un foyer de la base droite ne suffit pas.
- Pendant une **anesthésie**, l'inhalation de liquide gastrique se code **J95.4** (syndrome de Mendelson).
- La cause se code aussi si elle est prise en charge : séquelles d'AVC, maladie de Parkinson, démence, dysphagie **R13**.

> ⚠️ **Le grand piège de J69.0 en DP** : ce code exclut **J96.0-**, J96.1-, **J80**, l'épanchement J91, le pneumothorax, **F05.-** et la plupart des troubles de conscience de la liste des CMA. Un séjour très lourd peut ainsi rester sans CMA. On code tout quand même, et on cherche ce qui compte : dénutrition, sepsis, choc, embolie, germe résistant.

### Grippe et COVID-19

| Situation | Code |
|---|---|
| Grippe saisonnière **confirmée**, avec pneumopathie | **J10.0** |
| Grippe saisonnière confirmée, autres signes respiratoires | **J10.1** |
| Grippe **clinique**, virus non identifié, avec / sans pneumopathie | **J11.0** / **J11.1** |
| **COVID-19 respiratoire**, virus identifié / non identifié | **U07.10** / **U07.11** |
| Pneumonie de la COVID-19 | **U07.10 + J12.8** |
| COVID-19 sans signe respiratoire au premier plan, virus identifié / non identifié | **U07.14** / **U07.15** |
| Porteur **asymptomatique** | **U07.12** |

- **J09** est réservé aux virus grippaux zoonotiques ou pandémiques (H5N1…), pas à la grippe saisonnière.
- Les codes U07.1- ne sont **pas des CMA** : ce sont J12.8 et J96.0- qui décrivent la gravité.
- **U07.13** ne s'emploie qu'en DAS ; **U07.2** n'est pas utilisable.

### Pneumopathie après une intervention

> 📖 **Guide méthodologique 2026, page 87** : « pneumonie postopératoire : **J18.9, T81.4, Y83.–** ». Pas de J95.8, trop imprécis.

On remplace J18.9 par le code du germe quand il est connu. **Y95** s'ajoute si le caractère nosocomial est écrit. T81.4 est **interdit en DP**.

### Pneumopathie grave : sepsis et soins critiques

Le fascicule ATIH donne l'exemple d'une pneumopathie sans germe avec choc septique : DP **J18.8**, DAS **A41.9** et **R57.2**.

> 📌 **Règle de l'établissement (modules 03 et 06)** : quand le **sepsis** ou le **choc septique** motive l'admission en **soins critiques**, il devient le DP du RUM et la pneumopathie passe en DAS. Hors soins critiques, le DP reste la pneumopathie.

## 2.3 BPCO et asthme

| Situation | Code | CMA |
|---|---|---|
| BPCO **avec infection aiguë des voies respiratoires inférieures** (« surinfectée ») | **J44.0** | 3 |
| **Exacerbation** de BPCO, sans infection précisée | **J44.1** | 2 |
| BPCO **stable**, prise en charge pendant le séjour | **J44.8** (bronchite chronique obstructive) ou **J44.9** | non |
| Emphysème **sans** BPCO | **J43.-** | non |
| Dilatation des bronches | **J47** | 2 |
| Asthme | **J45.-** | non |
| **Asthme aigu grave**, état de mal asthmatique | **J46** | non |

> 📖 **Guide méthodologique 2026, règle D6** : quand la CIM-10 a un code spécial pour la poussée aiguë, il est le DP, et non la maladie chronique. Exemples du guide : exacerbation de BPCO **J44.1**, état de mal asthmatique **J46**.

- **BPCO et bronchite aiguë** : **J44.0** seul. La CIM-10 exclut J44.0 et J44.1 du groupe J20-J22 (voir plus bas).
- **BPCO et grippe** : la CIM-10 exclut la grippe de J44.0. On code la grippe **J10.-**, avec J44.1 si l'exacerbation est écrite, ou J44.9.
- « **Asthme obstructif chronique** » se code en **J44**, pas en J45.
- **Asthme aigu grave avec insuffisance respiratoire aiguë** : DP **J46**, DAS **J96.0-** si les critères sont réunis (AGORA n° 123106). Avec un DP J46, J96.0- compte. Avec un DP **J45.-**, elle ne compte **pas** : bien distinguer la crise simple de l'asthme aigu grave.
- **BPCO et apnées du sommeil** (*overlap syndrome*) : J44.- **et** G47.3 (AGORA n° 68175).
- **Tabac** : F17.2 en cas de dépendance, F17.3 en cas de syndrome de sevrage. Ce ne sont pas des CMA.

### Pneumopathie chez un patient atteint de BPCO

Les deux codes **s'associent** : l'infection et la maladie chronique se codent **séparément**. Le DP dépend de la **situation clinique** et des diagnostics de sortie.

> 📖 **Réponse AGORA sur ce cas** (elle renvoie à la réponse n° 213824). Une exacerbation est l'aggravation de la maladie chronique ; elle n'équivaut pas à une infection superposée, même si une infection peut la déclencher. L'ATIH parle de **propositions** : les consignes ne sont « pas encore précisées ».

| Diagnostics de sortie | DP | DAS |
|---|---|---|
| **Insuffisance respiratoire aiguë** avec hypoxie sur BPCO, et pneumopathie **sans germe** | **J44.1** | **J18.-**, et **J96.0-** si les critères sont réunis |
| **Pneumopathie à germe identifié** (exemple : pneumocoque) **et exacerbation** de BPCO | **J13** | **J44.1** |
| **Pneumopathie**, avec une BPCO **sous-jacente**, sans exacerbation écrite | La **pneumopathie** | **J44.0** |

- **Deux questions à poser** : le médecin a-t-il écrit une **exacerbation** ? Qu'est-ce qui a surtout motivé la prise en charge, la **décompensation** de la BPCO ou l'**infection** ?
- Ces lignes sont des exemples, pas une règle automatique. Un dossier qui n'y ressemble pas se discute avec le **médecin DIM**.
- J44.- et la pneumopathie **s'excluent** comme CMA, dans les deux sens : **J96.0-** est alors le code qui décrit la gravité.
- La **racine** suit le DP : **04M20** avec J44.1, **04M05** avec J13 ou J18.- (04M07 pour J15.0, J15.1, J15.2).

La condition est la même partout : une **pneumopathie écrite**, avec une image.

### Surinfection bronchique sans pneumopathie

Crachats purulents, radiographie sans foyer : ce module retient **J44.0 seul**, en DP si c'est le motif du séjour. La CIM-10 exclut en effet J44.0 et J44.1 du groupe J20-J22.

> ⚠️ La même réponse AGORA propose aussi **J20.- en DP et J44.0 en DAS** pour une surinfection bronchique sur BPCO. Cette association contredit la note d'exclusion de la CIM-10 : à valider avec le médecin DIM.

## 2.4 L'insuffisance respiratoire

### J96.0- : deux conditions à réunir

> 📖 **Guide méthodologique 2026** (« Insuffisance respiratoire de l'adulte »). J96.0 nécessite :
>
> 1. **la mention** dans le dossier d'une insuffisance ou d'une décompensation respiratoire aiguë, ou d'une **détresse respiratoire** ;
> 2. **et la constatation**, au cours du séjour, d'une **SaO₂ inférieure à 90 %** ou d'une **PaO₂ inférieure à 60 mmHg en air ambiant**.
>
> Le critère des gaz du sang « ne s'impose pas en cas de ventilation artificielle ».

| Dossier | J96.0- ? |
|---|---|
| « Insuffisance respiratoire aiguë », PaO₂ 52 en air ambiant | **Oui** |
| « Désaturation à 86 % en air ambiant », rien d'autre | **Non** : la mention manque. Interroger le médecin |
| « Détresse respiratoire », PaO₂ 75 sous 6 L d'oxygène, aucune mesure en air ambiant | **À chercher** : feuille du SAMU, mesure à l'arrivée |
| « Détresse respiratoire », intubé à l'arrivée | **Oui** |
| Hypoxémie isolée, non rattachée à une maladie | **R79.8** (AGORA n° 69691) |

Chez l'**enfant**, il n'y a pas de seuil imposé : l'avis du clinicien prime (AGORA n° 152266).

### Le cinquième caractère

| Type | Aiguë | Chronique obstructive | Chronique restrictive |
|---|---|---|---|
| **I, hypoxique** : le CO₂ n'est pas élevé | **J96.00** | **J96.100** | **J96.101** |
| **II, hypercapnique** : le CO₂ est élevé | **J96.01** | **J96.110** | **J96.111** |
| **Non précisé** | **J96.09** | **J96.190** | **J96.191** |
| Niveau CMA | 3 | 2 | 2 |

- **J96.1-** (chronique) demande une insuffisance respiratoire chronique ou une maladie respiratoire chronique **écrite**, **et** une PaO₂ inférieure à 60 mmHg en air ambiant **de manière prolongée**. « BPCO sévère » seul ne suffit pas.
- Hypoxique **et** hypercapnique : un **seul** code, la forme dominante, en principe hypercapnique (AGORA n° 97289).
- **Acidose respiratoire** écrite et prise en charge : **E87.2** (CMA 2).

### Les codes qui remplacent J96.0-

| Situation | Code | CMA |
|---|---|---|
| **SDRA** | **J80**, sans J96.0- : la CIM-10 exclut le SDRA de J96 | 4 |
| Ventilation prolongée en **post-opératoire immédiat** | **J95.1** (chirurgie thoracique) / **J95.2** (autre chirurgie), pas J96.0 (AGORA n° 61357) | 2 |
| **Œdème pulmonaire cardiogénique** | **I50.1-**, jamais J81 ; J96.0- en plus si présente (AGORA n° 97879) | 2 |
| Arrêt respiratoire | **R09.2** | 2 |

> 💡 J80 est codable **même sans ventilation mécanique**, dès que le médecin a posé le diagnostic (AGORA n° 255283).

### Ventilation à domicile et appareillage

| Situation | Codage |
|---|---|
| Dépendance à un respirateur par **trachéotomie** | **Z99.1+0** (CMA 2) |
| Dépendance à un respirateur par **masque nasal** | **Z99.1+1** (non CMA) |
| Dépendance à un respirateur, autre moyen | **Z99.1+8** (CMA 2) |
| Ventilation nocturne pour apnées du sommeil | **Z99.8** |
| Séjour pour **mettre en place ou régler une VNI** | DP **Z46.8**, DR la maladie respiratoire (AGORA n° 26590) |
| Séjour pour **polysomnographie** | DP **Z04.801**, quel que soit le résultat ; DR **G47.3** si le syndrome est trouvé |
| Syndrome d'hypoventilation de l'obèse | **E66.2-**, et non G47.3 |

⚠️ **Z99.1 ne s'emploie pas en phase aiguë** : il décrit un patient dont la survie dépend durablement de l'appareil.

## 2.5 L'embolie pulmonaire

| Situation | Code | CMA |
|---|---|---|
| **Avec** cœur pulmonaire aigu | **I26.0** | 3 |
| **Sans** cœur pulmonaire aigu, ou sans précision | **I26.9** | 3 |
| Phlébite de la veine **fémorale** | **I80.1** | 4 |
| Phlébite d'une **autre veine profonde** de la jambe | **I80.2** | 3 |
| Embolie pendant la **grossesse**, l'accouchement, les suites | **O88.2**, pas I26 | 2 |
| Hypertension pulmonaire **chronique** après embolies | **I27.2** | 2 |

- **I26.0** suppose que le médecin ait écrit « **cœur pulmonaire aigu** » (ou une formule équivalente qu'il confirme). « Ventricule droit dilaté » ou « troponine positive » dans un compte rendu : **poser la question**.
- Les deux codes ont le même niveau et la même racine. Mais **I26.0** figure dans la liste qui ouvre le **supplément de soins intensifs ou de surveillance continue**, et **I26.9 n'y figure pas** : voir le [module 09](../09-soins-critiques/02-supplements-et-codage.md).
- La **phlébite** associée se code en DAS, mais elle ne compte pas comme CMA derrière un DP I26.-.

> 📌 **Embolie grave avec choc : règle de l'établissement (module 03).** Le choc obstructif se code **R57.8**.
>
> - Admission en **soins critiques** pour ce choc : DP **R57.8**, DAS **I26.0**.
> - Hors soins critiques : DP **I26.0**, DAS **R57.8**.

### Après une intervention

| Contexte | Codage |
|---|---|
| Après pose d'une **prothèse de hanche ou de genou** | **I26.- + T84.8 + Y83.1** |
| Après une autre intervention | **I26.- + T81.7 + Y83.-** |

La consigne reprise par CoCoA écarte **T81.7** après une prothèse articulaire : T84.8 est plus précis. Le code T se place en DAS : la nature de la complication passe avant (guide 2026, pages 86-87).

### Embolie ancienne

Un patient qui prend encore des anticoagulants pour une embolie **passée**, sans nouvel épisode, n'a plus I26.- : on code **Z86.71** (antécédent circulatoire) et **Z92.1** (anticoagulants au long cours).

## 2.6 Plèvre, saignement et autres diagnostics fréquents

| Situation | Code | CMA |
|---|---|---|
| Épanchement pleural, non classé ailleurs | **J90** | 2 |
| Épanchement au cours d'une maladie classée hors du chapitre J (insuffisance cardiaque, cancer…) | **J91\*** | 2 |
| Pneumothorax spontané **suffocant** / autre spontané | **J93.0** / **J93.1** | 2 |
| Pneumothorax **traumatique** | **S27.0-** | 2 |
| Pneumothorax compliquant une intervention thoracique | **S27.01 + T81.2 + Y83.-** (exemple du guide) | 2 |
| Hémothorax non traumatique | **J94.2** | 3 |
| Hémoptysie | **R04.2** | 2 |
| Atélectasie | **J98.1** | 2 |
| Fibrose pulmonaire | **J84.1** | 2 |
| Fonctionnement défectueux d'une trachéotomie, bouchon muqueux | **J95.0** | 4 |

- **J91** : l'épanchement peut être codé en DAS dès qu'il est **mentionné**, quelle que soit son abondance. L'imagerie suffit (AGORA n° 64986).
- Séjour pour **évacuer un épanchement** : l'épanchement (J90, J91 ou J94.-) est le DP.
- **Cancer bronchique** (C34.-) : bilan, chimiothérapie, métastases et soins palliatifs suivent les règles de la cancérologie, non traitées ici.

## 2.7 CMA : les pièges des listes d'exclusion

Une CMA n'agit que si le **DP** n'est pas dans sa liste d'exclusion. Source : annexes du manuel des GHM 2026, volume 1.

| DAS (niveau) | DP pneumopathie **J13, J15.-, J18.-** | DP inhalation **J69.0** | DP BPCO **J44.0, J44.1** | DP embolie **I26.-** |
|---|---|---|---|---|
| **J96.0-** (3) | **oui** | **non** | **oui** | **oui** |
| **J96.1-** (2) | oui | **non** | oui | oui |
| **J80** SDRA (4) | oui | **non** | oui | oui |
| **J90** épanchement (2) | oui | oui | oui | oui |
| **J86.9** pyothorax (4) | **non** | **non** | **non** | oui |
| **J44.0** (3), **J44.1** (2) | **non** | **non** | | oui |
| **Pneumopathies** J13 à J18, J69.0 (2 à 4) | **non** | **non** | **non** | **oui** |
| **I26.-** (3) | oui | oui | oui | |
| **I80.1** (4), **I80.2** (3) | oui | oui | oui | **non** |
| **R57.2** choc septique (4) | oui | oui | oui | oui |
| **A40.3, A41.0, A41.5** (4) | oui | oui | oui | oui |
| **A41.9** (3) | **non** | **non** | **non** | **non** |
| **I50.12** (2) | **non** | **non** | **non** | oui |
| **F05.0** confusion (3) | oui | **non** | oui | oui |
| **E43, E44.0** dénutrition (3) | oui | oui | oui | oui |
| **E87.2** acidose (2) | oui | oui | oui | oui |

À retenir :

- **Pneumopathie et BPCO se neutralisent** : l'une en DP, l'autre en DAS ne compte pas. C'est **J96.0-** qui décrit la gravité.
- **J96.0- et J80** ne comptent pas derrière un DP **J69.0**, et s'excluent entre eux.
- Derrière un DP **J44.0** ou **J44.1**, le germe **B96.5** (*Pseudomonas*, niveau 4) et **B95.6** (staphylocoque doré, niveau 3) comptent. B95.3 et B96.2 ne comptent pas.
- **J44.9, J45.-, J46, G47.3, F17.-, J22 et U07.1-** ne sont **jamais** des CMA.
- Les codes de résistance en situation d'infection (**U82.100**, **U82.2+0**) n'ont **aucun DP exclu**.

> 💡 On code ce qui est vrai et pris en charge, **que cela compte ou non**. On ne choisit jamais le DP d'après les CMA.

## 2.8 Actes et groupage

### Les actes

| Geste | Code CCAM | Attention |
|---|---|---|
| **VNI** pour insuffisance respiratoire aiguë | **GLLD019** | Au moins **2 heures cumulées** en 12 heures |
| Ventilation **continue** au masque facial | **GLLD012** | Par 24 heures |
| **CPAP** | **GLLD003** | Par 24 heures, sans aide inspiratoire |
| **Oxygène** avec surveillance **continue** de l'oxymétrie | **GLLD017** | Par 24 heures, hors ventilation mécanique |
| Intubation / ventilation intratrachéale | **GELD004** / **GLLD015**, **GLLD008** | Selon la PEP et la FiO₂, par 24 heures |
| **Fibroscopie bronchique** / avec lavage alvéolaire | **GEQE007** / **GEQE004** | Patient intubé : GEQE012 / GEQE009 |
| Ponction pleurale / évacuation / **drainage** | **GGHB001** / **GGJB002** / **GGJB001** | Sans guidage |
| Débridement d'une collection pleurale septique par **thoracoscopie** | **GGJC001** | Racine **chirurgicale 04C04** |
| **Fibrinolyse in situ** / retrait du caillot par cathéter | **DFNF001** / **DFNF002** | La fibrinolyse par perfusion dans une veine n'est **pas** DFNF001 |
| Spirométrie standard / avec gaz du sang | **GLQP012** / **GLQP008** | |
| Polygraphie nocturne / polysomnographie | **GLQP007** / **AMQP010** et suivants | |
| Scanner du thorax injecté / **angioscanner** thoracique | **ZBQH001** / **ECQH010** | |

L'oxygène à **haut débit** n'a pas de libellé propre dans la CCAM 2026.

### Le groupage

| DP | Racine (adulte, sans acte classant) |
|---|---|
| Pneumopathies **J12 à J14, J15.3 à J15.9, J16, J18.-, A48.1** | **04M05** Pneumonies et pleurésies banales |
| **J15.0** *Klebsiella*, **J15.1** *Pseudomonas*, **J15.2** staphylocoque, **J69.0**, J85.-, J86.-, **U07.10** | **04M07** Infections et inflammations respiratoires |
| Grippe **J10.-, J11.-** | **04M25** Grippes |
| **J44.0, J44.1** | **04M20** BPCO surinfectées |
| **J44.8, J44.9**, J43.-, J47, **J96.1-** | **04M08** Bronchopneumopathies chroniques |
| **J45.-, J46**, J20.- | **04M03** Bronchites et asthme (adulte) |
| **I26.-** | **04M10** Embolies pulmonaires |
| **J96.0-, J80, J81** | **04M13** Œdème pulmonaire et détresse respiratoire |
| **J93.-** / **J90, J91** | **04M12** Pneumothorax / **04M17** Épanchements pleuraux |
| Z09.- avec DR respiratoire | **04M22Z** Explorations et surveillance |

- **Le germe peut changer la racine** : une pneumopathie à staphylocoque (04M07) n'est pas une pneumonie « banale » (04M05).
- **L'exacerbation J44.1 est classée en 04M20**, avec les BPCO surinfectées.
- L'**âge** augmente parfois le niveau : après 79 ans pour l'embolie (04M10), après 69 ans pour l'asthme (04M03). Il n'agit **pas** en 04M05 ni en 04M20.
- Un **décès en moins de 2 jours** classe en **04M24E**.

**Tarifs publics 2026** (secteur public, hors coefficients) :

| Racine | Niveau 1 | Niveau 2 | Niveau 3 | Niveau 4 |
|---|---|---|---|---|
| **04M05** pneumonies | 2 284,79 € | 3 757,21 € | 5 289,02 € | 7 979,51 € |
| **04M07** infections respiratoires | 2 733,77 € | 4 739,87 € | 7 354,07 € | 9 762,45 € |
| **04M20** BPCO surinfectées | 1 982,88 € | 4 008,82 € | 5 909,97 € | 8 122,14 € |
| **04M10** embolies | 3 346,83 € | 4 283,60 € | 6 057,08 € | 8 163,06 € |

Rappel : il faut au moins **3 nuits** pour le niveau 2, **4** pour le niveau 3, **5** pour le niveau 4 (voir le [module 00](../00-pmsi-t2a/02-financement-t2a.md)).

## 2.9 Ce qui change en 2027

Vérifié le 31 décembre 2026 sur les textes en ligne :

| Texte 2027 | Pour la pneumologie |
|---|---|
| **Guide méthodologique MCO 2027** (provisoire) | Texte sur l'insuffisance respiratoire, règles D1, D6 et D7 : **identiques** |
| **CIM-10 FR 2027** | **Aucun** code respiratoire ajouté ou supprimé. Les seuls ajouts concernent la dialyse et la radiothérapie |
| **Manuel des GHM 2027** | **Pas trouvé** : les niveaux de CMA, listes d'exclusion, racines et tarifs de ce module sont ceux de **2026** et seront à revérifier |

## 2.10 Erreurs fréquentes

| Erreur | Correction |
|---|---|
| J96.0- en DP alors que la cause est trouvée | DP = la **cause**, J96.0- en DAS |
| J96.0- sur une simple « désaturation » | Il faut la **mention** du médecin **et** le critère en air ambiant |
| J96.0- avec J80 | **J80** seul |
| J96.1- parce que la BPCO est « sévère » | PaO₂ inférieure à 60 mmHg **prolongée** nécessaire |
| Exacerbation de BPCO codée J44.9 | **J44.1**, ou **J44.0** si infection |
| J44.0 et J20.9 ensemble | **J44.0** seul (voir la réserve en 2.3) |
| Pneumopathie chez un BPCO : un seul des deux codes | **Associer** J44.0 ou J44.1 et la pneumopathie ; le DP dépend du contexte |
| J18.9 alors que le germe est au laboratoire | **J13, J14, J15.-**, A48.1… |
| Légionellose codée J15.8 | **A48.1** |
| Fausse route codée J18.9 | **J69.0** si l'inhalation est écrite |
| J15.1 avec B96.5 | Le germe est déjà nommé : **J15.1** seul |
| Grippe saisonnière codée J09 | **J10.-** si confirmée, **J11.-** sinon |
| Pneumonie de la COVID-19 codée U07.10 seul | Ajouter **J12.8** |
| I26.9 alors que le « cœur pulmonaire aigu » est écrit | **I26.0** |
| I26.- chez une femme enceinte | **O88.2** |
| Œdème pulmonaire cardiogénique codé J81 | **I50.1-** |
| Anticoagulants pour une embolie ancienne codée I26.9 | **Z86.71** et **Z92.1** |

➡️ Suite : [Arbres de décision](03-arbres-decision.md)
