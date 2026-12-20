# 1. Physiopathologie des troubles du rythme et de la conduction

## 1.1 Le cœur est une pompe… commandée par un circuit électrique

Le module 01 a présenté le cœur comme une **pompe**. Pour que la pompe soit efficace, ses quatre cavités doivent se contracter **dans le bon ordre** et **au bon rythme** : d'abord les oreillettes, qui finissent de remplir les ventricules, puis les ventricules, qui éjectent le sang.

Cet ordre est imposé par un **circuit électrique** propre au cœur : le **tissu nodal**.

![Le tissu nodal : nœud sinusal, nœud auriculoventriculaire, faisceau de His, branches droite et gauche, réseau de Purkinje](images/conduction.svg)

| Étape | Structure | Rôle |
|---|---|---|
| 1 | **Nœud sinusal** (oreillette droite) | Le **chef d'orchestre** : il émet spontanément l'influx, 60 à 100 fois par minute au repos |
| 2 | Oreillettes | L'influx se propage aux deux oreillettes, qui se contractent |
| 3 | **Nœud auriculoventriculaire (NAV)** | Le **filtre** : seul passage entre oreillettes et ventricules, il **ralentit** l'influx (le temps que les ventricules se remplissent) et **bloque** une partie des influx trop rapides |
| 4 | **Faisceau de His**, branches droite et gauche | Les « câbles » qui descendent dans la cloison entre les ventricules |
| 5 | Réseau de **Purkinje** | Distribue l'influx à tout le muscle ventriculaire, qui se contracte d'un bloc |

On parle de **rythme sinusal** quand chaque battement part du nœud sinusal et suit ce trajet : c'est le rythme normal.

## 1.2 Lire un ECG sans être cardiologue

L'**électrocardiogramme (ECG)** enregistre cette activité électrique. Le TIM n'a pas à l'interpréter, mais savoir ce que représentent les ondes aide à comprendre les comptes rendus.

![Tracés ECG schématiques : rythme sinusal, fibrillation atriale, flutter atrial, bloc auriculoventriculaire complet](images/ecg-traces.svg)

| Onde | Ce qu'elle représente | Ce qu'on lit dans un compte rendu |
|---|---|---|
| **P** | Contraction des oreillettes | « Absence d'onde P » (FA), « ondes F en dents de scie » (flutter) |
| Intervalle **PR** | Passage par le NAV | « PR long » = BAV du 1er degré |
| **QRS** | Contraction des ventricules | « QRS larges » : bloc de branche, ou tachycardie d'origine ventriculaire |
| **QT** | Durée de la phase électrique ventriculaire | « QT long » : risque de torsade de pointes |
| Régularité des QRS | | « Rythme irrégulier » : évoque une FA |

Autres examens que l'on retrouve dans le dossier :

- **Holter ECG** (enregistrement de 24 h à plusieurs jours) : trouble du rythme intermittent, pauses ;
- **moniteur implantable** (Holter implantable) : malaises ou AVC inexpliqués ;
- **exploration électrophysiologique (EEP)** : étude du circuit par sondes, souvent suivie d'une ablation dans le même temps ;
- **échographie cardiaque transthoracique (ETT)** : cardiopathie sous-jacente, taille de l'oreillette gauche, FEVG ;
- **échographie transœsophagienne (ETO)** : recherche d'un **thrombus** dans l'auricule gauche avant une cardioversion ;
- **biologie** : kaliémie, magnésémie, **TSH** (une hyperthyroïdie peut déclencher une FA), dosages de digoxine, INR.

## 1.3 Les grandes familles de troubles

```mermaid
flowchart TD
    T(["Trouble du rythme<br/>ou de la conduction"]) --> TR{"Trop rapide,<br/>trop lent<br/>ou désorganisé ?"}
    TR -- "Trop rapide<br/>(tachycardies)" --> TA{"Où naît-il ?"}
    TA -- "Oreillettes,<br/>au-dessus du NAV" --> SUP["Supraventriculaires :<br/>FA, flutter, tachycardie atriale,<br/>tachycardie jonctionnelle (Bouveret)"]
    TA -- "Ventricules" --> VEN["Ventriculaires :<br/>tachycardie ventriculaire (TV),<br/>fibrillation ventriculaire (FV)"]
    TR -- "Trop lent<br/>(bradycardies)" --> BR{"Où est la panne ?"}
    BR -- "Le chef d'orchestre" --> SIN["Dysfonction sinusale<br/>(maladie de l'oreillette)"]
    BR -- "Le relais, les câbles" --> BAV["Blocs auriculoventriculaires,<br/>blocs de branche"]
    TR -- "Battements<br/>prématurés isolés" --> ESV["Extrasystoles<br/>auriculaires ou ventriculaires"]
```

**Pourquoi est-ce grave ?** Parce que le débit cardiaque dépend de la fréquence (module 01 : débit = fréquence × volume éjecté) :

- **trop lent** : le débit chute → fatigue, malaise, **syncope** ;
- **trop rapide** : les ventricules n'ont pas le temps de se remplir → le débit chute aussi, palpitations, dyspnée, **décompensation cardiaque**, angor ;
- **anarchique au niveau des ventricules** (FV) : plus aucune éjection → **arrêt cardiaque**, mort subite sans choc électrique immédiat.

## 1.4 Focus : la fibrillation atriale (FA)

### Définition et fréquence

La **fibrillation atriale** (on dit aussi **fibrillation auriculaire**, c'est le terme de la CIM-10) est le trouble du rythme le plus fréquent : de l'ordre d'un million de patients en France, et sa fréquence augmente nettement avec l'âge (environ 10 % après 80 ans).

Dans la FA, les oreillettes ne se contractent plus : elles sont parcourues par une activité électrique **anarchique**, de 350 à 600 influx par minute. Les oreillettes « frémissent » au lieu de battre. Le **NAV** filtre ce bombardement et laisse passer une partie des influx, au hasard : les ventricules battent de façon **irrégulière**, souvent **rapide**.

![Fibrillation atriale : foyers déclenchants dans les veines pulmonaires, activité anarchique des oreillettes, thrombus dans l'auricule gauche et risque d'embolie](images/fa-mecanisme.svg)

### Comment naît-elle ?

- Des **foyers électriques** situés le plus souvent à l'abouchement des **veines pulmonaires** dans l'oreillette gauche déclenchent la FA : c'est la cible de l'**ablation** (« isolation des veines pulmonaires »).
- Une oreillette **dilatée ou fibrosée** entretient la FA. C'est pourquoi la FA s'installe chez les patients qui ont une cause de dilatation de l'oreillette gauche.

| Facteurs favorisants | Exemples |
|---|---|
| Âge | Le principal facteur |
| Cardiopathies | HTA, valvulopathie mitrale, insuffisance cardiaque, cardiopathie ischémique, cardiomyopathies |
| Facteurs « déclenchants » aigus | Infection (pneumopathie, sepsis), chirurgie (surtout cardiaque), hyperthyroïdie, alcool, embolie pulmonaire, troubles ioniques |
| Mode de vie et comorbidités | Obésité, apnées du sommeil, diabète, alcool, sport d'endurance intensif |

### Les types de FA

C'est la notion la plus utile au TIM, car elle détermine le **4ᵉ caractère du code I48**.

| Type | Définition (HAS, retenue par CoCoA) | Code |
|---|---|---|
| **Paroxystique** | Se termine **spontanément**, en moins de 7 jours (le plus souvent en 48 h), avec des récidives entrecoupées de rythme sinusal | **I48.0** |
| **Persistante** | Nécessite une **cardioversion** (choc électrique ou médicament) pour être réduite | **I48.1** |
| **Permanente** (chronique) | La cardioversion est **inefficace ou n'est plus envisagée** : on accepte la FA et on contrôle seulement la fréquence | **I48.2** |

> 🔎 **Pour le TIM** : les recommandations européennes (ESC 2024) utilisent aussi les termes « FA diagnostiquée pour la première fois » et « persistante de longue durée » (plus d'un an). La première n'est pas un type : chercher dans le dossier si l'épisode a cédé seul ou après cardioversion. La seconde reste une FA **persistante**. Voir le [codage](02-codage-pmsi.md#22-la-fibrillation-atriale-et-le-flutter-i48).

### Les trois dangers de la FA

```mermaid
flowchart TD
    FA["FIBRILLATION ATRIALE"] --> A["Les oreillettes ne se contractent plus<br/>le sang stagne dans l'auricule gauche"]
    FA --> B["Les ventricules battent<br/>vite et irrégulièrement"]
    A --> C["Formation d'un caillot<br/>(thrombus)"]
    C --> D["EMBOLIE<br/>AVC ischémique (le plus souvent),<br/>ischémie d'un membre, d'un organe"]
    B --> E["Baisse du débit<br/>palpitations, dyspnée, malaise"]
    B --> F["Décompensation cardiaque<br/>(voir module 01)"]
    B --> G["Si la fréquence reste élevée des semaines :<br/>tachycardiomyopathie<br/>(FEVG qui baisse, réversible)"]
```

1. **L'embolie** : c'est le danger majeur. La FA multiplie par environ 5 le risque d'AVC. Les AVC liés à la FA sont souvent graves.
2. **L'insuffisance cardiaque** : la FA déclenche des décompensations et l'IC favorise la FA ; les deux s'entretiennent.
3. **Les symptômes** : palpitations, essoufflement, fatigue, baisse de la tolérance à l'effort.

### Évaluer le risque d'embolie : le score CHA₂DS₂-VA

Le cardiologue décide d'anticoaguler à partir d'un score, souvent écrit dans le dossier.

| Lettre | Critère | Points |
|---|---|---|
| **C** | Insuffisance cardiaque (*congestive heart failure*) | 1 |
| **H** | Hypertension artérielle | 1 |
| **A₂** | Âge ≥ 75 ans | 2 |
| **D** | Diabète | 1 |
| **S₂** | Antécédent d'AVC, d'AIT ou d'embolie (*stroke*) | 2 |
| **V** | Maladie vasculaire (infarctus, artériopathie, plaque aortique) | 1 |
| **A** | Âge 65 à 74 ans | 1 |

Anticoagulation recommandée à partir de **2 points**, à discuter à 1 point. L'ancien score CHA₂DS₂-**VASc** ajoutait un point pour le sexe féminin ; l'ESC l'a retiré en 2024. Les deux versions coexistent dans les dossiers.

Le risque **hémorragique** est aussi évalué (score HAS-BLED par exemple). La **fermeture percutanée de l'auricule gauche** est proposée quand l'anticoagulation est impossible.

### Traiter la FA : trois axes

| Axe | Objectif | Moyens | Ce que le TIM retrouve |
|---|---|---|---|
| **1. Prévenir l'embolie** | Anticoaguler | **AOD** (apixaban, rivaroxaban, édoxaban, dabigatran) ; **AVK** (warfarine), en particulier avec une valve mécanique ou un rétrécissement mitral serré | Prescription, INR, relais héparine. Code **Z92.1** si traitement au long cours |
| **2. Contrôler la fréquence** | Ralentir les ventricules, même si la FA persiste | Bêtabloquants, diltiazem, vérapamil, digoxine | Fréquence cible notée, digoxinémie |
| **3. Contrôler le rythme** | Retrouver et garder un rythme sinusal | **Cardioversion** électrique (choc externe sous brève anesthésie) ou médicamenteuse (amiodarone, flécaïnide) ; antiarythmiques au long cours (amiodarone, flécaïnide, sotalol, dronédarone) ; **ablation** par cathéter (isolation des veines pulmonaires par radiofréquence, cryoballon ou champ pulsé) | Actes CCAM ; le type de FA (une FA cardioversée est **persistante**) |

> ⚠️ **Avant une cardioversion**, une FA qui dure depuis plus de 24 à 48 h impose soit **3 semaines d'anticoagulation** efficace, soit une **ETO** qui élimine un thrombus de l'auricule. Ces séjours programmés sont fréquents en cardiologie.

Le dernier axe, transversal, est la **prise en charge des facteurs de risque** : HTA, poids, apnées du sommeil, alcool, diabète.

## 1.5 Les autres troubles du rythme et de la conduction

### Le flutter atrial

Un **circuit unique** et organisé tourne dans l'oreillette droite, autour de l'anneau de la valve tricuspide, à environ 300 tours par minute. Le NAV n'en laisse passer qu'un sur deux : le patient a souvent une fréquence **régulière à 150/min**. À l'ECG : **ondes F en dents de scie**.

- **Flutter typique** (type I, « commun ») : le circuit passe par l'**isthme cavo-tricuspide**. L'**ablation de l'isthme** le guérit dans la grande majorité des cas.
- **Flutter atypique** (type II) : autre circuit, souvent après une chirurgie ou une ablation de FA.
- Même risque embolique que la FA, même anticoagulation. Flutter et FA coexistent souvent chez le même patient.

### Les tachycardies supraventriculaires et jonctionnelles

La **tachycardie par réentrée intranodale (TRIN)**, ou **maladie de Bouveret**, touche souvent des sujets jeunes : palpitations à début et fin brusques, cœur régulier à 180-220/min. Elle cède avec des manœuvres vagales, une injection de striadyne ou d'adénosine, et se guérit par **ablation** de la voie lente du NAV.

Le **syndrome de Wolff-Parkinson-White (WPW)** est dû à une **voie accessoire** : un « court-circuit » entre oreillettes et ventricules qui contourne le NAV.

### Les troubles du rythme ventriculaires

| Trouble | Ce qu'il faut savoir |
|---|---|
| **Extrasystoles ventriculaires (ESV)** | Battements prématurés isolés, très fréquents, souvent bénins |
| **Tachycardie ventriculaire (TV)** | Souvent sur cicatrice d'infarctus ou cardiomyopathie. Peut être mal tolérée et dégénérer en FV |
| **Torsade de pointes** | TV particulière, favorisée par un **QT long** (médicaments, hypokaliémie) |
| **Fibrillation ventriculaire (FV)** | Activité anarchique des ventricules = **arrêt cardiaque**. Seul traitement : choc électrique externe immédiat |

Les survivants d'une TV grave ou d'une FV, et certains patients à FEVG très basse, reçoivent un **défibrillateur automatique implantable (DAI)**.

### Les bradycardies

| Trouble | Mécanisme | Ce qu'il faut savoir |
|---|---|---|
| **Bradycardie sinusale** | Nœud sinusal lent mais normal | Souvent physiologique (sportif, sommeil) ou médicamenteuse (bêtabloquant, digoxine) |
| **Dysfonction sinusale** (maladie de l'oreillette) | Le chef d'orchestre est défaillant : pauses, bradycardie inadaptée | Forme **tachy-bradycardie** : FA rapide alternant avec des pauses à l'arrêt. Pacemaker si symptômes |
| **BAV du 1er degré** | Le NAV ralentit trop, mais tout passe (PR long) | Bénin, sans traitement |
| **BAV du 2e degré** | Certains influx ne passent pas. Type **Mobitz I** (Wenckebach) souvent bénin ; **Mobitz II** plus grave | Mobitz II : pacemaker en général |
| **BAV du 3e degré** (complet) | Plus aucun influx ne passe : les ventricules battent sur un rythme de secours très lent (30 à 40/min) | Syncopes (**syndrome d'Adams-Stokes**), risque de mort subite. **Pacemaker** |
| **Blocs de branche** | Un des « câbles » est coupé, l'autre prend le relais | Souvent sans conséquence. Un bloc de branche gauche peut témoigner d'une cardiopathie |

Le **stimulateur cardiaque** (pacemaker) est un boîtier placé sous la peau, relié au cœur par une ou plusieurs **sondes** (« électrodes »). Il stimule le cœur quand celui-ci est trop lent. Les boîtiers récents peuvent être **sans sonde** (stimulateur intracardiaque). Le boîtier s'use en une dizaine d'années environ : son **changement** est un séjour fréquent.

### Syncope, malaise, palpitations : des symptômes à explorer

La **syncope** est une perte de connaissance brève, avec retour rapide à la normale. Ses causes sont multiples : réflexe (vagale, la plus fréquente), hypotension orthostatique, ou **cardiaque** (BAV, pauses, TV). Une syncope cardiaque est la plus grave. Les **palpitations** sont la perception désagréable des battements du cœur. Pour le codage, l'essentiel est de savoir si l'exploration a trouvé **une cause** (voir [codage](02-codage-pmsi.md#25-le-diagnostic-principal-dp)).

## 1.6 Ce que le TIM retrouve dans le dossier

| Élément | Ce qu'on cherche | Intérêt pour le codage |
|---|---|---|
| **Courrier, observation** | Le **type** de FA (paroxystique, persistante, permanente), la date de début | 4ᵉ caractère de I48 |
| **ECG, Holter, scope** | FA, flutter (typique ou non), TV, pauses, BAV (degré) | Le code exact |
| **Traitements** | Anticoagulant, antiarythmique, ralentisseur | DAS Z92.1 ; prise en charge de la FA |
| **Comptes rendus d'actes** | Cardioversion, ETO, ablation, pose ou changement de stimulateur ou de DAI | Actes CCAM, orientation du GHM |
| **Biologie** | INR, kaliémie, TSH, digoxinémie | Complications (surdosage, effet indésirable), cause (hyperthyroïdie) |
| **Imagerie cérébrale** | AVC ischémique d'origine embolique | AVC cardio-embolique : **I63.4** |
| **Score CHA₂DS₂-VA** | Justifie l'anticoagulation | Pas de code propre |

## 1.7 Traitements : des indices précieux

| Traitement | Exemples (DCI) | Ce que ça indique |
|---|---|---|
| **Anticoagulants oraux directs (AOD)** | Apixaban, rivaroxaban, édoxaban, dabigatran | FA ou flutter (prévention de l'embolie) ; Z92.1 au long cours |
| **AVK** | Warfarine | Idem, avec surveillance de l'INR |
| **Héparines** | Héparine non fractionnée IV, HBPM | Relais, initiation, ou attente d'une procédure |
| **Bêtabloquants** | Bisoprolol, métoprolol, aténolol | Contrôle de la fréquence |
| **Inhibiteurs calciques ralentisseurs** | Diltiazem, vérapamil | Contrôle de la fréquence |
| **Digoxine** | | Contrôle de la fréquence (sujet âgé, IC) ; toxicité possible |
| **Antiarythmiques** | **Amiodarone**, flécaïnide, sotalol, dronédarone | Contrôle du rythme ; l'amiodarone peut dérégler la thyroïde |
| **Adénosine, striadyne** | | Réduction d'une tachycardie jonctionnelle |
| **Isoprénaline, atropine** | | Bradycardie mal tolérée en attendant un pacemaker |
| **Choc électrique externe** | | Cardioversion (programmée) ou défibrillation (urgence) |

## 1.8 À retenir

- Le nœud sinusal commande, le **NAV filtre**, le faisceau de His et ses branches distribuent.
- Trop lent → **syncope** ; trop rapide → **palpitations, décompensation** ; FV → **arrêt cardiaque**.
- La **FA** est le trouble le plus fréquent : oreillettes anarchiques, ventricules irréguliers, **risque d'AVC**.
- Son **type** (paroxystique, persistante, permanente) est l'information clé pour le code.
- Traitement de la FA : **anticoaguler** + contrôler la **fréquence** ou le **rythme** (cardioversion, ablation).

➡️ Suite : [Codage PMSI](02-codage-pmsi.md)
