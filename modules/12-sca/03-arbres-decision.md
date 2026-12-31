# 3. Arbres de décision

Ces arbres résument le raisonnement du [chapitre codage](02-codage-pmsi.md). Ils sont à utiliser **dossier en main**.

## 3.1 Quel code pour ce syndrome coronarien ?

### Étape 1 : infarctus ou non ?

```mermaid
flowchart LR
    S(["Douleur thoracique<br/>ou suspicion de SCA"]) --> A{"Que conclut<br/>le médecin ?"}
    A -- "Infarctus" --> T["Voir l'étape 2 :<br/>quel infarctus ?"]
    A -- "SCA ou angor instable,<br/>troponine normale" --> I200["I20.0"]
    A -- "SCA, troponine élevée,<br/>infarctus non écrit" --> Q["Interroger le médecin :<br/>est-ce un infarctus ?"]
    A -- "Angor stable" --> I208["I20.8"]
    A -- "Angor spastique" --> I201["I20.1"]
    A -- "Tako-tsubo" --> I428["I42.8"]
    A -- "Autre cause trouvée" --> C["Coder cette cause"]
    A -- "Aucune cause" --> R["R07.4<br/>et non Z03.4"]
```

### Étape 2 : quel infarctus ?

```mermaid
flowchart TD
    D{"L'infarctus date-t-il<br/>de plus de 28 jours ?"}
    D -- "Oui" --> I252["I25.2"]
    D -- "Non" --> R{"Un autre infarctus dans<br/>les 28 jours précédents,<br/>hors thrombose de stent ?"}
    R -- "Oui" --> I22["I22.-<br/>selon la paroi"]
    R -- "Non" --> M{"Le médecin conclut-il<br/>à un MINOCA ?"}
    M -- "Oui" --> I219M["I21.9-"]
    M -- "Non" --> ST{"Sus-décalage de ST ?"}
    ST -- "Non, ou ECG<br/>non interprétable" --> I214["I21.4-"]
    ST -- "Information absente" --> I219["I21.9-<br/>après avoir cherché l'ECG"]
    ST -- "Oui" --> P{"Quelle paroi ?"}
    P -- "Antérieure" --> P0["I21.0-"]
    P -- "Inférieure" --> P1["I21.1-"]
    P -- "Latérale, postérieure,<br/>septale" --> P2["I21.2-"]
    P -- "Non précisée" --> P3["I21.3-"]
```

I21 et I22 ne sont **jamais complets** à ce stade : voir 3.2 pour la fin du code.

## 3.2 Choisir les 5e et 6e caractères

```mermaid
flowchart TD
    S(["Code I21 ou I22<br/>choisi"]) --> A{"L'unité assure-t-elle<br/>la première prise en charge<br/>cardiologique de l'infarctus ?"}
    A -- "Non : suite d'USIC,<br/>erreur d'orientation" --> H["8<br/>ex. I21.08"]
    A -- "Oui" --> B{"Débutée dans les 24 heures<br/>après les premiers<br/>symptômes ?"}
    B -- "Oui" --> Z2["00<br/>ex. I21.000"]
    B -- "Non" --> Z1["0<br/>ex. I21.00"]
```

## 3.3 Choisir le DP

```mermaid
flowchart TD
    S(["RUM avec SCA"]) --> M{"Le SCA a-t-il motivé<br/>l'admission dans l'unité ?"}
    M -- "Non : survenu<br/>pendant le séjour, ou<br/>dû à une autre maladie" --> N["DP = motif d'admission<br/>DAS = I21.- ou I20.0"]
    M -- "Oui" --> C{"Choc cardiogénique,<br/>motif d'admission en<br/>soins critiques ?"}
    C -- "Oui" --> R["DP = R57.0<br/>DAS = I21.-<br/>(règle de l'établissement)"]
    C -- "Non" --> I{"Infarctus ?"}
    I -- "Oui" --> I1["DP = I21.- ou I22.-<br/>DAS = complications, I25.1"]
    I -- "Non : angor instable" --> I2["DP = I20.0<br/>DAS = I25.1 si lésions"]
```

## 3.4 Choisir l'acte de coronarographie ou d'angioplastie

```mermaid
flowchart TD
    S(["Compte rendu de<br/>cathétérisme"]) --> D{"Une coronaire<br/>a-t-elle été dilatée ?"}
    D -- "Non" --> V{"Ventriculographie<br/>gauche ?"}
    V -- "Non" --> V0["DDQH009"]
    V -- "Oui" --> V1["DDQH012"]
    D -- "Oui" --> T{"Stent posé ?"}
    T -- "Non" --> T0["DDAF010 avec<br/>coronarographie,<br/>DDAF001 sans"]
    T -- "Oui" --> N{"Combien de vaisseaux<br/>dilatés ?"}
    N -- "1" --> N1["DDAF008 avec<br/>coronarographie,<br/>DDAF006 sans"]
    N -- "2" --> N2["DDAF007 avec<br/>coronarographie,<br/>DDAF004 sans"]
    N -- "3 ou plus" --> N3["DDAF009 avec<br/>coronarographie,<br/>DDAF003 sans"]
```

Patient **ponté** : d'autres codes de coronarographie existent (voir [2.7](02-codage-pmsi.md#27-les-actes)).

## 3.5 Prévoir la racine de GHM

Adulte, DP de la CMD 05, sans chirurgie ni acte de rythmologie.

```mermaid
flowchart TD
    S(["Séjour de la CMD 05"]) --> A{"Stent posé ?"}
    A -- "Oui" --> B{"Infarctus « initial »<br/>en DP ou en DAS ?"}
    B -- "Oui" --> K05["05K05"]
    B -- "Non" --> K06["05K06"]
    A -- "Non" --> C{"Infarctus « initial »<br/>en DP ou en DAS ?"}
    C -- "Oui" --> D{"Décès en moins<br/>de 2 jours ?"}
    D -- "Oui" --> M21["05M21E"]
    D -- "Non" --> M04["05M04"]
    C -- "Non" --> E{"Acte coronaire ?"}
    E -- "Dilatation au ballon" --> K24["05K24"]
    E -- "Coronarographie seule" --> K10["05K10"]
    E -- "Non" --> F{"Quel DP ?"}
    F -- "I20.-" --> M06["05M06"]
    F -- "I25.1, I24.0 ou I21.-8" --> M16["05M16"]
    F -- "R07.2 à R07.4" --> M13["05M13"]
```

➡️ Suite : [Cas pratiques](04-cas-pratiques.md)
