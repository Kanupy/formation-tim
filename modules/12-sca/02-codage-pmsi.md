# 2. Codage PMSI MCO des syndromes coronariens aigus

> 📚 Vérifié sur les référentiels **2026** : CIM-10 FR à usage PMSI, **guide méthodologique MCO 2026** (« Infarctus du myocarde », page 104), **manuel des GHM 2026** (volume 1 : CMA et listes d'exclusion ; volume 2 : CMD 05 ; volume 3 : arbre de décision), **CCAM descriptive à usage PMSI 2026** et **CoCoA 2026**. Les consignes du **fascicule ATIH « Syndromes coronariens »** (avril 2017) sont citées d'après CoCoA.

## 2.1 Trois questions pour trouver le code

1. **La troponine est-elle élevée**, et le médecin conclut-il à un infarctus ? Non : I20.-. Oui : I21 ou I22.
2. **Y a-t-il un sus-décalage de ST ?** Oui : I21.0 à I21.3, selon la paroi. Non : I21.4.
3. **Y a-t-il eu un autre infarctus dans les 28 jours ?** Oui : I22 au lieu de I21.

| Diagnostic écrit | Code | CMA |
|---|---|---|
| **Angor instable**, SCA à troponine négative | **I20.0** | 2 |
| Angor **spastique** (Prinzmetal) | **I20.1** | non |
| Angor **stable**, angor d'effort | **I20.8** | non |
| Angor, sans précision | **I20.9** : à éviter | non |
| SCA **ST+**, paroi **antérieure** (antéroseptal, antérolatéral, antéroapical) | **I21.0-** | 3 / 2 |
| SCA **ST+**, paroi **inférieure** (inférolatéral, postéro-inférieur) | **I21.1-** | 3 / 2 |
| SCA **ST+**, **autre** paroi (latéral, postérieur, septal) | **I21.2-** | 3 / 2 |
| SCA **ST+**, paroi non précisée | **I21.3-** | 3 / 2 |
| SCA **ST−** avec troponine élevée (NSTEMI) | **I21.4-** | 3 / 2 |
| **MINOCA** : infarctus à coronaires non obstruées (AGORA n° 232123) | **I21.9-** | 3 / 2 |
| Infarctus **sans précision** | **I21.9-** | 3 / 2 |
| Occlusion coronaire aiguë **sans** infarctus | **I24.0** | 2 |

« 3 / 2 » : niveau 3 en prise en charge initiale, niveau 2 en « autre prise en charge » (voir 2.3).

> 📖 **Consigne ATIH de 2016** : on code en **I21.4-** « tous les infarctus aigus du myocarde sans sus-décalage de ST **quelle que soit leur localisation** ». Un « NSTEMI inférieur » se code donc I21.4-, pas I21.1-.

> ⚠️ **I20.0+0 n'existe plus.** Cette extension (« angor instable avec élévation des enzymes ») a été **supprimée en 2016**, mais on la voit encore dans CoCoA 2026. Une douleur angineuse avec élévation des enzymes se code **I21.-**.

## 2.2 Infarctus récent, répété ou ancien : la règle des 28 jours

| Situation | Code |
|---|---|
| Infarctus de **28 jours ou moins** | **I21.-** |
| **Nouvel** infarctus dans les **28 jours** qui suivent le précédent | **I22.-** (I22.0- antérieur, I22.1- inférieur, I22.8- autre, I22.9- non précisé) |
| Nouvel infarctus **après** 28 jours | **I21.-**, et **I25.2** pour le premier |
| Infarctus de **plus de 28 jours**, guéri | **I25.2** infarctus ancien (non CMA) |
| Cardiopathie ischémique avec FEVG abaissée | **I25.5** ; voir le [module 01](../01-insuffisance-cardiaque/02-codage-pmsi.md) |

> 💡 Au-delà de 28 jours, un infarctus **ne peut plus** être codé comme aigu, même si le patient est encore en convalescence.

> 💡 **I25.2 et non Z86.71.** L'infarctus ancien est exclu des « antécédents personnels » Z86.7.

## 2.3 Les 5e et 6e caractères

Tous les codes I21 et I22 doivent être complétés. Ces extensions n'existent que dans la version française.

| Fin du code | Sens | Exemple, paroi antérieure |
|---|---|---|
| **00** | Prise en charge **initiale**, infarctus de **24 heures ou moins** | **I21.000** |
| **0** | Prise en charge **initiale**, au-delà de 24 heures | **I21.00** |
| **8** | **Autres** prises en charge | **I21.08** |

> 📖 **Guide méthodologique 2026** : les codes de prise en charge initiale « sont réservés aux situations de **première prise en charge thérapeutique** de l'infarctus selon les règles de l'art cardiologiques ».

Le fascicule ATIH précise : c'est la prise en charge qui vise la **reperfusion**, « médicale, interventionnelle ou chirurgicale ». Le délai de 24 heures se compte entre le **début des symptômes** et le **début de cette prise en charge**.

| Unité | Extension |
|---|---|
| **USIC** qui prend en charge l'infarctus | **Initiale** |
| USIC, après une fibrinolyse faite par le **SMUR** | **Initiale** (exemple du guide, règle T9) |
| Unité **suivante**, après mutation ou transfert depuis l'USIC | **Autre** (8) |
| **Erreur d'orientation** : gastroentérologie, puis USIC le lendemain | Gastroentérologie : **autre**. USIC : **initiale** |
| Service qui ne donne qu'un traitement des **symptômes** | **Autre** (exemple du fascicule) |

> ⚠️ **Ce caractère change le groupage.** Seuls les codes « initiale » ouvrent les racines d'infarctus. Un DP I21.08 conduit, sans acte, à la racine **05M16 Athérosclérose coronarienne** (voir 2.8).

## 2.4 Le diagnostic principal

| Situation | DP | DAS |
|---|---|---|
| Infarctus traité en USIC ou en cardiologie | **I21.-0** ou **I21.-00** | Complications, athérome **I25.1**, facteurs de risque pris en charge |
| Suite de l'infarctus, unité suivante | **I21.-8** | Idem, s'ils sont encore pris en charge |
| Angor instable (règle D6) | **I20.0** | **I25.1** si la coronarographie montre des lésions |
| Pose de stent **programmée** pour une sténose chronique | **I25.1** (fascicule ATIH) | |
| Ischémie **silencieuse** au test d'effort | **I25.6** | |
| Arrêt cardiaque réanimé, dû à un infarctus | **I21.-** (règle D1 : la cause) | **I46.0** |
| **Choc cardiogénique**, hors soins critiques | **I21.-** | **R57.0** |
| Choc cardiogénique **motif d'admission en soins critiques** | **R57.0** (règle de l'établissement) | **I21.-** |
| Contrôle d'un **stent**, bilan normal | **Z95.5** (règle S3) | DR : I25.1 s'il répond à sa définition |
| **Douleur thoracique**, infarctus écarté, aucune cause | **R07.4** (ou R07.2, R07.3) (règle D2) | |

> 📌 **Règle de l'établissement : le choc en soins critiques.** L'**USIC** fait partie des soins critiques. Quand le choc cardiogénique est le **motif d'admission** dans l'unité, il est le DP du RUM. S'il apparaît **après** l'admission pour infarctus, le DP reste l'infarctus. Voir le [module 03](../03-etats-de-choc/02-codage-pmsi.md#le-rum-de-soins-critiques).

### Suspicion non confirmée : pas de Z03.4

« Mise en observation pour suspicion d'infarctus » (**Z03.4**) est à éviter dès qu'il y a un **symptôme** ou une troponine élevée : le code du symptôme est plus précis. Un ECG anormal isolé, sans symptôme ni troponine, se code **R94.3** (fascicule ATIH).

Et si le bilan trouve une **autre cause**, c'est elle qui devient le DP : péricardite, embolie pulmonaire, reflux…

## 2.5 Les cas particuliers

### Thrombose de stent

| Situation | Codage (fascicule ATIH) |
|---|---|
| Stent bouché **avec** infarctus | **I21.-** + **T82.8** + **Y84.0** + **Z95.5** |
| Stent bouché **sans** infarctus | **I24.0** + **T82.8** + **Y84.0** + **Z95.5** |

La thrombose de stent « ne justifie pas l'utilisation des codes d'infarctus répétés de la catégorie I22 ».

### Infarctus après un acte

Après une **intervention chirurgicale** : **I21.-** + **T81.8** + **Y83.-** (guide 2026, pages 86-87). On n'utilise pas I97.8.

### Infarctus de type 2

« **Par convention**, les infarctus de type 2 sont codés comme les autres types d'infarctus » (fascicule ATIH). En pratique :

- le médecin doit avoir écrit **infarctus**. « Lésion myocardique », « troponine élevée » ou « souffrance myocardique » ne suffisent pas : on l'interroge ;
- le DP est en général la **maladie causale** qui a motivé l'admission (hémorragie, sepsis…), l'infarctus est en DAS ;
- sans sus-décalage de ST, c'est **I21.4-** ;
- pour le 5ᵉ caractère, le texte réserve le « 0 » à la prise en charge qui vise la reperfusion. Traité seulement par la transfusion ou le remplissage, un type 2 relève donc plutôt du **8** (**I21.48**).

> ⚠️ Ce dernier point est une **lecture du fascicule**, pas un exemple écrit par l'ATIH : à valider par le médecin DIM.

### Type 2 ou MINOCA ?

| Le médecin conclut à… | Code |
|---|---|
| **MINOCA** : la coronarographie ne montre pas d'obstruction | **I21.9-** (AGORA n° 232123 : I21.4- décrit les SCA « classiques ») |
| **Infarctus de type 2**, sans sus-décalage de ST, sans conclusion de MINOCA | **I21.4-** (convention du fascicule et consigne de 2016) |

Sans coronarographie, on ne parle pas de MINOCA. En DAS, **I21.48** et **I21.98** ont le **même niveau de CMA** (2) et la même liste d'exclusions : le choix porte sur la justesse du code.

### Tako-tsubo, dissection, angor à coronaires saines

| Diagnostic | Code |
|---|---|
| **Tako-tsubo** | **I42.8**, et **F43.0** si le lien avec un stress est confirmé (AGORA n° 13687). Pas de I21 |
| **Dissection** d'une coronaire | **I25.4** ; avec **I21.-** si elle a causé un infarctus |
| **Syndrome X**, angor fonctionnel, INOCA | **I20.8** (AGORA n° 69162 et 236210) |

## 2.6 Les diagnostics associés

### Les complications

La CIM-10 internationale interdit d'associer I23 à I21. **En PMSI, cette exclusion ne s'applique pas** : le fascicule ATIH autorise les deux codes dans le même séjour.

| Complication | Code | CMA |
|---|---|---|
| **Choc cardiogénique** | **R57.0** | 3 |
| **Arrêt cardiaque** réanimé avec succès | **I46.0** | 3 |
| **Insuffisance cardiaque** ; **OAP** | **I50.-**, avec l'extension de FEVG ; un OAP d'origine cardiaque est **I50.1-**, pas J81 ([module 01](../01-insuffisance-cardiaque/02-codage-pmsi.md)) | 2 |
| **Fibrillation ventriculaire** | **I49.0** | 2 |
| Tachycardie ventriculaire | I47.2 | non |
| **BAV complet** | **I44.2** | 2 |
| **Fibrillation atriale** | **I48.-** | 2 |
| **Thrombus** de l'oreillette ou du ventricule | **I23.6** | 3 |
| **Hémopéricarde** / rupture de paroi sans hémopéricarde | **I23.0** / **I23.3** | 2 |
| **Rupture du septum** (CIV) | **I23.2** | 2 |
| **Rupture de cordage** / de pilier | **I23.4** / **I23.5** | 2 |
| Syndrome de **Dressler** | **I24.1** | non |

Les codes I23 supposent que le médecin **relie** la complication à l'infarctus, et qu'elle survienne dans les **28 jours**. Sinon : catégories I31 et I51 (hémopéricarde au 30ᵉ jour : **I31.2**).

### Les complications de la coronarographie

| Complication | Codage |
|---|---|
| **Faux anévrisme** fémoral | **I72.4** + **T81.7** + **Y84.0** |
| **Hématome** ou hémorragie au point de ponction | **T81.0** + **Y84.0** |
| **Néphropathie** au produit de contraste | Voir le [module 04](../04-insuffisance-renale/02-codage-pmsi.md) (N14.1 + N17.-) |

### Le terrain

| Élément | Code | Remarque |
|---|---|---|
| **Athérome coronaire** | **I25.1** | Les lésions vues à la coronarographie |
| **Stent** posé lors d'un séjour **antérieur** | **Z95.5** | |
| **Pontage** ancien | **Z95.1** | |
| **Hypercholestérolémie** | **E78.-** | |
| **Tabac** | **F17.2-** si dépendance, **Z72.0** sinon | |
| Hérédité coronaire | **Z82.4** | |

> 💡 **Pas de Z95.5 dans le RUM où le stent est posé** : l'acte CCAM le dit déjà. Le guide juge ce doublon « redondant » et injustifié (page 102). Exception : la thrombose d'un stent **déjà en place**.

## 2.7 Les actes

### Coronarographie seule

| Acte | Code |
|---|---|
| Sans ventriculographie | **DDQH009** |
| **Avec** ventriculographie gauche | **DDQH012** |
| Avec **un** pontage : sans / avec ventriculographie | **DDQH014** / **DDQH011** |
| Avec **plusieurs** pontages : sans / avec ventriculographie | **DDQH013** / **DDQH015** |

### Angioplastie

| Vaisseaux dilatés | **Avec** coronarographie dans le même temps | **Sans** coronarographie |
|---|---|---|
| 1, **sans** stent | **DDAF010** | **DDAF001** |
| 1, **avec** stent | **DDAF008** | **DDAF006** |
| 2, avec stent | **DDAF007** | **DDAF004** |
| 3 ou plus, avec stent | **DDAF009** | **DDAF003** |

- **Un seul code** quand la coronarographie et l'angioplastie ont lieu dans le même temps. DDQH009 + DDAF006 est une erreur : c'est **DDAF008**.
- On compte les **vaisseaux**, pas les stents. La CCAM en reconnaît quatre : l'artère coronaire gauche, l'**IVA** et ses branches, la **circonflexe** et ses branches, la **coronaire droite** et ses branches. S'y ajoutent les pontages. Trois stents sur l'IVA font **un** vaisseau.
- Gestes associés : **DDQJ001** (échographie dans la coronaire), **DDQF202** (mesure du flux de réserve, FFR).

### Autres actes

| Traitement | Code | Attention |
|---|---|---|
| **Fibrinolyse** intraveineuse | Aucun code trouvé dans la CCAM 2026 | Les codes de fibrinolyse **in situ** visent d'autres artères |
| **Choc électrique** en urgence | **DERP004** | |
| **Noradrénaline**, dobutamine à plus de 8 µg/kg/min | **EQLF003** | Par 24 heures |
| Dobutamine à moins de 8 µg/kg/min | **EQLF001** | Par 24 heures |
| **Ballon de contrepulsion** : pose / suppléance | **DGLF006** / **EQMP001** | Suppléance : par 24 heures |
| Assistance ventriculaire temporaire par voie vasculaire : pose / suppléance | **EQLA665** / **EQQP013** | Suppléance : par 24 heures |
| **ECMO** en urgence : pose / suppléance | **EQLA002** / **EQQP004** | Suppléance : par 24 heures |
| **Pontage** coronaire | **DDMA...** | Selon les greffons et le nombre d'anastomoses |

### Angioplastie dans un autre établissement

Le patient hospitalisé en A part se faire dilater en B et **revient** : c'est une **prestation interétablissement** si le séjour en B dure **au plus deux journées civiles** (une nuit au maximum).

- **A** ne ferme pas le séjour. Il code l'**acte** fait en B et ajoute **Z75.80** en DAS.
- **B**, s'il hospitalise le patient, produit un RSS avec entrée et sortie codées « **0** » (transfert provisoire), non facturable à l'assurance maladie.

Au-delà, c'est un **transfert** : deux séjours distincts.

## 2.8 Le groupage

Dans la CMD 05, l'arbre de décision pose les questions **dans cet ordre** (manuel des GHM, volume 3), après la chirurgie et les actes de rythmologie :

| Ordre | Question | Racine |
|---|---|---|
| 1 | Stent posé **et** infarctus « initial » | **05K05** |
| 2 | Stent posé, sans infarctus « initial » | **05K06** |
| 3 | Infarctus « initial », **décès** en moins de 2 jours | **05M21E** |
| 4 | Infarctus « initial », sans stent | **05M04** |
| 5 | Dilatation **sans** stent (adulte) | **05K24** |
| 6 | Coronarographie seule | **05K10** |
| 7 | Le DP, sans acte classant : angor / athérome, infarctus « autre » / douleur thoracique | **05M06** / **05M16** / **05M13** |

Le pontage est testé avant : **05C04** avec coronarographie dans le séjour, **05C05** sans.

Quatre conséquences :

- **L'infarctus est cherché en DP et en DAS.** Un séjour de DP **I50.12** avec **I21.40** en DAS est classé en **05M04**, pas en 05M09. De même pour un DP **R57.0**.
- **Infarctus avec coronarographie seule, ou ballon sans stent** : c'est **05M04**, pas 05K10 ni 05K24.
- **DP I21.-8** : ce n'est pas un infarctus pour l'arbre. Avec stent : 05K06. Sans acte classant : **05M16**.
- **Le stent est cherché avant le décès** : un patient décédé à J1 après la pose d'un stent est classé en **05K05**.

05K06, 05M04, 05M06, 05M13 et 05M16 ont un GHM de très courte durée (T). **05K05 n'en a pas.**

## 2.9 CMA : ce qui compte avec un DP d'infarctus

| DAS | DP **I21.-** | DP **I20.0** | DP **I25.1** |
|---|---|---|---|
| **R57.0**, **I46.0**, **J96.0-** (3) | **Oui** | **Oui** | **Oui** |
| **I50.-**, **I48.-** (2) | **Oui** | **Oui** | **Oui** |
| **I44.2**, **I49.0** (2) | **Oui** | **Oui** | Non |
| **I23.0 à I23.8** (2 ou 3) | **Oui** | Non | Non |
| **N17.-** (3 ou 4), **T81.0**, **T81.7** (2) | **Oui** | **Oui** | **Oui** |
| **I20.0**, **I21.-**, **I22.-**, **I24.0** | Non | Non | Non |

À retenir :

- Les **complications de l'infarctus comptent** avec un DP I21 : les oublier décrit un infarctus simple.
- **I21.- en DAS d'une autre maladie** compte : niveau 3 en « initiale », 2 en « autre ». Exceptions principales : les autres cardiopathies (I20 à I25, I50, I51) et le diabète (E10 à E14, en grande partie) en DP.
- Mais dans les racines **05K05** et **05M04**, l'infarctus « initial » n'est jamais compté : il a déjà servi à classer.

En USIC, le supplément **STF** est dû chaque jour, sans condition de diagnostic : voir le [module 09](../09-soins-critiques/02-supplements-et-codage.md).

## 2.10 Ce qui change en 2027

Vérifié le 31 décembre 2026 sur les textes en ligne, **encore provisoires** :

| Texte 2027 | Pour les SCA |
|---|---|
| **Guide méthodologique MCO 2027** | Consigne « Infarctus du myocarde » **identique** |
| **CIM-10 FR 2027** | **Aucun** code coronaire ajouté ou supprimé |
| **Manuel des GHM 2027** | **Pas trouvé en ligne** : niveaux de CMA et racines de ce module sont ceux de **2026**, à revérifier |

## 2.11 Erreurs fréquentes

| Erreur | Correction |
|---|---|
| « SCA » codé sans regarder la troponine | Négative : **I20.0**. Élevée, infarctus écrit : **I21.-** |
| « NSTEMI inférieur » codé I21.1- | **I21.4-**, quelle que soit la paroi |
| I21.0 ou I21.4 sans extension | Compléter : **00**, **0** ou **8** |
| « Prise en charge initiale » dans l'unité qui suit l'USIC | **8** |
| Infarctus de 6 semaines codé I21 | **I25.2** |
| Infarctus au 10ᵉ jour d'un premier infarctus codé I21 | **I22.-** (sauf thrombose de stent) |
| Troponine élevée codée I21 sans diagnostic écrit | Interroger le médecin |
| DDQH009 + DDAF006 dans le même temps | **DDAF008** |
| Deux stents sur l'IVA codés DDAF007 | Un seul vaisseau : **DDAF008** |
| Z95.5 dans le RUM de pose du stent | Inutile : l'acte suffit |
| Douleur thoracique sans cause codée Z03.4 | **R07.4** |
| CIV post-infarctus codée I51.0 ou oubliée | **I23.2**, avec I21.- |

➡️ Suite : [Arbres de décision](03-arbres-decision.md)
