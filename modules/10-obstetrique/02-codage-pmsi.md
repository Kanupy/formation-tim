# 2. Codage PMSI de l'obstétrique

## 2.1 Le chapitre O est prioritaire

Pendant la grossesse, l'accouchement et les six semaines qui suivent, on cherche **d'abord** dans le **chapitre XV** (codes O00 à O99). Une maladie déjà codée ailleurs change de code lorsqu'elle complique la grossesse ou qu'elle est aggravée par elle.

| Situation | Code hors grossesse | Pendant la grossesse |
|---|---|---|
| Anémie par carence en fer | D50.9 | **O99.0** + D50.9 |
| Cystite | N30.0 | **O23.1** |
| Hypertension chronique | I10 | **O10.0** |
| Insuffisance rénale aiguë après l'accouchement | N17.- | **O90.4** |
| Choc hémorragique de l'accouchement | R57.1 | **O75.1** |
| Sepsis après l'accouchement | A41.- | **O85** + germe |

Les catégories **O98** (infections) et **O99** (autres maladies) servent quand il n'existe pas de code plus précis. On ajoute alors en DAS le code habituel de la maladie, qui dit de quoi il s'agit.

**Deux exceptions** :

- la grossesse n'a **aucun lien** avec le séjour : une femme enceinte opérée d'une fracture de jambe a un DP en S82.-, avec **Z33** (grossesse constatée fortuitement) en DAS ;
- les **traumatismes** gardent leur code du chapitre XIX (AGORA n° 68262).

> ⚠️ **Le chapitre O est pour la mère, le chapitre P pour l'enfant.** Un code O dans le dossier du nouveau-né, ou un code P dans celui de la mère, est une erreur.

## 2.2 Trois périodes, trois codes d'orientation

![Frise de la grossesse en semaines d'aménorrhée : avant 22 SA les codes O00 à O08, de 22 à 36 SA la prématurité, de 37 à 41 SA le terme, puis les suites de couches ; codes Z35, Z37 et Z39 selon la période](images/periodes-grossesse.svg)

| Période | Code obligatoire | Position | Ce qui l'accompagne |
|---|---|---|---|
| **Grossesse**, sans accouchement (*antepartum*) | **Z35.-** | DP ou DAS | Date des dernières règles |
| **Accouchement** dans l'établissement | **Z37.-** | **DAS** | **Acte** d'accouchement, âge gestationnel, date des dernières règles |
| **Suites de couches** (*postpartum*) | **Z39.-** | DP ou DAS | Pas d'acte d'accouchement, **pas de Z37** |

> 📖 **Guide méthodologique 2026** : « la mention d'un code Z35.– est indispensable à l'orientation correcte du résumé de sortie standardisé (RSS) dans les groupes homogènes de malades (GHM) de l'antepartum ».

Trois précisions :

- **Z35 ne veut pas dire « très grave ».** Le guide réserve Z34 aux grossesses normales et Z35 à **toutes les autres**.
- **Z37 et l'acte vont ensemble.** Z37 sans acte d'accouchement provoque une erreur de groupage. Seule exception : l'accouchement avant l'arrivée à l'hôpital (voir 2.4).
- **Z39 n'est pas demandé après une fausse couche ou une IVG** : la complication se code en O08.-.

### Choisir le quatrième caractère de Z35

| Code | Situation |
|---|---|
| **Z35.0** / **Z35.1** | Antécédent de stérilité / d'avortement |
| **Z35.2** | Autre antécédent obstétrical : prééclampsie, prématurité, mort in utero |
| **Z35.3** | Suivi insuffisant, grossesse découverte tardivement |
| **Z35.5** / **Z35.6** | Primipare âgée / très jeune |
| **Z35.7** | Problèmes sociaux |
| **Z35.8** | Autre risque : c'est le cas le plus fréquent quand une complication motive le séjour |

### Choisir le code Z37

| Résultat | Code |
|---|---|
| Un enfant **vivant** | **Z37.0** |
| Un enfant **mort-né**, hors IMG / après IMG | **Z37.10** / **Z37.11** |
| Jumeaux vivants | **Z37.2** |
| Jumeaux, l'un vivant, l'autre mort-né | **Z37.3-** |
| Jumeaux mort-nés | **Z37.4-** |
| Triplés et plus | **Z37.5**, **Z37.6-**, **Z37.7-** |

## 2.3 Les données propres à l'obstétrique

| Donnée | Où la saisir | Piège |
|---|---|---|
| **Date des dernières règles** | Tous les RUM de la mère pendant la grossesse : hospitalisation, IVG, IMG, accouchement. **Jamais** chez l'enfant | C'est une date **recalculée** : début de grossesse retenu à l'échographie **moins 13 jours**, et non la date dite par la patiente |
| **Âge gestationnel** | RUM de la **mère** qui contient l'acte d'accouchement, et RUM de l'**enfant** | En SA **révolues**, **identique** dans les deux dossiers |
| **Poids à l'entrée** dans l'unité | RUM de l'enfant de moins de 29 jours, ou de moins de 2500 g | Il change à chaque unité ; s'il manque en CMD 15, le séjour part en erreur |

> 💡 **Une donnée à soigner.** L'âge gestationnel change le niveau de sévérité de la mère (voir 2.10), le groupe de l'enfant (voir 2.9) et le taux national de prématurité.

## 2.4 L'accouchement

### Le diagnostic principal

| Accouchement | DP |
|---|---|
| Voie basse, tête première, **aucune** complication ni maladie | **O80.0** |
| Voie basse, siège, sans difficulté | **O80.1** |
| Avec ventouse, forceps ou spatules | La **raison** de l'extraction : rythme cardiaque anormal **O68.0**, travail prolongé **O63.1**, position de la tête **O64.0** |
| Césarienne prévue pour utérus cicatriciel | **O34.2** |
| Césarienne prévue pour siège | **O32.1** |
| Césarienne pendant le travail | La raison : **O68.0**, **O64.-**, **O65.-**, **O66.-**, **O62.-** |
| Complication ou maladie de la grossesse | Cette complication : **O14.1**, **O24.4**, **O42.1**… |
| Jumeaux, voie basse sans difficulté | **O30.0**, et non O84.0 |
| Césarienne à la demande, sans raison médicale | **Z34.0** ou **Z34.8** (AGORA n° 26586) |

> 📖 **Guide méthodologique 2026** : l'accouchement normal est « un accouchement en présentation du sommet sans complication chez une femme indemne de toute morbidité obstétricale. Le DP du séjour est codé O80.0 ».

> ⚠️ **O81.0 à O84.9 sont interdits en DP.** « Accouchement par ventouse » (O81.4) ou « accouchement par césarienne » (O82.-) disent *comment* l'enfant est né, pas *pourquoi*. Le guide demande de choisir un autre code du chapitre XV.

**Une déchirure, un diabète gestationnel équilibré ou une anémie suffisent à écarter O80.0.** Un accouchement simple avec diabète gestationnel a pour DP **O24.4**.

### Plusieurs problèmes : lequel en DP ?

On applique la définition générale : le DP est le problème de santé qui a motivé l'admission dans l'unité, déterminé **à la sortie**. Dans la CMD 14, l'enjeu porte sur la justesse du dossier plus que sur le tarif : une complication compte de la même façon en DP ou en DAS (voir 2.10).

### Accoucher hors de l'hôpital

| Situation | Dossier de la mère | Dossier de l'enfant |
|---|---|---|
| **Imprévu**, à domicile ou en route, avec ou sans SMUR | DP **Z39.00**, DAS **Z37.-**, **pas d'acte** d'accouchement. GHM 14Z09Z | Selon son état |
| **Choisi** à domicile, tout va bien | Aucun RSS | Aucun RSS |
| **Choisi** à domicile, puis complication de la mère | Séjour de *postpartum* : la complication + **Z39.-** | **Z76.2** s'il va bien |

### Transfert après l'accouchement

La mère et son enfant en bonne santé partent dans un autre établissement pour la suite. Dans ce **second** établissement : **Z39.08** en DP pour la mère, **Z76.2** pour l'enfant.

## 2.5 Les actes CCAM

### L'accouchement

| Voie | Primipare | Multipare |
|---|---|---|
| Voie basse, **tête**, un enfant | **JQGD010** | **JQGD012** |
| Voie basse, **siège**, un enfant | **JQGD004** | **JQGD001** |
| Voie basse, **plusieurs** enfants | **JQGD002** | **JQGD007** |
| Césarienne **programmée** | **JQGA002-11** | **JQGA002-12** |
| Césarienne en **urgence, hors travail** | **JQGA004-11** | **JQGA004-12** |
| Césarienne **pendant le travail** | **JQGA003-11** | **JQGA003-12** |

Pour une césarienne de grossesse multiple, l'extension devient **-21** (primipare) ou **-22** (multipare). Le siège par voie basse a aussi des codes propres à la petite et à la grande extraction.

### Les gestes associés

| Geste | Acte |
|---|---|
| Ventouse, forceps, spatules, au détroit **inférieur** / **moyen** | **JQGD006** / **JQGD009** |
| Épisiotomie | **JMPA006** |
| Péridurale ou rachianesthésie pour voie basse | **AFLB010** |
| Réduction d'une dystocie sévère des épaules | **JQED002** |
| Suture d'un périnée simple / complet / avec atteinte du rectum | **JMCA002** / **JMCA003** / **JMCA001** |
| Suture du col | **JNCA001** |
| Délivrance artificielle (extraction manuelle du placenta complet) | **JPGD001** |
| Révision utérine après délivrance naturelle | **JNMD002** |

### Les gestes de l'hémorragie

| Geste | Acte |
|---|---|
| Ballon ou mèche dans l'utérus | **JNBD002** |
| Embolisation | **EDSF011** |
| Ligature des artères iliaques internes / des pédicules de l'utérus | **EDSA002** / **ELSA002** |
| Hystérectomie d'hémostase | **JNFA001** |
| Transfusion de globules rouges, moins / plus d'une demi-masse sanguine | **FELF011** / **FELF004** |

> ⚠️ **Primipare ou multipare : l'acte décide du GHM.** La parité n'est pas une variable du RUM : le groupage la lit dans le code CCAM. Une erreur d'acte change la racine (14Z13 ou 14Z14).

## 2.6 L'hémorragie du postpartum

**Deux questions** suffisent : *quand et pourquoi* (quatrième caractère), puis *sévère ou non* (cinquième caractère).

| Type | Sévère | Non sévère ou non précisé |
|---|---|---|
| **De la délivrance** : placenta retenu ou adhérent | **O72.00** | **O72.08** |
| **Autre immédiate**, dans les 24 heures : atonie surtout | **O72.10** | **O72.18** |
| **Tardive** : de 24 heures à six semaines | **O72.20** | **O72.28** |
| **Trouble de la coagulation** du postpartum | **O72.3** | (pas de cinquième caractère) |

### Quand une HPP est-elle sévère ?

- Perte d'au moins **1000 mL**, quelle que soit la voie d'accouchement (AGORA n° 252265).
- Perte **inférieure à 1000 mL** mais mal tolérée, avec un facteur de gravité : ballon, transfusion, embolisation, ligature, hystérectomie, sutures utérines, passage en réanimation (AGORA n° 272960).

![Les quatre causes de l'hémorragie du postpartum : utérus qui ne se contracte pas, placenta retenu, déchirure, trouble de la coagulation, avec les codes correspondants](images/causes-hpp.svg)

> ⚠️ **Le cinquième caractère change tout.** O72.10 donne un niveau C, O72.18 ne donne **rien**. Le volume et les gestes doivent figurer au dossier : sans eux, c'est « 8 ».

### Ce qu'on ajoute

| Au dossier | Code en plus |
|---|---|
| Anémie aiguë par saignement | **O99.0** + **D62** |
| Placenta accreta | **O43.2** |
| Rétention **sans** hémorragie | **O73.-**, à la place d'O72 |
| Déchirure qui saigne | Le code de la déchirure (O70.-, O71.-), et **O90.2** pour l'hémorragie de la plaie périnéale (AGORA n° 65160) |
| Choc | **O75.1** |
| CIVD | **D65**, avec O72.3 |

> 💡 **Choc obstétrical et soins critiques.** Le [module 03](../03-etats-de-choc/README.md) retient le code du choc en DP du RUM de soins critiques quand le choc a motivé l'admission dans l'unité. Pour un choc de l'accouchement, ce code est **O75.1**, avec la cause (O72.10…) en DAS.

## 2.7 Les autres complications de la mère

### Hypertension

| Écrit au dossier | Code |
|---|---|
| Hypertension d'avant la grossesse | **O10.-** |
| Hypertension d'avant la grossesse **+ prééclampsie surajoutée** | **O11** |
| Hypertension gestationnelle, sans protéinurie | **O13** |
| Prééclampsie légère à modérée | **O14.0** |
| Prééclampsie **sévère** | **O14.1** |
| **HELLP** syndrome | **O14.2** |
| Prééclampsie sans précision | **O14.9** |
| **Éclampsie** pendant la grossesse / le travail / après | **O15.0** / **O15.1** / **O15.2** |

« Sévère » doit être écrit par le médecin. Si les signes de gravité sont là sans le mot, on l'interroge.

### Prématurité et membranes

| Situation | Code |
|---|---|
| Contractions **sans** modification du col, avant 37 SA / à partir de 37 SA | **O47.0** / **O47.1** |
| Menace d'accouchement prématuré, **pas d'accouchement** pendant le séjour | **O60.0** |
| Travail prématuré spontané, puis accouchement **prématuré** | **O60.1** |
| Travail prématuré, puis accouchement **à terme** dans le même séjour | **O60.2** |
| Accouchement prématuré **sans travail spontané** : césarienne ou déclenchement | **O60.3** |
| Contractions ou modification du col **avant 22 SA** | **O20.0** |
| Rupture des membranes avant travail, travail dans les 24 h / après 24 h | **O42.0** / **O42.1** |
| Rupture des membranes, travail **retardé par le traitement** | **O42.2** |

O42.- se code **quel que soit le terme** dès que la poche se rompt avant le travail. Si le terme n'est pas atteint, on ajoute O60.- (AGORA n° 14120 et 34927).

### Diabète

| Situation | Code |
|---|---|
| Type 1 / type 2 connu avant la grossesse | **O24.0** / **O24.1** |
| Diabète **gestationnel** | **O24.4** |

### Travail difficile

| Situation | Code |
|---|---|
| Contractions insuffisantes au début / en cours de travail | **O62.0** / **O62.1** |
| Travail trop long : dilatation / expulsion | **O63.0** / **O63.1** |
| Dystocie des épaules | **O66.0** |
| Anomalie du rythme cardiaque fœtal | **O68.0** |
| Procidence du cordon | **O69.0** |
| Utérus cicatriciel : césarienne **prévue** / décidée **pendant le travail** à cause de la cicatrice | **O34.2** / **O65.5** |
| Accouchement par voie basse **après** une césarienne | **O75.7** |

### Déchirures

| Lésion | Code |
|---|---|
| Périnée 1er / 2e / 3e / 4e degré | **O70.0** / **O70.1** / **O70.2** / **O70.3** |
| Col / vagin (partie haute) | **O71.3** / **O71.4** |
| Rupture de l'utérus pendant le travail | **O71.1** |
| Hématome pelvien | **O71.7** |

L'acte de suture et le code de la déchirure doivent raconter **la même histoire** : JMCA003 (sphincter) avec O70.1 est une incohérence.

### Infections, thromboses, cœur, psychisme

| Situation | Code | À ajouter |
|---|---|---|
| Endométrite ou sepsis après l'accouchement | **O85** | Germe **B95 à B98** |
| Infection de cicatrice (césarienne, périnée) | **O86.0** | Germe |
| Infection urinaire **après** / **pendant** la grossesse | **O86.2** / **O23.-** | Germe |
| Chorioamniotite | **O41.1** | Germe |
| Infection pendant le travail | **O75.3** | |
| Abcès du sein / mastite non purulente | **O91.1** / **O91.2** | |
| Phlébite profonde, pendant la grossesse / après | **O22.3** / **O87.1** | |
| Embolie pulmonaire / amniotique | **O88.2** / **O88.1** | |
| Cardiomyopathie du postpartum | **O90.3** | Type d'insuffisance cardiaque |
| Dépression / psychose du postpartum | **F53.0** / **F53.1** | |

> ⚠️ **O85 couvre deux situations de gravité différente** : la simple endométrite et le sepsis avec défaillance d'organe. Les défaillances codées en DAS font la différence. Voir le [module 06](../06-sepsis/README.md) pour la définition du sepsis.

## 2.8 Avant 22 SA : fausse couche, GEU, IVG, IMG

### Fausse couche et grossesse extra-utérine

| Situation | Code |
|---|---|
| Menace de fausse couche, la grossesse continue | **O20.0** |
| Fausse couche spontanée | **O03.-** |
| Grossesse arrêtée, non expulsée, avant 22 SA | **O02.1** |
| Œuf clair | **O02.0** |
| Grossesse extra-utérine dans la trompe | **O00.1** |
| Complication (hémorragie, infection, choc) d'une GEU | **O08.-** en DAS |

Pour O03 à O06, le **quatrième caractère** dit deux choses à la fois :

| | Infection | Hémorragie | Embolie | Autre complication | Sans complication |
|---|---|---|---|---|---|
| **Incomplet** (il reste des débris) | .0 | .1 | .2 | .3 | .4 |
| **Complet** ou non précisé | .5 | .6 | .7 | .8 | **.9** |

Actes : **JNMD001** pour la révision utérine après avortement, **JJFC001** (salpingectomie) ou **JJPC001** (salpingotomie) par cœlioscopie pour une GEU.

### IVG

| Situation | DP | Acte |
|---|---|---|
| IVG **médicamenteuse** non compliquée | **O04.90** | **JNJP001** |
| IVG **instrumentale** non compliquée, jusqu'à 16 SA | **O04.90** | **JNJD002** |
| Retour pour **rétention simple** | **O04.4-** | **JNMD001** |
| Retour pour **autre complication** (hémorragie, infection) | **O08.-** | Celui du traitement |
| **Échec** : la grossesse continue | **O07.-** | **JNJD002** |

- **Un seul RUM** pour l'IVG médicamenteuse, avec une date d'entrée et de sortie égales au **jour où le premier médicament est remis**, même si les étapes s'étalent sur plusieurs jours.
- **Z64.0** n'oriente plus vers l'IVG depuis la version 2023. C'est le DP en O04.90 (ou O07.4, O07.9) qui conduit au GHM **14Z08Z**, pour un séjour de moins de trois jours.
- La date des dernières règles est obligatoire.

> ⚠️ **Confidentialité.** Une IVG est une donnée particulièrement sensible. On ne la mentionne jamais hors du circuit du DIM, ni dans une question envoyée par une messagerie ordinaire.

### IMG : tout dépend des 22 SA

| | **Avant 22 SA** | **À partir de 22 SA** |
|---|---|---|
| Nature | Avortement médical | **Accouchement** |
| **DP de la mère** | **O04.-1** (cause fœtale), **O04.-2** (maternelle), **O04.-3** (les deux) | La **cause** : O35.- si elle est fœtale, le code de la maladie de la mère sinon |
| **DAS** | Le motif | **Z37.11** (enfant unique) |
| **Acte** | Évacuation (JNJD002, JNJP001 ou JNJD001 selon le terme) | Acte d'**accouchement** |
| **RUM pour l'enfant** | Non, sauf s'il pèse 500 g ou plus | **Oui : P95.+0** |

## 2.9 Le nouveau-né

### Un dossier pour chaque enfant

Tout enfant né dans l'établissement a **son propre RUM**, même s'il ne quitte pas la chambre de sa mère. Le mode d'entrée est **N** (naissance).

| Situation | DP | DAS |
|---|---|---|
| Va bien, reste avec sa mère | **Z38.0** (jumeau : **Z38.3**) | Problème éventuel découvert en maternité |
| Hospitalisé en néonatologie pour un problème de santé | Ce problème : chapitre **P** d'abord | Autres problèmes, poids, terme |
| Né à l'hôpital, en bonne santé, transféré avec sa mère | **Z76.2**, dans le second établissement | |
| Né sans vie, à partir de 22 SA **ou** 500 g | **P95.+-** | La cause, si elle est connue |

> 📖 **Règle T13 du guide** : si un problème de santé est découvert à la naissance ou pendant le séjour en maternité, il est un **diagnostic associé** du RUM du nouveau-né en maternité.

### Les codes fréquents

| Situation | Code |
|---|---|
| Poids de naissance < 1000 g / de 1000 à 2499 g | **P07.0** / **P07.1** |
| Terme < 28 SA / de 28 à 36 SA | **P07.2** / **P07.3** |
| Trop petit **pour son terme** : poids seul / poids et taille | **P05.0** / **P05.1** |
| Poids de 4500 g ou plus | **P08.0** |
| Né par **césarienne** | **P03.4** |
| Maladie des membranes hyalines / tachypnée transitoire | **P22.0** / **P22.1** |
| Ictère du prématuré / ictère sans précision | **P59.0** / **P59.9** |
| Enfant de mère avec diabète gestationnel / hypoglycémie | **P70.0** / **P70.4** |
| Asphyxie grave / modérée | **P21.0** / **P21.1** |
| Infection avec sepsis / sans sepsis | **P36.-0** / **P36.-9** |
| Bosse de sang sous le cuir chevelu (céphalhématome) | **P12.0** |
| Reçoit du lait d'un lactarium | **Z76.850** |

> 📖 **Guide méthodologique 2026** : il est « licite de mentionner systématiquement le code P03.4 dans le dossier de tout nouveau-né extrait par césarienne ». Pour cette raison pratique, les codes **P00 à P04** s'emploient plus largement que ne le dit la CIM-10.

Quand le poids et le terme sont tous deux connus, la CIM-10 donne la **priorité au poids** (P07.0, P07.1). Le terme reste saisi dans la variable « âge gestationnel ». Attention : P07 décrit un enfant **né trop tôt**, P05 un enfant **trop petit pour son terme**.

### L'enfant né sans vie

| Code | Situation |
|---|---|
| **P95.+0** | IMG |
| **P95.+1** | Mort **avant** le travail (*in utero*), hors IMG |
| **P95.+2** | Mort **pendant** l'accouchement, hors IMG |
| **P95.+8** | Sans précision, hors IMG |

Le DP est **P95, à l'exclusion de tout autre**, même si la cause est connue : elle va en DAS. L'autopsie (**JQQX005**, ou **JQQX003** avec examen de l'encéphale) se saisit dans le RUM de l'enfant. Côté mère, une mort in utero à partir de 22 SA se code **O36.4**, avec **Z37.10**.

### Le groupage de l'enfant : la CMD 15

Le poids et l'âge gestationnel classent l'enfant dans un des **dix groupes de nouveau-nés (GNN)**, du plus favorable au plus fragile.

| Exemple | Groupe | Racine |
|---|---|---|
| 3300 g, 40 SA | GNN 1 | 15M05 |
| 2400 g, 38 SA | GNN 2 | 15M06 |
| 1800 g, 36 SA | GNN 5 | 15M09 |
| 1500 g, 33 SA | GNN 7 | 15M11 |
| 800 g, 28 SA | GNN 10 | 15M14 |

Les complications s'y ajoutent, avec des listes propres. Dans les groupes 1 et 2, **P03.4**, **P59.0**, **P22.0** ou **P36.-0** comptent ; **P22.1**, **P59.9**, **P70.0**, **P70.4** ou **P07.-** ne comptent pas. Les enfants nés sans vie vont en **15Z10**.

## 2.10 Le groupage de la mère : la CMD 14

### Les racines

| Séjour | Racines | Ce que le groupage cherche |
|---|---|---|
| Voie basse, un enfant vivant | **14Z13** primipare, **14Z14** multipare | Z37 + acte |
| Voie basse avec opération | **14C03** | Acte opératoire, par exemple hystérectomie |
| Voie basse, jumeaux / mort-né | **14Z11**, **14Z12** / **14Z10** | Z37 |
| Césarienne, un enfant / plusieurs / mort-né | **14C08** / **14C07** / **14C06** | Z37 + acte |
| Grossesse compliquée | **14M03**, ou **14C10** avec chirurgie | Z35 |
| Faux travail, menace d'accouchement prématuré, placenta prævia | **14Z16** | Le **DP** : O47, O60.0, O44 |
| Suites de couches | **14M02**, ou **14C04** avec chirurgie | Z39, O08… |
| GEU | **14C09** avec chirurgie, **14Z15Z** sans | Le **DP** O00 |
| Fausse couche, IMG avant 22 SA | **14C05** avec aspiration, **14Z04** sans | DP |
| IVG de moins de trois jours | **14Z08Z** | DP O04.90, O07.4 ou O07.9 |

### Des niveaux à part : A, B, C, D

Les accouchements **n'utilisent pas** la liste habituelle des CMA. Chaque voie a ses propres listes, et la règle est différente :

1. **toutes les positions comptent** : DP, DR et DAS ;
2. le niveau dépend aussi de l'**âge gestationnel** ;
3. il faut une **durée minimale** : 3 jours pour B, 4 pour C, 5 pour D. Un séjour trop court est classé au niveau inférieur.

| Complication | Voie basse | Césarienne |
|---|---|---|
| O90.4 ou N17.- insuffisance rénale aiguë ; I26.- embolie pulmonaire ; J96.0 | **D** | **D** (J96.0 : C) |
| O72.00, O72.10, O72.20 HPP **sévère** | **C** | **C** |
| O85, O86.0 infections ; O87.1 phlébite ; O88.2 embolie | **C** | **C** |
| R57.1 / R57.2 chocs | **C** / **C** | **C** / **D** |
| O15.- éclampsie ; D65 CIVD | **C** | **B** |
| O14.0, O14.1, O14.2, O14.9, O11 prééclampsie | **B** | **B** |
| O42.1 rupture de plus de 24 h ; O24.0 diabète de type 1 | **B** | aucun effet |

> ⚠️ **Ce qui ne change pas le niveau**, contre toute attente : **O72.08, O72.18, O72.28** (HPP non sévère), **D62** et **O99.0** (anémie), **O24.4** (diabète gestationnel), **O70.2** et **O70.3** (périnée complet), **O75.1** (choc obstétrical), **O34.2**, **O43.2**. On les code pour la vérité du dossier et pour les statistiques.

**O85** mérite une remarque : il n'est pas CMA dans la liste générale du manuel, comme le dit le module 06, mais il **compte bien** pour un accouchement.

### L'effet de l'âge gestationnel

Lecture : avec des diagnostics de niveau A, une naissance à 34 SA par voie basse passe directement en C.

| Diagnostics seuls | Voie basse : 22-31 SA | 32 SA | 33-35 SA | 36 SA | 37 SA et plus |
|---|---|---|---|---|---|
| **A** | A | B | **C** | B | A |
| **B** | B | C | **D** | C | B |
| **C** | C | C | **D** | C | C |
| **D** | D | D | D | D | D |

| Diagnostics seuls | Césarienne : 22-31 SA | 32 SA | 33-35 SA | 36 SA | 37 SA et plus |
|---|---|---|---|---|---|
| **A** | B | B | **C** | B | A |
| **B** | C | C | C | C | B |
| **C** | D | D | D | D | C |
| **D** | D | D | D | D | D |

L'effet est plus fort à 33-35 SA qu'à 28 SA, ce qui surprend. Le manuel mesure l'effet sur la **durée du séjour de la mère**, et non la gravité pour l'enfant.

### Le supplément antepartum

Quand une femme est hospitalisée longtemps avant d'accoucher **dans le même séjour**, un supplément journalier (ANT) peut être facturé pour les jours qui précèdent, hors les deux jours avant l'accouchement, si un diagnostic d'une liste réglementaire est présent (par exemple O14.-, O24.-, O42.1, O60.-). La liste et les conditions figurent dans l'arrêté « forfaits et suppléments » : à vérifier avec le DIM, car le CoCoA n'en donne qu'un repérage.

## 2.11 Les pièges les plus fréquents

| Erreur | Correction |
|---|---|
| **O82.-** ou **O81.-** en DP | La raison de la césarienne ou de l'extraction |
| O80.0 avec un diabète gestationnel ou une déchirure | Le DP est la complication |
| Z37 oublié | Le séjour sort des GHM d'accouchement |
| Z37 dans un séjour de suites de couches | **Z39.-** ; Z37 seulement si l'enfant est né avant l'arrivée |
| Hospitalisation pendant la grossesse sans **Z35.-** | Ajouter Z35.8 ou un code plus précis |
| Âge gestationnel différent chez la mère et l'enfant | Reprendre le terme de l'échographie, en SA révolues |
| HPP de 1300 mL codée O72.18 | **O72.10** |
| Deux codes d'accouchement pour des jumeaux | Un **seul** acte, « accouchement multiple » |
| N17.9 seul après l'accouchement | **O90.4** |
| Mort-né codé avec sa malformation en DP | **P95.+-** en DP, la malformation en DAS |
| IMG à 24 SA codée O04.- | C'est un accouchement : cause en DP, **Z37.11**, acte |

## 2.12 Santé publique : les indicateurs et les types de maternité

Cette partie s'adresse surtout aux internes. Elle montre à quoi sert un codage exact.

### Quatre types de maternité

| Type | Sur place, en plus de l'obstétrique | Pour qui |
|---|---|---|
| **1** | Rien de plus | Grossesses sans risque particulier pour l'enfant |
| **2a** | **Néonatologie** | Prématurité modérée |
| **2b** | + **soins intensifs** néonatals | Prématurité plus marquée |
| **3** | + **réanimation** néonatale | Grande prématurité, détresse vitale |

En 2024, 57 % des accouchements ont lieu en type 2b ou 3 (DREES). On transfère de préférence la mère **avant** la naissance, plutôt que l'enfant après. Une comparaison brute entre maternités est donc trompeuse : un type 3 reçoit les grossesses les plus à risque.

### Les principaux indicateurs, France, 2024

| Indicateur | Valeur | Ce qui le produit dans le PMSI |
|---|---|---|
| Césarienne | **22,0 %** | Acte CCAM |
| Prématurité | **6,7 %** | Âge gestationnel |
| Diabète gestationnel | **15,0 %** | O24.4 |
| Prééclampsie | **2,5 %** | O14.- |
| HPP sévère | **0,92 %** | O72.- + transfusion, chirurgie, embolisation ou réanimation |
| Mortinatalité | **9,2 pour 1000** naissances | RUM de l'enfant né sans vie, P95 |
| Mortalité périnatale | **11,2 pour 1000** naissances | P95 et décès avant 7 jours |

Deux définitions à ne pas confondre :

- **mortinatalité** : enfants nés sans vie à partir de 22 SA ou 500 g, IMG comprises ;
- **mortalité périnatale** : les mêmes, **plus** les décès des sept premiers jours.

Distinguer P95.+0 (IMG) des autres P95 est donc essentiel : sans cela, on ne sait pas séparer la mortinatalité **spontanée** (5,6 pour 1000) de la mortinatalité **induite** (3,6 pour 1000).

La **mortalité maternelle** est de 11,1 décès pour 100 000 naissances vivantes (2013-2018). Elle n'est pas tirée du seul PMSI : une enquête confidentielle étudie chaque décès.

> 💡 **Un indicateur de qualité en préparation.** La HAS a expérimenté en 2025 un indicateur sur l'hémorragie du postpartum calculé à partir du PMSI. Un cinquième caractère d'O72 mal choisi fausserait le résultat de l'établissement.

### Relier la mère et l'enfant

Le **chaînage mère-enfant** rapproche les deux dossiers grâce à un numéro commun. Il permet, par exemple, d'étudier l'effet d'une prééclampsie sur le poids de l'enfant. Il ne marche que si le séjour de l'enfant porte le numéro administratif de sa mère : c'est un contrôle à faire avec le bureau des entrées.

## 2.13 Ce qui change en 2027

Au 30 décembre 2026, le guide méthodologique MCO 2027 et la CIM-10 FR 2027, encore **provisoires**, ne modifient **aucune** des règles d'obstétrique de ce module. Le manuel des GHM 2027 n'était pas trouvé à cette date : les racines, les listes et les tableaux de la partie 2.10 sont ceux de **2026**, à revérifier à sa parution.

➡️ Suite : [Arbres de décision](03-arbres-decision.md)
