# 2. Codage PMSI MCO du sepsis

> 📚 Vérifié sur les référentiels **2026** : CIM-10 FR à usage PMSI, **guide méthodologique MCO 2026** (BO du 29 avril 2026, pages 115-116), **fascicule de codage ATIH « Maladies infectieuses »** (mise à jour 2023), **manuel des GHM 2026** (annexes des CMA et listes d'exclusion ; CMD 05 et 18), **CCAM descriptive à usage PMSI 2026** et **CoCoA 2026**.

## 2.1 La règle de départ : le médecin doit l'avoir écrit

> 📖 **Guide méthodologique 2026** : « Le diagnostic de sepsis, posé par le clinicien, doit être mentionné dans le dossier médical du patient. » La référence au score SOFA « est recommandée mais n'est pas nécessaire » au codage.

En pratique :

- « sepsis » ou « choc septique » **écrit** par le médecin : on code ;
- infection et organe défaillant, mais **aucune mention** de sepsis : on **interroge** le médecin, on ne déduit pas ;
- « septicémie », « urosepsis », « syndrome septique » : on **fait préciser** ;
- choc septique écrit, noradrénaline en cours, mais lactates inférieurs à 2 : **le diagnostic du praticien suffit** (AGORA n° 212320).

> ⚠️ **R65.1 est interdit.** L'ancien codage du « sepsis sévère » par le SRIS avec défaillance d'organe a disparu le **1er mars 2021**. Le libellé figure encore dans la CIM-10, mais le code n'est accepté en **aucune position** (AGORA n° 224347).
>
> **R65.0** (SRIS d'origine infectieuse sans défaillance) ne s'emploie que pour une infection **sans** sepsis, s'il apporte une information sur sa sévérité. Il est **incompatible** avec un code de sepsis ou de choc septique.

## 2.2 Choisir le code du sepsis : c'est le germe qui décide

| Germe | Code | Niveau CMA 2026 |
|---|---|---|
| Streptocoque A / B | **A40.0** / **A40.1** | 4 |
| Streptocoque D et **entérocoques** | **A40.2** | 4 |
| **Pneumocoque** | **A40.3** | 4 |
| Autres streptocoques / sans précision | **A40.8** / **A40.9** | 4 |
| **Staphylocoque doré** | **A41.0** | 4 |
| Autres staphylocoques précisés (coagulase négative) | **A41.1** | 4 |
| Staphylocoque non précisé | **A41.2** | 4 |
| *Haemophilus influenzae* | **A41.3** | 3 |
| **Anaérobies** | **A41.4** | 4 |
| **Autres Gram négatif** : *E. coli*, *Klebsiella*, *Proteus*, *Pseudomonas* | **A41.5** | 4 |
| **Autres sepsis précisés** : virus, ou germe déjà nommé par le code de l'infection | **A41.8** | 4 |
| **Germe non retrouvé** | **A41.9** | 3 |
| ***Candida*** | **B37.7** | 4 |
| *Salmonella* / *Listeria* | **A02.1** / **A32.7** | 3 / 4 |

Autres codes de sepsis : A22.7 (charbon), A26.7 (*Erysipelothrix*), A42.7 (actinomycose). Pour l'accouchement et le nouveau-né, voir 2.7.

### Le germe en plus : quand ajouter B95 à B98 ?

Le fascicule ATIH demande d'ajouter l'agent infectieux **lorsque ni le code du sepsis ni celui de l'infection ne le précise**.

| Situation | Code du germe en plus ? |
|---|---|
| Sepsis à *E. coli* (A41.5 dit seulement « Gram négatif ») | **Oui : B96.2** |
| Sepsis à *Klebsiella pneumoniae* / *Proteus* / *Pseudomonas* | **Oui : B96.1** / **B96.4** / **B96.5** |
| Sepsis à staphylocoque **doré** (A41.0), à **pneumocoque** (A40.3) | Non : le code nomme déjà le germe |
| Pneumonie à *E. coli* (J15.5) avec sepsis A41.5 | Non : J15.5 nomme déjà le germe |

### Le cas de A41.8

A41.8 sert quand **aucun code de sepsis** ne correspond au microbe et que l'infection causale le nomme déjà. Exemples de l'ATIH : méningite à méningocoque (**A39.0† + G01\* + A41.8**), gangrène gazeuse (**A48.0 + A41.8**), dengue sévère (**A97.2 + A41.8**). Il s'emploie aussi, par dérogation, pour un sepsis sur pneumopathie à **SARS-CoV-2** (AGORA n° 213015).

> 📌 **Hémocultures négatives, germe trouvé au foyer** : une hémoculture positive n'est **plus nécessaire** pour parler de sepsis. On prend le code **le plus précis selon le germe retrouvé au foyer**. Exemple : ECBU positif à *E. coli*, hémocultures stériles, sepsis écrit par le médecin : **A41.5 + B96.2**, et non A41.9. A41.9 reste réservé aux cas où aucun germe n'est retrouvé.

## 2.3 Le choc septique : R57.2, jamais seul

> 📖 **Guide méthodologique 2026** : « Lorsque l'infection s'accompagne d'un sepsis avec choc septique […], le code **R57.2** Choc septique devra être associé au code du sepsis. »

Un choc septique complet se décrit donc avec **quatre familles de codes** :

1. l'**infection** causale (J13, N10, K57.2…) ;
2. le **sepsis** (A40.-, A41.-, B37.7…) ;
3. le **choc** (**R57.2**) ;
4. les **défaillances d'organes**.

Le **syndrome du choc toxique** (**A48.3**), dû à une toxine de staphylocoque ou de streptocoque, est une autre maladie : il est exclu de R57 et de A41.

> 📌 **Règle de l'établissement (module 03)** : quand le mécanisme du choc est connu, on préfère le code R57.x à T81.1 (choc postopératoire). Un choc septique après une intervention se code donc **R57.2**.

## 2.4 Le diagnostic principal

L'ATIH donne un cas général et des exceptions.

| Situation | DP | DAS |
|---|---|---|
| **Cas général : un foyer est trouvé** | L'**infection** causale | Sepsis, R57.2 si choc, défaillances, germe |
| **Aucun foyer**, sepsis sans choc | Le **sepsis** (dérogation) | Défaillances, germe |
| **Aucun foyer**, avec choc septique | **R57.2** | Sepsis, défaillances, germe |
| **Admission en soins critiques** motivée par le **sepsis** | Le **sepsis** | Infection causale, défaillances, germe |
| **Admission en soins critiques** motivée par le **choc septique** | **R57.2** | Sepsis, infection causale, défaillances, germe |

Les **soins critiques** regroupent la réanimation, les soins intensifs et la surveillance continue : la règle ne se limite pas à la réanimation. « Admission » s'entend au sens du guide : entrée dans l'unité, **directe, par mutation ou par transfert**. Chaque RUM a son propre DP.

> 📖 **Les exemples du fascicule ATIH**
>
> - Pyélonéphrite à *Proteus mirabilis* avec sepsis : DP **N10** ; DAS **A41.5**, **B96.4**, défaillances. Le même patient admis en réanimation pour ce sepsis : DP **A41.5** ; DAS **N10**, **B96.4**.
> - Diverticulite perforée avec choc septique à *E. coli* : DP **K57.2** ; DAS **A41.5**, **R57.2**, **B96.2**. Après mutation en soins critiques pour le choc : DP **R57.2** ; DAS **A41.5**.
> - Pneumopathie sans germe retrouvé, avec choc septique : DP **J18.8** ; DAS **A41.9**, **R57.2**.

La règle D1 du guide va dans le même sens : pour un **choc septique révélateur d'une prostatite**, le DP est la **prostatite**.

> 📌 **Foyer déjà connu, compliqué ensuite d'un sepsis, hors soins critiques** : le DP reste l'**infection**. Ce sont les règles du fascicule ATIH de **2023** qui prévalent. Des réponses AGORA de 2021 (n° 212812 et 213015), plus anciennes, admettaient le sepsis ou le choc en DP hors soins critiques : ne plus s'y référer pour ce point.

> 💡 **Un sepsis qui survient pendant un séjour pour autre chose** (infection de cathéter chez un patient opéré, par exemple) ne change pas le DP de l'unité : le motif d'admission reste en DP, l'infection et le sepsis sont des DAS.

## 2.5 Bactériémie sans sepsis

> 📖 Une bactériémie **isolée**, sans foyer, sans critère de sepsis et sans matériel en cause « ne permet pas de coder l'infection ou le sepsis » : on utilise la catégorie **A49** (guide 2026, page 116).

| Situation | Codage |
|---|---|
| Hémoculture positive, **foyer identifié** ou sepsis | L'infection (et le sepsis). **Pas de A49.- en plus** : l'infection « l'emporte » |
| Bactériémie **isolée**, traitée | **A49.-** (A49.0 staphylocoque, A49.1 streptocoque et entérocoque, A49.8 autres) + germe B95-B96 si besoin |
| Bactériémie sur **chambre implantable** | **T82.7** + **A49.-** + germe |
| **Fongémie** à *Candida* isolée et traitée | **B37.8** (et non B37.7) |
| Hémoculture considérée comme **contaminée** | Rien |
| Syndrome infectieux **sans germe ni foyer**, sans sepsis | **B99.+1** |

> 💡 **A49.9** (bactériémie sans précision) n'est pas une CMA, alors que A49.0, A49.1 et A49.8 sont de niveau 2 : reprendre le nom du germe dans le compte rendu de bactériologie.

## 2.6 Les défaillances d'organes et la résistance

### Les défaillances : à coder une par une

Chaque défaillance **prise en charge** se code en DAS. C'est elle qui prouve le sepsis lors d'un contrôle.

| Défaillance | Code | Niveau CMA |
|---|---|---|
| **Confusion** due au sepsis | **F05.0** (**F05.1** en cas de démence) ; AGORA n° 279213 | 3 |
| Encéphalopathie écrite par le médecin | **G93.4** | 2 |
| Coma | **R40.28** | 3 |
| Insuffisance respiratoire aiguë / **SDRA** | **J96.0-** / **J80** | 3 / **4** |
| IRA **fonctionnelle**, corrigée par le remplissage | **R39.2** | non |
| IRA organique, nécrose tubulaire / mécanisme non précisé | **N17.0** / **N17.9** | **4** / 3 |
| Insuffisance hépatique aiguë | **K72.0** | 3 |
| **CIVD** | **D65** | 3 |
| Thrombopénie secondaire | **D69.5** | non |
| Acidose lactique | **E87.2** | 2 |

> 💡 **La confusion du sepsis se code F05.0, pas R41.0.** L'AGORA n° 279213 (août 2025) cite l'exemple de la « confusion sur sepsis (urinaire par exemple) ». En revanche, une confusion **fébrile** qui disparaît avec la fièvre reste en R41.0.

L'insuffisance rénale fonctionnelle et organique est détaillée dans le [module 04](../04-insuffisance-renale/02-codage-pmsi.md), le choc dans le [module 03](../03-etats-de-choc/02-codage-pmsi.md).

### La résistance aux antibiotiques

Deux conditions **cumulatives** : la résistance est **mentionnée par le laboratoire**, et elle a **modifié le traitement** ou entraîné un **isolement spécifique**.

| Résistance | En cas d'**infection** | Niveau CMA |
|---|---|---|
| Staphylocoque doré résistant à la méticilline (**SARM**) | **U82.100** | 4 |
| Entérobactérie **BLSE** | **U82.2+0** | 3 |
| Bactérie multirésistante (**BMR**), écrite comme telle | **U83.710** | 3 |
| Bactérie hautement résistante émergente (**BHRe**) | **U83.700** | 4 |

- Le dernier chiffre distingue l'**infection** (0) du **portage sain** (1).
- Une BLSE se code en **U82.2**, pas en U83.71.
- Plusieurs résistances sans le mot « BMR » n'autorisent pas U83.71 : on code chaque résistance.
- L'isolement se code **Z29.0** (niveau 2).

## 2.7 Situations particulières

### Sepsis lié à un acte ou à un matériel

La CIM-10 exclut de A40-A41 les sepsis « après un acte » (T81.4) ou « consécutifs à une perfusion » (T80.2). Le guide méthodologique règle la question : on prend **d'abord le code qui décrit la nature de l'infection**, puis on ajoute le code T **et** la circonstance (chapitre XX).

| Situation | Codage | Source |
|---|---|---|
| Sepsis à staphylocoque après **perfusion** | **A41.-** + **T80.2** + **Y84.8** | Guide 2026, pages 86-87 |
| Abcès sous-phrénique après cholécystectomie | **K65.0** + **T81.4** + **Y83.6** ; + A41.- si sepsis | Guide 2026, pages 86-87 |
| Sepsis sur **chambre implantable** | DP **T82.7** ; DAS **A40-A41**, germe si besoin | Fascicule ATIH 2023, exemple 5 |
| Sepsis sur **cathéter central** ou **PICC** | **T82.7** ; **A40-A41**, germe si besoin | Règle de l'établissement |
| Infection sur **sonde urinaire** avec sepsis | L'infection urinaire + **T83.5** + **Y84.6** + A41.- | Même principe du guide |

- **Y95** s'ajoute si le caractère **nosocomial** est écrit.
- Un cathéter retiré et cultivé positif **sans signe d'infection ni traitement** ne se code pas.

> 📌 **Cathéter veineux central non implanté** (posé en réanimation, PICC) : **règle de l'établissement**, on code **T82.7**, comme pour la chambre implantable. Le fascicule ATIH 2023 donne T82.7 dans l'exemple de la chambre implantable. T80.2 reste le code du sepsis dû à la **perfusion** elle-même.

### Grossesse, accouchement, suites de couches

| Moment | Code | CMA |
|---|---|---|
| Après un avortement, une grossesse extra-utérine ou molaire | **O08.0** | non |
| **Pendant** le travail | **O75.3** | non |
| **Après** l'accouchement | **O85** | non |

Ces codes remplacent A40-A41 ; on ajoute le germe (B95-B98), R57.2 en cas de choc septique et les défaillances. Comme ils ne sont pas des CMA, **ce sont les défaillances et le choc qui décrivent la gravité**.

### Nouveau-né

Catégorie **P36**, avec un 5ᵉ caractère **0 = sepsis**, **9 = autre infection** : P36.00 (streptocoque B), P36.20 (staphylocoque doré), P36.40 (*E. coli*), P36.90 (sans germe)…

> 💡 Le 5ᵉ caractère compte : **P36.40** est de niveau **4**, **P36.49** de niveau **2**. Il faut que « sepsis » soit écrit.

### SRIS sans infection

Pancréatite grave, brûlures étendues, polytraumatisme : **R65.2** (sans défaillance) ou **R65.3** (avec défaillance). Ce n'est pas un sepsis.

## 2.8 CMA : les pièges des listes d'exclusion

Les codes de sepsis sont de niveau 3 ou 4, mais une CMA n'a d'effet que si le **DP** ne figure pas dans sa liste d'exclusion. Source : annexes 4 et 5 du manuel des GHM 2026, volume 1.

| DP | Le sepsis en DAS compte-t-il ? | Et R57.2 ? |
|---|---|---|
| **N10** pyélonéphrite, **N41.0** prostatite | **Non** pour A41.4, **A41.5**, A41.8 (liste n° 515). Oui pour A40.-, A41.0 | **Oui** (4) |
| **N13.6** pyonéphrose | **Oui** | **Oui** |
| Pneumonies **J13 à J18** | A40.3, A41.0, A41.5 : **oui**. **A41.9 : non** | **Oui** |
| **K65.0** péritonite, **K83.0** angiocholite, **L03.1** phlegmon | A41.5, A41.0 : **oui**. **A41.9 : non** | **Oui** |
| **K57.2** diverticulite perforée, **K80.3** angiocholite sur calcul | **Oui** | **Oui** |
| **T82.7** infection de chambre implantable | A41.0, A41.5 : **oui**. **A41.9 : non** | **Oui** |
| **R57.2** (RUM de soins critiques) | A40.-, A41.0, A41.5 : **oui**. **A41.9 : non** | |
| **A40-A41** (sepsis en DP) | | **Non** |

À retenir :

- **R57.2 compte presque toujours** quand le DP est l'infection. L'oublier coûte cher à la description du séjour.
- **A41.9 compte rarement** (liste n° 465, très large) : **chercher le germe** dans les résultats arrivés après la sortie.
- **Pyélonéphrite à *E. coli* avec sepsis** : ni A41.5, ni B96.2, ni N17.0, ni N17.9 ne comptent avec un DP N10. La **confusion** (F05.0) et l'insuffisance respiratoire (J96.0-), elles, comptent.
- Un **DP A41.9** exclut presque toutes les défaillances (N17.-, K72.0, D65, E87.2). Avec un DP **A41.5** ou **A41.0**, elles comptent.
- Les codes de **résistance** en situation d'infection (U82.100, U82.2+0, U83.710) n'ont **aucun DP exclu**.

> 💡 On code ce qui est vrai et pris en charge, **que cela compte ou non**. A41.5 reste obligatoire avec un DP N10 : il décrit la gravité du malade.

## 2.9 Actes et groupage

### Les actes

Le guide le rappelle : les actes de **suppléance vitale**, de **remplissage** et d'**épuration extrarénale** « doivent aussi être codés à chaque fois qu'ils sont réalisés ». Le détail est dans le [module 03](../03-etats-de-choc/02-codage-pmsi.md).

| Traitement | Code CCAM | Attention |
|---|---|---|
| **Noradrénaline**, adrénaline | **EQLF003** | Un acte par **jour civil** ; la vasopressine n'est pas dans le libellé |
| Remplissage | **EQLF002** | Seulement au-dessus de **50 mL/kg** en moins de 24 heures, chez l'adulte |
| Intubation / ventilation | **GELD004** / **GLLD015**, **GLLD008** | Ventilation : par 24 heures |
| Épuration extrarénale aiguë | **JVJF005** (continue), **JVJF002** (discontinue) | Par 24 heures |
| Voie veineuse centrale / cathéter artériel | **EPLF002** / **ENLF001** | |
| Sonde JJ (endoprothèse urétérale) | **JCLE002** | Contrôle du foyer urinaire |
| Ablation de chambre implantable | **EBGA001** | Contrôle du foyer |

> ⚠️ **Le remplissage initial du sepsis (environ 30 mL/kg) n'atteint pas le seuil de EQLF002.** Il faut plus de 50 mL/kg en moins de 24 heures, soit plus de 3,5 litres pour 70 kg : vérifier les volumes sur la feuille de surveillance.

### Le groupage

| DP | CMD | Racine (adulte, séjour sans acte classant) |
|---|---|---|
| Sepsis **A40.-, A41.-, B37.7** | 18 | **18M07** Sepsis, âge supérieur à 17 ans (enfant : 18M06) |
| Choc septique **R57.2** | **05** | **05M09** Insuffisances cardiaques et états de choc circulatoire |
| Pyélonéphrite **N10**, pyonéphrose **N13.6** | 11 | **11M04** |
| Pneumonie **J13, J18.-** | 04 | **04M05** |
| Diverticulite perforée **K57.2** | 06 | **06M19** |
| Angiocholite sur calcul **K80.3** | 07 | **07M02** |
| Infection de chambre **T82.7** | 21 | **21M16** |
| Bactériémie isolée **A49.0, A49.8** | 18 | **18M10** Maladies infectieuses sévères |

- **Surprise classique** : le choc septique en DP mène à la CMD **05** (appareil circulatoire), pas à la CMD 18.
- **18M07** a un GHM de très courte durée (**18M07T**, 0 et 1 jour) et quatre niveaux.
- Un **décès** en moins de 2 jours classe en **18M13E** (CMD 18) ou **05M22E** (CMD 05).
- Pour un séjour **multi-unités**, le DP du RSS est choisi par la fonction groupage parmi les RUM, pas par le TIM.

## 2.10 Ce qui change en 2027

Vérifié le 23 décembre 2026 sur les textes en ligne, **encore marqués « version provisoire »** :

| Texte 2027 | Pour le sepsis |
|---|---|
| **Guide méthodologique MCO 2027** | Chapitre « Sepsis et choc septique » **identique**, à une précision près : les actes d'épuration extrarénale **aiguë** sont à coder |
| **CIM-10 FR 2027** | **Aucun** code de sepsis, de choc ou de résistance ajouté ou supprimé. Les seuls ajouts concernent la dialyse et la radiothérapie |
| **Manuel des GHM 2027** | **Pas encore paru** : les niveaux de CMA, les listes d'exclusion et les racines de ce module sont ceux de **2026** et seront à revérifier |

Pour un patient en **dialyse chronique** hospitalisé pour un sepsis, la réforme 2027 change le recueil des séances : voir le [module 04](../04-insuffisance-renale/02-codage-pmsi.md).

## 2.11 Erreurs fréquentes

| Erreur | Correction |
|---|---|
| Coder un sepsis parce que l'hémoculture est positive | Il faut le **diagnostic du médecin**. Sinon : l'infection, ou A49.- si bactériémie isolée |
| Ne coder que la pyélonéphrite alors que « sepsis » est écrit | Ajouter **A41.-** et les défaillances |
| Utiliser **R65.1** | Interdit depuis 2021 : code de sepsis + défaillances |
| Ajouter **R65.0** à un sepsis | Incompatible |
| **R57.2 seul** | Toujours avec le code du sepsis |
| Ajouter A49.- à un sepsis ou à une infection d'organe | Inutile : l'infection l'emporte |
| Sepsis en DP alors qu'un foyer est trouvé, hors soins critiques | DP = l'**infection** |
| A41.9 alors que le germe est au laboratoire | Reprendre le germe : A40.-, A41.0, A41.5… |
| A41.5 sans le germe | Ajouter **B96.2**, B96.1, B96.5… |
| Entérocoque codé en A41.- | **A40.2** |
| *Candida* codé en A41.8 | **B37.7** |
| Confusion du sepsis codée R41.0 | **F05.0** (ou F05.1) |
| BLSE codée U83.71 | **U82.2+0** |
| EQLF002 pour un remplissage de 2 litres | Seuil de 50 mL/kg non atteint |

➡️ Suite : [Arbres de décision](03-arbres-decision.md)
