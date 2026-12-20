# 3. Arbres de décision

Ces arbres résument le raisonnement du [chapitre codage](02-codage-pmsi.md). Ils sont à utiliser **dossier en main**.

## 3.1 Choisir le code d'une fibrillation atriale ou d'un flutter

```mermaid
flowchart TD
    START(["Le dossier mentionne une FA<br/>ou un flutter"]) --> Q0{"FA ou flutter ?"}
    Q0 -- "Flutter" --> FL{"Typique / atypique ?"}
    FL -- "Typique, type I, commun,<br/>isthme cavo-tricuspide" --> I483["I48.3"]
    FL -- "Non précisé" --> I483
    FL -- "Atypique, type II" --> I484["I48.4"]
    Q0 -- "FA" --> Q1{"Le type est-il écrit ?"}
    Q1 -- "Paroxystique" --> I480["I48.0"]
    Q1 -- "Persistante,<br/>persistante de longue durée" --> I481["I48.1"]
    Q1 -- "Permanente, chronique" --> I482["I48.2"]
    Q1 -- "Non, ou « découverte récente »" --> Q2{"Que s'est-il passé<br/>pendant le séjour ?"}
    Q2 -- "Retour spontané<br/>en rythme sinusal" --> I480
    Q2 -- "Cardioversion<br/>(choc, amiodarone...)" --> I481
    Q2 -- "FA respectée,<br/>contrôle de fréquence seul" --> Q3{"Le médecin confirme-t-il<br/>une FA permanente ?"}
    Q3 -- "Oui" --> I482
    Q3 -- "Non, ou pas de réponse" --> I489["I48.9"]
```

> FA **et** flutter pris en charge pendant le séjour : coder les deux.

## 3.2 Choisir le code d'un autre trouble du rythme ou de la conduction

```mermaid
flowchart TD
    A(["Trouble du rythme<br/>ou de la conduction"]) --> B{"Rapide, lent<br/>ou prématuré ?"}
    B -- "Rapide" --> R{"Origine ?"}
    R -- "Sinusale ou non précisée" --> R000["R00.0"]
    R -- "Supraventriculaire :<br/>TRIN, atriale, jonctionnelle" --> I471["I47.1"]
    R -- "Ventriculaire :<br/>TV, torsade de pointes" --> I472["I47.2"]
    R -- "Fibrillation ventriculaire" --> I490["I49.0"]
    B -- "Lent" --> L{"Mécanisme ?"}
    L -- "Bradycardie sinusale,<br/>vagale ou SAI" --> R001["R00.1"]
    L -- "Dysfonction sinusale,<br/>tachy-bradycardie" --> I495["I49.5"]
    L -- "Bloc sinoatrial" --> I455["I45.5"]
    L -- "BAV" --> D{"Degré ?"}
    D -- "1er" --> I440["I44.0"]
    D -- "2e (Mobitz I ou II)" --> I441["I44.1"]
    D -- "3e, complet" --> I442["I44.2"]
    D -- "Non précisé" --> I443["I44.3"]
    B -- "Prématuré" --> E{"Extrasystoles ?"}
    E -- "Auriculaires" --> I491["I49.1"]
    E -- "Ventriculaires" --> I493["I49.3"]
    E -- "Sans précision" --> I494["I49.4"]
```

> Effet indésirable d'un médicament (digitalique, bêtabloquant) : ajouter le code **Y** du médicament (Y52.0, Y51.7).

## 3.3 Déterminer le DP d'un séjour avec trouble du rythme

```mermaid
flowchart TD
    S(["Séjour avec trouble du rythme"]) --> A{"Motif d'admission ?"}
    A -- "Symptôme : palpitations,<br/>syncope, malaise" --> B{"Un diagnostic l'explique-t-il<br/>à la sortie ?"}
    B -- "Oui : FA, BAV, TV..." --> DPT["DP = le trouble retrouvé<br/>(règle D7 si cardiopathie connue)"]
    B -- "Non" --> DPR["DP = le symptôme<br/>R00.2, R55"]
    A -- "Complication embolique<br/>ou hémorragique" --> C{"Laquelle ?"}
    C -- "AVC ischémique" --> AVC["DP = I63.4<br/>DAS = I48.-"]
    C -- "Hémorragie<br/>sous anticoagulant" --> H{"Prescription<br/>respectée ?"}
    H -- "Oui" --> HE["DP = la manifestation<br/>DAS = D68.3 (+ Y44.2)"]
    H -- "Non" --> HT["Intoxication T45.5"]
    A -- "Procédure programmée" --> P{"Laquelle ?"}
    P -- "Cardioversion, ablation,<br/>première pose de stimulateur ou DAI" --> PD["DP = le trouble traité<br/>(I48.1, I44.2...)"]
    P -- "Changement de boîtier usé,<br/>contrôle de dispositif" --> Z450["DP = Z45.0"]
    P -- "Adaptation d'anticoagulant,<br/>relais héparine" --> Z921["DP = Z92.1"]
    A -- "Décompensation cardiaque,<br/>pneumopathie... avec FA" --> M{"Quelle affection a mobilisé<br/>l'essentiel des soins ?"}
    M -- "La FA" --> DPFA["DP = I48.-"]
    M -- "L'autre affection" --> DPAUT["DP = l'autre affection<br/>DAS = I48.-"]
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
