# 3. Arbres de décision

Ces arbres résument le raisonnement du [chapitre codage](02-codage-pmsi.md). Ils sont à utiliser **dossier en main**.

## 3.1 Choisir le code d'une anémie

```mermaid
flowchart LR
    START(["Le médecin écrit<br/>« anémie »"]) --> G{"Contexte<br/>particulier ?"}
    G -- "Grossesse, accouchement,<br/>suites de couches" --> O99["O99.0<br/>+ code D50-D64"]
    G -- "Nouveau-né" --> P61["P61.-"]
    G -- "Myélodysplasie,<br/>anémie réfractaire" --> D46["D46.-"]
    G -- "Non" --> C{"Cause écrite ?"}
    C -- "Non" --> Q{"Le médecin<br/>peut-il préciser ?"}
    Q -- "Oui" --> C
    Q -- "Non" --> D649["D64.9<br/>(non CMA)"]
    C -- "Carence" --> CAR{"En quoi ?"}
    CAR -- "Fer, saignement chronique" --> D500["D50.0"]
    CAR -- "Fer, autre ou non précisé" --> D509["D50.8 / D50.9"]
    CAR -- "Vitamine B12" --> D51["D51.-<br/>(Biermer : D51.0)"]
    CAR -- "Folates" --> D52["D52.-"]
    C -- "Hémorragie aiguë" --> H{"Après une<br/>intervention ?"}
    H -- "Non" --> D62["D62"]
    H -- "Oui" --> A32["Voir l'arbre 3.2"]
    C -- "Maladie chronique,<br/>cancer" --> D63["D63.8* ou D63.0*<br/>+ la maladie (code dague)"]
    C -- "Chimiothérapie" --> CH["D64.8, D59.2 ou D60.-<br/>+ Y43.3<br/>(D61.1 si 3 lignées)"]
    C -- "Hémolyse" --> HE{"Héréditaire ?"}
    HE -- "Oui" --> D55["D55 à D58<br/>(drépanocytose : D57.-)"]
    HE -- "Non" --> D59["D59.-"]
    C -- "Aplasie" --> AP{"Trois lignées ?"}
    AP -- "Oui" --> D61["D61.-"]
    AP -- "Globules rouges seuls" --> D60["D60.-"]
```

## 3.2 D62 après une intervention

```mermaid
flowchart TD
    S(["Anémie après<br/>une intervention"]) --> A{"Patient anémié<br/>avant l'opération ?"}
    A -- "Oui" --> PRE["Coder l'anémie préexistante<br/>selon sa cause, si DAS"]
    PRE --> C
    A -- "Non" --> B{"Hémoglobine postopératoire<br/>inférieure à 13 (homme),<br/>12 (femme),<br/>11 (femme enceinte) ?"}
    B -- "Non" --> N1["Pas de D62"]
    B -- "Oui" --> C{"Hémorragie inhabituelle ?<br/>lésion, plaie vasculaire,<br/>transfusion au-delà<br/>du volume prévisible"}
    C -- "Non : pertes prévues<br/>et compensées" --> N2["Pas de D62,<br/>même si transfusion"]
    C -- "Pas écrit" --> Q["Interroger le chirurgien<br/>ou l'anesthésiste"]
    C -- "Oui" --> Y["D62 en DAS<br/>+ la complication en cause"]
```

> ⚠️ Pour un patient **déjà anémié**, le guide ne prévoit pas expressément D62 (« chez un adulte jusqu'alors non anémié »). Si une hémorragie inhabituelle aggrave nettement l'anémie, demander au médecin de l'écrire avant d'ajouter D62.

## 3.3 Déterminer le DP

```mermaid
flowchart TD
    S(["Séjour avec anémie"]) --> A{"Motif d'admission ?"}
    A -- "Venue pour transfusion,<br/>diagnostic déjà connu" --> T["DP = Z51.30<br/>DR = la maladie traitée"]
    A -- "Venue pour fer IV" --> F["DP = Z51.2<br/>D50.- en DR ou DAS"]
    A -- "Bilan d'une anémie" --> B{"Cause trouvée ?"}
    B -- "Oui" --> C{"L'anémie est-elle<br/>elle-même la maladie ?<br/>(Biermer, hémolyse...)"}
    C -- "Oui" --> D1["DP = le code<br/>de cette anémie"]
    C -- "Non" --> D2["DP = la cause (règle D1)<br/>DAS = l'anémie"]
    B -- "Non" --> D3["DP = l'anémie,<br/>code le plus précis"]
    A -- "Complication aiguë<br/>d'une maladie connue" --> E["DP = la complication<br/>(règle D7)"]
    A -- "Autre chose" --> G["DP = ce motif<br/>DAS = l'anémie<br/>si prise en charge"]
```

## 3.4 L'anémie en DAS compte-t-elle comme CMA ?

```mermaid
flowchart TD
    Z(["Anémie en DAS"]) --> Q1{"D64.9, D55 à D58,<br/>O99.0 ou E61.1 ?"}
    Q1 -- "Oui" --> N["Non CMA"]
    Q1 -- "Non" --> Q2{"DP ou DR dans la liste<br/>d'exclusion du code ?"}
    Q2 -- "Oui : autre anémie ;<br/>pour D62, hémorragie digestive,<br/>M16, M17, S72, R57" --> X["Pas d'effet CMA"]
    Q2 -- "Non" --> Q3{"Durée de séjour<br/>suffisante ?"}
    Q3 -- "Moins de 3 jours" --> X
    Q3 -- "3 jours ou plus" --> OK["Effet CMA, niveau 2<br/>le plus souvent"]
```

Dans tous les cas, **on code ce que le médecin a conclu et ce qui a été pris en charge** : la valorisation n'est qu'une conséquence.

➡️ Suite : [Cas pratiques](04-cas-pratiques.md)
