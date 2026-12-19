# 3. Arbres de décision

Ces arbres résument le raisonnement du [chapitre codage](02-codage-pmsi.md). Ils sont à utiliser **dossier en main**.

## 3.1 Choisir la catégorie de code

```mermaid
flowchart TD
    START(["Le dossier mentionne une<br/>insuffisance cardiaque"]) --> Q0{"Contexte particulier ?"}
    Q0 -- "Nouveau-né" --> P29["P29.0"]
    Q0 -- "Grossesse, accouchement,<br/>post-partum" --> OBS["Chapitre XV<br/>(O75.4, O99.4...)"]
    Q0 -- "Après chirurgie cardiaque<br/>ou due à une prothèse" --> I971["I97.1"]
    Q0 -- "Non" --> Q1{"Le médecin établit-il<br/>que l'IC est DUE à l'HTA ?"}
    Q1 -- "Oui" --> Q2{"Maladie rénale<br/>hypertensive associée ?"}
    Q2 -- "Non" --> I110["I11.0-"]
    Q2 -- "Oui, sans insuffisance rénale" --> I130["I13.0-"]
    Q2 -- "Oui, avec insuffisance rénale" --> I132["I13.2- (+ N18.-)"]
    Q1 -- "Non ou non précisé" --> Q3{"IC droite isolée<br/>d'origine pulmonaire ?"}
    Q3 -- "Oui" --> CP["I27.- / I26.0<br/>(cœur pulmonaire)"]
    Q3 -- "Non" --> I50["Catégorie I50<br/>voir arbre 3.2"]
```

## 3.2 Choisir le code I50 et son extension FEVG

```mermaid
flowchart TD
    A(["Catégorie I50"]) --> B{"Quels signes ?"}
    B -- "Gauches seuls :<br/>dyspnée, orthopnée,<br/>crépitants, OAP" --> I501["I50.1-"]
    B -- "Gauches + droits :<br/>dyspnée + œdèmes MI,<br/>turgescence jugulaire" --> I500["I50.0-"]
    B -- "Droits secondaires<br/>à une IC gauche" --> I500
    B -- "Rien de précisé,<br/>même après relecture<br/>et question au médecin" --> I509["I50.9<br/>(pas d'extension)"]
    I501 --> F{"FEVG chiffrée<br/>disponible ?<br/>(si plusieurs : la plus basse)"}
    I500 --> F
    F -- "Non" --> X9["5e caractère = 9"]
    F -- "Oui" --> V{"Valeur"}
    V -- "≥ 50 %" --> X0["5e caractère = 0"]
    V -- "40 à 49 %" --> X1["5e caractère = 1"]
    V -- "< 40 %" --> X2["5e caractère = 2"]
```

> Même logique d'extension pour **I11.0-, I13.0- et I13.2-**.

## 3.3 Déterminer le DP d'un séjour avec IC

```mermaid
flowchart TD
    S(["Séjour avec insuffisance cardiaque"]) --> A{"Motif d'admission ?"}
    A -- "Décompensation, OAP,<br/>poussée congestive" --> B{"Une affection aiguë<br/>a-t-elle provoqué l'IC ?"}
    B -- "Non, ou facteur mineur<br/>(écart de régime, observance)" --> DP_IC["DP = I50.- / I11.0- / I13.-<br/>DAS = facteur déclenchant, étiologie"]
    B -- "Oui : infarctus" --> DP_IDM["DP = I21.-<br/>DAS = I50.-"]
    B -- "Oui : FA rapide, pneumopathie,<br/>embolie pulmonaire..." --> C{"Quelle affection a mobilisé<br/>l'essentiel des soins ?"}
    C -- "L'IC<br/>(diurétiques IV, O2, VNI)" --> DP_IC
    C -- "L'affection aiguë" --> DP_AUTRE["DP = l'affection aiguë<br/>DAS = I50.-"]
    A -- "Bilan ou traitement programmé<br/>(ETT, coronarographie, DAI...)" --> PROG["Appliquer la situation clinique<br/>de bilan / traitement<br/>du guide méthodologique"]
    A -- "Autre motif<br/>(fracture, chirurgie...)" --> AUT["DP = motif d'admission<br/>DAS = I50.- si pris en charge"]
```

## 3.4 Coder ou ne pas coder un DAS

```mermaid
flowchart TD
    D(["Affection ou anomalie<br/>retrouvée dans le dossier"]) --> Q1{"A-t-elle fait l'objet d'une<br/>prise en charge pendant le séjour ?<br/>(diagnostic, traitement,<br/>surveillance spécifique)"}
    Q1 -- "Oui" --> OUI["Coder en DAS"]
    Q1 -- "Non" --> Q2{"Est-ce un statut ou un antécédent<br/>utile (Z95.-, Z92.1...) ?"}
    Q2 -- "Oui" --> Z["Coder le code Z<br/>selon les consignes"]
    Q2 -- "Non" --> NON["Ne pas coder"]
```

Exemples : une **hyponatrémie** à 132 mmol/L simplement notée → **non codée** ; la même avec restriction hydrique et ionogrammes répétés → **E87.18 codée** (E87.10 si natrémie < 120 mmol/L).

➡️ Suite : [Cas pratiques](04-cas-pratiques.md)
