# 3. Arbres de décision

Ces arbres résument les deux parties précédentes. Ils donnent le **raisonnement général** ; les cas particuliers sont dans le guide méthodologique et dans les autres modules.

## 3.1 Faut-il produire un RUM ?

```mermaid
flowchart TD
    S(["Venue d'un patient<br/>en MCO"]) --> A{"Le patient est-il admis<br/>dans une unité<br/>d'hospitalisation ?"}
    A -- "Oui" --> N{"Passe-t-il au moins<br/>une nuit ?"}
    A -- "Non, mais séance<br/>ou nouveau-né" --> R2["Un RUM quand même :<br/>règles propres du guide"]
    A -- "Non" --> E["Pas de RUM :<br/>soins externes ou urgences"]
    N -- "Oui" --> R["Un RUM par<br/>unité traversée"]
    N -- "Non" --> G["Voir 3.4 :<br/>prise en charge<br/>sans nuitée"]
```

## 3.2 Choisir le DP d'un RUM

```mermaid
flowchart TD
    S(["Fin du séjour<br/>dans l'unité"]) --> A{"Le problème existait-il<br/>à l'admission dans l'unité ?"}
    A -- "Non" --> A1["Jamais DP :<br/>voir 3.3 pour le DAS"]
    A -- "Oui" --> B{"A-t-il motivé<br/>l'admission ?"}
    B -- "Non" --> B1["Pas DP :<br/>voir 3.3 pour le DAS"]
    B -- "Oui" --> C{"Pourquoi le patient<br/>est-il venu ?"}
    C -- "Pour un diagnostic" --> D{"Une cause est-elle<br/>trouvée ?"}
    C -- "Pour un traitement<br/>répétitif (séance)" --> Z["DP = code Z<br/>DR = la maladie traitée"]
    C -- "Pour un traitement<br/>unique" --> T["DP = la maladie traitée,<br/>en général"]
    C -- "Pour surveiller une<br/>maladie déjà connue" --> V["DP = code Z si rien<br/>de nouveau, sinon<br/>l'affection découverte"]
    D -- "Oui" --> D1["DP = la maladie<br/>diagnostiquée"]
    D -- "Non" --> D2["DP = le symptôme"]
```

Source : guide méthodologique, chapitre VI « Guide des situations cliniques ». Ce chapitre prévoit des exceptions : le lire en entier au moins une fois.

## 3.3 Faut-il coder ce diagnostic en DAS ?

```mermaid
flowchart TD
    S(["Un autre problème de santé<br/>que le DP"]) --> A{"Est-il écrit dans le dossier<br/>par un médecin ?"}
    A -- "Non, mais un résultat<br/>ou un traitement<br/>le suggère" --> Q["Interroger<br/>le médecin"]
    A -- "Non" --> N0["Ne pas coder"]
    A -- "Oui" --> B{"Est-il présent<br/>pendant le séjour ?"}
    B -- "Non : guéri" --> N1["Pas de DAS.<br/>Au besoin, code Z<br/>d'antécédent"]
    B -- "Non : écarté" --> N2["Ne pas coder"]
    B -- "Oui" --> C{"A-t-il été exploré,<br/>surveillé ou traité ?"}
    C -- "Oui" --> D1["DAS"]
    C -- "Non" --> D{"A-t-il alourdi la prise<br/>en charge d'une<br/>autre affection ?"}
    D -- "Oui" --> D2["DAS"]
    D -- "Non" --> N3["Ne pas coder"]
```

## 3.4 Prise en charge sans nuitée : GHS ou soins externes ?

```mermaid
flowchart TD
    S(["Venue programmée<br/>sans nuitée"]) --> A{"Acte classant, ou anesthésie<br/>générale ou locorégionale ?"}
    A -- "Oui" --> P["GHS plein"]
    A -- "Non" --> C{"Surveillance particulière<br/>ou contexte patient ?"}
    C -- "Oui" --> P2["GHS plein"]
    C -- "Non" --> D{"Combien d'interventions<br/>coordonnées et tracées ?"}
    D -- "4 ou plus" --> P3["GHS plein"]
    D -- "3" --> I["GHS intermédiaire"]
    D -- "1 ou 2" --> E["Soins externes,<br/>pas de GHS"]
```

Source : instruction du 10 septembre 2020 relative à la gradation des prises en charge ambulatoires. Les séances, les décès, les transferts et les sorties contre avis médical suivent d'autres règles.

## 3.5 Cette CMA a-t-elle un effet ?

```mermaid
flowchart TD
    S(["Un diagnostic associé"]) --> A{"Est-il dans la liste<br/>des CMA ?"}
    A -- "Non" --> N1["Pas d'effet"]
    A -- "Oui" --> B{"Est-il exclu par le DP,<br/>le DR ou la racine ?"}
    B -- "Oui" --> N2["Pas d'effet"]
    B -- "Non" --> C{"Durée du séjour ?"}
    C -- "Moins de 3 nuits" --> N3["Pas d'effet"]
    C -- "3 nuits" --> L2["Niveau 2 au plus"]
    C -- "4 nuits" --> L3["Niveau 3 au plus"]
    C -- "5 nuits ou plus" --> L4["Niveau de la CMA"]
```

Avec plusieurs CMA, **la plus élevée** l'emporte. Dans tous les cas, le diagnostic **reste codé** s'il est pris en charge.

## 3.6 Valoriser un séjour, étape par étape

```mermaid
flowchart TD
    A(["GHM du séjour"]) --> B["1. Lire le tarif du GHS<br/>et ses deux bornes"]
    B --> C["2. Durée au-delà de la<br/>borne haute : ajouter EXH"]
    C --> D["3. Durée sous la borne<br/>basse : retirer EXB,<br/>sauf décès"]
    D --> E["4. Ajouter les suppléments<br/>journaliers justifiés"]
    E --> F["5. Ajouter les produits<br/>de la liste en sus"]
    F --> G["6. Appliquer<br/>les coefficients"]
```

➡️ Suite : [Cas pratiques](04-cas-pratiques.md)
