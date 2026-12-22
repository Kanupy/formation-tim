# 3. Arbres de décision

Ces arbres résument le raisonnement du [chapitre codage](02-codage-pmsi.md). Ils sont à utiliser **dossier en main**. Les branches « règle de l'établissement » suivent la fiche de codage interne.

## 3.1 Choisir le code d'une insuffisance rénale

### Étape 1 : le contexte

```mermaid
flowchart TD
    START(["Le médecin conclut à une<br/>insuffisance rénale"]) --> CTX{"Contexte particulier ?"}
    CTX -- "Oui" --> P["Voir le tableau<br/>ci-dessous"]
    CTX -- "Non" --> AC{"Aiguë ou chronique ?"}
    AC -- "Aiguë" --> IRA["Voir l'étape 2"]
    AC -- "Chronique" --> MRC["N18.- selon le stade<br/>(voir 3.2)"]
    AC -- "Aiguë sur chronique" --> BOTH["Code de l'étape 2<br/>+ N18.- du stade de base"]
    AC -- "Non précisé, même après<br/>question au médecin" --> N19["N19"]
```

| Contexte particulier | Code |
|---|---|
| Après l'accouchement | **O90.4** |
| Cirrhose (syndrome hépatorénal) | **K76.7** |
| Syndrome hémolytique et urémique | **D59.3** |
| Médicament, produit de contraste | **N14.1** ou **N14.2** + code Y **+ N17.-** (type d'IRA) |
| Après un acte, inhabituelle (jugée par le clinicien) | Code précis (**R39.2**, **N17.-**) **+ N99.0** |

### Étape 2 : le mécanisme de l'insuffisance rénale aiguë

```mermaid
flowchart TD
    IRA(["Insuffisance rénale aiguë"]) --> Q{"Mécanisme ?"}
    Q -- "Fonctionnelle,<br/>prérénale" --> R392["R39.2"]
    Q -- "Obstructive" --> OBS["Étiologie de l'obstacle (DP)<br/>+ N13.- + N17.-"]
    Q -- "Incertain" --> N179["N17.9"]
    Q -- "Organique" --> O{"Atteinte ?"}
    O -- "Nécrose tubulaire" --> N170["N17.0"]
    O -- "Nécrose corticale<br/>ou médullaire" --> N171["N17.1 / N17.2"]
    O -- "Autre, précisée" --> N178["N17.8"]
```

> Une IRA « corrigée en 48 heures par la réhydratation » sans mécanisme écrit : **demander au médecin** avant de choisir N17.9.

## 3.2 Coder une maladie rénale chronique

```mermaid
flowchart TD
    M(["Maladie rénale chronique"]) --> S{"Stade écrit par<br/>le médecin ?"}
    S -- "Oui" --> ST{"Lequel ?"}
    ST -- "1" --> N181["N18.1"]
    ST -- "2" --> N182["N18.2"]
    ST -- "3, 3a, 3b" --> N183["N18.3"]
    ST -- "4" --> N184["N18.4"]
    ST -- "5, terminale,<br/>dialysée" --> N185["N18.5"]
    S -- "Non" --> D{"DFG stable au dossier ?"}
    D -- "Oui" --> Q["Stade déduit du DFG<br/>(règle de l'établissement)"]
    Q --> ST
    D -- "Non" --> N189["N18.9"]
    N181 & N182 & N183 & N184 & N185 & N189 --> C{"Cause écrite ?"}
    C -- "Hypertension" --> HTA["I12.0<br/>(I13.1 / I13.2- si cardiopathie)"]
    C -- "Diabète" --> DIAB["E10.2† / E11.20† / E11.28†<br/>+ N08.3*"]
    C -- "Autre" --> AUT["Code de la néphropathie"]
    C -- "Non" --> COMP
    HTA & DIAB & AUT --> COMP["Complications prises en charge :<br/>D63.8*, E87.50 / E87.58, E87.2,<br/>J81, N25.8..."]
    COMP --> DIA{"Dialyse chronique ?"}
    DIA -- "Hémodialyse" --> Z9920["Z99.2+0"]
    DIA -- "Dialyse péritonéale" --> Z9921["Z99.2+1"]
    DIA -- "Non" --> SANS["Pas de code Z99.2"]
```

## 3.3 Déterminer le DP

### Étape 1 : la dialyse ou sa préparation

```mermaid
flowchart TD
    S(["Prise en charge avec<br/>insuffisance rénale"]) --> SE{"Dialyse chronique ?"}
    SE -- "Oui (depuis le<br/>1er janvier 2027)" --> Z493["RSS de séquence hebdomadaire :<br/>DP Z49.3, DR N18.-<br/>(CMD 29)"]
    Z493 --> H{"Patient hospitalisé<br/>en même temps ?"}
    H -- "Oui, au moins 2 nuits,<br/>dialyse en centre" --> RE["Ajouter Z49.4<br/>+ un RSS pour le séjour<br/>(voir l'étape 2)"]
    H -- "Non" --> FIN["Un seul RSS<br/>pour la semaine"]
    SE -- "Non" --> FAV{"Création de fistule,<br/>pose de cathéter de dialyse ?"}
    FAV -- "Oui" --> Z490["DP Z49.0<br/>(et non Z45.2)"]
    FAV -- "Non" --> E2["Voir l'étape 2"]
```

### Étape 2 : le séjour

```mermaid
flowchart LR
    MOT{"L'insuffisance rénale est-elle<br/>le motif d'admission ?"}
    MOT -- "Non : elle survient<br/>pendant le séjour" --> DAS["DP = le motif d'admission<br/>DAS = N17.- ou R39.2"]
    MOT -- "Oui, aiguë" --> TYP{"Quel tableau ?"}
    TYP -- "Organique" --> DPN17["DP N17.-"]
    TYP -- "Fonctionnelle sur<br/>déshydratation" --> DPE86["DP E86, DAS R39.2<br/>(AGORA n° 168587)"]
    TYP -- "Sur MRC" --> DPIRC["DP N17.-, DAS N18.-<br/>(règle de l'établissement)"]
    MOT -- "Oui, chronique" --> CH{"Pourquoi ce séjour ?"}
    CH -- "Complication<br/>(hyperkaliémie, OAP)" --> DPCOMP["DP = la complication<br/>(règle D7), DAS N18.-"]
    CH -- "Bilan sans<br/>affection nouvelle" --> DPMRC["DP Z09.8, DR N18.-"]
    CH -- "Bilan prégreffe" --> PG["DP Z04.802"]
```

## 3.4 L'insuffisance rénale en DAS compte-t-elle comme CMA ?

```mermaid
flowchart TD
    Z(["Code rénal en DAS"]) --> Q1{"Quel code ?"}
    Q1 -- "N18.-, N19, I12.0,<br/>R39.2, Z99.2" --> N["Non CMA"]
    Q1 -- "N17.0, N17.1, N17.2" --> L1{"DP = néphropathie N00-N17,<br/>N19, N99.0, E87.5, K76.7,<br/>T86.1 ou dialyse Z49 ?"}
    Q1 -- "N17.8, N17.9" --> L2{"Même question<br/>(et N19-N23)"}
    L1 -- "Oui" --> X["Pas de CMA"]
    L1 -- "Non (ex. DP N18.-,<br/>E86, I50.-)" --> C4["CMA de niveau 4"]
    L2 -- "Oui" --> X
    L2 -- "Non" --> C3["CMA de niveau 3"]
```

Les listes complètes figurent dans l'annexe du manuel des GHM 2026 (volume 1 : listes n° 814 et 908). Dans tous les cas, **on code ce que le médecin a conclu et ce qui a été pris en charge** : la valorisation n'est qu'une conséquence.

➡️ Suite : [Cas pratiques](04-cas-pratiques.md)
