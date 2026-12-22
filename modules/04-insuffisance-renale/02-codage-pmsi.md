# 2. Codage PMSI MCO de l'insuffisance rénale

> 📚 Vérifié sur les référentiels **2026** : CIM-10 FR à usage PMSI 2026, **guide méthodologique MCO 2026** (version définitive, BO du 29 avril 2026), **manuel des GHM 2026** (volume 1 : annexe des CMA et listes d'exclusion ; volume 2 : CMD 11 et 28), **CCAM descriptive à usage PMSI 2026** et **CoCoA 2026** (Solimed) pour les notes d'inclusion et d'exclusion et les consignes AGORA. Les encadrés **📌 Règle de l'établissement** reprennent la **fiche de codage interne** là où les textes laissent le choix ; la partie **2.7 La dialyse** suit les documents **2027**.

## 2.1 Le groupe N17-N19 et ses exclusions

Le groupe **N17-N19 Insuffisance rénale** compte trois catégories :

| Code | Libellé (CIM-10 FR) | Contenu |
|---|---|---|
| **N17.-** | Insuffisance rénale aiguë | Réservée aux IRA **avec atteinte organique** du rein (guide méthodologique) |
| **N18.-** | Maladie rénale chronique | Un code par **stade** (N18.1 à N18.5), N18.9 sans précision |
| **N19** | Défaillance rénale, sans précision | Insuffisance rénale SAI, urémie SAI : **à éviter**, faire préciser aiguë ou chronique |

La **note d'exclusion** du groupe envoie de nombreuses insuffisances rénales vers d'autres codes : c'est la première chose à vérifier.

| L'insuffisance rénale est… | Code | Remarque |
|---|---|---|
| **fonctionnelle** (prérénale, extrarénale) | **R39.2** Urémie extrarénale | Consigne du guide méthodologique (voir 2.2) |
| survenue **après un acte** à visée diagnostique ou thérapeutique | **N99.0** | Code imprécis : **règle de l'établissement**, code précis **+** N99.0 (voir 2.2) |
| due à un **médicament** ou à un métal lourd (atteinte tubulo-interstitielle) | **N14.-** | N14.1 autres médicaments (dont produit de contraste), N14.2 médicament SAI ; + code **Y** du produit |
| **du postpartum**, survenant après le travail et l'accouchement | **O90.4** | |
| compliquant un avortement, une grossesse extra-utérine ou molaire | O00-O07, O08.4 | |
| liée à une **cirrhose** (syndrome hépatorénal) | **K76.7** | CMA de niveau 4 |
| **syndrome hémolytique et urémique** | **D59.3** | |
| **congénitale**, urémie du nouveau-né | P96.0 | |
| **due à l'hypertension** | **I12.0** (exclusion de N19 ; voir 2.4) | |

Après un **écrasement** de membre (*crush syndrome*), l'anurie traumatique se code **T79.5** (CMA de niveau 3).

## 2.2 Coder l'insuffisance rénale aiguë

### Choisir le code selon le mécanisme

| Ce que conclut le médecin | Code | Source |
|---|---|---|
| IRA **fonctionnelle**, prérénale, extrarénale | **R39.2** Urémie extrarénale | Guide méthodologique 2026, « Insuffisance rénale fonctionnelle » ; repris par CoCoA |
| IRA avec **nécrose tubulaire aiguë** (NTA) | **N17.0** | CIM-10 FR |
| IRA avec nécrose corticale / médullaire (papillaire) | **N17.1** / **N17.2** | CIM-10 FR |
| IRA organique d'un autre type précisé (néphrite interstitielle, glomérulonéphrite rapidement progressive…) | **N17.8**, avec le code de la néphropathie quand il existe | CIM-10 FR |
| IRA dont le mécanisme (fonctionnel ou organique) est **incertain** ou non précisé | **N17.9** | Guide méthodologique 2026 |
| IRA **médicamenteuse** (anti-inflammatoire, aminoside, produit de contraste) | **N14.1** ou **N14.2** + code **Y** du produit (ex. **Y57.5** produit de contraste) **+ N17.-** pour préciser le type d'IRA | AGORA n° 209956 et 225776 (voir ci-dessous) |
| IRA **obstructive** (obstacle sur les voies urinaires) | Code de l'**étiologie** de l'obstacle (N40, N20.-, C61…) + **N13.-** uropathie obstructive + **N17.-** selon le type d'atteinte | Règle de l'établissement |
| IRA **après un acte**, inhabituelle et retenue par le clinicien | Le code **précis** (R39.2, N17.-, N18.-) **+ N99.0** | Règle de l'établissement, sur la base des AGORA n° 19862 et 105687 (voir ci-dessous) |
| IRA sur **rhabdomyolyse** | **N17.0** (ou N17.9) + **M62.8-0** rhabdomyolyse (5ᵉ caractère : siège ; M62.890 siège non précisé) | CIM-10 FR, CoCoA |
| IRA du **postpartum** | **O90.4** | CIM-10 FR |

> 📖 **Guide méthodologique 2026, « Insuffisance rénale fonctionnelle »** : « conformément à la note d'exclusion placée dans le volume 1 de la CIM-10 sous le titre du groupe N17-N19 Insuffisance rénale, l'insuffisance rénale fonctionnelle doit donc être codée **R39.2** Urémie extrarénale. L'absence de lésion du parenchyme rénal invalide la consigne jusqu'ici donnée de la coder N17.8 […]. La catégorie N17 doit être réservée au codage des insuffisances rénales aiguës avec atteinte organique du tissu rénal. En cas d'insuffisance rénale aiguë dont la cause, extrarénale ou par atteinte organique, est incertaine, on emploie le code **N17.9**. »

> 📌 **Règle de l'établissement : insuffisance rénale après un acte.** CoCoA reprend la position de l'ATIH (AGORA n° 19862 du 19 octobre 2009 et n° 105687 du 8 septembre 2014) : N99.0 est « imprécis quant à la forme aiguë ou chronique de cette affection mais aussi quant à la forme organique ou fonctionnelle. En conséquence le choix est laissé à l'établissement d'employer ce code ou un code des catégories N17 ou N18. Il convient d'employer le code plus précis de l'insuffisance rénale. » La règle retenue associe **les deux** : le code précis **et** N99.0.
>
> - IRA **fonctionnelle** après un acte : **R39.2** (non CMA) **+ N99.0** (niveau 2) ;
> - IRA **sur obstacle** après un acte : **N17.8** (niveau 3) **+ N99.0** (niveau 2).
>
> Deux conditions : le lien avec l'acte doit être **mentionné dans le courrier de sortie**, et ce codage ne vaut que pour les insuffisances rénales **inhabituelles** après un acte, pas pour toute variation « simple » de la créatinine : c'est au **clinicien** d'en juger.

> 📌 **Règle de l'établissement : N14 + N17.** La catégorie N14 est exclue du groupe N17-N19, mais l'association est admise : « il n'y a pas d'interdiction d'associer le codage de N14.1 ou N14.2 aux N17 pour préciser le type de l'IRA observée dans cette atteinte rénale iatrogène » (AGORA n° 209956) ; « il s'agit d'une exclusion facultative du monocodage étiologique. N17 apporte plus de précision sur la manifestation aiguë de la néphropathie due aux médicaments » (AGORA n° 225776).

> 📌 **Règle de l'établissement : IRA obstructive.** On privilégie l'**étiologie** de l'obstacle (adénome de prostate N40, calcul N20.-, cancer…), avec **N13.-** (uropathie obstructive) et le code **N17.-** qui correspond au **type d'atteinte** décrit (N17.0 si nécrose tubulaire, N17.8 autre IRA précisée, N17.9 si le type n'est pas précisé).

> 💡 **Enjeu de valorisation et de contrôle** : R39.2 n'est **pas une CMA**, alors que N17.9 est une CMA de **niveau 3** et N17.0 de **niveau 4**. Une « IRA » corrigée en 48 heures par une simple réhydratation est très souvent fonctionnelle : si le compte rendu ne dit rien du mécanisme, **interroger le médecin** plutôt que de choisir N17.9 par défaut. C'est un point classique des contrôles de l'Assurance maladie.

### Ne pas ajouter

- **R34 Anurie et oligurie** : symptôme de l'IRA, inutile quand l'IRA est codée.
- **E86 Hypovolémie** est la cause d'une IRA fonctionnelle : on peut la coder (voir le DP en 2.6), mais elle ne remplace pas R39.2.

## 2.3 Coder la maladie rénale chronique : le stade

| Stade écrit | DFG (mL/min/1,73 m²) | Code |
|---|---|---|
| MRC stade 1 | ≥ 90 avec marqueurs d'atteinte rénale | **N18.1** |
| MRC stade 2 | 60 à 89 avec marqueurs | **N18.2** |
| MRC stade 3, 3a ou 3b ; « IRC modérée » | 30 à 59 | **N18.3** |
| MRC stade 4 ; « IRC sévère » | 15 à 29 | **N18.4** |
| MRC stade 5 ; « IRC terminale », « IRCT », « insuffisance rénale terminale », dialysée ou non, ou après échec de greffe | < 15 | **N18.5** |
| MRC, IRC sans stade ; « urémie chronique » | | **N18.9** |

La catégorie N18 demande d'**ajouter au besoin** un code pour l'**affection causale** et un code pour la **présence d'une hypertension** (voir 2.4).

> 📌 **Règle de l'établissement : le stade se déduit du DFG.** Les libellés mêmes des codes N18.1 à N18.4 définissent chaque stade par une plage de filtration glomérulaire (CIM-10 FR, CoCoA) : quand le médecin écrit « IRC » ou « MRC » sans stade, le TIM **déduit le stade du DFG** figurant au dossier. Seule précaution : prendre le DFG d'un patient **stable**, pas celui calculé pendant un épisode aigu (voir le chapitre physiopathologie, 1.2). Sans DFG exploitable : **N18.9**.

> 💡 **Les codes N18.- ne sont pas des CMA** (aucun, même N18.5). Le niveau de sévérité d'un séjour de patient en MRC repose sur les **complications** codées (anémie, hyperkaliémie, surcharge…) et sur une éventuelle **IRA** associée.

## 2.4 La cause de la maladie rénale chronique

### Hypertension : I12 et I13

La catégorie **I12 Néphropathie hypertensive** comprend « tout état classé en N00-N07, N18.-, N19.- ou N26.- **dû à l'hypertension** », la néphrosclérose et la néphroangiosclérose.

| Situation | Codes |
|---|---|
| Néphroangiosclérose, néphropathie hypertensive **avec** insuffisance rénale | **I12.0** + **N18.-** (le stade) |
| Néphropathie hypertensive **sans** insuffisance rénale | **I12.9** |
| HTA + néphropathie hypertensive + **cardiopathie** hypertensive sans insuffisance cardiaque | **I13.1** (avec insuffisance rénale) + N18.- |
| HTA + néphropathie hypertensive + **insuffisance cardiaque** | **I13.2-** (avec insuffisance cardiaque et rénale ; 5ᵉ caractère selon la FEVG, voir le [module 01](../01-insuffisance-cardiaque/02-codage-pmsi.md)) + N18.- |
| HTA chez un patient en MRC d'une **autre cause** (diabète, polykystose) | **I10** (ou I15.- si l'HTA est secondaire à la néphropathie) + le code de la cause + N18.- |

> 📖 Comme pour l'insuffisance cardiaque (module 01), le mot clé est **« dû à »** : il faut que le lien entre l'hypertension et la maladie rénale figure dans le dossier.

### Diabète : le double codage dague-astérisque

La néphropathie diabétique se code avec le **4ᵉ caractère .2** (avec complications rénales) du diabète, qui porte une **dague** †, associé à **N08.3*** (glomérulopathie au cours du diabète), qui porte un **astérisque** :

| Diabète | Code dague | + astérisque | + stade |
|---|---|---|---|
| Type 1 | **E10.2†** | **N08.3*** | N18.- |
| Type 2 **insulinotraité au long cours** | **E11.20†** | **N08.3*** | N18.- |
| Type 2 non insulinotraité ou sans précision | **E11.28†** | **N08.3*** | N18.- |

> 📖 **Guide méthodologique** : dans le double codage dague-astérisque, « les deux codes doivent être enregistrés dans le RUM ». Si l'un des deux est en position de DP, on y place « celui qui correspond le plus précisément à la prise en charge », l'autre en DAS.

> 💡 L'extension **E11.20** (insulinotraité) est réservée au diabète traité par insuline **au long cours**, pas à une insuline ponctuelle pendant le séjour (guide méthodologique).

## 2.5 Les complications à coder en DAS

Chaque complication **prise en charge** (définition du DAS) se code en plus de l'insuffisance rénale.

| Complication | Code | Niveau CMA 2026 |
|---|---|---|
| **Anémie** de la MRC (stade 3 ou plus) | **D63.8*** Anémie au cours d'autres maladies chroniques classées ailleurs, avec **N18.3 à N18.9** comme code dague | 2 |
| **Hyperkaliémie** supérieure à 6,5 mmol/L | **E87.50** | 2 |
| Hyperkaliémie, autre ou sans précision | **E87.58** (le code père E87.5 est interdit) | 2 |
| **Acidose** métabolique | **E87.2** | 2 |
| Hyponatrémie inférieure à 120 mmol/L / autre | **E87.10** / **E87.18** | 3 / 2 |
| **Œdème pulmonaire de surcharge** de l'insuffisance rénale | **J81** (et non I50.1, réservé à l'œdème d'origine cardiaque : guide méthodologique) | 3 |
| **Hyperparathyroïdie secondaire** d'origine rénale | **N25.8** | 2 |
| Ostéodystrophie rénale | **N25.0** | non CMA |
| Péricardite urémique | **N18.5†** + **I32.8*** | I32.8 : 2 |
| Neuropathie, encéphalopathie urémique | **N18.5†** + G63.8*, G99.8* | |

> 💡 Ne pas confondre **J81** (surcharge chez un insuffisant rénal) et **I50.1** (œdème pulmonaire cardiogénique) : le guide méthodologique classe expressément « l'œdème pulmonaire de surcharge observé au cours de l'insuffisance rénale » en J81.

## 2.6 Le diagnostic principal (DP)

Rappel : le DP est le problème de santé qui a **motivé l'admission** dans l'unité médicale, déterminé **à la sortie** de l'unité.

| Situation | DP | DAS |
|---|---|---|
| Hospitalisation pour **IRA organique** (NTA après sepsis traité ailleurs, néphrite interstitielle) | **N17.-** | La cause si elle est prise en charge, les complications |
| Hospitalisation pour **IRA médicamenteuse** | **N14.1** ou N14.2 (+ Y) | **N17.-** (type d'IRA, voir 2.2), complications |
| **Déshydratation** avec insuffisance rénale **fonctionnelle**, réhydratation | **E86** Hypovolémie (règle D1, AGORA n° 168587) | **R39.2** s'il respecte la définition du DAS, la cause de la déshydratation si elle est prise en charge |
| IRA **obstructive** sur adénome de prostate, sondage | **L'étiologie** de l'obstacle : **N40** (règle de l'établissement) | **N13.-**, **N17.-** selon le type d'atteinte |
| IRA survenant **pendant** un séjour pour autre chose (insuffisance cardiaque, pneumopathie) | Le motif d'admission | **N17.-** ou **R39.2** |
| **IRA sur MRC** : aggravation brutale d'une MRC connue | **N17.-** (règle de l'établissement) | **N18.-** (le stade **de base**), la cause, les complications |
| **Bilan** d'une MRC connue et traitée (hôpital de jour d'évaluation, bilan prédialyse), sans affection nouvelle | **Z09.8** Examen de contrôle après d'autres traitements pour d'autres affections (règle de l'établissement, règle S1) | **DR** : la maladie surveillée (**N18.-**) ; DAS : la cause (I12.0, E1x.2†-N08.3*), les complications prises en charge |
| **Bilan prégreffe** (bilan préinterventionnel) | **Z04.802** Examen et mise en observation pour bilan préopératoire, même si une affection est découverte (guide méthodologique) | N18.5, la cause ; une affection découverte au cours du bilan en DAS |
| **Complication** d'une MRC connue motivant l'admission (hyperkaliémie menaçante, OAP de surcharge) | **La complication** (E87.50, J81…), règle D7 | **N18.-**, cause |

> 📖 **Déshydratation et IRA fonctionnelle : DP E86** (AGORA n° 168587, patient hospitalisé pour une insuffisance rénale fonctionnelle découverte au bilan, due à une déshydratation) : « le résultat biologique anormal motif d'hospitalisation, le trouble de la fonction rénale, est le symptôme d'une déshydratation, qui en est l'affection étiologique. La déshydratation, E86, est donc le DP. L'insuffisance rénale fonctionnelle, R39.2, est un DAS si elle en respecte la définition. » C'est l'application de la règle D1 : quand le séjour a permis le diagnostic de l'affection causale, elle est le DP.

> 📌 **Règle de l'établissement : IRA sur MRC, DP = N17.-** (l'épisode aigu qui motive l'admission), le stade de base N18.- en DAS. À savoir : si N18 était en DP, N17 en DAS compterait comme CMA (voir 2.9) ; l'ordre retenu est celui qui décrit le motif d'hospitalisation.

> 📌 **Règle de l'établissement : pour les bilans, privilégier les codes Z.** Bilan d'une maladie chronique connue et traitée : **Z09.-** (surveillance négative, règle S1 du guide ; « leurs codes peuvent être employés que le traitement soit achevé ou en cours ») avec la maladie surveillée en **DR**. Bilan préopératoire ou préinterventionnel, dont le bilan prégreffe : **Z04.802**, qui « s'impose comme DP, qu'une affection soit ou non découverte au cours du bilan ». Si le séjour découvre et prend en charge une affection nouvelle (surveillance positive), les règles D1 et D7 reprennent la main.

> 📖 **Règle D7** (guide méthodologique) : quand une maladie chronique **connue** se complique, la complication qui motive l'admission est le DP.

## 2.7 La dialyse

> 🗓️ **Ce qui change au 1er janvier 2027.** La dialyse **chronique** ne se recueille plus à la séance mais à la **semaine**. Les GHM de séance 28Z01Z à 28Z04Z sont supprimés et remplacés par ceux de la nouvelle **CMD 29**. La dialyse pour **insuffisance rénale aiguë** n'est pas concernée : elle reste dans le RSS d'hospitalisation. Source : [guide MCO 2027 provisoire](https://www.atih.sante.fr/recueillir-les-donnees/guides-et-documentations/guide-methodologique-mco-2027) (chapitre VIII) et [documents de la réforme](https://www.atih.sante.fr/recueillir-les-donnees/guides-et-documentations/documentation-reformes-dialyse-2027). Le manuel des GHM 2027 n'était pas paru le 22 décembre 2026.

### Avant et après la réforme

| | Dialyse terminée **jusqu'au 31 décembre 2026** | Dialyse terminée **à partir du 1er janvier 2027** |
|---|---|---|
| Unité de recueil | Un RSS par **séance** | Un RSS par **semaine calendaire**, par patient et par établissement |
| DP | **Z49.1** Dialyse extracorporelle | **Z49.3** Prise en charge forfaitisée de dialyse |
| DR | La maladie rénale chronique (**N18.-**) | La maladie rénale chronique (**N18.-**) |
| Actes | JVJF004 ou JVJF008 | Tous les actes de la semaine, un seul par jour, avec dates et (hors dialyse péritonéale) **horaires** de début et de fin |
| Entraînement | Z49.1 (hémodialyse), Z49.20, Z49.21 (dialyse péritonéale) en DP | **Z49.3** en DP ; c'est l'**acte** d'entraînement qui oriente le groupage |
| GHM | 28Z01Z à 28Z04Z | **CMD 29** (voir 2.10) |
| Dialysé chronique hospitalisé | Actes de dialyse dans le RSS du séjour | **Deux RSS** : le séjour d'un côté, la dialyse de l'autre |

### La séquence hebdomadaire (2027)

- La semaine est **calendaire** : du lundi au dimanche. Un acte appartient à la semaine de sa **date de fin** (une dialyse commencée le dimanche soir et finie le lundi compte pour la semaine qui commence).
- Un changement d'**unité médicale** pendant la semaine crée un nouveau **RUM** dans le même RSS.
- Les **diagnostics associés** se codent selon les règles générales. Le guide autorise à reconduire d'une semaine à l'autre ceux qui décrivent la **complexité** du patient, tant que sa situation n'a pas changé et qu'ils sont tracés au dossier.
- La séquence est **complète** ou **partielle** selon le nombre d'actes : au moins **3** hémodialyses en centre, en UDM ou en autodialyse, au moins **6** jours de dialyse péritonéale. L'hémodialyse à domicile a ses propres seuils (3 la nuit, 5 en journée ou en soirée).

| Situation à signaler en diagnostic associé | Code | Conditions |
|---|---|---|
| **Repli** | **Z49.4** | Dialyse chronique **en centre** pendant une **hospitalisation complète d'au moins 2 nuitées** ; 8 semaines consécutives au maximum ; pas pour l'entraînement |
| **Transition** | **Z49.5** | Changement **programmé** de technique, début de la dialyse, retour après greffe, avec accompagnement renforcé, en centre ou en UDM ; 6 semaines au maximum, non renouvelable |
| Infirmier nécessaire pour la dialyse à domicile | **Z76.880** | |

> ⚠️ **Z49.4 et Z49.5 ne se cumulent pas** dans une même séquence : la fonction groupage renvoie une erreur.

> 📖 **Patient hospitalisé pour autre chose** : « les actes constitutifs de dialyse chronique sont portés par le RSS de séquence hebdomadaire de dialyse ; les autres actes et diagnostics sont rattachés au résumé auquel ils se rapportent » (guide 2027, chapitre VIII).

> 📖 **Règle T1** : dans le traitement répétitif, le DP est un code Z et l'affection traitée est le **DR**. Le principe ne change pas. À savoir : la version provisoire du guide 2027 cite encore Z49.1 dans les exemples de cette règle, alors que le chapitre VIII et le commentaire de la catégorie Z49 demandent **Z49.3** pour la séquence.

### Les autres codes : Z49.0 et Z99.2

| Situation | Code | Position | Source |
|---|---|---|---|
| Séjour pour **création d'une fistule artérioveineuse**, pose d'un cathéter de dialyse | **Z49.0** Soins préparatoires en vue d'une dialyse (et **non** Z45.2) | DP | Guide méthodologique (catégorie Z49) |
| Patient **dialysé chronique** hospitalisé pour autre chose | **Z99.2+0** (hémodialyse), **Z99.2+1** (dialyse péritonéale), Z99.2+8 (autre) | DAS, avec **N18.5** | CIM-10 FR |
| Patient dialysé pour une **IRA** | **Pas de Z99.2** | | Guide méthodologique (catégorie Z99) |

> 📖 **Guide méthodologique, catégorie Z99** : « Z99.2 Dépendance envers une dialyse rénale ne peut pas être employé pour les séjours des patients dialysés pour insuffisance rénale aiguë. » La dépendance suppose un traitement « régulier et durable ».

### Les actes CCAM de dialyse

| Situation | Code CCAM | Libellé (abrégé) |
|---|---|---|
| Séance d'hémodialyse pour **MRC** | **JVJF004** | Séance d'épuration extrarénale par hémodialyse pour insuffisance rénale chronique |
| Séance d'hémodiafiltration pour MRC | **JVJF008** | Séance d'épuration extrarénale par hémodiafiltration, hémofiltration ou biofiltration sans acétate pour insuffisance rénale chronique |
| Séance de dialyse péritonéale pour MRC, jusqu'au 31 décembre 2026 | **JVJB001** | Séance d'épuration extrarénale par dialyse péritonéale pour insuffisance rénale chronique |
| Dialyse péritonéale pour MRC dans la séquence 2027 : automatisée / continue ambulatoire | **JVJB866-01** / **JVJB835-01** | Séance d'épuration extrarénale par dialyse péritonéale automatisée / continue ambulatoire pour insuffisance rénale chronique |
| Épuration extrarénale **discontinue** pour **IRA** | **JVJF002** | … par hémodialyse, hémodiafiltration ou hémofiltration discontinue pour insuffisance rénale aiguë, **par 24 heures** |
| Épuration extrarénale **continue** pour IRA (réanimation) | **JVJF005** | … continue pour insuffisance rénale aiguë, **par 24 heures** |
| Dialyse péritonéale pour IRA | **JVJB002** | … par dialyse péritonéale pour insuffisance rénale aiguë, par 24 heures |
| Entraînement à l'hémodialyse / à la DPA / à la DPCA | **JVRP004** / **JVRP007** / **JVRP008** | Séance d'entraînement |
| **Création d'une fistule** artérioveineuse (sujet de plus de 20 kg), sans / avec superficialisation veineuse | **EZMA001** / **EZMA003** | Création d'une fistule artérioveineuse pour accès vasculaire par abord direct… |
| Cathéter d'hémodialyse **non tunnellisé** / **tunnellisé** | **EPLF005** / **EPLF003** | Pose d'un cathéter veineux central (non) tunnellisé pour circulation extracorporelle, par voie transcutanée |
| Cathéter de dialyse péritonéale | **HPLB004**, HPLC035, HPLA005 | Pose d'un cathéter intrapéritonéal pour dialyse péritonéale (transcutanée, cœlioscopie, laparotomie) |
| **Biopsie rénale** échoguidée (une cible) | **JAHJ006** | Biopsie du rein sur une cible, par voie transcutanée avec guidage échographique |

> 💡 **IRA ou MRC : l'acte n'est pas le même.** JVJF002 et JVJF005 sont réservés à l'**IRA** et se codent **une fois par jour civil** (« par 24 heures ») ; JVJF004 et JVJF008 sont des **séances** pour **MRC**. Un patient en IRCT dialysé pendant une hospitalisation reçoit JVJF004, pas JVJF002 ; depuis 2027, cet acte va dans le RSS de **séquence hebdomadaire**, pas dans celui du séjour.

## 2.8 La greffe rénale

| Situation | Code |
|---|---|
| Patient porteur d'un greffon rénal (surveillance, ou information en DAS) | **Z94.0** Greffe de rein |
| **Rejet** ou échec de la greffe | **T86.1** Échec et rejet d'une greffe de rein (exemple cité par le guide méthodologique) |
| MRC terminale après échec de greffe | **N18.5** (inclusion « stade terminal […] après échec de greffe du rein ») |
| Transplantation | Acte **JAEA003** Transplantation du rein |

Le séjour de **surveillance négative** d'un greffé rénal (aucune anomalie) a pour DP **Z94.0** et oriente vers la racine **11M17** Surveillances de greffes de rein.

## 2.9 Niveaux de sévérité (CMA) en 2026

Source : annexe des CMA du manuel des GHM 2026, volume 1 (concordant avec CoCoA 2026).

| Code | Niveau CMA | Commentaire |
|---|---|---|
| **N17.0, N17.1, N17.2** IRA avec nécrose | **4** | Liste d'exclusion n° 814 |
| **N17.8, N17.9** autres IRA, IRA SAI | **3** | Liste n° 908 |
| **K76.7** syndrome hépatorénal | **4** | |
| **T79.5** anurie traumatique | **3** | |
| **J81** œdème pulmonaire | **3** | |
| N99.0 IR après un acte ; N14.1, N14.2 néphropathies médicamenteuses | **2** | N99.0 et N14 sont moins bien valorisés que N17.- |
| I13.1, I13.2- cardionéphropathie hypertensive | **2** | Liste n° 285 : exclue si le DP est I10-I25, I50, **N18-N19**… |
| E10.2, E11.20, E11.28 ; N08.3 | **2** | |
| D63.8 anémie des maladies chroniques | **2** | |
| E87.50, E87.58 hyperkaliémie ; E87.2 acidose | **2** | |
| T86.1 rejet de greffe rénale ; M62.8-0 rhabdomyolyse | **2** | |
| **N18.1 à N18.9**, **N19**, **I12.0**, **R39.2**, **Z99.2**, Z94.0, O90.4 | **non CMA** | |

> 💡 **Ce que disent les listes d'exclusion.**
>
> - Les listes n° 814 et 908 des codes **N17** contiennent les DP de néphropathies **N00-N15** (dont les néphropathies médicamenteuses **N14** et les uropathies obstructives N13), **N17**, **N19**, N99.0, l'hyperkaliémie **E87.5**, le syndrome hépatorénal, T86.1 et les séances **Z49** : une IRA en DAS ne compte pas si le DP est déjà une néphropathie, une hyperkaliémie ou une dialyse.
> - En revanche, ces listes ne contiennent **ni N18 ni E86, ni I50** : une **IRA en DAS** d'une **MRC**, d'une **déshydratation** ou d'une **insuffisance cardiaque** compte bien comme CMA.
> - La liste n° 285 de **I13.1 / I13.2-** contient **N18-N19** : une cardionéphropathie hypertensive en DAS d'un DP N18.- ne compte pas.

## 2.10 Orientation dans la classification des GHM

Racines du manuel des GHM **2026**, sauf la CMD 29, tirée des documents ATIH de la réforme.

| DP (et acte) | Racine |
|---|---|
| Insuffisance rénale (liste D-1103 : I12.0, **N17.-**, **N18.-**, N19, N99.0, T79.5, Z49.0-Z49.2) **sans** dialyse | **11M06** Insuffisance rénale, sans dialyse |
| Même liste, **avec** un acte de dialyse (liste A-143 : JVJF002, JVJF004, JVJF005, JVJB001…) | **11K02** Insuffisance rénale, avec dialyse (dont GHM **J** ambulatoire) |
| Z49.0 avec création de fistule artérioveineuse | **11C09** Créations et réfections de fistules artérioveineuses pour affections de la CMD 11 |
| **Séquence hebdomadaire** de dialyse chronique (2027, DP Z49.3) : hémodialyse / DPA / DPCA | **29Z40Z** / **29Z41Z** / **29Z42Z** |
| Séquence hebdomadaire d'**entraînement** (2027, DP Z49.3) : hémodialyse / DPA / DPCA | **29Z37Z** / **29Z38Z** / **29Z39Z** |
| Jusqu'au 31 décembre 2026, en séances : hémodialyse / entraînement à l'hémodialyse, à la DPA, à la DPCA | **28Z04Z** / **28Z03Z**, **28Z01Z**, **28Z02Z** |
| R39.2, Z99.2 (liste D-1109) | **11M19** Autres symptômes et recours aux soins de la CMD 11 |
| Z94.0 | **11M17** Surveillances de greffes de rein |

> 💡 **R39.2 en DP** ne classe pas dans la racine de l'insuffisance rénale (11M06) mais dans **11M19** : c'est la conséquence directe de la consigne du guide sur l'insuffisance rénale fonctionnelle.

## 2.11 Erreurs fréquentes

| Erreur | Correction |
|---|---|
| Insuffisance rénale **fonctionnelle** codée N17.8 ou N17.9 | **R39.2** (guide méthodologique) ; N17.9 seulement si le mécanisme est **incertain** |
| « IRA » corrigée en 48 h par réhydratation codée N17.9 sans question au médecin | Demander le mécanisme : fonctionnel (R39.2, non CMA) ou organique (N17, CMA 3 ou 4) |
| **N19** alors que le dossier dit aiguë ou chronique | N17.- ou N18.- ; N19 est un code de dernier recours |
| NTA écrite, codée N17.9 | **N17.0** (niveau 4) |
| IRA sur MRC : un seul des deux codes | **N17.- (DP) et N18.-** |
| IRA médicamenteuse : N14.- seul | **N14.- + N17.-** pour préciser le type d'IRA (AGORA n° 209956 et 225776) |
| N99.0 seul pour une IRA après un acte | Code précis **+ N99.0**, et seulement si l'IRA est inhabituelle, retenue par le clinicien et mentionnée dans le courrier de sortie |
| Stade de MRC donné à partir d'un DFG calculé **pendant l'IRA** | Le DFG n'est valable qu'en situation stable : prendre le stade de base écrit par le néphrologue |
| Croire que N18.4 ou N18.5 « rapportent » | **Aucun code N18 n'est une CMA** ; coder les complications prises en charge |
| Néphroangiosclérose codée I10 + N18.- | **I12.0** + N18.- |
| Néphropathie diabétique : E11.2- seul | **E11.2-† + N08.3*** (+ N18.-) |
| OAP de surcharge du dialysé codé I50.1 | **J81** (guide méthodologique) |
| **Z99.2** chez un patient dialysé pour IRA | Interdit : Z99.2 est réservé à la dialyse chronique |
| Création de fistule : DP Z45.2 | **Z49.0** (guide méthodologique) |
| Bilan d'une MRC connue, sans affection nouvelle : DP N18.- | DP **Z09.8**, DR **N18.-** (règle de l'établissement) ; bilan prégreffe : **Z04.802** |
| Dialyse chronique : DP N18.5, ou DP Z49.1 après le 1er janvier 2027 | DP **Z49.3**, DR **N18.5**, un RSS par semaine |
| Dialysé chronique hospitalisé (2027) : actes JVJF004 laissés dans le RSS du séjour | Les porter dans le **RSS de séquence**, avec **Z49.4** si le séjour dure au moins 2 nuits et que la dialyse est faite en centre |
| Patient en IRCT dialysé pendant un séjour : acte JVJF002 | **JVJF004** (séance pour MRC) ; JVJF002 et JVJF005 sont réservés à l'IRA |
| JVJF005 codé une fois pour 4 jours d'hémofiltration | **Un acte par jour civil** |

➡️ Suite : [Arbres de décision](03-arbres-decision.md)
