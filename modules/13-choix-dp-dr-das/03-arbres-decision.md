# 3. Arbres de décision

Commencer par **3.1**, qui renvoie vers le bon arbre. Les numéros entre parenthèses sont les règles du guide méthodologique.

## 3.1 Quelle est la situation clinique ?

```mermaid
flowchart TD
    S(["Pourquoi le patient<br/>entre-t-il dans l'unité ?"]) --> P{"Le soin prévu<br/>a-t-il été annulé ?"}
    P -- "Oui" --> P1["Voir 3.5"]
    P -- "Non" --> A{"Le problème qui l'amène<br/>est-il déjà diagnostiqué<br/>à l'entrée ?"}
    A -- "Non" --> A1["Diagnostic :<br/>voir 3.2"]
    A -- "Oui" --> B{"Vient-il pour<br/>le traiter ?"}
    B -- "Oui" --> B1["Traitement :<br/>voir 3.3"]
    B -- "Non, pour<br/>le surveiller" --> B2["Surveillance :<br/>voir 3.4"]
```

Un symptôme **nouveau** chez un malade chronique est un problème **non** diagnostiqué : on va en 3.2.

## 3.2 Situation de diagnostic

```mermaid
flowchart TD
    S(["Séjour pour<br/>diagnostic"]) --> Z{"Sommeil, EEG long, tests<br/>allergologiques ou bilan<br/>préopératoire ?"}
    Z -- "Oui" --> Z1["DP = le code Z<br/>imposé (D3)"]
    Z -- "Non" --> A{"Une cause est-elle<br/>trouvée ?"}
    A -- "Non" --> A1["DP = le symptôme,<br/>l'anomalie ou l'antécédent<br/>exploré (D2, D4)"]
    A -- "Oui" --> B{"Est-elle liée à une maladie<br/>chronique déjà connue ?"}
    B -- "Non" --> B1["DP = la maladie<br/>trouvée (D1, D8)"]
    B -- "Oui" --> C{"Poussée aigüe<br/>ou complication ?"}
    C -- "Complication" --> C1["DP = la<br/>complication (D7)"]
    C -- "Poussée aigüe" --> D{"La poussée a-t-elle<br/>son propre code ?"}
    D -- "Oui" --> D1["DP = ce code,<br/>ex. J44.1 (D6)"]
    D -- "Non" --> D2["DP = la maladie<br/>chronique (D5)"]
```

Le **premier bilan d'extension** d'un cancer se range ici : le DP est le cancer primitif (D9).

## 3.3 Situation de traitement

```mermaid
flowchart TD
    S(["Séjour pour<br/>traitement"]) --> P{"Soins palliatifs ?"}
    P -- "Oui" --> P1["DP = Z51.5<br/>DR = la maladie (T11)"]
    P -- "Non" --> A{"Traitement répétitif<br/>par nature ?"}
    A -- "Oui" --> B{"Ascite, plèvre, douleur<br/>rebelle ou toxine<br/>botulique ?"}
    B -- "Oui" --> B1["DP = l'affection,<br/>pas de DR (T2)"]
    B -- "Non" --> B2["DP = code Z<br/>DR = la maladie (T1)"]
    A -- "Non" --> C{"Stomie, matériel, fistule,<br/>chirurgie plastique<br/>ou prophylactique ?"}
    C -- "Non" --> C1["DP = la maladie<br/>traitée (T3, T8, T9)"]
    C -- "Oui" --> C2["Souvent un code Z40 à Z49 :<br/>lire 2.3 (T4 à T7, T15)"]
```

L'injection de fer et l'irradiation se codent en **Z51.-**, même en une seule fois (T10).

## 3.4 Situation de surveillance

```mermaid
flowchart TD
    S(["Séjour pour<br/>surveillance"]) --> A{"Découvre-t-on<br/>quelque chose ?"}
    A -- "Non" --> N{"Greffe, stent, pontage<br/>ou valve ?"}
    N -- "Oui" --> N1["DP = Z94 ou Z95<br/>(S2, S3)"]
    N -- "Non" --> N2["DP = Z08, Z09…<br/>DR = la maladie (S1)"]
    A -- "Oui" --> B{"Est-ce lié à la<br/>maladie surveillée ?"}
    B -- "Non" --> B1["DP = code Z (S1)<br/>La découverte<br/>est un DAS"]
    B -- "Oui" --> C{"Est-ce une récidive<br/>de cancer ?"}
    C -- "Oui" --> C1["DP = le cancer<br/>(SD2)"]
    C -- "Non" --> C2["DP = la complication<br/>découverte (SD1)"]
```

## 3.5 Le soin prévu n'a pas été fait

```mermaid
flowchart TD
    S(["Soin programmé<br/>annulé"]) --> A{"L'hospitalisation<br/>est-elle justifiée ?"}
    A -- "Non" --> A1["Pas de RUM"]
    A -- "Oui" --> B{"La cause de l'annulation<br/>a-t-elle été explorée<br/>ou traitée ?"}
    B -- "Oui" --> B1["DP = cette cause<br/>DAS = Z53"]
    B -- "Non" --> B2["DP = Z53<br/>(rare)"]
```

## 3.6 Faut-il un DR ?

```mermaid
flowchart TD
    S(["Le DP est choisi"]) --> A{"Est-ce un code Z ?"}
    A -- "Non" --> N1["Pas de DR"]
    A -- "Oui" --> D{"Est-ce un antécédent<br/>(Z80 à Z87) ?"}
    D -- "Oui" --> N4["Pas de DR"]
    D -- "Non" --> B{"Pour quelle maladie<br/>ou quel état<br/>ce soin est-il fait ?"}
    B -- "Aucun" --> N2["Pas de DR"]
    B -- "Une affection aigüe<br/>ou guérie" --> N3["Pas de DR, sauf<br/>hémopathie maligne"]
    B -- "Une maladie chronique<br/>ou un état permanent,<br/>présent" --> O["DR = cette maladie<br/>ou cet état"]
```

## 3.7 Faut-il coder ce DAS ?

```mermaid
flowchart TD
    S(["Un autre problème<br/>que le DP et le DR"]) --> A{"Un médecin l'a-t-il<br/>retenu par écrit ?"}
    A -- "Non, mais il est<br/>traité ou exploré" --> Q["Poser la question<br/>au médecin"]
    A -- "Non" --> N1["Ne pas coder"]
    A -- "Oui" --> B{"Est-il encore présent,<br/>et non écarté ?"}
    B -- "Non" --> N2["Pas de DAS. Au besoin,<br/>code Z d'antécédent"]
    B -- "Oui" --> C{"Exploré, surveillé ou<br/>traité dans l'unité<br/>ou aux urgences ?"}
    C -- "Oui" --> O["DAS"]
    C -- "Non" --> D{"A-t-il alourdi<br/>les autres soins ?"}
    D -- "Oui" --> O2["DAS"]
    D -- "Non" --> N3["Ne pas coder"]
```

Penser ensuite aux **codes à ajouter par convention** : dague et astérisque, séquelle, complication d'acte, cause externe, germe ([2.7](02-regles-dp-dr-das.md#les-diagnostics-associes-par-convention)).

➡️ Suite : [Cas pratiques](04-cas-pratiques.md)
