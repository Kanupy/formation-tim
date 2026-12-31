# 3. Arbres de décision

Ces arbres concernent l'**adulte**. Pour les enfants, voir [2.2](02-supplements-et-codage.md#22-en-reanimation-rea-ou-stf) et [2.4](02-supplements-et-codage.md#24-en-usip-stf-sous-conditions).

## 3.1 Quel supplément selon l'unité ?

```mermaid
flowchart TD
    S(["Un passage dans une unité<br/>de soins critiques"]) --> A{"Quel type d'unité ?"}
    A -- "Réanimation" --> R["Voir 3.2"]
    A -- "Soins intensifs<br/>de spécialité" --> T["STF chaque jour,<br/>sans autre condition"]
    A -- "Soins intensifs<br/>polyvalents (USIP)" --> U["Voir 3.3 :<br/>STF ou rien"]
    A -- "Surveillance<br/>continue" --> C["Voir 3.3 :<br/>SRC ou rien"]
```

## 3.2 En réanimation : REA ou STF ?

```mermaid
flowchart TD
    S(["Passage en réanimation<br/>adulte"]) --> A{"IGS II d'au moins 15,<br/>âge compris ?"}
    A -- "Non" --> N1["STF"]
    A -- "Oui" --> B{"Au moins un acte<br/>de la liste 1 ?<br/>(amines, VNI, PEP > 6,<br/>épuration extrarénale…)"}
    B -- "Oui" --> R1["REA, tous les jours<br/>du passage"]
    B -- "Non" --> C{"Au moins trois jours civils<br/>de GLLD015 ?"}
    C -- "Oui" --> R2["REA, tous les jours<br/>du passage"]
    C -- "Non" --> N2["STF"]
```

## 3.3 En USIP ou en surveillance continue

```mermaid
flowchart TD
    S(["Passage en USIP ou en<br/>surveillance continue"]) --> A{"Vient-il directement d'une<br/>réanimation où il était<br/>en REA ?"}
    A -- "Oui" --> O1["Supplément dû"]
    A -- "Non" --> B{"Un acte de la liste 2<br/>de l'annexe 8 ?<br/>(chirurgie lourde)"}
    B -- "Oui" --> O2["Supplément dû"]
    B -- "Non" --> C{"IGS II moins les points<br/>de l'âge ?"}
    C -- "15 ou plus" --> O3["Supplément dû"]
    C -- "Moins de 7" --> N1["Pas de supplément"]
    C -- "De 7 à 14" --> D{"Un diagnostic de la liste 1,<br/>avec son acte<br/>s'il est exigé ?"}
    D -- "Oui" --> O4["Supplément dû"]
    D -- "Non" --> N2["Pas de supplément"]
```

« Supplément dû » : **STF** en USIP, **SRC** en surveillance continue.

## 3.4 Quel code de ventilation ce jour-là ?

### Étape 1 : par sonde ou au masque ?

```mermaid
flowchart TD
    S(["Un jour civil d'assistance<br/>respiratoire"]) --> A{"Sonde d'intubation<br/>ou trachéotomie ?"}
    A -- "Oui" --> B["Voir l'étape 2"]
    A -- "Non" --> C{"Quel appareil ?"}
    C -- "Oxygène seul, saturation<br/>surveillée en continu" --> D["GLLD017<br/>pas un acte marqueur"]
    C -- "CPAP, sans aide<br/>inspiratoire" --> E["GLLD003"]
    C -- "VNI par séances, au moins<br/>2 heures sur 12" --> F["GLLD019"]
    C -- "VNI continue" --> G["GLLD012"]
```

### Étape 2 : par sonde ou trachéotomie

```mermaid
flowchart TD
    S(["Patient intubé<br/>ou trachéotomisé"]) --> A{"Est-il sous<br/>ventilation mécanique ?"}
    A -- "Non : sevrage sur<br/>trachéotomie" --> Z["GLLD013"]
    A -- "Oui" --> B{"PEP > 6 ou<br/>FiO₂ > 60 %, à un moment<br/>de la journée ?"}
    B -- "Non" --> C["GLLD015<br/>il en faut trois<br/>pour le REA"]
    B -- "Oui" --> D{"Décubitus ventral<br/>ce jour-là ?"}
    D -- "Oui" --> E["GLLD004"]
    D -- "Non" --> F["GLLD008"]
```

## 3.5 Insuffisance respiratoire : quel diagnostic ?

```mermaid
flowchart TD
    S(["Patient sous assistance<br/>respiratoire"]) --> A{"SDRA écrit<br/>par le médecin ?"}
    A -- "Oui" --> B["J80, sans J96.0-"]
    A -- "Non" --> C{"Suite immédiate<br/>d'une intervention ?"}
    C -- "Oui" --> D["J95.1 (thorax)<br/>ou J95.2 (autre)"]
    C -- "Non" --> E{"Insuffisance ou détresse<br/>respiratoire aiguë<br/>écrite ?"}
    E -- "Oui" --> F["J96.0-, si SaO₂ < 90 %,<br/>PaO₂ < 60 mmHg en air<br/>ambiant, ou ventilation<br/>artificielle"]
    E -- "Non" --> G["Pas de code d'insuffisance<br/>respiratoire : interroger<br/>le médecin"]
```

Un patient intubé **pour protéger ses voies aériennes** (coma) n'a pas forcément d'insuffisance respiratoire.

➡️ Suite : [Cas pratiques](04-cas-pratiques.md)
