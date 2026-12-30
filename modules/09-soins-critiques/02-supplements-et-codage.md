# 2. Les suppléments et le codage du RUM

> 📚 Conditions : article 7 de l'arrêté « prestations » du 19 février 2015, version du 1er mars 2025. Listes d'actes et de diagnostics : annexes 7 et 8, **édition 2026**. Tarifs : arrêté du 12 janvier 2026. Niveaux de CMA : manuel des GHM 2026.

## 2.1 Un supplément, c'est quoi ?

Le **GHS** paie le séjour. Le **supplément journalier** s'y **ajoute**, pour chaque journée passée dans une unité de soins critiques, si les conditions sont remplies.

| Code | Supplément | Public 2026, par jour | Privé 2026, par jour |
|---|---|---|---|
| **REA** | Réanimation | **1 034,68 €** | 796,53 € |
| **REP** | Réanimation pédiatrique | 1 172,74 € | 932,40 € |
| **STF** | Soins intensifs | **503,04 €** | 386,82 € |
| **SRC** | Surveillance continue | **399,94 €** | 307,54 € |

Ces montants s'entendent hors coefficients. Au 1er janvier 2026, les suppléments de réanimation ont été relevés de 1,25 % et le STF de 0,62 %.

![Quel supplément selon l'unité : réanimation REA si IGS II d'au moins 15 et acte marqueur, sinon STF ; soins intensifs de spécialité STF ; soins intensifs polyvalents STF et surveillance continue SRC si l'une des quatre conditions est remplie, sinon aucun supplément](images/supplements-unites.svg)

## 2.2 En réanimation : REA ou STF

Il faut **les deux** conditions :

1. un **IGS II d'au moins 15**, **âge compris** ;
2. **un acte marqueur** réalisé dans l'unité :
    - **un** acte de la **liste 1** de l'annexe 7,
    - **ou trois** réalisations de la **liste 2**, qui ne contient qu'un acte : **GLLD015**, la ventilation « facile ».

Si l'une des deux manque, le séjour en réanimation donne des **STF**, pas zéro. L'écart est de **531,64 € par jour**.

> 📖 Le texte demande que l'acte ait été « effectué » dans l'unité, pas chaque jour. Le verdict porte donc sur **tout le passage** : un seul jour de noradrénaline suffit pour que toutes les journées de ce RUM soient en REA. Le document de calcul de l'ATIH procède ainsi. On code quand même **chaque jour** d'acte.

### Les actes marqueurs les plus fréquents (liste 1)

| Fonction | Code | Libellé simplifié |
|---|---|---|
| **Circulation** | **EQLF003** | Noradrénaline, adrénaline, ou dobutamine et dopamine à plus de 8 µg/kg/min |
| | **EQLF002** | Remplissage de plus de 50 mL/kg en moins de 24 heures |
| | **EQQP004** | Suppléance par circulation extracorporelle (ECMO) |
| | **DERP004** | Choc électrique externe en urgence |
| | **DKMD001**, **DKMD002** | Massage cardiaque avec intubation |
| **Respiration** | **GLLD008** | Ventilation par sonde, PEP **supérieure à 6** ou FiO₂ **supérieure à 60 %** |
| | **GLLD004** | La même, avec **décubitus ventral** |
| | **GLLD012** | Ventilation mécanique **continue** au masque |
| | **GLLD019** | VNI au masque, au moins 2 heures cumulées sur 12 heures, pour insuffisance respiratoire aiguë |
| | **GLLD003** | CPAP |
| **Rein** | **JVJF005**, **JVJF002** | Épuration extrarénale pour insuffisance rénale **aiguë**, continue ou discontinue |
| **Sang** | **FELF004** | Globules rouges : plus d'une demi-masse sanguine en moins de 24 heures |
| | **FELF003** | Deux produits parmi plasma, plaquettes, fibrinogène… le même jour, pour suppléance de coagulopathie |
| **Cerveau** | **ABQP001** | Surveillance continue de la pression intracrânienne |
| **Don d'organes** | **EQMF003** | Suppléance d'un patient en état de mort encéphalique |

La liste 1 compte 40 actes dans l'annexe 2026.

### Ce qui n'est **pas** un acte marqueur

| Acte | Code |
|---|---|
| **Intubation** seule | GELD004 |
| Voie veineuse centrale, cathéter artériel | EPLF002, ENLF001 |
| Oxygénothérapie avec surveillance | GLLD017 |
| Dobutamine à **faible** débit | EQLF001 |
| Transfusion ordinaire | FELF011 |
| Trachéotomie | GEPA004 |

> ⚠️ **Un patient intubé n'est pas forcément en REA.** Avec une PEP de 5 et une FiO₂ de 40 %, l'acte est GLLD015 : il en faut **trois**. D'où l'importance de lire les réglages.

> 💡 **En réanimation pédiatrique** (REP), l'IGS II ne compte pas et **une seule** réalisation de GLLD015 suffit, ou un acte de la liste 1.

## 2.3 En soins intensifs de spécialité : STF

USIC, USINV, USIH et autres soins intensifs de spécialité, autorisés ou encore sous contrat : le **STF est dû chaque jour**, sans condition d'IGS II, d'acte ni de diagnostic. Le séjour doit seulement se dérouler dans une unité **correctement typée**.

## 2.4 En USIP : STF sous conditions

Depuis le 1er mars 2025, il faut **au moins une** de ces quatre conditions :

| | Condition | À vérifier |
|---|---|---|
| **1** | Transfert **direct** depuis une réanimation où le séjour a donné lieu à **REA** ou REP | Le RUM précédent |
| **2** | IGS II **hors âge d'au moins 7** **et** un diagnostic de la **liste 1** de l'annexe 8, parfois avec un acte associé | Les diagnostics, et l'acte |
| **3** | IGS II **hors âge d'au moins 15** | La grille |
| **4** | Un acte de la **liste 2** de l'annexe 8 (1 161 actes, surtout de chirurgie lourde) | Les actes du bloc |

Sinon, **aucun supplément**. Chez les moins de 18 ans, la condition 2 utilise la **liste 3** et l'IGS II n'est pas pris en compte.

> ⚠️ **L'âge compte en réanimation, pas en USIP.** Un patient de 82 ans avec un IGS II de 24 a **6 points** hors âge (24 − 18). Il est au-dessus du seuil de la réanimation et sous tous ceux de l'USIP. Dans le RUM, on saisit toujours l'IGS II **complet**.

### Des diagnostics de la liste 1

| Seuls, ils suffisent (avec un IGS hors âge d'au moins 7) | Seulement **avec un acte** |
|---|---|
| Sepsis **A40.-, A41.-**, choc septique **R57.2** | Insuffisance respiratoire aiguë **J96.0-** + oxygène surveillé **GLLD017**, CPAP ou GLLD015 |
| Infarctus, prise en charge initiale (**I21.-0**) | Insuffisance ventriculaire gauche **I50.1-** + **GLLD017** ou CPAP |
| Embolie pulmonaire avec **cœur pulmonaire aigu** (**I26.0**) | Anémie hémorragique aiguë **D62** + transfusion **FELF011** |
| Bloc complet **I44.2**, tachycardie ventriculaire **I47.2** | Ulcère hémorragique (**K26.4**…) ou méléna **K92.1** + **FELF011** |
| Pancréatite aiguë **K85.-** | Choc cardiogénique **R57.0** ou autres chocs **R57.8** + **EQLF001** |
| Acidocétose diabétique (**E10.1, E11.10**…) | Choc hypovolémique **R57.1** + ENLF001, EPLF002 ou EQLF002 |
| Coma **R40.28**, état de mal épileptique (**G41.0** à **G41.8**) | Pneumothorax **J93.-** + drainage **GGJB001** |
| Nécrose tubulaire **N17.0** | |
| Potassium **supérieur à 6,5** (**E87.50**) ou **inférieur à 2,5** (**E87.60**) | |

> 💡 **La précision du code décide.** I26.0 est dans la liste, **I26.9 n'y est pas**. N17.0 y est, **N17.9 non**. G41.8 y est, **G41.9 non**. Une embolie pulmonaire dont l'échographie montre un cœur pulmonaire aigu, codée I26.9, peut perdre son supplément. On ne « choisit » pas I26.0 pour autant : on demande au médecin si le cœur pulmonaire aigu est retenu.

**Absents de la liste 1**, donc à ne pas supposer : pneumonies J13 à J18, SDRA J80, AVC I61 et I63, arrêt cardiaque réanimé I46.0, péritonite K65.0. Chez ces patients, ce sont l'IGS II, un autre diagnostic (J96.0- par exemple) ou l'acte qui ouvrent le droit.

## 2.5 En surveillance continue : SRC sous conditions

Tant que la reconnaissance contractuelle est valable, les **quatre mêmes conditions** qu'en USIP ouvrent droit au **SRC**.

> Le passage de surveillance continue à USIP fait donc passer de 399,94 € à 503,04 € par jour, **à conditions égales** : + 103,10 €. Une USIP restée codée 03A continue de produire des SRC.

## 2.6 Compter les journées

| Situation | Nombre de suppléments |
|---|---|
| Entrée le 3, sortie de l'unité **vivant** le 8 | **5** : le jour de sortie de l'unité n'est pas facturé |
| Entrée le 3, **décès** dans l'unité le 8 | **6** : le jour du décès est facturé |
| Entrée et sortie de l'unité **le même jour** | **1**, si les conditions sont remplies |
| Mutation de réanimation en USIP le 8 | Le 8 compte pour l'**USIP** |

Ces règles viennent de l'article 8 de l'arrêté et du document de calcul de l'ATIH, lus tous deux dans une version ancienne.

Les **dates et heures de mutation** ont donc un coût. Un patient monté en USIP le 7 au soir, mais muté dans le logiciel le 8 au matin, fausse deux unités.

## 2.7 Coder les actes de soins critiques

### « Par 24 heures » veut dire « par jour civil »

> 📖 **CCAM descriptive 2026, point 3.5.2** : par 24 heures, « on entend par jour civil, que l'acte se soit déroulé sur une partie ou la totalité de cette période ».

Ventilation du lundi 22 h au mercredi 9 h : **trois** actes, pour 35 heures de ventilation.

### Un seul type de suppléance par fonction et par jour

Si les réglages changent dans la journée, on code **une** ventilation, en principe **la plus complexe**. Passage de GLLD015 à GLLD008 le même jour : **GLLD008** seul.

De même, un acte de **surveillance** d'une fonction ne s'associe pas, le même jour, à un acte de **suppléance** de cette fonction.

### Choisir le code de ventilation

| Sur la feuille | Code |
|---|---|
| Oxygène, avec surveillance continue de la saturation | **GLLD017** |
| CPAP, sans aide inspiratoire | **GLLD003** |
| VNI par séances, au moins 2 heures sur 12 | **GLLD019** |
| VNI continue | **GLLD012** |
| Sonde : PEP ≤ 6 **et** FiO₂ ≤ 60 % | **GLLD015** |
| Sonde : PEP > 6 **ou** FiO₂ > 60 % | **GLLD008** |
| Idem, avec décubitus ventral | **GLLD004** |
| Sevrage sur trachéotomie, en ventilation spontanée | **GLLD013** |

L'**intubation** se code en plus (GELD004 ; **GELD002** en dehors d'un bloc médicotechnique), sauf si elle fait partie d'une anesthésie ou d'un massage cardiaque (DKMD001, DKMD002). L'oxygénothérapie **à haut débit** n'a pas de libellé propre dans la CCAM descriptive 2026.

> 📖 Le guide méthodologique insiste : **tous** les actes réalisés en réanimation doivent être codés. Ils servent aussi à répartir les charges dans les études nationales de coûts.

## 2.8 Coder les diagnostics du RUM

### Le diagnostic principal

Le DP est ce qui a **motivé l'admission dans l'unité**. Chaque RUM a le sien.

| Situation | DP du RUM de soins critiques |
|---|---|
| Pneumonie grave, sans choc ni sepsis | La **pneumonie** ; l'insuffisance respiratoire en DAS |
| **Choc** ou **sepsis** qui motive l'admission | 📌 Le **choc** ou le **sepsis** (modules [03](../03-etats-de-choc/02-codage-pmsi.md#le-rum-de-soins-critiques) et [06](../06-sepsis/02-codage-pmsi.md)) |
| **Tentative de suicide** (médicaments, pendaison) | La **lésion ou l'intoxication** (chapitre XIX : T42.4, T71…) ; complications et code **X60-X84** en DAS |
| Infarctus en USIC | L'**infarctus**, prise en charge **initiale** ; l'unité suivante utilise le code « autre prise en charge » |
| Infarctus cérébral poursuivi hors USINV | L'**infarctus cérébral** dans les deux RUM : traitement partagé |

> 📌 **Règle de l'établissement** : la consigne nationale « le choc en DP » ne vise que le choc septique. L'établissement l'étend à **tous les chocs**, en réanimation, soins intensifs et surveillance continue.

### Les diagnostics associés à chercher

| Diagnostic | Code | CMA 2026 | À savoir |
|---|---|---|---|
| Insuffisance respiratoire aiguë | **J96.0-** | 3 | Mention écrite **et** SaO₂ < 90 % ou PaO₂ < 60 mmHg en air ambiant. Le critère de gaz du sang n'est pas exigé sous ventilation artificielle |
| **SDRA** | **J80** | **4** | Dès que le médecin pose le diagnostic, même sans ventilation mécanique (AGORA n° 255283). Il exclut J96.0- |
| Ventilation prolongée après chirurgie | **J95.1**, **J95.2** | 2 | **Pas J96.0** en post-opératoire immédiat (AGORA n° 61357) |
| Insuffisance rénale aiguë | **N17.0** / **N17.9** | **4** / 3 | [Module 04](../04-insuffisance-renale/02-codage-pmsi.md) |
| Confusion, delirium | **F05.0** | 3 | Fréquent et peu écrit |
| **Neuromyopathie de réanimation** | **G62.8** + **G72.8** + trouble moteur (G82.-…) + **Y95** + **T81.8** | 2 (G62.8) | Cinq codes (AGORA n° 171654 et 239210) |
| Pneumonie sous ventilation | **J15.-** selon le germe | **4** pour J15.0 à J15.2 | Y95 si « nosocomial » est écrit |
| Arrêt cardiaque réanimé | **I46.0** | 3 | |
| Lésions cérébrales anoxiques | **G93.1** | 2 | |
| CIVD | **D65** | 3 | |
| Escarre de stade 3 ou 4 | **L89.2**, **L89.3** | **4** | Le stade doit être écrit |
| Dénutrition | **E43**, **E44.0** | 3 | Avec les critères |

> ⚠️ **Z99.1 (dépendance envers un respirateur) est interdit en phase aiguë.** Il est réservé aux malades chroniques dont la survie dépend durablement de l'appareil.

> 💡 **Quelques CMA sont sans effet selon le DP.** Avec une intoxication aux benzodiazépines (T42.4) en DP, ni le coma R40.28, ni la pneumopathie d'inhalation J69.0 ne comptent ; J96.0-, elle, compte. On code tout ce qui est vrai et pris en charge.

## 2.9 Le supplément ne dépend pas du GHM

GHM et suppléments sont deux calculs **séparés**.

- Le **GHM** dépend du DP retenu pour tout le séjour et de la CMA la plus élevée.
- Le **supplément** dépend de chaque passage : unité, IGS II, actes, diagnostics.

Une journée de réanimation peut donc être en REA dans un séjour de niveau 1, et en STF dans un séjour de niveau 4.

## 2.10 Se préparer au contrôle

| Le contrôleur cherche | Il faut trouver dans le dossier |
|---|---|
| L'**IGS II** | Les valeurs de chaque ligne, datées des 24 premières heures, et le Glasgow d'**avant** la sédation |
| L'**acte marqueur** | La prescription et la feuille de surveillance : débit de noradrénaline, PEP, FiO₂, volumes |
| Le **diagnostic** de la liste 1 | Un diagnostic **écrit par un médecin**, avec ses critères |
| L'**unité** | L'autorisation ou le contrat, et leurs dates |
| Les **dates** | L'heure réelle d'entrée et de sortie de l'unité |

## 2.11 Et en 2027 ?

Le guide méthodologique 2027 (version provisoire) reprend **les mêmes** codes d'unité et les mêmes règles de recueil de l'IGS II. Au 30 décembre 2026, nous n'avons trouvé ni tarifs 2027, ni nouvelles listes d'actes et de diagnostics : **à revérifier** à la parution des arrêtés de campagne.

## 2.12 Erreurs fréquentes

| Erreur | Correction |
|---|---|
| « Le patient était en réanimation, donc REA » | IGS II d'au moins 15 **et** acte marqueur ; sinon STF |
| « Pas de REA, donc rien » | En réanimation, le repli est **STF** |
| Compter l'intubation comme acte marqueur | C'est la **ventilation** qui compte |
| Ventilation codée une fois pour 6 jours | **Un acte par jour civil** |
| GLLD015 par défaut | Lire la PEP et la FiO₂ : GLLD008 dès que l'une dépasse le seuil |
| Glasgow à 3 chez un patient sédaté | Valeur **avant** sédation |
| Recopier l'IGS II de la réanimation en USIP | Chaque unité calcule le sien |
| Oublier de retirer l'âge en USIP et en surveillance continue | Seuils de 7 et 15 **hors âge** |
| USIP encore codée 02C ou 03A | **24C** ou **24D** |
| J96.0 après une chirurgie programmée | **J95.2** ou J95.1 |

➡️ Suite : [Arbres de décision](03-arbres-decision.md)
