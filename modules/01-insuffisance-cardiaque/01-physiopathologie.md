# 1. Physiopathologie de l'insuffisance cardiaque

## 1.1 Définition

L'**insuffisance cardiaque (IC)** est un syndrome clinique : le cœur ne parvient plus à assurer un débit sanguin adapté aux besoins de l'organisme, ou n'y parvient qu'au prix d'une élévation des pressions de remplissage.

On retient trois éléments (définition de la Société européenne de cardiologie, ESC) :

1. des **symptômes** (essoufflement, fatigue) et / ou des **signes** (œdèmes, crépitants pulmonaires, turgescence jugulaire) ;
2. causés par une **anomalie structurelle ou fonctionnelle du cœur** ;
3. confirmés par une élévation des **peptides natriurétiques** (BNP, NT-proBNP) et / ou des signes objectifs de congestion.

C'est une maladie **chronique**, ponctuée d'épisodes de **décompensation aiguë** qui motivent la plupart des hospitalisations. En France, elle concerne de l'ordre de 1,5 million de personnes et constitue l'une des premières causes d'hospitalisation après 65 ans.

## 1.2 Rappels : comment fonctionne la pompe cardiaque

![Anatomie du cœur en coupe frontale : quatre cavités, quatre valves et gros vaisseaux](images/coeur-anatomie.svg)

Le trajet du sang, en résumé :

```mermaid
flowchart LR
    VC["Veines caves"] --> OD["Oreillette droite"] --> VD["Ventricule droit"] --> AP["Artère pulmonaire"] --> P["Poumons<br/>(oxygénation)"]
    P --> VP["Veines pulmonaires"] --> OG["Oreillette gauche"] --> VG["Ventricule gauche"] --> AO["Aorte"] --> ORG["Organes"]
    ORG --> VC
```

- Le **cœur droit** envoie le sang vers les poumons ; le **cœur gauche** l'envoie vers tout l'organisme.
- **Débit cardiaque = fréquence cardiaque × volume d'éjection systolique.**
- Le volume éjecté dépend de trois facteurs :
  - la **précharge** : le remplissage du ventricule avant la contraction ;
  - la **contractilité** : la force du muscle cardiaque ;
  - la **postcharge** : la résistance contre laquelle le ventricule éjecte (pression artérielle, rétrécissement aortique).
- La **fraction d'éjection du ventricule gauche (FEVG)** est le pourcentage du volume du VG éjecté à chaque battement. Normale : environ 55 à 70 %. Elle est mesurée en **échocardiographie** (ETT).

![Calcul de la FEVG et correspondance avec l'extension du code CIM-10 FR](images/fevg.svg)

### Le cycle cardiaque en mouvement

Chaque battement alterne deux temps : la **systole** (le ventricule se contracte et éjecte) et la **diastole** (il se relâche et se remplit). Les **valves** s'ouvrent et se ferment pour que le sang avance toujours dans le même sens. L'animation ci-dessous montre un battement au ralenti, avec l'ECG et le volume du ventricule gauche qui défilent en même temps : c'est là que se « lit » la FEVG.

![Animation d'un battement : systole puis diastole du ventricule gauche, valves, ECG et courbe de volume](images/cycle-cardiaque.svg)

## 1.3 Les mécanismes de l'IC

### Dysfonction systolique et diastolique

| | IC à FEVG **réduite** | IC à FEVG **modérément réduite** | IC à FEVG **préservée** |
|---|---|---|---|
| Abréviation | ICFEr (HFrEF) | ICFEmr (HFmrEF) | ICFEp (HFpEF) |
| FEVG (seuils ESC) | ≤ 40 % | 41 à 49 % | ≥ 50 % |
| Mécanisme dominant | Le VG se **contracte mal** (dysfonction systolique) | Intermédiaire | Le VG se **remplit mal**, il est rigide (dysfonction diastolique) |
| Terrain typique | Infarctus, cardiomyopathie dilatée | Variable | Sujet âgé, femme, HTA, diabète, obésité, FA |

![Ventricule gauche normal, dilaté à paroi fine, ou épaissi à cavité petite](images/remodelage.svg)

Les mêmes ventricules, en mouvement : le VG dilaté bouge à peine (FEVG réduite), le VG épais se vide bien mais se remplit mal (FEVG préservée).

![Animation : trois ventricules qui battent, normal, à FEVG réduite et à FEVG préservée](images/fevg-comparaison.svg)

> 🔎 **Pour le TIM** : la FEVG conditionne l'**extension du code** en CIM-10 FR. Attention, les seuils ATIH ne sont pas exactement ceux de l'ESC (voir [codage](02-codage-pmsi.md#24-lextension-fevg)).

### Les mécanismes de compensation, qui finissent par aggraver la maladie

Quand le débit baisse, l'organisme réagit. À court terme c'est utile ; à long terme, c'est délétère :

```mermaid
flowchart TD
    A["Atteinte cardiaque initiale<br/>(infarctus, HTA, valvulopathie...)"] --> B["Baisse du débit cardiaque"]
    B --> C["Activation du système sympathique<br/>(adrénaline, noradrénaline)"]
    B --> D["Activation du système<br/>rénine-angiotensine-aldostérone (SRAA)"]
    C --> E["Tachycardie, vasoconstriction"]
    D --> F["Rétention d'eau et de sel"]
    E --> G["Augmentation du travail<br/>et de la consommation d'O2 du cœur"]
    F --> H["Augmentation des pressions de remplissage<br/>= CONGESTION"]
    G --> I["Remodelage du ventricule<br/>(dilatation, fibrose)"]
    H --> I
    I --> B
    H --> J["Libération de peptides natriurétiques<br/>BNP / NT-proBNP (marqueurs biologiques)"]
```

C'est ce **cercle vicieux** que bloquent les traitements de fond (bêtabloquants contre le sympathique ; IEC, ARA2, sacubitril-valsartan et antialdostérones contre le SRAA).

## 1.4 IC gauche, IC droite, IC globale

```mermaid
flowchart TD
    G["IC GAUCHE<br/>le VG ne pompe plus assez"] --> G1["Le sang reflue vers les poumons"]
    G1 --> G2["Congestion pulmonaire :<br/>dyspnée, orthopnée, crépitants<br/>forme aiguë = OAP"]
    D["IC DROITE<br/>le VD ne pompe plus assez"] --> D1["Le sang reflue vers les veines et le foie"]
    D1 --> D2["Congestion systémique :<br/>œdèmes des membres inférieurs, turgescence jugulaire,<br/>reflux hépato-jugulaire, hépatomégalie, ascite"]
    G -- "évolution fréquente" --> GL["IC GLOBALE<br/>(congestive)<br/>signes gauches + droits"]
    D --> GL
```

![Signes de l'IC gauche (poumons) et de l'IC droite (veines, foie, jambes)](images/ic-gauche-droite.svg)

| Forme | Signes | Causes principales |
|---|---|---|
| **Gauche** | Dyspnée d'effort puis de repos, orthopnée (doit dormir assis), toux nocturne, crépitants, **OAP** | Cardiopathie ischémique, HTA, valvulopathies aortiques et mitrales, cardiomyopathies |
| **Droite** | Œdèmes des membres inférieurs, prise de poids, turgescence jugulaire, foie cardiaque, ascite | Le plus souvent **secondaire à une IC gauche**. Plus rarement isolée : hypertension pulmonaire, BPCO (**cœur pulmonaire**), embolie pulmonaire |
| **Globale** | Association des deux | Évolution d'une IC gauche |

## 1.5 Étiologies

| Famille | Exemples |
|---|---|
| Ischémique (la plus fréquente) | Infarctus du myocarde, cardiopathie ischémique chronique |
| Hypertensive | HTA ancienne mal contrôlée (cardiopathie hypertensive) |
| Valvulaire | Rétrécissement aortique, insuffisance mitrale |
| Cardiomyopathies | Dilatée, hypertrophique, restrictive (amylose cardiaque) |
| Rythmique | Fibrillation atriale rapide, tachycardiomyopathie |
| Toxique | Alcool, chimiothérapies (anthracyclines), certaines drogues |
| Autres | Myocardite, cardiopathie congénitale, péripartum |

## 1.6 La décompensation aiguë et ses facteurs déclenchants

Le patient insuffisant cardiaque chronique est en équilibre fragile. Un **facteur déclenchant** le fait basculer en décompensation (poussée congestive, OAP). Le retrouver fait partie de la prise en charge, et **c'est souvent un DAS à coder**.

```mermaid
mindmap
  root(("Décompensation<br/>cardiaque"))
    Cœur
      Trouble du rythme : FA rapide
      Trouble de conduction : bradycardie
      Ischémie : SCA
      Poussée hypertensive
      Valvulopathie aggravée
    Patient
      Écart de régime sans sel
      Arrêt ou mauvaise observance du traitement
    Organisme
      Infection : pneumopathie, grippe
      Anémie
      Insuffisance rénale
      Embolie pulmonaire
      Hyperthyroïdie
    Médicaments
      AINS, corticoïdes
      Certains antiarythmiques
      Remplissage excessif
```

## 1.7 Diagnostic : ce que le TIM retrouve dans le dossier

| Élément | Ce qu'on cherche | Intérêt pour le codage |
|---|---|---|
| **Clinique** | Dyspnée, orthopnée, œdèmes, crépitants, prise de poids | Gauche / droite / globale |
| **Classe NYHA** | I : pas de gêne ; II : gêne à l'effort important ; III : gêne à l'effort modéré ; IV : gêne au repos | Gravité (pas d'impact sur le code) |
| **BNP / NT-proBNP** | En aigu : BNP < 100 pg/mL ou NT-proBNP < 300 pg/mL rend l'IC peu probable | Argument diagnostique |
| **Échocardiographie (ETT)** | **FEVG**, valves, pressions de remplissage, VD | **Extension FEVG du code**, étiologie |
| **Radio de thorax** | Cardiomégalie, surcharge, épanchement pleural | OAP, épanchement |
| **ECG** | FA, séquelle d'infarctus, bloc de branche | DAS (FA, troubles de conduction) |
| **Biologie** | Créatinine, kaliémie, natrémie, hémoglobine, troponine | DAS potentiels (IRA, hyperkaliémie, hyponatrémie, anémie) **s'ils sont pris en charge** |

## 1.8 Traitements : des indices précieux

| Traitement | Exemples (DCI) | Ce que ça indique |
|---|---|---|
| **Diurétiques de l'anse** | Furosémide, bumétanide | Congestion. **En IV = décompensation** |
| Bêtabloquants | Bisoprolol, carvédilol, nébivolol | Traitement de fond (ICFEr), contrôle de la FA |
| IEC / ARA2 / ARNI | Ramipril, candésartan, **sacubitril-valsartan** | Traitement de fond (ICFEr) |
| Antialdostérones (ARM) | Spironolactone, éplérénone | Traitement de fond (ICFEr), surveiller la kaliémie |
| **iSGLT2** | Dapagliflozine, empagliflozine | Traitement de fond (toutes FEVG) |
| Anticoagulants | Apixaban, rivaroxaban, AVK | FA associée le plus souvent |
| Oxygène, VNI | | Gravité de l'OAP |
| Inotropes, amines | Dobutamine, noradrénaline | **Choc cardiogénique** ou bas débit sévère |
| Dispositifs | Défibrillateur implantable (DAI), resynchronisation (CRT), assistance ventriculaire | Actes CCAM ; porteur de dispositif : code Z95.- |

## 1.9 À retenir

- IC = syndrome ; **FEVG** = clé de classification (réduite / modérément réduite / préservée).
- IC **gauche** → poumons (dyspnée, OAP) ; IC **droite** → périphérie (œdèmes, foie).
- Hospitalisation = le plus souvent **décompensation** d'une IC chronique, avec un **facteur déclenchant** à chercher.
- Furosémide IV + BNP élevé + congestion = décompensation cardiaque jusqu'à preuve du contraire.

➡️ Suite : [Codage PMSI](02-codage-pmsi.md)
