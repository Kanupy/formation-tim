# 2. Codage PMSI MCO de l'insuffisance cardiaque

> 📚 Vérifié sur la **CIM-10 FR** (édition 2023, publiée par l'ATIH en 2024), le **guide méthodologique MCO 2024** (BO santé 2024/22) et le **manuel des GHM 2024** (volumes 1 et 2). Avant chaque session, confronter aux éditions de l'année en cours. Les points marqués **⚠️ À vérifier** ne sont pas tranchés par ces documents.

## 2.1 Où se trouve l'IC dans la CIM-10

Chapitre IX « Maladies de l'appareil circulatoire », catégorie **I50 Insuffisance cardiaque**.

| Code | Libellé (CIM-10 FR) | Quand l'utiliser |
|---|---|---|
| **I50.0-** | Insuffisance cardiaque congestive | IC **globale** (gauche + droite) ; IC **droite secondaire** à une IC gauche |
| **I50.1-** | Insuffisance ventriculaire gauche | IC **gauche** ; **OAP cardiogénique** ; asthme cardiaque |
| **I50.9** | Insuffisance cardiaque, sans précision | Uniquement si le dossier ne permet **vraiment pas** de préciser la forme |

Les catégories voisines à connaître :

| Code | Libellé | Situation |
|---|---|---|
| **I11.0-** | Cardiopathie hypertensive avec insuffisance cardiaque (congestive) | IC **due à** l'HTA, lien établi par le médecin |
| **I13.0-** | Cardionéphropathie hypertensive avec insuffisance cardiaque | HTA + IC + atteinte rénale hypertensive |
| **I13.2-** | Cardionéphropathie hypertensive avec insuffisance cardiaque (congestive) et rénale | HTA + IC + insuffisance rénale |
| **I97.1** | Autres troubles fonctionnels après chirurgie cardiaque | IC **après chirurgie cardiaque** ou due à une prothèse |
| **R57.0** | Choc cardiogénique | Défaillance circulatoire avec hypoperfusion d'organes |
| **I27.9** / **I26.0** | Cardiopathie pulmonaire / embolie pulmonaire avec cœur pulmonaire aigu | IC **droite isolée** d'origine pulmonaire |
| **P29.0** | Insuffisance cardiaque néonatale | Nouveau-né |
| **O75.4**, **O99.4** | Complication obstétricale / maladie de l'appareil circulatoire compliquant la grossesse | Grossesse, accouchement, post-partum |
| **I46.-** | Arrêt cardiaque | Ne pas confondre avec l'IC |

## 2.2 Choisir entre I50.0, I50.1 et I50.9

- **I50.1** : signes **gauches** seuls (dyspnée, orthopnée, crépitants), **OAP**.
- **I50.0** : signes **gauches + droits** (dyspnée + œdèmes des membres inférieurs, turgescence jugulaire, hépatalgie) = IC globale, congestive. L'IC droite **secondaire à une IC gauche** se code aussi I50.0.
- **I50.9** : à éviter. C'est un code « faute d'information ». Avant de l'utiliser, relire l'observation, le compte rendu d'échographie, la lettre de sortie ; au besoin, **interroger le médecin**.

> 💡 **OAP et J81** : le guide méthodologique (consignes de codage, « Œdème pulmonaire ») précise que « œdème pulmonaire », « œdème aigu pulmonaire » et « OAP » correspondent habituellement à une insuffisance ventriculaire gauche : **on doit coder I50.1 tout œdème pulmonaire dont l'origine est cardiaque**. Les œdèmes pulmonaires dus à des agents externes relèvent de **J60-J70** ; les autres formes se codent **J81**, par exemple l'**œdème pulmonaire de surcharge au cours d'une insuffisance rénale**.

## 2.3 L'IC est-elle due à l'HTA ? (I50 ou I11 / I13)

La catégorie I50 exclut l'IC **due à l'hypertension** (I11.0) et l'IC avec atteinte rénale hypertensive (I13.-).

- La CIM-10 FR indique que la catégorie I11 **comprend « tout état classé en I50.- dû à l'hypertension »**. Coder **I11.0-** si le médecin **établit le lien** entre l'IC et l'HTA (« cardiopathie hypertensive », « insuffisance cardiaque hypertensive »).
- La seule coexistence d'une HTA et d'une IC **ne suffit pas** : on code alors **I50.-** + **I10** (HTA essentielle) si l'HTA remplit les conditions d'un DAS.
- HTA + IC + néphropathie hypertensive → **I13.-** (la catégorie comprend « tout état classé en I11.- associé à tout état classé en I12.- »). **I13.0-** sans insuffisance rénale, **I13.2-** avec insuffisance rénale. Penser à coder en plus le stade de la maladie rénale chronique (**N18.-**).

> ⚠️ **À vérifier** : le guide méthodologique 2024 ne donne pas de consigne spécifique sur l'association HTA / IC ; la règle ci-dessus découle des notes d'inclusion et d'exclusion de la CIM-10. Se référer aussi à la doctrine du DIM de l'établissement.

## 2.4 L'extension FEVG

Depuis l'introduction d'extensions nationales, les codes **I50.0, I50.1, I11.0, I13.0 et I13.2** comportent un **5ᵉ caractère** qui précise la FEVG :

| 5ᵉ caractère | FEVG (CIM-10 FR) | Correspondance ESC |
|---|---|---|
| **0** | ≥ 50 % | Préservée (ICFEp) |
| **1** | < 50 % et ≥ 40 % | Modérément réduite (ICFEmr), **et 40 % pile** |
| **2** | < 40 % | Réduite (ICFEr) |
| **9** | Non précisée | |

Exemples : **I50.02** = IC congestive à FEVG < 40 % ; **I50.10** = insuffisance ventriculaire gauche à FEVG ≥ 50 %.

> ⚠️ **Piège des seuils** : une FEVG de **exactement 40 %** est « réduite » pour l'ESC (≤ 40 %), mais relève de l'extension **1** en CIM-10 FR (< 50 % et ≥ 40 %). Le TIM code la **valeur chiffrée**, pas l'étiquette clinique.

Où trouver la FEVG ? Dans l'ordre : compte rendu d'ETT du séjour, lettre de sortie, dernier compte rendu d'échographie antérieur cité dans le dossier. Le **9 (non précisée)** n'est acceptable que si aucune valeur n'est disponible.

> ⚠️ **À vérifier** : ni la CIM-10 FR ni le guide méthodologique 2024 ne précisent quelle mesure retenir quand plusieurs FEVG figurent au dossier. Convention proposée : la mesure du séjour, à défaut la plus récente documentée. À valider avec le médecin DIM.

## 2.5 Le diagnostic principal (DP)

Rappel : le DP est le problème de santé qui a **motivé l'admission** dans l'unité médicale, déterminé **à la sortie** de l'unité.

| Situation | DP | DAS |
|---|---|---|
| Décompensation d'une IC chronique, cause non aiguë | **I50.-** (ou I11.0- / I13.-) | Étiologie (cardiopathie ischémique, valvulopathie...), facteur déclenchant, comorbidités prises en charge |
| OAP cardiogénique | **I50.1-** | Idem |
| **Infarctus** compliqué d'IC | **I21.-** (la cause aiguë traitée) | I50.- |
| **FA rapide** responsable d'une décompensation | Celle des deux affections qui a **mobilisé l'essentiel des efforts de soins** (règle M1) | L'autre |
| Pneumopathie déclenchant une décompensation | Idem : l'affection qui a motivé l'admission et mobilisé l'essentiel des soins | L'autre |
| Choc cardiogénique | La cause (I21.-, I50.-...) | **R57.0** |
| Bilan programmé (ETT, coronarographie, titration) sans décompensation | Selon la situation de bilan ou de traitement du guide méthodologique | I50.- en DAS ou DR selon le cas |

> 📖 **Règles M1 et M2 du guide méthodologique** : si l'analyse propose plus d'un DP, le DP est « celui des problèmes qui a mobilisé l'essentiel des efforts de soins » (M1). En cas de prises en charge réellement équivalentes, et dans ce cas seulement, le choix est laissé à l'établissement (M2). L'affection non retenue comme DP est un DAS.
>
> 📖 **Règle D5** : un séjour motivé par la **poussée aiguë d'une maladie chronique** (« décompensée », « déstabilisée ») peut avoir cette maladie pour DP. C'est la situation type de la décompensation cardiaque.
>
> Pour les séjours de bilan ou de traitement programmés, appliquer les situations cliniques de prise en charge du guide (choix du DP et du DR).

## 2.6 Les diagnostics associés significatifs (DAS)

Selon le guide méthodologique, un diagnostic associé est **significatif** :

- s'il est **pris en charge à titre diagnostique** : consultation spécialisée, investigations (biologie, imagerie...) réalisées **pour cette affection** ;
- ou **à titre thérapeutique** : médicament, **y compris la simple poursuite d'un traitement suivi à domicile**, acte, soins paramédicaux ;
- ou s'il **majore l'effort de prise en charge** d'une autre affection.

Une anomalie biologique simplement notée, sans investigation, traitement ni surveillance qui lui soient consacrés, n'est pas un DAS.

| Famille | Exemples de codes | Condition |
|---|---|---|
| **Étiologie** | I25.5 cardiomyopathie ischémique ; I25.2 infarctus ancien ; I42.0 cardiomyopathie dilatée ; I35.0 rétrécissement aortique ; I34.0 insuffisance mitrale ; E85.- amylose | Documentée dans le dossier |
| **Troubles du rythme** | I48.- fibrillation et flutter auriculaires (le 4ᵉ caractère précise le type) | Pris en charge (contrôle de fréquence, anticoagulation) |
| **Complications rénales et métaboliques** | N17.- insuffisance rénale aiguë ; N18.- maladie rénale chronique ; **E87.1-** hyponatrémie (E87.10 si < 120 mmol/L, sinon E87.18) ; **E87.5-** hyperkaliémie (E87.50 si > 6,5 mmol/L, sinon E87.58). Pour ces deux subdivisions, le code père est interdit | **Prise en charge** (adaptation de traitement, surveillance spécifique) |
| **Choc** | R57.0 choc cardiogénique | Défini par le médecin |
| **Facteurs déclenchants** | J18.- pneumopathie ; D64.9 anémie ; Z91.1 non-observance du traitement | Documentés |
| **Comorbidités** | E11.- diabète de type 2 ; J44.- BPCO ; E66.- obésité ; E4x dénutrition | Prise en charge |
| **Statuts** | Z95.0 stimulateur cardiaque ; Z95.1 pontage aortocoronaire ; Z95.2 prothèse valvulaire ; Z95.5 implant coronaire ; Z92.1 traitement anticoagulant au long cours | Utiles à la description du séjour |

> ⚠️ **À vérifier** : le niveau de sévérité de chaque code dans la liste des **CMA** (annexe 4 du manuel des GHM, volume 1) et les exclusions DP / CMA de l'année.

## 2.7 Groupage : CMD 05, racine 05M09

Un DP de la catégorie I50 (ou I11.0-, I13.0-, I13.2-, R57.0) sans acte classant oriente vers la racine :

**05M09 Insuffisances cardiaques et états de choc circulatoire**

| GHM | Libellé |
|---|---|
| 05M091 | niveau 1 (pas de CMA) |
| 05M092 | niveau 2 |
| 05M093 | niveau 3 |
| 05M094 | niveau 4 |
| 05M09T | très courte durée (0 à 2 jours) |

Le **niveau de sévérité** dépend des **DAS** présents dans la liste des CMA (et de leur niveau), de l'âge, du mode de sortie, avec des **durées de séjour minimales** pour valider les niveaux 2 à 4. Un acte classant (pose de DAI, resynchronisation, assistance, certains actes interventionnels) oriente vers une racine chirurgicale ou interventionnelle.

> Conséquence pratique : un DAS oublié (IRA prise en charge, choc cardiogénique, dénutrition) peut faire perdre un ou plusieurs niveaux de sévérité ; un DAS non justifié expose à un recodage en contrôle.

## 2.8 Erreurs fréquentes

| Erreur | Correction |
|---|---|
| I50.9 alors que la forme est décrite | Relire le dossier : I50.0- ou I50.1- |
| Extension **9** (FEVG non précisée) alors qu'une ETT figure au dossier | Reporter la FEVG chiffrée |
| FEVG à 40 % codée en extension **2** | Extension **1** (≥ 40 %) |
| OAP cardiogénique codé **J81** | **I50.1-** (J81 seulement pour les OAP non cardiogéniques, par exemple de surcharge en insuffisance rénale) |
| **I11.0-** codé dès qu'il y a HTA + IC | Uniquement si le lien est établi par le médecin |
| Hyponatrémie, hyperkaliémie, créatinine élevée codées sans prise en charge | Ne coder que si prise en charge documentée ; utiliser les subdivisions E87.10/E87.18 et E87.50/E87.58 |
| Facteur déclenchant (FA, infection, non-observance) oublié | Le rechercher et le coder s'il est documenté |
| Étiologie non codée | Coder la cardiopathie causale |

➡️ Suite : [Arbres de décision](03-arbres-decision.md)
