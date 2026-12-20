# 2. Codage PMSI MCO des troubles du rythme et de la conduction

> 📚 Vérifié sur les référentiels **2026** : CIM-10 FR à usage PMSI 2026, **guide méthodologique MCO 2026** (version définitive, BO du 29 avril 2026), **manuel des GHM 2026** (volume 1 : annexe des CMA et listes d'exclusion ; volume 2 : CMD 05) et **CoCoA 2026** (Solimed) pour les notes d'inclusion et d'exclusion et les consignes AGORA. Les points marqués **⚠️ À vérifier** ne sont tranchés par aucun de ces documents.

## 2.1 Où se trouvent les troubles du rythme dans la CIM-10

Chapitre IX « Maladies de l'appareil circulatoire », catégories **I44 à I49**, et quelques codes du chapitre XVIII (symptômes).

| Catégorie | Libellé (CIM-10 FR) | Contenu principal |
|---|---|---|
| **I44** | Bloc de branche gauche et auriculoventriculaire | BAV des 1er, 2e, 3e degrés ; blocs fasciculaires et de branche gauche |
| **I45** | Autres troubles de la conduction | Bloc de branche droit, blocs bi- et trifasciculaires, bloc sinoatrial, **WPW**, Adams-Stokes |
| **I46** | Arrêt cardiaque | Réanimé avec succès, mort subite |
| **I47** | Tachycardie paroxystique | TSV, TRIN, **TV**, torsade de pointes |
| **I48** | Fibrillation et flutter auriculaires | **FA** et **flutter** |
| **I49** | Autres arythmies cardiaques | **FV**, extrasystoles, **dysfonction sinusale**, Brugada, QT long |
| **R00** | Anomalies du rythme cardiaque | Tachycardie et bradycardie **sinusales** ou SAI, palpitations |
| **R55** | Syncope et collapsus | Syncope sans cause retrouvée |

## 2.2 La fibrillation atriale et le flutter (I48)

| Code | Libellé (CIM-10 FR) | Quand l'utiliser |
|---|---|---|
| **I48.0** | Fibrillation auriculaire paroxystique | FA qui cède **spontanément** (en moins de 7 jours), avec récidives |
| **I48.1** | Fibrillation auriculaire persistante | FA qui nécessite une **cardioversion** (choc ou médicament) pour être réduite ; FA « persistante de longue durée » |
| **I48.2** | Fibrillation auriculaire chronique [permanente] | FA **acceptée** : cardioversion inefficace ou non envisagée |
| **I48.3** | Flutter auriculaire typique | Flutter de type I, « commun », flutter **sans précision** (voir ci-dessous) |
| **I48.4** | Flutter auriculaire atypique | Flutter de type II |
| **I48.9** | Fibrillation et flutter auriculaires, sans précision | Seulement si le type de FA reste **introuvable**, même après question au médecin |

> 📖 **CoCoA 2026 (AGORA n° 97087, 9 avril 2014)** : pour la FA, suivre les définitions de la HAS (paroxystique : cède spontanément en moins de 7 jours, généralement en 48 h ; persistante : nécessite un choc électrique ou un traitement pharmacologique pour être réduite ; permanente : cardioversion inefficace ou non envisagée). **Pour le flutter, la forme typique étant la plus fréquente, coder I48.3 quand le clinicien ne donne pas de précision.**

Points pratiques :

- **Le type de FA se déduit des faits** autant que des mots : une FA réduite par un choc électrique ou par l'amiodarone pendant le séjour est **persistante** ; une FA pour laquelle le cardiologue écrit « on respecte la FA, contrôle de fréquence seul » est **permanente**.
- « **FA de découverte récente** », « premier épisode » : ce n'est pas un type. Regarder l'évolution pendant le séjour (réduction spontanée → I48.0 ; cardioversion → I48.1). Si rien ne permet de trancher, interroger le médecin avant de coder **I48.9**.
- **FA et flutter** chez le même patient pendant le séjour : coder les **deux** s'ils sont tous deux pris en charge.
- La FA est **I48**, que le cardiologue dise « fibrillation atriale » ou « auriculaire » : ce sont des synonymes.

## 2.3 Les autres troubles du rythme et de la conduction

| Situation clinique | Code | Remarque |
|---|---|---|
| Tachycardie par réentrée intranodale (TRIN), tachycardie atriale ou jonctionnelle | **I47.1** | |
| « Syndrome de Bouveret » | **I47.9** | C'est l'inclusion de la CIM-10 FR, alors que la TRIN est en I47.1. Préférer le mécanisme précis (TRIN : I47.1) quand il est écrit |
| Syndrome de Wolff-Parkinson-White | **I45.6** | Syndrome de préexcitation |
| Tachycardie ventriculaire, **torsade de pointes** | **I47.2** | Torsade : inclusion CoCoA |
| Fibrillation ou flutter ventriculaire | **I49.0** | |
| Arrêt cardiaque réanimé | **I46.0** | Arrêt cardiorespiratoire : **R09.2** (AGORA n° 72560) |
| Extrasystoles auriculaires / ventriculaires / SAI | **I49.1** / **I49.3** / **I49.4** | Rarement significatives |
| Dysfonction sinusale, maladie de l'oreillette, syndrome tachy-bradycardie | **I49.5** | |
| Syndrome de Brugada, syndrome du QT long | **I49.8** | Allongement de l'espace QT simplement constaté à l'ECG : **R94.3** |
| BAV du 1er degré / 2e degré (Mobitz I ou II, Wenckebach) / complet | **I44.0** / **I44.1** / **I44.2** | |
| Bloc de branche gauche / droit | **I44.7** / **I45.1** | |
| Bloc sinoatrial | **I45.5** | |
| Syncope d'Adams-Stokes (crise de Stokes-Adams) | **I45.9** | **Exclue de R55**. Si le degré du bloc est connu, coder le bloc (ex. I44.2) |
| Tachycardie **sinusale** ou SAI | **R00.0** | **Exclue de I47** |
| Bradycardie **sinusale**, vagale ou SAI | **R00.1** | **Exclue de I49** |
| Palpitations | **R00.2** | Symptôme |
| Syncope, malaise avec perte de connaissance, sans cause retrouvée | **R55** | |
| Arythmie du nouveau-né | **P29.1** | |

## 2.4 Complications, traitements et dispositifs

### Anticoagulants

| Situation | Codage | Source |
|---|---|---|
| Patient sous anticoagulant **au long cours**, hospitalisé pour autre chose, traitement poursuivi ou surveillé | **Z92.1** en DAS | Guide méthodologique (catégories Z80-Z92) |
| Séjour où l'on **instaure** l'anticoagulant | **Pas de Z92.1** : il n'est pas encore « au long cours » | CoCoA, AGORA n° 71050 |
| Séjour pour **adaptation** d'un anticoagulant ou **relais par héparine** | **Z92.1** en **DP** | CoCoA, AGORA n° 41051 |
| **Hémorragie** sous anticoagulant pris **conformément à la prescription** (y compris avec un INR trop haut) | **Code de la manifestation** (hématome, hématurie…) en DP + **D68.3** en DAS ; au besoin **Y44.2** | Guide (effets indésirables, « surdosage ») ; CoCoA (D68.3) |
| Erreur de prise, prise volontaire excessive (prescription **non respectée**) | Intoxication : **T45.5** | Guide : seul le non-respect de la prescription relève de T36-T50 |

> 💡 Le guide méthodologique précise que le mot « **surdosage** » employé par les cliniciens ne suffit pas : une hémorragie avec INR élevé chez un patient qui a **respecté sa prescription** est un **effet indésirable**, pas une intoxication. Le code **Z92.1** est d'ailleurs exclu en cas d'hémorragie (note d'exclusion : D68.3).

### Effets indésirables des traitements du rythme

Le guide méthodologique prend un exemple de cardiologie : **bradycardie au cours d'un traitement par la digitaline : R00.1 + Y52.0**. Même logique pour une bradycardie sous bêtabloquant (**R00.1 + Y51.7**), une dysthyroïdie sous amiodarone, etc. Si la prescription n'a pas été respectée, coder une intoxication (**T46.0** pour la digoxine).

### Embolies : AVC et ischémie de membre

La FA est une **cause** : la complication embolique passe en premier si c'est elle qui motive le séjour.

- **AVC ischémique cardio-embolique** : **I63.4** (infarctus cérébral dû à une embolie des artères cérébrales) en DP, **I48.-** en DAS. Le guide méthodologique cite la FA (I48) comme exemple d'étiologie d'AVC à coder.
- **Ischémie aiguë d'un membre inférieur** par embolie : **I74.3**, avec I48.- en DAS.

### Stimulateurs et défibrillateurs

| Situation | DP | À ne pas faire | Source |
|---|---|---|---|
| **Première pose** d'un stimulateur ou d'un DAI | **La cardiopathie** qui la justifie (I44.2, I49.5, I47.2…) | Pas de **Z45.0** en DP ; pas de **Z45.0** ni **Z95.0** en DAS dans le RUM de pose (redondant avec l'acte) | Guide méthodologique |
| **Changement de boîtier** pour usure normale | **Z45.0** Ajustement et entretien de dispositifs cardiaques | | Guide méthodologique |
| Contrôle, réglage d'un dispositif | **Z45.0** | | CIM-10 FR |
| Patient **porteur** d'un stimulateur ou d'un DAI, hospitalisé pour autre chose | **Z95.0** en DAS si utile (présence de dispositifs électroniques cardiaques) | Pas de Z95.0 en cas de complication | Guide (Z93-Z98) |
| Complication **mécanique** (déplacement de sonde, rupture) | **T82.1** | | CIM-10 FR |

## 2.5 Le diagnostic principal (DP)

Rappel : le DP est le problème de santé qui a **motivé l'admission** dans l'unité médicale, déterminé **à la sortie** de l'unité.

| Situation | DP | DAS |
|---|---|---|
| Palpitations, diagnostic de FA chez un cardiaque connu | **I48.-** (règle D7, exemple du guide) | Cardiopathie, Z92.1 si anticoagulant au long cours |
| Syncope expliquée par un BAV complet | **I44.2** | Pas de R55 : le symptôme est expliqué |
| Syncope sans cause retrouvée après bilan | **R55** | Pathologies prises en charge |
| Cardioversion électrique programmée d'une FA | **I48.1** (FA persistante, par définition) | Z92.1 si anticoagulation au long cours |
| Ablation de FA ou de flutter | **I48.-** (le trouble traité) | |
| Pose de stimulateur pour BAV complet | **I44.2** | Pas de Z95.0, pas de Z45.0 |
| FA rapide ayant provoqué une décompensation cardiaque | Celle des deux affections qui a **mobilisé l'essentiel des efforts de soins** (règle M1) | L'autre (voir le [module 01](../01-insuffisance-cardiaque/02-codage-pmsi.md#25-le-diagnostic-principal-dp)) |
| FA déclenchée par une pneumopathie, une hyperthyroïdie | Idem : l'affection qui a motivé l'admission et mobilisé l'essentiel des soins | L'autre |
| AVC ischémique sur FA | **I63.4** | **I48.-** |
| Hémorragie sous anticoagulant | **La manifestation hémorragique** | **D68.3** (+ Y44.2), I48.- |
| Bradycardie digitalique | **R00.1** | **Y52.0**, I48.- |

> 📖 **Règle D7 du guide méthodologique** : quand le séjour est motivé par une **complication d'une maladie chronique** connue, ou de son traitement, la complication est le DP. Le guide donne précisément ces deux exemples : « hospitalisation pour palpitations d'un patient atteint d'une cardiopathie chronique ; diagnostic de fibrillation auriculaire ; DP : fibrillation auriculaire » et « hospitalisation du même patient pour lipothymies ; diagnostic de bradycardie par effet indésirable d'un digitalique ; DP : bradycardie ».
>
> 📖 **Symptôme ou diagnostic ?** Un code du chapitre XVIII (R00.2 palpitations, R55 syncope) n'est retenu en DP que si **aucun diagnostic** n'explique le symptôme au terme du séjour.

## 2.6 Les diagnostics associés significatifs (DAS)

Un trouble du rythme est un DAS **s'il est pris en charge** : traitement ralentisseur ou antiarythmique (y compris la **poursuite** d'un traitement habituel), anticoagulation, surveillance par scope **motivée par ce trouble**, avis cardiologique, ou s'il **majore l'effort de soins**.

| Situation | DAS ? |
|---|---|
| FA connue, traitement anticoagulant et ralentisseur poursuivis pendant le séjour pour fracture | **Oui** : I48.- + Z92.1 |
| Extrasystoles notées sur un ECG systématique, sans conséquence | **Non** |
| BAV du 1er degré découvert à l'ECG, sans suivi | **Non** |
| Bradycardie sinusale sous bêtabloquant, dose réduite | **Oui** : R00.1 + **Y51.7** (bêtabloquant) |
| Patient porteur d'un stimulateur, sans soin ni contrôle du dispositif | **Z95.0** si utile : il constate la présence du dispositif. Un contrôle ou un réglage relève de **Z45.0** (CoCoA, AGORA n° 58710) |

### Niveaux de sévérité (CMA) en 2026

Source : annexe des CMA du manuel des GHM 2026, volume 1 (concordant avec CoCoA 2026).

| Code | Niveau CMA | Commentaire |
|---|---|---|
| I48.0 à I48.9 (FA, flutter) | **2** | Mais **exclus** avec de nombreux DP cardiovasculaires (voir ci-dessous) |
| I44.2 BAV complet | **2** | |
| I45.5 bloc sinoatrial | **2** | |
| I46.0 arrêt cardiaque réanimé | **3** | I46.1, I46.9 : niveau **2** |
| I49.0 fibrillation ventriculaire | **2** | |
| I63.4 infarctus cérébral embolique | **4** | |
| D68.3 hémorragie sous anticoagulant | **2** | |
| T45.5 intoxication par anticoagulants ; T46.0 par digitaliques | **2** | |
| I74.3 embolie artérielle d'un membre inférieur | **2** | |
| T82.1 complication mécanique d'un dispositif | **2** | |
| I47.- (TSV, TV) ; I49.1 à I49.9 ; I44.0, I44.1 ; R00.- ; R55 ; Z92.1 ; Z95.0 | non CMA | La **TV** (I47.2) **n'est pas** une CMA |

> ⚠️ **Le piège de la liste d'exclusion de la FA.** Dans l'annexe du manuel des GHM 2026, les codes I48.- sont rattachés à la **liste d'exclusion n° 620**. Cette liste contient notamment les DP **I26** (embolie pulmonaire), **I34-I39** (valvulopathies), **I44-I50** (troubles du rythme et insuffisance cardiaque), **I51.8-I65** (dont les **AVC** I60-I64), **I74**, **R00-R01**, **R55**. Conséquence : une FA en DAS **ne compte pas comme CMA** quand le DP est une insuffisance cardiaque, un autre trouble du rythme, un AVC ou une syncope. Elle compte en revanche avec un DP de pneumopathie, de fracture, d'infection urinaire…

## 2.7 Groupage : les racines de la CMD 05

Sans acte classant, un DP de trouble du rythme ou de la conduction (liste D-0504 : I44.-, I45.-, I47.-, I48.-, I49.-, R00.0, R00.1, P29.1) oriente vers :

**05M08 Arythmies et troubles de la conduction cardiaque**

| GHM | Libellé |
|---|---|
| 05M08T | très courte durée (0 et 1 jour) |
| 05M081 à 05M084 | niveaux 1 à 4 |

L'**âge** intervient : au-delà de **79 ans**, un séjour de niveau 1 passe en niveau 2, de niveau 2 en niveau 3, de niveau 3 en niveau 4. Dans cette racine, les diagnostics de la liste D-338 ne sont pas comptés comme CMA.

Autres racines à connaître :

| Racine | Libellé | Ce qui y oriente |
|---|---|---|
| **05M05** | Syncopes et lipothymies | DP **R55** ou **I95.1** (hypotension orthostatique) |
| **05M14** | Arrêt cardiaque | DP I46.- |
| **05K19** | Traitements **majeurs** de troubles du rythme par voie vasculaire | Ablation de FA : isolation des veines pulmonaires (**DEPF033**), destruction de plusieurs foyers atriaux par voie transseptale, ablation de TV complexe (liste A-321) |
| **05K20** | **Autres** traitements de troubles du rythme par voie vasculaire | Ablation de l'**isthme cavo-tricuspide** pour flutter typique (**DEPF012**), ablation de la voie lente (TRIN), ablation du NAV, stimulation temporaire (liste A-322) |
| **05C14** / **05C15** | Poses d'un stimulateur cardiaque permanent, avec / sans infarctus aigu, insuffisance cardiaque congestive ou état de choc | Pose de stimulateur |
| **05C19** | Poses d'un défibrillateur cardiaque | Pose de DAI |
| **05C22** | Remplacements de stimulateurs cardiaques permanents | Changement de boîtier |

> La **cardioversion électrique externe** n'est pas un acte classant de la CMD 05 : un séjour de cardioversion programmée reste en **05M08** (le plus souvent en 05M08T).

> Conséquence pratique : un acte d'ablation oublié ou mal codé fait perdre la racine interventionnelle ; un type de FA erroné ne change pas le GHM, mais il dégrade la qualité des données et se voit en contrôle.

## 2.8 Erreurs fréquentes

| Erreur | Correction |
|---|---|
| I48.9 alors que le type de FA est décrit ou se déduit du séjour | Paroxystique **I48.0**, persistante **I48.1**, permanente **I48.2** |
| FA cardioversée codée paroxystique | Une FA qui a nécessité une cardioversion est **persistante** (**I48.1**) |
| Flutter sans précision codé I48.9 | **I48.3** (consigne CoCoA) |
| Tachycardie ou bradycardie **sinusale** codée en I47 ou I49 | **R00.0** / **R00.1** |
| R55 en DP alors que le bilan a trouvé un BAV ou une TV | Coder le **trouble retrouvé** |
| Syncope d'Adams-Stokes codée R55 | **I45.9** (ou le bloc précis) |
| Z45.0 en DP ou Z95.0 en DAS lors de la **première pose** d'un stimulateur | DP = la cardiopathie ; pas de Z45.0 ni Z95.0 dans le RUM de pose |
| Z92.1 au séjour d'**instauration** de l'anticoagulant | Pas de Z92.1 (pas encore « au long cours ») |
| Hémorragie sous AVK avec INR élevé codée en intoxication T45.5 | Prescription respectée : manifestation + **D68.3** (+ Y44.2) |
| AVC sur FA : FA en DP | **I63.4** en DP, I48.- en DAS |
| Penser que la FA en DAS d'une insuffisance cardiaque fait monter le niveau | Liste d'exclusion n° 620 : **pas de CMA** avec un DP I50 |

➡️ Suite : [Arbres de décision](03-arbres-decision.md)
