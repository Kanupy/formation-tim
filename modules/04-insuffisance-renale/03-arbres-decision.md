# 3. Arbres de décision

Ces arbres résument le raisonnement du [chapitre codage](02-codage-pmsi.md). Ils sont à utiliser **dossier en main**. Les branches « règle de l'établissement » suivent la fiche de codage interne ; celles marquées ⚠️ restent à trancher.

## 3.1 Choisir le code d'une insuffisance rénale

```mermaid
flowchart TD
    START(["Le médecin conclut à une<br/>insuffisance rénale"]) --> CTX{"Contexte particulier ?"}
    CTX -- "Après l'accouchement" --> O904["O90.4"]
    CTX -- "Cirrhose<br/>(syndrome hépatorénal)" --> K767["K76.7"]
    CTX -- "Syndrome hémolytique<br/>et urémique" --> D593["D59.3"]
    CTX -- "Médicament,<br/>produit de contraste" --> N14["N14.1 / N14.2 + code Y<br/>+ N17.- (type d'IRA)"]
    CTX -- "Après un acte, inhabituelle<br/>(jugée par le clinicien)" --> N990["Code précis (R39.2, N17.-)<br/>+ N99.0"]
    CTX -- "Aucun" --> AC{"Aiguë ou chronique ?"}
    AC -- "Aiguë" --> IRA
    AC -- "Chronique" --> MRC["N18.- selon le stade<br/>(voir 3.2)"]
    AC -- "Aiguë sur chronique" --> BOTH["IRA (ci-dessous)<br/>+ N18.- du stade de base"]
    BOTH --> IRA
    AC -- "Non précisé" --> ASK{"Le médecin peut-il<br/>préciser ?"}
    ASK -- "Oui" --> AC
    ASK -- "Non" --> N19["N19"]
    IRA{"Mécanisme de l'IRA ?"} -- "Fonctionnelle,<br/>prérénale" --> R392["R39.2<br/>(guide méthodologique)"]
    IRA -- "Nécrose tubulaire" --> N170["N17.0"]
    IRA -- "Nécrose corticale<br/>ou médullaire" --> N171["N17.1 / N17.2"]
    IRA -- "Autre atteinte<br/>organique précisée" --> N178["N17.8"]
    IRA -- "Obstructive" --> OBS["Étiologie de l'obstacle (DP)<br/>+ N13.- + N17.- selon l'atteinte"]
    IRA -- "Incertain" --> N179["N17.9"]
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
    HTA & DIAB & AUT --> COMP["Complications prises en charge :<br/>D63.8*, E87.50 / E87.58, E87.2,<br/>J81, N25.8..."]
    COMP --> DIA{"Dialyse chronique ?"}
    DIA -- "Hémodialyse" --> Z9920["Z99.2+0"]
    DIA -- "Dialyse péritonéale" --> Z9921["Z99.2+1"]
```

## 3.3 Déterminer le DP

```mermaid
flowchart TD
    S(["Séjour avec insuffisance rénale"]) --> SE{"Séance de dialyse ?"}
    SE -- "Hémodialyse" --> Z491["DP Z49.1, DR N18.5<br/>(28Z04Z)"]
    SE -- "Entraînement à la<br/>dialyse péritonéale" --> Z4920["DP Z49.20 / Z49.21"]
    SE -- "Non" --> FAV{"Création de fistule,<br/>pose de cathéter de dialyse ?"}
    FAV -- "Oui" --> Z490["DP Z49.0<br/>(et non Z45.2)"]
    FAV -- "Non" --> MOT{"L'insuffisance rénale est-elle<br/>le motif d'admission ?"}
    MOT -- "Non : elle survient<br/>pendant le séjour" --> DAS["DP = le motif d'admission<br/>DAS = N17.- ou R39.2"]
    MOT -- "Oui" --> TYP{"Quel tableau ?"}
    TYP -- "IRA organique" --> DPN17["DP N17.-"]
    TYP -- "IRA fonctionnelle<br/>sur déshydratation" --> DPE86["DP E86, DAS R39.2<br/>(AGORA n° 168587)"]
    TYP -- "IRA sur MRC" --> DPIRC["DP N17.-, DAS N18.-<br/>(règle de l'établissement)"]
    TYP -- "Complication d'une MRC<br/>(hyperkaliémie, OAP)" --> DPCOMP["DP = la complication<br/>(règle D7), DAS N18.-"]
    TYP -- "Bilan d'une MRC<br/>connue et traitée" --> DPMRC["Bilan sans affection nouvelle :<br/>DP Z09.8, DR N18.-<br/>Bilan prégreffe : DP Z04.802"]
```

## 3.4 L'insuffisance rénale en DAS compte-t-elle comme CMA ?

```mermaid
flowchart TD
    Z(["Code rénal en DAS"]) --> Q1{"Quel code ?"}
    Q1 -- "N18.-, N19, I12.0,<br/>R39.2, Z99.2" --> N["Non CMA"]
    Q1 -- "N17.0, N17.1, N17.2" --> L1{"DP = néphropathie N00-N17,<br/>N19, N99.0, E87.5, K76.7,<br/>T86.1 ou séance Z49 ?"}
    Q1 -- "N17.8, N17.9" --> L2{"Même question<br/>(et N19-N23)"}
    L1 -- "Oui" --> X["Pas de CMA"]
    L1 -- "Non (ex. DP N18.-,<br/>E86, I50.-)" --> C4["CMA de niveau 4"]
    L2 -- "Oui" --> X
    L2 -- "Non" --> C3["CMA de niveau 3"]
```

Les listes complètes figurent dans l'annexe du manuel des GHM 2026 (volume 1 : listes n° 814 et 908). Dans tous les cas, **on code ce que le médecin a conclu et ce qui a été pris en charge** : la valorisation n'est qu'une conséquence.

➡️ Suite : [Cas pratiques](04-cas-pratiques.md)
