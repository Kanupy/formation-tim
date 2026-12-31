# 3. Arbres de décision

Ces arbres résument les parties 1 et 2. Ils donnent le **raisonnement général** ; les cas particuliers sont dans le guide méthodologique du RIM-P.

## 3.1 RPS, RAA ou rien ?

```mermaid
flowchart TD
    S(["Une activité<br/>de psychiatrie"]) --> X{"Expertise, action pour<br/>la communauté ou structure<br/>médicosociale ?"}
    X -- "Oui" --> X1["Hors recueil"]
    X -- "Non" --> A{"Le patient est-il pris<br/>en charge à temps complet,<br/>à temps partiel ou<br/>en accueil familial ?"}
    A -- "Oui" --> R["RPS"]
    A -- "Non" --> D{"Est-ce un acte de la grille<br/>EDGARX, réalisé et<br/>tracé au dossier ?"}
    D -- "Oui" --> RA["RAA"]
    D -- "Non" --> N["Pas de recueil"]
```

Un acte ambulatoire **en plus** d'une hospitalisation : voir 3.5.

## 3.2 Faut-il fermer le séjour ?

```mermaid
flowchart TD
    S(["Un évènement pendant<br/>le séjour"]) --> A{"Le patient quitte-t-il<br/>l'établissement ?"}
    A -- "Oui" --> B{"Pourquoi ?"}
    A -- "Non" --> C{"Change-t-il de forme<br/>de prise en charge ou<br/>part-il en MCO ou SMR ?"}
    B -- "Permission, ou absence<br/>de 12 h au plus" --> K1["Le séjour continue"]
    B -- "Transfert provisoire<br/>pour un acte" --> K2["Le séjour continue"]
    B -- "Sortie, sortie temporaire<br/>ou fugue" --> D{"Revient-il le<br/>même jour ?"}
    D -- "Oui" --> K3["Un seul séjour,<br/>en général"]
    D -- "Non" --> F1["Séjour clos.<br/>Retour = nouveau séjour"]
    C -- "Oui" --> F2["Séjour clos"]
    C -- "Non" --> K4["Le séjour continue :<br/>voir 3.3"]
```

## 3.3 Faut-il ouvrir une nouvelle séquence ?

```mermaid
flowchart TD
    S(["Le séjour continue"]) --> A{"Change-t-on de<br/>mois civil ?"}
    A -- "Oui" --> N["Nouvelle séquence"]
    A -- "Non" --> B{"D'unité médicale ou de<br/>forme d'activité ?"}
    B -- "Oui" --> N2["Nouvelle séquence"]
    B -- "Non" --> C{"De mode légal<br/>de soins ?"}
    C -- "Oui" --> N3["Nouvelle séquence"]
    C -- "Non" --> M["Même séquence"]
```

La nouvelle séquence commence **le jour même** où la précédente se termine.

## 3.4 Choisir le DP d'une séquence

```mermaid
flowchart TD
    S(["Fin de la séquence"]) --> A{"Qu'est-ce qui a mobilisé<br/>l'essentiel des soins ?"}
    A -- "Une maladie<br/>diagnostiquée" --> B{"Est-elle décrite<br/>avec précision ?"}
    A -- "Un symptôme sans<br/>diagnostic posé" --> R["Code R<br/>(ex. R44.0)"]
    A -- "Ni maladie,<br/>ni symptôme" --> Z["Code Z du motif<br/>de recours"]
    B -- "Oui" --> F["Code de la maladie,<br/>le plus souvent F,<br/>4 caractères au moins"]
    B -- "Non : F09, F69,<br/>F89 ou F99" --> Q["Revenir au dossier<br/>ou au médecin"]
```

Un symptôme **expliqué** par la maladie codée ne s'ajoute pas.

## 3.5 Hospitalisé et vu en ambulatoire : que recueillir ?

```mermaid
flowchart TD
    S(["Un acte ambulatoire pour<br/>un patient déjà en séjour"]) --> A{"Quelle forme<br/>d'activité ?"}
    A -- "Temps plein, soins<br/>post-aigus, crise" --> N["Séjour seul :<br/>pas de RAA"]
    A -- "Appartement ou accueil<br/>familial thérapeutiques" --> O["Séjour + RAA"]
    A -- "Hôpital de jour<br/>ou de nuit" --> B{"L'acte a-t-il lieu pendant<br/>le temps de la venue ?"}
    B -- "Oui" --> N2["Venue seule"]
    B -- "Non" --> O2["Venue + RAA"]
```

## 3.6 Quelle lettre EDGARX ?

### Étape 1 : le patient est-il présent ?

```mermaid
flowchart TD
    S(["Un acte réalisé<br/>et tracé"]) --> A{"Le patient est-il<br/>présent ou en ligne ?"}
    A -- "Oui" --> B{"Que fait-on ?"}
    A -- "Non" --> Z["Voir l'étape 2"]
    B -- "On parle, on évalue,<br/>on soigne" --> C{"Ses proches sont-ils<br/>présents ?"}
    B -- "Plusieurs patients<br/>ensemble, couple, famille" --> G["G<br/>(GP si parent-bébé en<br/>psychiatrie périnatale)"]
    B -- "On fait avec lui un acte<br/>de la vie quotidienne" --> AC["A"]
    C -- "Oui" --> EF["EF"]
    C -- "Non" --> E["E"]
```

### Étape 2 : le patient est absent

```mermaid
flowchart TD
    S(["Le patient est absent"]) --> A{"Que fait-on ?"}
    A -- "On reçoit ses proches" --> EA["EA, au nom<br/>du patient"]
    A -- "On agit à sa place<br/>auprès d'un tiers" --> D["D, lieu LNA"]
    A -- "On répond à la question<br/>d'un confrère" --> X["X, lieu LNA"]
    A -- "On se réunit pour lui" --> B{"Réunion planifiée sur<br/>ce seul patient ?"}
    A -- "Autre chose" --> N["Pas d'acte"]
    B -- "Oui" --> R["R, lieu LNA"]
    B -- "Non" --> N2["Pas d'acte"]
```

## 3.7 Coder une tentative de suicide

```mermaid
flowchart TD
    S(["Tentative de suicide<br/>au dossier"]) --> A{"Les lésions sont-elles prises<br/>en charge maintenant ?"}
    A -- "Oui" --> L["Lésion (T36-T50<br/>ou S00-T35)<br/>+ X60-X84"]
    A -- "Non : déjà traitées" --> B{"Date-t-elle de<br/>moins d'un mois ?"}
    B -- "Oui" --> R["Z91.50<br/>+ X60-X84"]
    B -- "Non" --> V["Z91.58<br/>+ X60-X84"]
```

Dans tous les cas, on ajoute le trouble mental, et le code X n'est **jamais** en DP.

## 3.8 Ce patient compte-t-il dans la file active financée ?

```mermaid
flowchart TD
    S(["Un patient pris en charge<br/>dans l'année"]) --> A{"Activité pénitentiaire,<br/>urgences ou psychiatrie de liaison ?"}
    A -- "Oui" --> N["Recueilli, mais<br/>pas de points"]
    A -- "Non" --> B{"Quelle forme de<br/>prise en charge ?"}
    B -- "Temps complet<br/>ou partiel" --> J["Points par journée<br/>ou par venue"]
    B -- "Ambulatoire" --> C{"Établissement<br/>ex-DAF ?"}
    C -- "Oui" --> P["Points selon le<br/>palier d'actes E, G, A"]
    C -- "Non" --> Z["Pas de points"]
```

Un même patient peut suivre plusieurs branches : ses points s'additionnent.

➡️ Suite : [Cas pratiques](04-cas-pratiques.md)
