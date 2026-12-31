# 3. Arbres de décision

Ces arbres résument le raisonnement du [chapitre codage](02-codage-pmsi.md). Ils sont à utiliser **dossier en main**.

## 3.1 Quel DP pour ce séjour ?

### Étape 1 : le cancer est-il déjà connu ?

```mermaid
flowchart TD
    S(["Séjour lié à un cancer"]) --> C{"Le cancer était-il connu<br/>avant ce séjour ?"}
    C -- "Non" --> D{"Est-il découvert<br/>pendant ce séjour ?"}
    D -- "Oui" --> D1["DP = la tumeur<br/>métastases en DAS"]
    D -- "Non" --> D2["DP = le symptôme<br/>ou l'antécédent Z80, Z85<br/>qui a motivé l'examen"]
    C -- "Oui" --> B{"Est-ce le bilan initial<br/>d'extension ?"}
    B -- "Oui" --> B1["DP = la tumeur primitive<br/>métastases en DAS<br/>pas de DR"]
    B -- "Non" --> E["Voir l'étape 2"]
```

### Étape 2 : pourquoi le patient revient-il ?

```mermaid
flowchart TD
    M{"Quel est le but<br/>de ce séjour ?"}
    M -- "Chirurgie<br/>de la tumeur" --> A["DP = la tumeur"]
    M -- "Chimiothérapie" --> B["DP Z51.1<br/>DR = la tumeur<br/>voir 3.2"]
    M -- "Radiothérapie" --> C["Voir 3.3"]
    M -- "Complication" --> D["DP = la complication<br/>cancer en DAS<br/>voir 3.5"]
    M -- "Surveillance" --> E["Voir 3.4"]
    M -- "Soins palliatifs" --> F["DP Z51.5<br/>DR = la maladie"]
```

## 3.2 Chimiothérapie prévue

```mermaid
flowchart TD
    S(["Patient venu pour<br/>une chimiothérapie"]) --> A{"La cure a-t-elle<br/>été donnée ?"}
    A -- "Oui" --> T{"La maladie traitée<br/>est-elle une tumeur ?"}
    T -- "Oui" --> T1["DP Z51.1<br/>DR = la tumeur"]
    T -- "Non" --> T2["DP Z51.2<br/>DR = la maladie"]
    A -- "Non" --> P{"Un autre problème a-t-il<br/>été pris en charge ?"}
    P -- "Oui" --> P1["DP = ce problème<br/>DAS Z53.0"]
    P -- "Non" --> H{"Est-il simplement<br/>rentré chez lui ?"}
    H -- "Oui" --> H1["Pas de RUM"]
    H -- "Non, hospitalisation<br/>justifiée" --> H2["DP Z53.-<br/>situation rare"]
```

## 3.3 Radiothérapie : ancienne ou nouvelle règle ?

```mermaid
flowchart TD
    S(["Radiothérapie externe"]) --> D{"La première préparation<br/>date-t-elle de 2027<br/>ou après ?"}
    D -- "Non" --> A["Règles de 2026 jusqu'à<br/>la fin du traitement<br/>Z51.00 puis Z51.01"]
    D -- "Oui" --> H{"Le patient est-il hospitalisé<br/>pour être irradié ?"}
    H -- "Oui" --> B["DP Z51.01 (ou Z51.00)<br/>et actes habituels"]
    H -- "Non" --> C["Un seul RSS par épisode<br/>DP Z51.02<br/>DR = le motif"]
```

## 3.4 Surveillance d'un cancer connu

```mermaid
flowchart TD
    S(["Séjour de surveillance"]) --> N{"Une métastase nouvelle<br/>est-elle découverte ?"}
    N -- "Oui" --> N1["DP = la métastase<br/>primitif en DAS"]
    N -- "Non" --> R{"La tumeur d'origine<br/>est-elle revenue ?"}
    R -- "Non, ou la maladie<br/>connue a seulement grossi" --> Z{"Pour le médecin,<br/>cancer actif ?"}
    R -- "Oui" --> Q{"Non métastatique au départ,<br/>traitement initial terminé<br/>et rémission complète ?"}
    Q -- "Oui, les trois" --> Q1["Récidive<br/>DP = la tumeur"]
    Q -- "Non" --> Z
    Z -- "Oui" --> Z1["DP Z08.-<br/>DR = le cancer"]
    Z -- "Non, antécédent" --> Z2["DP Z08.-<br/>DR Z85.-"]
```

## 3.5 Globules bas après une chimiothérapie

```mermaid
flowchart TD
    S(["Chute des globules<br/>après chimiothérapie"]) --> L{"Combien de lignées<br/>sont touchées ?"}
    L -- "Les trois" --> A["D61.1 + Y43.-"]
    L -- "Les globules blancs" --> F{"Un foyer d'infection<br/>est-il trouvé ?"}
    L -- "Les globules rouges" --> E["D64.8 + Y43.-<br/>si la chimiothérapie<br/>est bien la cause"]
    F -- "Non" --> D["DP D70 + Y43.-"]
    F -- "Oui" --> G["Hors soins critiques :<br/>DP = le foyer<br/>D70 en DAS"]
```

Si le foyer s'accompagne d'une défaillance d'organe, ou si le patient est en soins critiques, voir le [module 06](../06-sepsis/README.md).

➡️ Suite : [Cas pratiques](04-cas-pratiques.md)
