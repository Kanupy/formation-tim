# 3. Arbres de décision

Ces arbres résument le raisonnement du [chapitre codage](02-codage-pmsi.md). Ils sont à utiliser **dossier en main**.

## 3.1 AVC aigu, séquelle ou antécédent ?

```mermaid
flowchart TD
    S(["Le dossier parle<br/>d'un AVC"]) --> N{"Nouvel AVC confirmé<br/>par l'imagerie ?"}
    N -- "Oui" --> A["AVC aigu : I60 à I63<br/>Voir 3.2"]
    N -- "Non" --> M{"Le patient a-t-il quitté<br/>le MCO depuis cet AVC ?<br/>domicile ou SMR"}
    M -- "Non : mutation<br/>ou transfert MCO" --> A2["Toujours aigu :<br/>même code I60 à I63"]
    M -- "Oui" --> Q{"Reste-t-il une séquelle,<br/>d'après le médecin ?"}
    Q -- "Oui" --> SEQ["Coder la séquelle<br/>+ I69.-<br/>Voir 3.5 pour le DP"]
    Q -- "Non" --> ATCD["Z86.70<br/>antécédent d'AVC"]
    Q -- "Le dossier<br/>ne le dit pas" --> I["Interroger<br/>le médecin"]
```

## 3.2 Choisir la catégorie

### Étape 1 : l'imagerie

```mermaid
flowchart LR
    I{"Que montre<br/>l'imagerie ?"}
    I -- "Une lésion<br/>ischémique récente" --> I63["I63.-<br/>Voir 3.3"]
    I -- "Du sang dans<br/>le cerveau" --> I61["I61.-, selon<br/>la localisation"]
    I -- "Du sang autour<br/>du cerveau" --> T["Voir l'étape 2 :<br/>traumatisme ?"]
    I -- "Rien de récent" --> D["Voir l'étape 3 :<br/>est-ce un AIT ?"]
    I -- "Pas d'imagerie" --> I64["I64, en dernier recours"]
```

### Étape 2 : du sang autour du cerveau

```mermaid
flowchart LR
    T{"Un traumatisme<br/>en est-il la cause ?"}
    T -- "Oui" --> S06["S06.-"]
    T -- "Non" --> I60["I60.- sous-arachnoïdienne<br/>I62.0 sous-durale<br/>I62.1 extradurale"]
```

### Étape 3 : rien de récent à l'imagerie

```mermaid
flowchart LR
    D{"Le médecin conclut-il<br/>à un AIT, même probable ?"}
    D -- "Oui" --> G45["G45.-, selon<br/>le territoire"]
    D -- "Non" --> AUT["Coder le diagnostic retenu<br/>ou le symptôme"]
```

> ⚠️ Un déficit **persistant** sans lésion visible n'est pas un AIT : demander au médecin s'il retient un infarctus.

## 3.3 Le quatrième caractère de I63

### Étape 1 : artère ou veine ?

```mermaid
flowchart TD
    S(["Infarctus cérébral"]) --> V{"Quel vaisseau<br/>est bouché ?"}
    V -- "Une veine" --> V1["I63.6"]
    V -- "Carotide, vertébrale<br/>ou tronc basilaire" --> P["Artère précérébrale :<br/>voir l'étape 2"]
    V -- "Sylvienne, antérieure,<br/>postérieure, cérébelleuse" --> C["Artère cérébrale :<br/>voir l'étape 3"]
    V -- "Non précisé" --> Q["Relire l'angio-IRM ou<br/>l'angioscanner, demander ;<br/>à défaut I63.9"]
```

### Étape 2 : artère précérébrale

```mermaid
flowchart LR
    P{"Quel mécanisme ?"}
    P -- "Thrombose" --> P0["I63.0"]
    P -- "Embolie" --> P1["I63.1"]
    P -- "Non précisé" --> P2["I63.2"]
```

### Étape 3 : artère cérébrale

```mermaid
flowchart LR
    C{"Quel mécanisme ?"}
    C -- "Thrombose" --> C3["I63.3"]
    C -- "Embolie" --> C4["I63.4"]
    C -- "Non précisé" --> C5["I63.5"]
```

## 3.4 Coder le déficit moteur

```mermaid
flowchart TD
    S(["Paralysie, complète<br/>ou incomplète"]) --> M{"Quelle partie<br/>du corps ?"}
    M -- "Visage seul" --> F["G83.6"]
    M -- "Visage et bras" --> FB["G83.6 + G83.2"]
    M -- "Bras seul" --> B["G83.2"]
    M -- "Jambe seule" --> J["G83.1"]
    M -- "Bras et jambe" --> H{"Combien de temps<br/>a duré le déficit ?"}
    H -- "Plus de 24 heures" --> H0["G81.00"]
    H -- "Moins de 24 heures" --> H1["G81.01"]
    H -- "Non retrouvé" --> H8["G81.08"]
```

## 3.5 Choisir le DP après la phase aiguë

### Étape 1 : le motif du séjour

```mermaid
flowchart LR
    M{"Pourquoi le patient<br/>revient-il en MCO ?"}
    M -- "Nouvel AVC" --> R["DP = I60 à I63<br/>DAS = séquelles + I69.-"]
    M -- "Complication : épilepsie,<br/>dépression, marche" --> C["DP = la complication<br/>DAS = I69.-"]
    M -- "Soins palliatifs" --> P["DP = Z51.5<br/>DR = I69.-"]
    M -- "Répit" --> RE["DP = Z74.2 ou Z75.5<br/>DAS = I69.-"]
    M -- "Bilan de suivi,<br/>rien de nouveau" --> B["Voir l'étape 2 :<br/>le bilan de suivi"]
    M -- "Autre maladie" --> AU["DP = cette maladie<br/>DAS = séquelle + I69.-<br/>si prises en charge"]
```

### Étape 2 : le bilan de suivi

```mermaid
flowchart LR
    B{"Reste-t-il<br/>une séquelle ?"}
    B -- "Oui" --> B1["DP = Z09.-<br/>DR = I69.-<br/>DAS = les déficits"]
    B -- "Non" --> B2["DP = Z86.70<br/>pas de DR"]
```

## 3.6 Transfert pour thrombectomie

```mermaid
flowchart TD
    S(["Hôpital A envoie le patient<br/>au centre B"]) --> N{"Combien de temps<br/>reste-t-il en B ?"}
    N -- "Une nuit au plus" --> R{"Revient-il<br/>en A ?"}
    N -- "Plus d'une nuit" --> D["Transfert définitif :<br/>deux séjours,<br/>I63.- en DP dans chacun"]
    R -- "Oui" --> P["Prestation interétablissement :<br/>A code EAJF341 + Z75.80"]
    R -- "Non" --> D
```

➡️ Suite : [Cas pratiques](04-cas-pratiques.md)
