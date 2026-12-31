# 2. Codage PMSI MCO de l'AVC

> 📚 Vérifié sur les référentiels **2026** : CIM-10 FR à usage PMSI, **guide méthodologique MCO 2026** (BO du 29 avril 2026, article « Accidents vasculaires cérébraux », pages 77 à 80), **manuel des GHM 2026** (annexes des CMA et listes d'exclusion ; CMD 01), **CCAM descriptive à usage PMSI 2026** et **CoCoA 2026**.

## 2.1 La première question : l'AVC est-il encore aigu ?

Le même AVC se code de façon très différente selon le moment du séjour. Et la règle du PMSI n'est pas celle du langage courant.

![Parcours d'un patient : AVC aigu I60 à I63 tant qu'il reste en MCO, séquelle I69 après un retour à domicile ou un passage en SMR, antécédent Z86.70 s'il ne reste aucune séquelle, récidive de nouveau I60 à I63](images/parcours-codage.svg)

> 📖 **Guide méthodologique 2026** : un AVC est « dans sa phase initiale aigüe tant que le malade n'a pas quitté le champ d'activité de MCO où l'a amené la survenue de son AVC. Il est considéré comme séquellaire dès lors qu'il a quitté ce champ. »

| Situation | Codage de l'AVC |
|---|---|
| Premier séjour, **toutes les unités** et **tous les établissements MCO** qui se suivent | **I60.- à I63.-** |
| Retour en MCO après un passage **à domicile** ou en **SMR**, avec des séquelles | **I69.-** |
| Même situation, **sans aucune séquelle** | **Z86.70** |
| **Nouvel** AVC, confirmé par l'imagerie | **I60.- à I63.-** de nouveau |

> ⚠️ **Le délai d'un an ne compte pas.** Une note de la CIM-10 parle de séquelles « un an ou plus après le début ». Le guide demande de **ne pas en tenir compte** : elle concerne les statistiques de décès. Un patient réhospitalisé trois semaines après son AVC, après un retour chez lui, relève déjà de I69.-.

> 💡 **En SMR, la règle est différente** : pendant la rééducation, l'AVC se code I63.- (ou I61.-) en affection étiologique. Voir le [module 07](../07-pmsi-smr/01-pmsi-smr.md).

## 2.2 L'infarctus cérébral : I63

Deux questions : **quel étage** d'artère, **quel mécanisme** ?

| | Thrombose | Embolie | Mécanisme non précisé |
|---|---|---|---|
| **Artères précérébrales** (carotide, vertébrale, basilaire) | **I63.0** (3) | **I63.1** (3) | **I63.2** (3) |
| **Artères cérébrales** (sylvienne, antérieure, postérieure, cérébelleuses) | **I63.3** (4) | **I63.4** (4) | **I63.5** (4) |

*Entre parenthèses : niveau de CMA quand le code est en DAS.*

- **I63.6** (3) : infarctus par thrombose **veineuse** cérébrale. Si la cause est infectieuse : **G08**.
- **I63.8** (3) : autres infarctus cérébraux.
- **I63.9** (2) : sans précision. À éviter : l'imagerie donne presque toujours l'artère.

Exemples : « AVC sylvien gauche sur FA » = **I63.4** ; « occlusion M1, bilan étiologique négatif » = **I63.5**.

> ⚠️ **Infarctus lacunaire** : la CIM-10 à usage PMSI n'a pas de code d'infarctus portant ce nom. Faire préciser le mécanisme par le médecin. Les syndromes lacunaires se décrivent **en plus** avec **G46.5** (moteur pur), **G46.6** (sensitif pur) ou **G46.7** (autres).

### Les codes interdits avec un AVC constitué

Pour décrire l'artère ou le mécanisme, le guide interdit d'associer à **I60-I64** :

- **I65.-** et **I66.-** : leur libellé dit « **n'entraînant pas** un infarctus cérébral » ;
- **I67.0** (dissection d'artère cérébrale non rompue) et **I67.1** (anévrisme cérébral non rompu) ;
- **G46.0, G46.1, G46.2** : syndromes des artères cérébrales **sans** infarctus.

Les codes **G46.3 à G46.8** (tronc cérébral, syndrome cérébelleux, syndromes lacunaires) sont, eux, **autorisés**.

## 2.3 L'AIT : G45

| Situation | Code | CMA |
|---|---|---|
| Territoire **vertébrobasilaire** | **G45.0** | 2 |
| Territoire **carotidien** (hémisphérique) | **G45.1** | 2 |
| Territoires multiples et bilatéraux | **G45.2** | 2 |
| **Amaurose fugace** : cécité brève d'un œil | **G45.3** | non |
| **Ictus amnésique** | **G45.4** | non |
| Autres AIT | **G45.8** | 2 |
| Sans précision | **G45.9** | non |

- **Lésion récente à l'imagerie : c'est un infarctus (I63.-)**, même si le déficit a disparu.
- **« AIT probable », « AIT possible »** : on peut coder G45.-. CoCoA l'explique : l'AIT est un diagnostic d'élimination. C'est une **exception** à la règle qui interdit de coder un diagnostic incertain.
- **AIT et AVC constitué** ne se codent ensemble que s'il s'agit de **deux épisodes distincts** du même séjour. Un AIT la veille de l'admission, suivi d'un infarctus, ne se code pas en plus.
- **Antécédent d'AIT** : **Z86.60**, et non Z86.70.

> 💡 Aphasie de 20 minutes, hémisphère gauche : c'est le territoire **carotidien**, **G45.1**. Lire l'examen évite souvent G45.9.

## 2.4 Les hémorragies : I60, I61, I62

| Hémorragie **intracérébrale** | Code | CMA |
|---|---|---|
| **Profonde**, sous-corticale (« capsulaire », « des noyaux gris », « thalamique ») | **I61.0** | 4 |
| **Lobaire**, corticale | **I61.1** | 3 |
| Hémisphérique non précisée | **I61.2** | 3 |
| **Tronc cérébral** | **I61.3** | 4 |
| **Cervelet** | **I61.4** | 4 |
| **Intraventriculaire** | **I61.5** | 4 |
| Localisations **multiples** | **I61.6** | 4 |
| Autre / sans précision | **I61.8** / **I61.9** | 3 |

| Hémorragie **sous-arachnoïdienne** : l'artère de l'anévrisme | Code | CMA |
|---|---|---|
| Siphon et bifurcation carotidiens / cérébrale moyenne | **I60.0** / **I60.1** | 2 |
| Communicante antérieure / postérieure | **I60.2** / **I60.3** | 2 |
| Basilaire / vertébrale | **I60.4** / **I60.5** | 2 |
| Autres artères / artère non précisée | **I60.6** / **I60.7** | 2 |
| « Hémorragie méningée » ; rupture de malformation artérioveineuse | **I60.8** | 2 |
| Sans précision | **I60.9** | 2 |

| Autres hémorragies **non traumatiques** | Code | CMA |
|---|---|---|
| Hématome **sous-dural** | **I62.0** | 3 |
| Hématome **extradural** | **I62.1** | 3 |

- **Traumatisme ?** Les catégories I60 à I62 excluent les lésions traumatiques, codées en **S06.-**. Exception utile : un hématome sous-dural **chronique** que rien ne dit traumatique se code **I62.0** (AGORA n° 21760).
- **Anévrisme rompu** : I60.- suffit, **pas de I67.1**.
- **Angiopathie amyloïde** : **I68.0\*** avec le code dague de l'amylose (**E85.-†**), si le médecin l'affirme.

### Hémorragie sous anticoagulant

> Le code de l'hémorragie est en DP ; **D68.3** l'accompagne en DAS, avec **Y44.2** (anticoagulants) si besoin. **Pas de Z92.1** : ce code est réservé à l'usage au long cours **sans** hémorragie. Voir le [module 02](../02-troubles-du-rythme/02-codage-pmsi.md).

### I64 : presque jamais

**I64** (« AVC non précisé comme hémorragique ou ischémique ») n'est permis qu'**en l'absence d'imagerie**, par exemple si le patient décède avant le scanner. Il ne s'associe jamais à un code plus précis.

## 2.5 Les déficits : des DAS à coder avec précision

Le guide est clair : les manifestations de l'AVC se codent en DAS, « le plus précisément possible ».

### Les paralysies : quel membre ?

Règle AGORA n° 270598 (janvier 2025), pour un AVC **à la phase aigüe**. Peu importe que le déficit soit **complet (-plégie)** ou **incomplet (-parésie)** : le code est le même.

| Déficit | Code |
|---|---|
| **Visage** seul | **G83.6** |
| **Visage + bras** | **G83.6 + G83.2** |
| **Bras** seul | **G83.2** |
| **Jambe** seule | **G83.1** |
| **Bras + jambe** | **G81.0-** |

Pour **bras + jambe**, le 5ᵉ caractère donne la **durée** :

| Évolution | Hémiplégie | Aphasie |
|---|---|---|
| Récente, **plus de 24 heures** | **G81.00** (niveau 3) | **R47.00** (niveau 3) |
| Récente, disparue **en moins de 24 heures** | **G81.01** (2) | **R47.01** (2) |
| Ancienne, ou durée inconnue | **G81.08** (2) | **R47.02** (2) |

> 💡 **« Hémiparésie » suffit.** Une hémiparésie droite toujours présente au troisième jour se code **G81.00**. C'est le premier niveau 3 à chercher dans un dossier d'AVC.

> ⚠️ **G81.1**, hémiplégie **spastique**, est un code de séquelle : la raideur s'installe après plusieurs semaines. À la phase aigüe, l'hémiplégie est **flasque**.

### Les autres signes

| Signe | Code | CMA |
|---|---|---|
| Dysphasie | **R47.03** | 2 |
| Dysarthrie | **R47.1** | 2 |
| Dysphagie, troubles de la déglutition | **R13** | non |
| Hémianopsie | **H53.4** | non |
| Héminégligence | **R48.10** | non |
| Troubles de la sensibilité | **R20.-** | non |
| Ataxie | **R27.0** | 2 |
| Somnolence / coma, sans précision | **R40.0** / **R40.28** | 2 / 3 |
| **Confusion** à la phase aigüe | **F05.0** (**F05.1** en cas de démence) | 3 |
| Locked-in syndrome | **G83.5** | 2 |

> 💡 **Confusion et AVC** : l'AGORA n° 279213 (août 2025) admet **F05.0**, et non R41.0, car la cause est organique et connue.

## 2.6 La cause et les complications

**La cause** se code en DAS si elle respecte la définition du DAS (bilan, traitement ou surveillance).

| Cause | Code |
|---|---|
| Fibrillation atriale | **I48.-**, selon le type |
| Hypertension | **I10** |
| Dissection de la carotide / de la vertébrale | **I72.0** / **I72.6** |
| Malformation vasculaire cérébrale | **Q28.-** |
| Athérosclérose cérébrale | **I67.2** |
| Endocardite infectieuse | **I33.0** |

**Les complications** sont des DAS, elles aussi.

| Complication | Code | CMA |
|---|---|---|
| **Pneumopathie d'inhalation** | **J69.0** | 4 |
| Insuffisance respiratoire aiguë | **J96.0-** | 3 |
| **Hydrocéphalie** communicante / obstructive | **G91.0** / **G91.1** | 4 |
| **État de mal** épileptique, sans précision | **G41.9** | 3 |
| Crise convulsive | **R56.8**, ou G40.- si l'épilepsie est affirmée | 2 / non |
| **Engagement** / œdème cérébral | **G93.5** / **G93.6** | 2 |
| Phlébite fémorale / autre phlébite profonde | **I80.1** / **I80.2** | 4 / 3 |
| Embolie pulmonaire | **I26.9** | 3 |
| Rétention d'urine | **R33** | 2 |
| Infection urinaire sans précision | **N39.0** | non |
| Escarre de stade 2 / 3 | **L89.1** / **L89.2** | 3 / 4 |
| Dénutrition modérée / sévère | **E44.0** / **E43** | 3 |

- **G93.5** suppose un **engagement** cérébral, et pas seulement un « effet de masse » (AGORA n° 268757).
- **Vasospasme** : l'index de la CIM-10 mène à **G45.9** (AGORA n° 219719).

> ⚠️ **Transformation hémorragique d'un infarctus** : nous n'avons trouvé aucune consigne nationale dans le guide 2026 ni dans CoCoA. Garder l'**infarctus en DP**. Si le médecin décrit un véritable **hématome**, l'ajout de **I61.-** en DAS, avec **Y44.5** (thrombolytiques) s'il l'attribue à la thrombolyse, paraît logique, mais il est **à valider avec votre DIM**. De simples « pétéchies » à l'imagerie ne suffisent pas.

## 2.7 Le diagnostic principal, séjour par séjour

| Séjour | DP | Autres |
|---|---|---|
| **Phase aigüe** | **I60.- à I63.-** ou **G45.-** | DAS : déficits, cause, complications |
| **Suite des soins** dans une autre unité ou un autre hôpital MCO | **Le même AVC** : traitement partagé | DAS : idem |
| **Complication ou aggravation**, séjour distinct | **La complication** : épilepsie G40.-, dépression F32.-, trouble de la marche R26.-, démence vasculaire F01.- | DAS **I69.-** |
| **Récidive** confirmée par l'imagerie | Le **nouvel AVC** | DAS : séquelles anciennes + I69.- |
| **Surveillance**, rien de nouveau, **avec séquelles** | Un code **Z** de surveillance (**Z09.-**) | **DR I69.-** ; DAS : les déficits |
| **Surveillance**, rien de nouveau, **sans séquelle** | **Z86.70** | **Pas de DR** |
| **Surveillance**, complication découverte | **La complication** | DAS : déficits + I69.- |
| **Soins palliatifs** | **Z51.5** | **DR** : AVC aigu si c'est la prise en charge initiale, sinon I69.- |
| **Répit** des aidants | **Z74.2** ou **Z75.5** | DAS **I69.-** |

### Bien coder une séquelle

On code **d'abord ce que le patient présente** (hémiplégie, aphasie, épilepsie), **puis** l'origine :

| AVC d'origine | Séquelle |
|---|---|
| Hémorragie sous-arachnoïdienne | **I69.0** |
| Hémorragie intracérébrale | **I69.1** |
| Autre hémorragie intracrânienne | **I69.2** |
| **Infarctus cérébral** | **I69.3** |
| AVC non précisé | **I69.4** |

> 📖 Exemple du guide : épilepsie séquellaire d'un infarctus cérébral = **G40.- + I69.3**.

> ⚠️ **I69.- n'est pas un DP.** Dans le manuel des GHM, un DP I69.- mène à la CMD **90** (erreurs). Il se place en DAS ou en DR.

> 💡 **Qui décide qu'il y a une séquelle ?** Le médecin qui a soigné le patient, pas le TIM ni le DIM : le guide le rappelle. « AVC ancien » sans autre précision mérite une question : reste-t-il un déficit ?

## 2.8 Les actes

| Acte | Code CCAM |
|---|---|
| **Thrombectomie mécanique** : évacuation de thrombus d'artère intracrânienne par voie artérielle | **EAJF341** |
| Fibrinolyse **in situ** d'artère intracrânienne, par cathéter | **EANF002** |
| IRM avec diffusion et perfusion / avec angio-IRM en plus | **ACQN004** / **ACQJ001** |
| Scanner du crâne sans injection / angioscanner cervicocérébral | **ACQK001** / **EBQH004** |
| Anévrisme sacculaire rompu, embolisation : un seul / plusieurs | **EASF010** / **EASF013** |
| Évacuation d'hématome intracérébral non traumatique, par craniotomie | **AAJA004** |
| **Dérivation externe** du liquide cérébrospinal | **ABCB001** |
| Hématome sous-dural chronique, craniotomie : un côté / deux côtés | **ABJA003** / **ABJA006** |
| Craniectomie décompressive | **LAFA900** (la CCAM la réserve à la recherche : voir avec le DIM) |
| Endartériectomie de la bifurcation carotidienne | **EBFA012** et codes voisins, selon la technique |
| Gastrostomie endoscopique | **HFCB001** |
| Alimentation entérale par sonde, de 20 à 35 kcal/kg/jour, par 24 heures | **HSLD001** |

> ⚠️ **La thrombolyse intraveineuse n'a pas de code CCAM.** Les libellés de la CCAM ne décrivent que des fibrinolyses **in situ**, par cathéter. **EANF002 est faux** pour une perfusion d'altéplase ou de ténectéplase : ce code ferait classer le séjour, à tort, dans la racine 01K03. Conséquence : le PMSI MCO ne permet pas de compter directement les thrombolyses intraveineuses par les actes.

> 💡 La CCAM limite l'indication de **EAJF341** à la circulation **antérieure** et à **6 heures**, alors que la pratique va désormais plus loin. Le TIM code l'acte **réalisé** ; la question de la facturation hors indication relève du DIM.

### Le patient part ailleurs pour la thrombectomie

Tout dépend du **temps passé** dans le centre de thrombectomie (B) et du **retour** dans l'hôpital d'origine (A).

| Situation | Hôpital A | Centre B |
|---|---|---|
| **Pas plus d'une nuit** en B, puis **retour en A** : prestation interétablissement | **Un seul séjour**, non interrompu. Il porte l'acte **EAJF341** et **Z75.80** en diagnostic associé | RSS avec entrée et sortie en mode **0** ; B facture **A** |
| **Plus d'une nuit** en B, ou pas de retour en A | Séjour clos : transfert définitif, DP l'infarctus | RSS avec l'acte, DP l'infarctus |

## 2.9 CMA : les pièges des listes d'exclusion

Source : annexes 4 et 5 du manuel des GHM 2026, volume 1. Une CMA n'a d'effet que si le DP n'est pas dans sa liste d'exclusion.

| En DAS | DP **infarctus** I63.- | DP **hémorragie** I60 à I62 | DP **AIT** G45.1 |
|---|---|---|---|
| **G81.00** hémiplégie de plus de 24 heures | **Oui (3)** | **Oui (3)** | sans objet |
| G81.01, G81.08 | **Non** | Oui (2) | Oui (2) |
| G83.1 (jambe) | **Non** | Oui (2) | Oui (2) |
| G83.2 (bras) | **Non** | **Non** | **Non** |
| **R47.00 à R47.03** aphasie | **Non** | **Non** | **Non** |
| R47.1 dysarthrie | **Non** | **Non** | **Non** |
| R40.28 coma, G93.5, G93.6 | **Non** | **Non** | Oui |
| **I48.-** FA | **Non** | **Non** | **Non** |
| D68.3 | Oui (2) | **Non** | Oui (2) |
| **F05.0** confusion | **Oui (3)** | **Oui (3)** | **Oui (3)** |
| **J69.0** inhalation | **Oui (4)** | **Oui (4)** | **Oui (4)** |
| G91.0, G91.1 hydrocéphalie | **Oui (4)** | **Oui (4)** | **Oui (4)** |
| J96.0-, G41.9, E44.0, E43, I26.9 | **Oui (3)** | **Oui (3)** | Oui (3), sauf G41.9 |
| L89.2 escarre, I80.1 phlébite | **Oui (4)** | **Oui (4)** | **Oui (4)** |

À retenir :

- **L'aphasie ne compte jamais** quand le DP est l'AVC ; **l'hémiplégie de plus de 24 heures compte toujours**.
- **G81.08 au lieu de G81.00** fait perdre un niveau 3 : chercher la **durée** du déficit.
- **Dysphagie (R13) : pas de CMA**. C'est sa conséquence, l'inhalation (J69.0), qui pèse, si le médecin la pose.
- **AVC survenu pendant un séjour pour autre chose** (pneumonie, fracture, infarctus du myocarde) : I63.4 et R47.00 **comptent**, puisque le DP n'est plus un AVC.
- Avec un DP **Z51.5**, presque aucun de ces DAS ne compte. Dans l'autre sens, **Z51.5 en DAS** d'un AVC est de niveau 3.

> 💡 On code ce qui est vrai et pris en charge, **que cela compte ou non**. L'aphasie reste indispensable pour décrire le malade.

## 2.10 Le groupage

| DP ou situation | Racine |
|---|---|
| **Infarctus** I63.-, **hémorragie intracérébrale** I61.-, thrombose veineuse I67.6 | **01M30** Accidents vasculaires intracérébraux non transitoires |
| **Hémorragie sous-arachnoïdienne** I60.-, **I62.-**, **I64** | **01M31** Autres accidents vasculaires cérébraux non transitoires |
| **AIT** G45.-, sténose I65.- | **01M15** (80 ans et plus) ou **01M16** (moins de 80 ans) |
| Anévrisme non rompu I67.1 | **01M29** |
| **Décès** en moins de 2 jours | **01M36E** |
| **Thrombectomie** EAJF341 | **01K03** Autres actes thérapeutiques par voie vasculaire du système nerveux |
| Embolisation d'un anévrisme **rompu** | **01K07** |
| Craniotomie, dérivation ventriculaire (adulte, sans traumatisme) | **01C04** |
| Endartériectomie carotidienne (DP de la CMD 01) | **01C06** |
| Z86.70 ou Z86.60 en DP | **01M32Z** Explorations et surveillance |
| Épilepsie séquellaire, adulte | **01M25** |

- **01M30T** et **01M31T** : séjours de **0 et 1 jour** (transferts et séjours courts). **01M15T** et **01M16T** : **0, 1 et 2 jours**.
- 01M30, 01M31, 01M15, 01M16, 01K03 ont quatre niveaux de sévérité. L'effet d'une CMA suppose une **durée minimale** : voir le [module 00](../00-pmsi-t2a/02-financement-t2a.md).
- **USINV** : typage **02F**, supplément **STF** chaque jour, sans condition de gravité. Voir le [module 09](../09-soins-critiques/02-supplements-et-codage.md).

## 2.11 Les erreurs fréquentes

| Erreur | Bonne pratique |
|---|---|
| I63.9 alors que l'IRM décrit une occlusion sylvienne | **I63.3, I63.4 ou I63.5** |
| I63.- lors d'une réhospitalisation après retour à domicile | Le motif du séjour en DP, **I69.3** en DAS |
| I64 alors qu'un scanner a été fait | I61.- ou I63.- |
| I65.2 ajouté à un infarctus sur sténose carotidienne | **Pas de I65.2** : l'artère et la sténose se disent avec **I63.0** (thrombose) ou **I63.2** (mécanisme non précisé) |
| AIT avec lésion récente à l'IRM codé G45.- | **I63.-** |
| « Hémiparésie » non codée | **G81.00** si bras + jambe et plus de 24 heures |
| EANF002 pour une thrombolyse intraveineuse | **Aucun acte** |
| Z86.70 chez un patient qui garde une hémiplégie | La séquelle + **I69.-** |

## 2.12 Ce qui change en 2027

Vérifié le 31 décembre 2026 sur les textes en ligne, **encore provisoires** :

| Texte 2027 | Pour l'AVC |
|---|---|
| **Guide méthodologique MCO 2027** | Article « Accidents vasculaires cérébraux » **identique** |
| **CIM-10 FR 2027** | **Aucun** code d'AVC ajouté ou supprimé : les seuls ajouts concernent la dialyse et la radiothérapie |
| **Manuel des GHM 2027** | Non trouvé à cette date : niveaux de CMA, listes d'exclusion et racines de ce module sont ceux de **2026** |

➡️ Suite : [Arbres de décision](03-arbres-decision.md)
