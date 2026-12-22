# 3. Arbres de décision

Ces arbres résument le raisonnement du [chapitre codage](02-codage-pmsi.md). Ils sont à utiliser **dossier en main**.

## 3.1 Choisir le code d'une fibrillation atriale ou d'un flutter

### Flutter

```mermaid
flowchart TD
    FL(["Flutter"]) --> T{"Typique ou atypique ?"}
    T -- "Typique, type I, commun,<br/>isthme cavo-tricuspide" --> I483["I48.3"]
    T -- "Non précisé" --> I483
    T -- "Atypique, type II" --> I484["I48.4"]
```

### Fibrillation atriale

```mermaid
flowchart TD
    FA(["Fibrillation atriale"]) --> Q1{"Le type est-il écrit ?"}
    Q1 -- "Paroxystique" --> I480["I48.0"]
    Q1 -- "Persistante, y compris<br/>de longue durée" --> I481["I48.1"]
    Q1 -- "Permanente,<br/>chronique" --> I482["I48.2"]
    Q1 -- "Non, ou « découverte<br/>récente »" --> Q2{"Que s'est-il passé<br/>pendant le séjour ?"}
    Q2 -- "Retour spontané en<br/>rythme sinusal" --> J480["I48.0"]
    Q2 -- "Cardioversion<br/>(choc, amiodarone...)" --> J481["I48.1"]
    Q2 -- "FA respectée, contrôle<br/>de fréquence seul" --> Q3{"Le médecin confirme-t-il<br/>une FA permanente ?"}
    Q3 -- "Oui" --> J482["I48.2"]
    Q3 -- "Non, ou pas<br/>de réponse" --> I489["I48.9"]
```

> FA **et** flutter pris en charge pendant le séjour : coder les deux.

## 3.2 Choisir le code d'un autre trouble du rythme ou de la conduction

### Étape 1 : la famille

```mermaid
flowchart TD
    A(["Trouble du rythme<br/>ou de la conduction"]) --> B{"Rapide, lent<br/>ou prématuré ?"}
    B -- "Rapide" --> R["Voir « Trop rapide »"]
    B -- "Lent" --> L["Voir « Trop lent »"]
    B -- "Prématuré<br/>(extrasystoles)" --> E{"Origine ?"}
    E -- "Auriculaire" --> I491["I49.1"]
    E -- "Ventriculaire" --> I493["I49.3"]
    E -- "Sans précision" --> I494["I49.4"]
```

### Étape 2 : trop rapide

```mermaid
flowchart TD
    R(["Tachycardie"]) --> O{"Origine ?"}
    O -- "Sinusale ou<br/>non précisée" --> R000["R00.0"]
    O -- "Supraventriculaire :<br/>TRIN, atriale, jonctionnelle" --> I471["I47.1"]
    O -- "Ventriculaire : TV,<br/>torsade de pointes" --> I472["I47.2"]
    O -- "Fibrillation<br/>ventriculaire" --> I490["I49.0"]
```

### Étape 2 : trop lent

```mermaid
flowchart TD
    L(["Bradycardie"]) --> M{"Mécanisme ?"}
    M -- "Sinusale, vagale<br/>ou SAI" --> R001["R00.1"]
    M -- "Dysfonction sinusale,<br/>tachy-bradycardie" --> I495["I49.5"]
    M -- "Bloc sinoatrial" --> I455["I45.5"]
    M -- "BAV" --> D{"Degré ?"}
    D -- "1er" --> I440["I44.0"]
    D -- "2e (Mobitz I ou II)" --> I441["I44.1"]
    D -- "3e, complet" --> I442["I44.2"]
    D -- "Non précisé" --> I443["I44.3"]
```

> Effet indésirable d'un médicament (digitalique, bêtabloquant) : ajouter le code **Y** du médicament (Y52.0, Y51.7).

## 3.3 Déterminer le DP d'un séjour avec trouble du rythme

### Étape 1 : le motif d'admission

```mermaid
flowchart TD
    S(["Séjour avec trouble du rythme"]) --> A{"Motif d'admission ?"}
    A -- "Symptôme : palpitations,<br/>syncope, malaise" --> B{"Un diagnostic l'explique-t-il<br/>à la sortie ?"}
    B -- "Oui : FA, BAV, TV..." --> DPT["DP = le trouble retrouvé<br/>(règle D7 si cardiopathie connue)"]
    B -- "Non" --> DPR["DP = le symptôme<br/>R00.2, R55"]
    A -- "Décompensation cardiaque,<br/>pneumopathie... avec FA" --> M{"Quelle affection a mobilisé<br/>l'essentiel des soins ?"}
    M -- "La FA" --> DPFA["DP = I48.-"]
    M -- "L'autre affection" --> DPAUT["DP = l'autre affection<br/>DAS = I48.-"]
    A -- "Complication ou<br/>procédure programmée" --> X["Voir l'étape 2"]
```

### Étape 2 : complication embolique ou hémorragique

```mermaid
flowchart TD
    C(["Complication"]) --> Q{"Laquelle ?"}
    Q -- "AVC ischémique" --> AVC["DP = I63.4<br/>DAS = I48.-"]
    Q -- "Hémorragie<br/>sous anticoagulant" --> H{"Prescription<br/>respectée ?"}
    H -- "Oui" --> HE["DP = la manifestation<br/>DAS = D68.3 (+ Y44.2)"]
    H -- "Non" --> HT["Intoxication T45.5"]
```

### Étape 2 : procédure programmée

```mermaid
flowchart TD
    P(["Procédure programmée"]) --> Q{"Laquelle ?"}
    Q -- "Cardioversion, ablation,<br/>première pose de<br/>stimulateur ou de DAI" --> PD["DP = le trouble traité<br/>(I48.1, I44.2...)"]
    Q -- "Changement de boîtier usé,<br/>contrôle de dispositif" --> Z450["DP = Z45.0"]
    Q -- "Adaptation d'anticoagulant,<br/>relais héparine" --> Z921["DP = Z92.1"]
```

## 3.4 La FA en DAS compte-t-elle comme CMA ?

```mermaid
flowchart TD
    D(["FA ou flutter I48.-<br/>codé en DAS"]) --> Q1{"Est-il pris en charge ?<br/>(ralentisseur, anticoagulant,<br/>surveillance spécifique)"}
    Q1 -- "Non" --> NON["Ne pas coder"]
    Q1 -- "Oui" --> Q2{"Le DP appartient-il à la<br/>liste d'exclusion n° 620 ?<br/>I26, I34-I39, I44-I50,<br/>I51.8-I65, I74, R00-R01, R55..."}
    Q2 -- "Oui (ex. IC, AVC, syncope)" --> SANS["Coder I48.-<br/>mais pas de CMA"]
    Q2 -- "Non (ex. pneumopathie, fracture)" --> AVEC["Coder I48.-<br/>CMA de niveau 2"]
```

La liste complète figure dans l'annexe du manuel des GHM 2026 (volume 1). Dans tous les cas, **on code ce qui est pris en charge** : la valorisation n'est qu'une conséquence.

➡️ Suite : [Cas pratiques](04-cas-pratiques.md)
