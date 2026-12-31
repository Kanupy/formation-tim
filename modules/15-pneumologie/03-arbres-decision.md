# 3. Arbres de décision

Ces arbres résument le raisonnement du [chapitre codage](02-codage-pmsi.md). Ils sont à utiliser **dossier en main**.

## 3.1 Choisir le code d'une pneumopathie

### Étape 1 : le contexte

```mermaid
flowchart TD
    S(["Pneumopathie écrite<br/>par le médecin"]) --> I{"Inhalation ou<br/>fausse route écrite ?"}
    I -- "Oui, pendant<br/>une anesthésie" --> M["J95.4"]
    I -- "Oui, autre cas" --> J["J69.0"]
    I -- "Non" --> V{"Grippe ou COVID-19 ?"}
    V -- "Grippe" --> G["J10.0 si confirmée,<br/>J11.0 sinon"]
    V -- "COVID-19" --> C["U07.10 ou U07.11<br/>+ J12.8"]
    V -- "Non" --> E["Voir l'étape 2 :<br/>le germe"]
```

### Étape 2 : le germe

```mermaid
flowchart LR
    G{"Quel germe<br/>le médecin<br/>retient-il ?"}
    G -- "Pneumocoque" --> A["J13"]
    G -- "Haemophilus" --> B["J14"]
    G -- "Klebsiella" --> C["J15.0"]
    G -- "Pseudomonas" --> D["J15.1"]
    G -- "Staphylocoque" --> E["J15.2"]
    G -- "E. coli" --> F["J15.5"]
    G -- "Mycoplasma" --> H["J15.7"]
    G -- "Légionelle" --> I["A48.1"]
    G -- "Autre virus" --> J["J12.-"]
    G -- "Aucun" --> K["J18.-"]
```

Dans tous les cas : ajouter la **résistance** (U82, U83) si elle a changé le traitement, **T81.4** et **Y83.-** si la pneumopathie est postopératoire, **Y95** si le caractère nosocomial est écrit.

## 3.2 BPCO : quel code ?

### Étape 1 : la situation

```mermaid
flowchart TD
    S(["BPCO écrite<br/>dans le dossier"]) --> Q{"Pneumopathie écrite,<br/>avec une image ?"}
    Q -- "Oui" --> B["Voir l'étape 2 :<br/>BPCO et pneumopathie"]
    Q -- "Non" --> P{"Épisode aigu ?"}
    P -- "Non" --> A["J44.8 ou J44.9,<br/>en DAS si prise en charge"]
    P -- "Oui" --> G{"Grippe ?"}
    G -- "Oui" --> C["J10.- ou J11.-<br/>+ J44.1 ou J44.9"]
    G -- "Non" --> I{"Infection des<br/>bronches écrite ?"}
    I -- "Oui" --> D["DP = J44.0"]
    I -- "Non" --> E["DP = J44.1"]
```

### Étape 2 : BPCO et pneumopathie

```mermaid
flowchart TD
    S(["BPCO et<br/>pneumopathie écrites"]) --> E{"Exacerbation ou<br/>décompensation<br/>de la BPCO écrite ?"}
    E -- "Non" --> A["DP = la pneumopathie<br/>DAS = J44.0"]
    E -- "Oui" --> M{"Qu'est-ce qui a surtout<br/>motivé la prise<br/>en charge ?"}
    M -- "L'infection" --> B["DP = la pneumopathie<br/>DAS = J44.1"]
    M -- "La décompensation<br/>respiratoire" --> C["DP = J44.1<br/>DAS = la pneumopathie"]
    M -- "Le dossier ne permet<br/>pas de trancher" --> D["Discuter avec<br/>le médecin DIM"]
```

D'après les propositions d'une réponse AGORA, détaillées dans le [chapitre codage](02-codage-pmsi.md#23-bpco-et-asthme). Puis : voir 3.3 pour l'insuffisance respiratoire.

## 3.3 Peut-on coder J96.0- ?

```mermaid
flowchart TD
    S(["Patient avec<br/>oxygène ou ventilation"]) --> D{"SDRA écrit ?"}
    D -- "Oui" --> J80["J80, sans J96.0-"]
    D -- "Non" --> P{"Ventilation prolongée<br/>juste après<br/>une chirurgie ?"}
    P -- "Oui" --> J95["J95.1 ou J95.2"]
    P -- "Non" --> M{"Insuffisance, décompensation<br/>ou détresse respiratoire<br/>aiguë écrite ?"}
    M -- "Non" --> Q["Interroger<br/>le médecin"]
    M -- "Oui" --> V{"Ventilation<br/>artificielle ?"}
    V -- "Oui" --> OK["J96.0- : voir 3.4"]
    V -- "Non" --> G{"En air ambiant,<br/>SaO₂ < 90 %<br/>ou PaO₂ < 60 mmHg ?"}
    G -- "Oui" --> OK
    G -- "Non" --> N["Pas de J96.0-"]
```

## 3.4 Quel type d'insuffisance respiratoire ?

```mermaid
flowchart TD
    S(["J96.0- ou J96.1-<br/>autorisé"]) --> C{"PaCO₂ élevée, ou<br/>« hypercapnie » écrite ?"}
    C -- "Oui" --> T2["Type II :<br/>5e caractère 1"]
    C -- "Non" --> T1["Type I :<br/>5e caractère 0"]
    C -- "Pas de gaz du sang" --> T9["Non précisé :<br/>5e caractère 9"]
```

Pour la forme **chronique**, ajouter le 6ᵉ caractère : **0** obstructive (BPCO), **1** restrictive (obésité, fibrose, maladie neuromusculaire).

## 3.5 Embolie pulmonaire

### Étape 1 : le code

```mermaid
flowchart TD
    S(["Embolie pulmonaire<br/>confirmée"]) --> A{"Épisode actuel ?"}
    A -- "Non, ancien" --> Z["Z86.71 + Z92.1 si<br/>anticoagulants"]
    A -- "Oui" --> G{"Grossesse, accouchement<br/>ou suites de couches ?"}
    G -- "Oui" --> O["O88.2"]
    G -- "Non" --> C{"Cœur pulmonaire<br/>aigu écrit ?"}
    C -- "Oui" --> I0["I26.0"]
    C -- "Non" --> I9["I26.9"]
    C -- "Ventricule droit dilaté,<br/>sans conclusion" --> Q["Interroger<br/>le médecin"]
```

### Étape 2 : le DP en cas de choc

```mermaid
flowchart TD
    S(["Embolie pulmonaire<br/>avec choc obstructif"]) --> R{"Admission en soins<br/>critiques pour le choc ?"}
    R -- "Oui" --> A["DP = R57.8<br/>DAS = I26.0"]
    R -- "Non" --> B["DP = I26.0<br/>DAS = R57.8"]
```

Règle de l'établissement, détaillée dans le [module 03](../03-etats-de-choc/02-codage-pmsi.md).

## 3.6 Ne rien oublier dans un séjour de pneumologie

```mermaid
flowchart TD
    D(["Dossier de<br/>pneumologie"]) --> D1["1. La maladie qui a<br/>motivé le séjour"]
    D1 --> D2["2. Le germe et<br/>sa résistance"]
    D2 --> D3["3. L'insuffisance<br/>respiratoire : aiguë, chronique, SDRA"]
    D3 --> D4["4. La plèvre : épanchement,<br/>pus, air"]
    D4 --> D5["5. Le sepsis et les autres<br/>organes défaillants"]
    D5 --> D6["6. Le terrain : BPCO,<br/>dénutrition, tabac,<br/>insuffisance cardiaque"]
    D6 --> D7["7. Les actes : VNI,<br/>fibroscopie, ponction,<br/>drainage"]
```

➡️ Suite : [Cas pratiques](04-cas-pratiques.md)
