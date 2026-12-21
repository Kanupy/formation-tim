# 2. Codage PMSI MCO des anémies

> 📚 Vérifié sur les référentiels **2026** : CIM-10 FR à usage PMSI 2026, **guide méthodologique MCO 2026** (version définitive, BO du 29 avril 2026), **manuel des GHM 2026** (volume 1 : annexe des CMA et listes d'exclusion ; volume 2 : CMD 16, 23 et 28), **CCAM descriptive à usage PMSI 2026** et **CoCoA 2026** (Solimed) pour les notes d'inclusion et d'exclusion et les consignes AGORA. Les points marqués **⚠️** ne sont tranchés par aucun de ces documents, ou demandent une règle d'établissement.

## 2.1 Le plan des codes D50 à D64

| Groupe | Codes | Mécanisme |
|---|---|---|
| **Anémies nutritionnelles** | **D50** fer, **D51** vitamine B12, **D52** acide folique, **D53** autres | Il manque un ingrédient |
| **Anémies hémolytiques** | **D55** à **D58** héréditaires, **D59** acquises | Destruction |
| **Aplasies médullaires et autres anémies** | **D60** globules rouges seuls, **D61** trois lignées, **D62** hémorragie aiguë, **D63\*** maladies chroniques, **D64** autres | Moelle, perte, divers |

**Trois situations où l'anémie n'est pas codée seule en D50-D64 :**

| Situation | Code | Règle |
|---|---|---|
| **Syndrome myélodysplasique**, anémie réfractaire | **D46.-** | Exclusion de D64 : c'est une tumeur à évolution imprévisible |
| **Grossesse, accouchement, suites de couches** | **O99.0** + le code D50-D64 | O99.0 comprend les « états en D50-D64 » ; note de O99 : ajouter au besoin un code pour préciser l'affection |
| **Nouveau-né** : prématurité, perte de sang fœtal | **P61.2**, **P61.3**, P61.4 | Exclusion de D50.0 et D62 pour P61.3 |

## 2.2 Choisir le code selon la cause

| Ce que conclut le médecin | Code | Remarque |
|---|---|---|
| Anémie ferriprive par **saignement chronique** (digestif, gynécologique) | **D50.0** | Exclut l'hémorragie aiguë (D62) |
| Anémie ferriprive **sans cause précisée** ; anémie hypochrome | **D50.9** | |
| Anémie ferriprive d'une **autre cause** (malabsorption, apports) ; anémie microcytaire SAI | **D50.8** | « Microcytaire SAI » : inclusion CoCoA |
| **Carence en fer sans anémie** | **E61.1** | Exclut D50.- |
| **Maladie de Biermer**, anémie pernicieuse | **D51.0** | |
| Carence **alimentaire** en B12 (végétariens stricts) / carence SAI | **D51.3** / **D51.9** | |
| **Carence en B12 ou en folates sans anémie** | **E53.8** | |
| Carence en **folates** : alimentaire / médicamenteuse / SAI | **D52.0** / **D52.1** + code Y / **D52.9** | « Macrocytaire SAI » : inclusion CoCoA de D52.9 |
| Anémie **mégaloblastique** sans autre précision | **D53.1** | |
| **Hémorragie aiguë** | **D62** | Après une intervention : voir 2.3 |
| Anémie de la **maladie rénale chronique** de stade 3 ou plus | **D63.8\*** + **N18.3** à **N18.9** | Voir 2.4 |
| Anémie au cours d'un **cancer** | **D63.0\*** + la tumeur | Voir 2.4 |
| Anémie **après chimiothérapie** | **D64.8**, D59.2 ou D60.- + **Y43.3** | Voir 2.5 |
| Hémolyse **auto-immune** / médicamenteuse auto-immune | **D59.1** / **D59.0** + code Y | |
| Hémolyse **mécanique**, microangiopathique | **D59.4** | Syndrome hémolytique et urémique : **D59.3** |
| **Drépanocytose** avec crise / sans crise | **D57.0** / **D57.1** | Double hétérozygote (SC, S-thalassémie) : D57.2 ; simple trait : D57.3 |
| **Thalassémie** majeure ou intermédiaire / mineure | **D56.1** / **D56.3** | |
| **Aplasie** médullaire (trois lignées) médicamenteuse / idiopathique | **D61.1** + code Y / **D61.3** | |
| **Érythroblastopénie** acquise | **D60.-** | |
| Anémie **sans aucune précision** ; normocytaire SAI | **D64.9** | À éviter : interroger le médecin |

> 💡 **D64.9 est le seul code de la catégorie D64 qui n'est pas une CMA.** Il est aussi le moins informatif. Quand la cause est dans le dossier, D64.9 est un codage incomplet.

## 2.3 D62 : l'anémie aiguë après une intervention

C'est le piège principal du module. Le guide méthodologique y consacre un article entier : « Anémie posthémorragique aigüe après une intervention ».

**Condition 1 : l'anémie est prouvée et nouvelle.** Un hémogramme postopératoire montre une hémoglobine **inférieure à 13 g/dL chez l'homme, 12 chez la femme, 11 chez la femme enceinte**, « chez un adulte jusqu'alors non anémié ».

**Condition 2 : le saignement est inhabituel.** L'anesthésiste doit compenser les pertes de sang **prévisibles**, surtout dans les interventions hémorragiques par nature (hanche, fémur, genou, colonne vertébrale, chirurgie cardiovasculaire).

| Situation | D62 ? |
|---|---|
| Pertes **prévisibles**, compensées pendant l'opération, y compris si la transfusion se poursuit au décours | **Non** : « dans ces conditions le code D62 ne doit pas être mentionné » |
| Hémorragie **inhabituelle** due à la **lésion** (rupture de rate, plaie du foie) | **Oui** |
| Hémorragie **inhabituelle** due à un **incident opératoire** (plaie d'un gros vaisseau, lâchage d'une suture) | **Oui** |
| Transfusion **massive**, ou d'un volume qui dépasse ce qui était prévisible pour l'intervention | **Oui** |
| Patient **déjà anémié** avant l'opération | Coder l'anémie **préexistante** selon sa cause, si elle répond à la définition du DAS |

> ⚠️ **Transfusé ne veut pas dire D62.** Deux culots après une prothèse de hanche programmée ne suffisent pas. Il faut un élément écrit montrant que le saignement a dépassé ce qui était attendu.

> ⚠️ **À décider dans l'établissement** : aucun texte ne chiffre le « volume prévisible » par intervention. Une règle locale, écrite avec les anesthésistes et les chirurgiens, évite les discussions dossier par dossier.

En dehors de la chirurgie (hémorragie digestive, traumatisme), cet article ne s'applique pas : D62 se code en DAS si l'anémie aiguë est retenue par le médecin et **prise en charge** (surveillance biologique, fer, transfusion).

### D62 ou D50.0 ?

| | **D62** | **D50.0** |
|---|---|---|
| Saignement | **Aigu**, brutal | **Chronique**, souvent invisible |
| Hémogramme | Normocytaire, chute en heures ou jours | Microcytaire, ferritine basse |
| Exemple | Hématémèse, rupture de rate | Cancer du côlon, règles abondantes |

Les deux peuvent coexister : une hémorragie digestive aiguë chez un patient qui saignait à bas bruit depuis des mois. On code les deux si le médecin les retient.

## 2.4 Anémie d'une maladie chronique ou d'un cancer

La catégorie **D63** porte un **astérisque** : elle décrit la **manifestation**, et la maladie causale prend la place du code **dague** (†).

| Maladie | Code dague † | Code astérisque |
|---|---|---|
| Maladie rénale chronique de **stade 3 ou plus** | **N18.3** à **N18.9** | **D63.8\*** |
| Autre maladie chronique | Le code de la maladie | **D63.8\*** |
| Tumeur | **C00** à **D48** | **D63.0\*** |

> 📖 **Guide méthodologique** : dans le double codage dague-astérisque, « les deux codes doivent être enregistrés dans le RUM ». Un D63.- isolé est une erreur.

> 💡 **Stades 1 et 2** : l'inclusion de D63.8 ne vise que la maladie rénale de stade 3 ou plus. Devant une anémie avec N18.1 ou N18.2, rechercher une autre cause avec le médecin.

> 💡 **Cancer : quel mécanisme ?** L'anémie d'un patient cancéreux n'est pas toujours D63.0. Saignement chronique de la tumeur : **D50.0**. Chimiothérapie : voir 2.5. Effet de la maladie elle-même (inflammation, envahissement de la moelle) : **D63.0\***.

> ⚠️ **Anémie inflammatoire : deux codages possibles.** CoCoA reprend une consigne ancienne (AGORA n° 254, 2004) : **D50.8 + R70.0**. Mais quand la maladie chronique responsable est connue (polyarthrite rhumatoïde, maladie de Crohn), la CIM-10 offre **D63.8\*** avec la maladie en dague, plus précis. **Proposition à valider** : D63.8\* si la maladie causale est identifiée, D50.8 + R70.0 sinon.

## 2.5 Anémie après chimiothérapie

CoCoA cite plusieurs réponses AGORA (n° 162737, 213864 et 215418) :

| Mécanisme écrit | Code | + cause externe |
|---|---|---|
| Hémolyse | **D59.2** | **Y43.3** |
| Atteinte isolée de la lignée rouge | **D60.-** | **Y43.3** |
| **Non précisé** (le plus fréquent) | **D64.8** | **Y43.-** |
| **Aplasie** des trois lignées | **D61.1** | **Y43.-** |

> ⚠️ **Ne pas coder D61.1 pour une simple anémie.** D61.1 « décrit une aplasie médullaire touchant les **trois lignées** », il ne correspond pas à l'anémie chimio-induite (AGORA n° 215418). C'est une CMA de **niveau 4**, contre 2 pour D64.8 : l'erreur coûte cher en cas de contrôle.

## 2.6 Le diagnostic principal

| Situation | DP | DR ou DAS |
|---|---|---|
| Hospitalisation pour **bilan d'anémie, cause trouvée** | **La cause** (règle D1) | L'anémie en DAS |
| Bilan d'anémie, **aucune cause trouvée** | **L'anémie**, avec le code le plus précis (D50.9, D64.9…) | |
| L'anémie **est** la maladie : Biermer, hémolyse auto-immune, crise drépanocytaire | **D51.0**, **D59.1**, **D57.0** | Les complications |
| Venue pour **transfusion** d'une anémie déjà connue | **Z51.30** (règle T1) | **DR** : la maladie traitée |
| Venue pour **fer intraveineux** | **Z51.2** (règles T1 et T10) | L'anémie **D50.-** en DR ou en DAS, « dans le respect de la définition du DR » |
| **Complication aiguë** d'une maladie **connue** : hémorragie d'un ulcère, de varices | La complication (règle D7) | D62 si elle est retenue |

> 📖 **Guide méthodologique, règle D1** : « hospitalisation en raison d'une anémie […] ; découverte d'un cancer colique ; DP : cancer colique ». Le guide précise que l'anémie « conduisant au diagnostic d'un cancer digestif » n'est **pas** une situation de complication d'une maladie connue (règle D7).

### Transfusion : Z51.30 en DP ou simple acte ?

- Le patient vient **pour être transfusé**, le diagnostic est déjà fait : **DP Z51.30**, en séance comme en hospitalisation complète.
- Le patient est hospitalisé **pour autre chose** ou pour un **bilan**, et il est transfusé pendant le séjour : on code l'**acte** (FELF011…), et **pas** Z51.30 en DAS. Le guide le dit redondant et non justifié.

### Fer injectable

> 📖 **Guide méthodologique** : « l'injection de fer (pour carence martiale) en injection unique : le DP doit être codé **Z51.2** » (règle T10), « sous réserve que l'hospitalisation soit justifiée ». Une perfusion de fer n'ouvre donc pas droit par elle-même à un séjour en hôpital de jour : les conditions d'hospitalisation doivent être remplies et tracées.

La perfusion de fer n'a **pas d'acte CCAM**.

## 2.7 Les actes

| Acte | Code CCAM | Libellé (abrégé) |
|---|---|---|
| Transfusion de globules rouges | **FELF011** | Transfusion de concentré de globules rouges d'un volume inférieur à une demi-masse sanguine |
| Transfusion **massive** | **FELF004** | Volume supérieur à une demi-masse sanguine chez l'adulte, en moins de 24 heures |
| Transfusion massive **pendant l'anesthésie** | **FELF001** | Volume supérieur à une demi-masse sanguine, au cours d'une intervention sous anesthésie générale ou locorégionale |
| Plasma, plaquettes | **FELF006** | Transfusion de produit sanguin labile non érythrocytaire |
| Échange érythrocytaire (drépanocytose) | **FEPF003** | Séance d'érythraphérèse thérapeutique avec transfusion de globules rouges |
| Myélogramme | **FDHB001** | Ponction de moelle osseuse pour myélogramme dans un territoire |
| Biopsie ostéomédullaire | **FDHB002** | |
| Endoscopie œso-gastro-duodénale / avec hémostase | **HEQE002** / **HESE002** | |
| Coloscopie totale | **HHQE002** / **HHQE005** | Avec / sans franchissement de l'orifice iléocolique |
| Vidéocapsule du grêle | **HGQD002** | En 2ᵉ intention, après endoscopies haute et basse négatives |

> 💡 Ordre de grandeur : la **masse sanguine** d'un adulte est d'environ 70 mL/kg. La moitié représente donc près de 2,5 L chez une personne de 70 kg.

## 2.8 Niveaux de sévérité (CMA) en 2026

Source : annexes 4 et 5 du manuel des GHM 2026, volume 1.

| Code | Niveau CMA |
|---|---|
| **D50.-**, **D51.-**, **D52.-**, D53.0, D53.1, D53.8, D53.9 | **2** |
| **D59.-**, **D60.-** | **2** |
| **D62** | **2** |
| **D63.0**, **D63.8** | **2** |
| D64.0, D64.2, D64.3, D64.4, **D64.8** | **2** |
| **D64.1** anémie sidéroblastique secondaire à une maladie ; **D61.2**, **D61.8** | **3** |
| **D61.0**, **D61.3**, **D61.9** | **2** |
| **D61.1** aplasie médicamenteuse ; D53.2 anémie scorbutique | **4** |
| D46.0 à D46.9 (codes de la liste) syndromes myélodysplasiques | **2** |
| **D64.9** anémie sans précision | **non CMA** |
| D55 à D58 (drépanocytose, thalassémies…), **O99.0**, **E61.1** | **non CMA** |

### Les exclusions : quand l'anémie ne compte pas

Chaque CMA a une liste de DP (et de DR) qui l'annulent. Tous les codes ci-dessous sont exclus entre eux : une anémie en DAS d'une autre anémie **D50-D64** en DP ne compte jamais.

| DAS | DP ou DR qui annulent la CMA (extraits) | DP avec lesquels elle compte (exemples) |
|---|---|---|
| **D62** (liste n° 542) | **Ulcères hémorragiques** (K25.4, K26.4…), **K92.0-K92.2**, K62.5, varices œsophagiennes **I85** ; **M16, M17** (arthrose de hanche et de genou) ; **S72** (fracture du fémur) ; chocs **R57** ; T81.0 ; **Z51.30** | C18 cancer du côlon, S36 lésion de la rate ou du foie, K55.2 angiodysplasie du côlon |
| **D50.-** (liste n° 571) | D25 fibrome utérin, **N92-N93** règles abondantes, M16, M17, D46, O99.0, **Z51** (dont fer et transfusion) | **C18**, K25.4, K26.4, K55.2 |
| **D63.8** (liste n° 942) | C90, C91, D46, O99.0, Z51.3 | **N18**, I50 |
| **D63.0** (liste n° 372) | C80-C81, C90-C91, C95, D46, **Z51** (dont chimiothérapie) | C18, C34, C50 |

> 💡 **Ce qu'il faut en retenir.** D62 est exclu avec les DP où l'on saigne « par définition » : hémorragies digestives, prothèses de hanche et de genou, fractures du fémur. Coder D62 à tort sur une prothèse de hanche pour arthrose expose donc à une remarque de contrôle sans rien rapporter.

> 💡 **Durée minimale** : une CMA de niveau 2 n'a d'effet que si le séjour dure au moins **3 jours** (4 jours pour le niveau 3).

## 2.9 Groupage

| DP | Racine |
|---|---|
| **D50** à **D53**, **D55**, **D56**, **D58**, D59.0, D59.2, D59.4 à D59.9, **D62**, **D63**, **D64** (liste D-1606) | **16M11** Autres troubles de la lignée érythrocytaire, âge supérieur à 17 ans (16M17 avant 18 ans) |
| **D57**, **D59.1**, **D59.3**, **D60**, **D61** (liste D-1605) | **16M10** Troubles **sévères** de la lignée érythrocytaire, âge supérieur à 17 ans (16M16 avant 18 ans) |
| **D46.4**, **D46.9** | **17M16** Hémopathies myéloïdes chroniques |
| **Z51.30** en **séance** | **28Z14Z** Transfusions, en séances |
| Z51.30 hors séance | **23M06** Autres facteurs influant sur l'état de santé |
| **Z51.2** en **séance** (fer) | **28Z17Z** Chimiothérapie pour affection non tumorale, en séances |
| Z51.2 hors séance | **23M09** Chimiothérapie pour affections non tumorales |

> ⚠️ **Le nombre de séances.** Un RSS n'est classé en séance que si l'item « nombre de séances » est **supérieur à 0**. S'il est oublié, une venue d'une journée pour transfusion part en CMD 23.

## 2.10 Erreurs fréquentes

| Erreur | Correction |
|---|---|
| D64.9 alors que la ferritine est basse et la carence écrite | **D50.-** |
| D62 systématique après toute transfusion postopératoire | Seulement si l'hémorragie est **inhabituelle** (2.3) |
| D62 pour un saignement chronique | **D50.0** |
| Anémie en DP alors que le bilan a trouvé un cancer du côlon | DP = **la cause** (règle D1), anémie en DAS |
| D63.8 ou D63.0 sans la maladie | Toujours **deux codes** : dague et astérisque |
| Anémie après chimiothérapie codée D61.1 | **D64.8** + Y43.- si une seule lignée est touchée, sans mécanisme précisé |
| « Anémie réfractaire » codée en D64 | **D46.4** (exclusion de D64) |
| Carence en fer **sans anémie** codée D50.9 | **E61.1** |
| Z51.30 en DAS en plus de l'acte de transfusion | Redondant : l'**acte** suffit |
| Transfusion codée, acte oublié (ou l'inverse) | Rapprocher les fiches de transfusion et le RUM |
| Anémie de la grossesse codée D50.9 seul | **O99.0** + D50.9 |

➡️ Suite : [Arbres de décision](03-arbres-decision.md)
