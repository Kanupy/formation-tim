# 2. Codage PMSI MCO des états de choc

> 📚 Vérifié sur les référentiels **2026** : CIM-10 FR à usage PMSI 2026, **guide méthodologique MCO 2026** (version définitive, BO du 29 avril 2026), **manuel des GHM 2026** (volume 1 : annexe des CMA et listes d'exclusion ; volume 2 : CMD 05 et 21), **CCAM descriptive à usage PMSI 2026** et **CoCoA 2026** (Solimed) pour les notes d'inclusion et d'exclusion et les consignes AGORA. Les points marqués **⚠️ À vérifier** ne sont tranchés par aucun de ces documents.

## 2.1 Le piège n° 1 : beaucoup de chocs ne sont pas en R57

La catégorie **R57 Choc, non classé ailleurs** (chapitre XVIII) ne sert que pour les chocs qui n'ont pas de code plus précis ailleurs. Sa **note d'exclusion** renvoie vers de nombreux autres codes : c'est la première chose à vérifier.

| Code | Libellé (CIM-10 FR) | Contenu |
|---|---|---|
| **R57.0** | Choc cardiogénique | |
| **R57.1** | Choc hypovolémique | Inclut le **choc hémorragique** (CoCoA) |
| **R57.2** | Choc septique | Toujours associé au code du sepsis : voir le [module 06](../06-sepsis/02-codage-pmsi.md) |
| **R57.8** | Autres chocs | Choc endotoxique |
| **R57.9** | Choc, sans précision | Insuffisance circulatoire périphérique SAI ; **collapsus cardiovasculaire** (exclusion de I95) |

**Exclus de R57** (note d'exclusion de la CIM-10 FR 2026) :

| Le choc est… | Code | Remarque |
|---|---|---|
| **anaphylactique** SAI | **T78.2** | Inclut anaphylaxie, choc allergique, réaction anaphylactique |
| anaphylactique dû à une **intolérance alimentaire** | **T78.0** | |
| anaphylactique dû à un **médicament** approprié et correctement administré | **T88.6** | + code **Y** du médicament |
| anaphylactique dû au **sérum** | **T80.5** | |
| **anesthésique** (substance appropriée et correctement administrée) | **T88.2** | |
| **postopératoire**, ou pendant ou après un acte à visée diagnostique ou thérapeutique | **T81.1** | Inclut choc « hypovolémique » ou « endotoxique » pendant ou après un acte ; R57.2 en plus si choc septique. **Règle de l'établissement : seulement si le mécanisme n'est pas connu** (voir 2.2) |
| **traumatique** | **T79.4** | Choc (immédiat) (retardé) faisant suite à un traumatisme. **Règle de l'établissement : seulement si le mécanisme n'est pas connu** (voir 2.2) |
| **obstétrical**, pendant ou après le travail et l'accouchement | **O75.1** | |
| compliquant un avortement, une grossesse extra-utérine ou molaire | **O00-O07, O08.3** | |
| **syndrome du choc toxique** | **A48.3** | À ne pas confondre avec le choc septique R57.2 (CoCoA) |
| électrique, foudre | T75.4, T75.0 | Accidents, pas des états de choc circulatoire |
| psychique | F43.0 | Réaction aiguë à un facteur de stress |

> 💡 **Réflexe** : devant « choc » dans un dossier, se demander **dans quel contexte** il survient (allergie, traumatisme, intervention, anesthésie, accouchement) **et** si le médecin en précise le **mécanisme**. Après un traumatisme ou une intervention, un mécanisme connu fait préférer le code R57.x (règle de l'établissement, voir 2.2).

## 2.2 Choisir le code selon la situation

| Situation clinique | Code du choc | À associer | Source |
|---|---|---|---|
| Choc cardiogénique (infarctus, myocardite, cardiomyopathie) | **R57.0** | La cardiopathie : I21.-, I40.-, I50.- | CIM-10 FR |
| Choc **hémorragique** (hémorragie digestive, rupture d'anévrisme…) | **R57.1** | La cause de l'hémorragie ; **D62** anémie posthémorragique aiguë si prise en charge | CoCoA (inclusion de R57.1) |
| Choc **hémorragique** après traumatisme | **R57.1** plutôt que T79.4 | Les lésions traumatiques | CoCoA, AGORA n° 140467 : « T79.4 est imprécis quant au mécanisme du choc » |
| Choc hypovolémique par déshydratation, brûlures, pancréatite | **R57.1** | La cause (E86 n'est pas à ajouter : il exclut le choc hypovolémique) | CIM-10 FR |
| Choc **anaphylactique** sur **piqûre d'hyménoptère** | **T78.2** | **T63.4** (venin d'autres arthropodes) + **X23.-** (contact avec des frelons, guêpes et abeilles ; le 4e caractère indique le lieu : .0 domicile… .9 sans précision) | CoCoA, AGORA n° 257813 |
| Choc anaphylactique au **produit de contraste iodé** | **T88.6** | **Y57.5** (produit de contraste utilisé en radiologie) | CoCoA, AGORA n° 227038 |
| Choc anaphylactique à un **antibiotique**, un **curare** correctement administrés | **T88.6** | Code **Y** du médicament (Y40.0 pénicillines…) | CIM-10 FR, guide (effets indésirables) |
| Choc anaphylactique **alimentaire** (arachide…) | **T78.0** | | CIM-10 FR |
| Choc **postopératoire** dont le mécanisme est connu (hémorragique, cardiogénique…) | **R57.x** du mécanisme (ex. R57.1) | La complication en cause (ex. T81.0 hémorragie compliquant un acte) | Règle de l'établissement, en cohérence avec AGORA n° 140467 |
| Choc **postopératoire** sans mécanisme précisé | **T81.1** | La complication en cause si elle est connue | CIM-10 FR |
| Choc pendant l'**anesthésie** | **T88.2** | **Y48.-** (anesthésiques) | CIM-10 FR |
| Choc **obstétrical** (hémorragie de la délivrance…) | **O75.1** | La cause obstétricale (O72.-…) | CIM-10 FR |
| Choc **obstructif** : embolie pulmonaire, tamponnade, pneumothorax compressif | **R57.8** (règle de l'établissement, voir ci-dessous) | **I26.0** embolie pulmonaire avec cœur pulmonaire aigu ; **I31.9** (inclusion « tamponnade cardiaque ») ; **J93.0** pneumothorax spontané avec pression positive ou **S27.0** pneumothorax traumatique | |
| Choc **neurogénique** (lésion de la moelle cervicale) | **R57.8** (règle de l'établissement) | **S14.1** lésion de la moelle cervicale | |
| Choc **sans type précisé** par le médecin | **R57.9** | Interroger le médecin : le type change le niveau de CMA | CIM-10 FR |
| « Collapsus », « hypotension » | **R57.9** si collapsus cardiovasculaire ; sinon **I95.-** (hypotension) ou **R03.1** (simple chiffre bas) | | CIM-10 FR |

> 📌 **Règle de l'établissement : chocs obstructif et neurogénique en R57.8.** Aucune catégorie de la CIM-10 ne les nomme, et aucune consigne ATIH ni AGORA ne les tranche. La règle retenue est **R57.8 Autres chocs** : c'est un choc précisé, qui n'est ni cardiogénique, ni hypovolémique, ni septique. À savoir : R57.8 est une CMA de **niveau 4**, contre 3 pour R57.9 ; un contrôleur peut discuter ce choix, d'où l'intérêt d'un compte rendu qui nomme clairement le mécanisme.

> 📌 **Règle de l'établissement : quand le mécanisme du choc est connu, privilégier le code R57.x le plus précis.** Les codes **T79.4** (choc traumatique) et **T81.1** (choc postopératoire) ne disent rien du mécanisme. Dès que le médecin le précise (hémorragique, cardiogénique, obstructif…), on code le **R57.x** correspondant : c'est aussi le sens de la consigne AGORA n° 140467, qui portait sur un hémopéritoine postopératoire et jugeait T79.4 « imprécis quant au mécanisme du choc ». T79.4 et T81.1 restent réservés aux chocs traumatiques ou postopératoires **sans mécanisme précisé**.
>
> Cette règle ne s'applique pas aux chocs **anaphylactiques** (T78.-, T80.5, T88.6), qui n'ont pas d'équivalent en R57, ni au choc **obstétrical** (O75.1), le chapitre XV restant prioritaire pendant la grossesse et l'accouchement.
>
> À savoir : la CIM-10 range littéralement le « choc hypovolémique pendant ou après un acte » en T81.1 (non CMA), alors que R57.1 est une CMA de niveau 3. L'écart de valorisation est important et ces séjours sont souvent contrôlés : le compte rendu doit nommer le mécanisme.

> 💡 Le guide méthodologique prend justement **T80.5 Choc anaphylactique dû au sérum** comme exemple de code du groupe T80-T88 qui contient à la fois la **manifestation** (le choc) et son **étiologie** : on n'ajoute donc pas de code R57.

## 2.3 Coder les défaillances d'organes

Chaque défaillance **prise en charge** (définition du DAS : prise en charge diagnostique ou thérapeutique, ou majoration de l'effort de soins) se code en DAS, en plus du choc. CoCoA, reprenant le fascicule ATIH des maladies infectieuses, le rappelle pour le choc septique : « on associe le codage de la ou des défaillance(s) d'organe présente(s) au codage du choc ». La même logique vaut pour les autres chocs.

| Défaillance | Code | Niveau CMA 2026 |
|---|---|---|
| Insuffisance rénale aiguë avec **nécrose tubulaire** | **N17.0** | **4** |
| Insuffisance rénale aiguë sans précision | **N17.9** | 3 |
| Insuffisance respiratoire aiguë (type I hypoxique / II hypercapnique / non précisé) | **J96.00 / J96.01 / J96.09** | 3 |
| Syndrome de détresse respiratoire aiguë (SDRA) | **J80** | **4** |
| Insuffisance hépatique aiguë (« foie de choc ») | **K72.0** | 3 |
| Coagulation intravasculaire disséminée | **D65** | 3 |
| Anémie posthémorragique aiguë | **D62** | 2 |
| Arrêt cardiaque réanimé avec succès | **I46.0** | 3 |
| Coma | **R40.28** | 3 |
| Acidose (lactique, métabolique) | **E87.2** | 2 |
| Syndrome de réponse inflammatoire systémique d'origine **non infectieuse** avec défaillance d'organe (pancréatite grave, brûlures, polytraumatisme) | **R65.3** | 3 |

> 💡 La **nécrose tubulaire aiguë** (N17.0, niveau 4) est fréquente après un choc. Si le néphrologue ou le réanimateur l'écrit, ne pas se contenter de N17.9 (niveau 3).

> 💡 **SDRA** : J80 est une CMA de **niveau 4**, contre 3 pour l'insuffisance respiratoire aiguë J96.0-. En cas de SDRA, coder **J80 uniquement** : la CIM-10 exclut le SDRA de la catégorie J96.

## 2.4 Le diagnostic principal (DP)

Rappel : le DP est le problème de santé qui a **motivé l'admission** dans l'unité médicale, déterminé **à la sortie** de l'unité. Le choc est presque toujours la **manifestation** d'une cause.

Le tableau ci-dessous vaut **hors soins critiques**. En soins critiques, voir la règle de l'établissement plus bas : le choc motif d'admission y est le DP.

| Situation (hors soins critiques) | DP | DAS |
|---|---|---|
| Choc hémorragique révélant un ulcère duodénal | **K26.4** ulcère du duodénum chronique ou SAI, avec hémorragie (règle D1 : la cause trouvée est le DP) | **R57.1**, D62 |
| Choc cardiogénique compliquant un infarctus aigu | **I21.-** (avec l'extension de prise en charge, ex. I21.000) | **R57.0**, défaillances |
| Choc anaphylactique à une piqûre de guêpe | **T78.2** | T63.4, X23.- |
| Choc anaphylactique au produit de contraste iodé, pendant le séjour pour autre chose | DP de l'affection qui a motivé l'admission | **T88.6** + Y57.5 |
| Embolie pulmonaire grave avec choc | **I26.0** | R57.8 (règle de l'établissement, voir 2.2) |
| **État de choc, décès précoce sans diagnostic étiologique** | **R57.-** (le choc) | Défaillances |
| Choc chez un patient dont la maladie chronique connue s'est compliquée (cirrhose connue, rupture de varices œsophagiennes) | **La complication** : I85.0 varices œsophagiennes hémorragiques (règle D7) | **R57.1**, la cirrhose |

> 📖 **Guide méthodologique, règle D2** : « hospitalisation en raison d'un état de choc ; décès précoce sans diagnostic étiologique ; DP : état de choc ». C'est l'un des rares cas où le choc est le DP d'un séjour de médecine.
>
> 📖 **Règle D7 et complication révélatrice** : le guide distingue la complication d'une maladie chronique **connue** (règle D7 : la complication est le DP) et la complication **révélatrice** d'une maladie méconnue, qui relève de la situation de diagnostic (règle D1). Il cite l'exemple d'**un choc septique révélateur d'une prostatite : DP = la prostatite**. Pour les autres chocs, le raisonnement est le même : le DP est la cause.

### Le RUM de soins critiques

Les **soins critiques** regroupent la **réanimation**, les **soins intensifs** et la **surveillance continue** (guide méthodologique 2026, tableau des unités de soins critiques, page 30).

Chaque unité médicale produit son propre RUM, avec son propre DP. Pour le **choc septique**, CoCoA reprend la consigne ATIH : « en cas d'admission en soins critiques, le choc septique est codé en diagnostic principal du séjour de soins critiques s'il s'agit du motif d'admission » (exemple : diverticulite perforée en chirurgie, puis mutation en réanimation pour choc septique : DP du RUM de réanimation **R57.2**).

> 📌 **Règle de l'établissement : le choc en DP du RUM de soins critiques.** La consigne ATIH ne vise que le choc septique. Par analogie, pour **tous les chocs**, quand le choc est le **motif d'admission en soins critiques** (admission directe ou mutation depuis une autre unité), on code **le choc en DP** du RUM de cette unité ; la cause passe en DAS. Hors soins critiques, les règles D1 et D7 du guide s'appliquent : la cause est le DP. Exemple : rupture de varices œsophagiennes en hépato-gastroentérologie (DP I85.0), puis mutation en réanimation pour choc hémorragique : DP du RUM de réanimation **R57.1**, DAS I85.0.

Le DP du **RSS** (séjour multi-unités) n'est pas choisi par le TIM : la fonction groupage le sélectionne parmi les RUM selon l'algorithme décrit dans le manuel des GHM (volume 1).

## 2.5 Les diagnostics associés significatifs (DAS)

| Situation | DAS ? |
|---|---|
| Choc survenant pendant le séjour, traité (remplissage, amines) | **Oui** : code du choc |
| Défaillances d'organes prises en charge (dialyse, ventilation, transfusion) | **Oui** : chaque défaillance |
| Hypotension transitoire corrigée par un simple remplissage, sans que le médecin parle de choc | **Non** pour R57 ; éventuellement **I95.-** si elle est prise en charge |
| Choc anaphylactique codé T78.2 / T88.6 | **Pas de R57 en plus** : exclu, et le code T contient déjà le choc |
| Choc hémorragique : faut-il aussi coder l'anémie ? | **Oui**, D62 si transfusion ou traitement |

### Niveaux de sévérité (CMA) en 2026

Source : annexe des CMA du manuel des GHM 2026, volume 1 (concordant avec CoCoA 2026).

| Code | Niveau CMA | Commentaire |
|---|---|---|
| R57.0 choc cardiogénique | **3** | Liste d'exclusion n° 1015 |
| R57.1 choc hypovolémique, hémorragique | **3** | Liste n° 605 |
| R57.2 choc septique | **4** | |
| R57.8 autres chocs | **4** | |
| R57.9 choc sans précision | **3** | Liste n° 782, plus large (voir ci-dessous) |
| A48.3 syndrome du choc toxique | **4** | |
| T79.4 choc traumatique | **2** | Liste n° 919 : exclu avec la plupart des DP de traumatisme de la tête, du cou et du thorax (S00-S30) |
| **T78.2, T78.0, T88.6, T80.5** (chocs anaphylactiques) | **non CMA** | |
| **T81.1** choc postopératoire ; **T88.2** choc anesthésique ; **O75.1** choc obstétrical | **non CMA** | |

> ⚠️ **Ce que disent les listes d'exclusion.**
>
> - Les listes des codes R57 contiennent les DP de **sepsis** (A40-A41), les **autres codes de choc** (T78, T79.4, T80.5, T81.1, T88.2, T88.6, O75.1…) et les **symptômes** R50-R69 : un choc en DAS ne compte pas comme CMA si le DP est déjà un choc ou un sepsis.
> - En revanche, la liste n° 1015 de **R57.0** ne contient **ni I21 ni I50** : un choc cardiogénique en DAS d'un **infarctus** ou d'une **insuffisance cardiaque** compte bien comme **CMA de niveau 3**.
> - La liste n° 782 de **R57.9** (choc sans précision) ajoute les DP **I20, I25, I35, I38, I46, I95** et les **intoxications T40-T49** : un « choc » non précisé en DAS d'une intoxication médicamenteuse **ne compte pas**, alors qu'un **choc cardiogénique** (R57.0) compte. **La précision du type de choc paie.**
> - Exclusion par racine : R57.0, R57.2, R57.8 et R57.9 ne comptent pas comme CMA dans la racine **05C14** (pose de stimulateur avec infarctus, insuffisance cardiaque congestive **ou état de choc**), puisque le choc y est déjà un critère de classement.

## 2.6 Les actes de réanimation (CCAM)

Les actes de suppléance et de surveillance sont **décrits « par 24 heures »** : ils se codent **pour chaque jour civil** de réalisation, même partielle (CCAM descriptive à usage PMSI 2026, point 3.5.2). Un acte thérapeutique de **suppléance** d'une fonction ne s'associe pas, le même jour, à un acte de **surveillance** de cette même fonction.

| Traitement | Code CCAM | Libellé (abrégé) |
|---|---|---|
| **Noradrénaline, adrénaline**, dobutamine ou dopamine > 8 µg/kg/min | **EQLF003** | Injection intraveineuse continue de dobutamine ou de dopamine à débit supérieur à 8 µg/kg/min, d'adrénaline ou de noradrénaline, par 24 heures |
| Dobutamine ou dopamine < 8 µg/kg/min | **EQLF001** | Idem, à débit inférieur à 8 µg/kg/min, par 24 heures |
| Remplissage massif | **EQLF002** | Perfusion de produit de remplissage à un débit supérieur à 50 mL/kg en moins de 24 heures, chez l'adulte |
| Transfusion massive | **FELF004** | Transfusion de concentré de globules rouges d'un volume supérieur à une demi-masse sanguine en moins de 24 heures |
| Transfusion de CGR | **FELF011** | Transfusion de concentré de globules rouges d'un volume inférieur à une demi-masse sanguine |
| Plasma, plaquettes | **FELF006** | Transfusion de produit sanguin labile non érythrocytaire |
| Intubation | **GELD004** | Intubation trachéale |
| Ventilation mécanique | **GLLD015** / **GLLD008** | Ventilation mécanique intratrachéale avec PEP ≤ 6 et FiO₂ ≤ 60 % / avec PEP > 6 et/ou FiO₂ > 60 %, par 24 heures |
| Épuration extrarénale continue | **JVJF005** | Hémodialyse, hémodiafiltration ou hémofiltration continue pour insuffisance rénale aiguë, par 24 heures |
| Épuration extrarénale discontinue | **JVJF002** | Idem, discontinue, par 24 heures |
| Cathéter artériel | **ENLF001** | Pose de dispositif intraartériel de surveillance de la pression intraartérielle |
| Voie veineuse centrale | **EPLF002** | Pose d'un cathéter veineux central, par voie transcutanée |
| Pression artérielle invasive | **EQQP011** | Surveillance continue de la pression intraartérielle et/ou de la pression intraveineuse centrale par méthodes effractives, par 24 heures |
| ECMO veino-artérielle | **EQLA002** puis **EQQP004** | Pose d'une circulation extracorporelle en urgence pour assistance circulatoire, par abord vasculaire périphérique ; puis suppléance hémodynamique par circulation extracorporelle, par 24 heures |
| Ballon de contrepulsion | **DGLF006** puis **EQMP001** | Pose d'un ballon de contrepulsion diastolique intraaortique, par voie artérielle transcutanée ; puis suppléance par contrepulsion, par 24 heures |
| Massage cardiaque et intubation | **DKMD001** | Ressuscitation cardiorespiratoire avec intubation trachéale, en dehors d'un bloc médicotechnique |
| Tamponnade | **DCJB001** | Drainage d'une collection du péricarde, par voie transcutanée |
| Embolie pulmonaire | **DFNF001** | Fibrinolyse in situ de l'artère pulmonaire, par voie veineuse transcutanée (la thrombolyse **intraveineuse** simple n'a pas ce code) |

> 💡 **Exemple de comptage** : noradrénaline du lundi 22 h au jeudi 8 h = 4 jours civils = **EQLF003 × 4** (une réalisation par jour).

### Le supplément de réanimation

En réanimation autorisée, le supplément **REA** s'ajoute au GHS pour chaque journée, si le patient adulte remplit **deux** conditions : un **IGS II d'au moins 15**, et la réalisation dans l'unité d'un **acte marqueur de suppléance** (noradrénaline **EQLF003**, ventilation **GLLD008**, épuration extrarénale **JVJF005**…) ou de **trois** ventilations **GLLD015**. Sinon, c'est le supplément de soins intensifs, **STF**, moitié moindre.

> 💡 **Un acte de suppléance oublié peut faire perdre le supplément.** L'intubation, la voie centrale et le cathéter artériel ne sont pas des actes marqueurs. Les règles complètes, unité par unité, sont dans le [module 09](../09-soins-critiques/02-supplements-et-codage.md).

## 2.7 Groupage

| DP | CMD | Racine |
|---|---|---|
| **R57.0, R57.1, R57.2, R57.8, R57.9** (liste D-0505) | 05 Appareil circulatoire | **05M09** Insuffisances cardiaques et états de choc circulatoire |
| **T78.0, T78.2, T80.5, T88.6** (liste D-2104 Réactions allergiques) | 21 Traumatismes, allergies et empoisonnements | **21M04** (âge inférieur à 18 ans) ou **21M05** (âge supérieur à 17 ans) Réactions allergiques non classées ailleurs |
| **T79.4** choc traumatique (liste D-2107) | 21 | **21M14** Autres traumatismes et effets nocifs autres que les intoxications |
| **T81.1** choc postopératoire (liste D-2109) | 21 | **21M16** Autres complications iatrogéniques non classées ailleurs |
| **A48.3** syndrome du choc toxique | 18 Maladies infectieuses et parasitaires | |
| Cause en DP (I21, K26.4, I26.0…) | Celle de la cause | Selon le DP et les actes (angioplastie, endoscopie…) |

La racine **05M09** regroupe les insuffisances cardiaques et les états de choc. Elle a un GHM de très courte durée (**05M09T**, 0 à 2 jours) et quatre niveaux de sévérité ; les diagnostics de la liste D-338 n'y sont pas comptés comme CMA.

> Les états de choc sont souvent des séjours **courts et lourds** (décès précoce) ou **longs et multi-unités**. Dans les deux cas, ce sont surtout les **défaillances codées en DAS** et les **actes de réanimation** qui décrivent la lourdeur réelle.

## 2.8 Erreurs fréquentes

| Erreur | Correction |
|---|---|
| Choc anaphylactique codé R57.- | **T78.2**, T78.0, T88.6 ou T80.5 selon la cause |
| Ajouter R57.- à un code de choc anaphylactique | Inutile et exclu : le code T contient le choc |
| Piqûre de guêpe : T78.2 seul | **T78.2 + T63.4 + X23.-** (AGORA n° 257813) |
| Produit de contraste : T78.2 | **T88.6 + Y57.5** (AGORA n° 227038) |
| Choc hémorragique traumatique codé T79.4, ou choc hémorragique postopératoire codé T81.1 | **R57.1** : mécanisme connu, code le plus précis (règle de l'établissement, AGORA n° 140467) |
| Choc septique et syndrome du choc toxique confondus | Choc septique **R57.2** ; syndrome du choc toxique **A48.3** |
| Hors soins critiques, choc en DP alors que la cause a été trouvée | DP = **la cause** (règle D1) ; le choc en DAS. En soins critiques, le choc motif d'admission reste en DP (règle de l'établissement) |
| R57.9 alors que le type est écrit ou se déduit du compte rendu | R57.0, R57.1… : le niveau CMA et les exclusions changent |
| « Choc électrique », « cardioversion » codés en état de choc | Ce ne sont pas des chocs circulatoires |
| Défaillances d'organes oubliées | Coder IRA (N17.-), IRA respiratoire (J96.0-), CIVD (D65), foie de choc (K72.0)… |
| N17.9 alors que la nécrose tubulaire aiguë est écrite | **N17.0** (niveau 4) |
| EQLF003 codé une seule fois pour 5 jours de noradrénaline | **Un acte par jour civil** |
| Actes de réanimation non codés par le service | Ils conditionnent le supplément de réanimation : vérifier à chaque séjour |

➡️ Suite : [Arbres de décision](03-arbres-decision.md)
