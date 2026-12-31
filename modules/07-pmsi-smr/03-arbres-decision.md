# 3. Arbres de décision

Ces arbres résument les deux parties précédentes. Ils donnent le **raisonnement général** ; les cas particuliers sont dans le guide méthodologique SMR.

## 3.1 Même séjour ou nouveau séjour ?

```mermaid
flowchart TD
    S(["Le patient quitte<br/>l'unité SMR, puis revient"]) --> T{"Revient-il dans le même<br/>type d'hospitalisation ?"}
    T -- "Non" --> N["Nouveau séjour"]
    T -- "Oui" --> A{"Quelle a été<br/>son absence ?"}
    A -- "Permission de<br/>48 heures au plus" --> M["Même séjour"]
    A -- "Hospitalisation ailleurs<br/>de 2 journées au plus" --> M
    A -- "Sortie, puis retour<br/>le même jour" --> M
    A -- "Plus longue" --> N2["Nouveau séjour :<br/>vérifier la poursuite<br/>du projet (3.2)"]
```

Cet arbre concerne l'hospitalisation **complète**. En hôpital de jour, l'absence entre deux venues, même d'une semaine, n'interrompt pas le séjour.

## 3.2 Poursuite du même projet thérapeutique ?

```mermaid
flowchart TD
    S(["Réadmission en<br/>hospitalisation complète"]) --> A{"Même établissement<br/>géographique ?"}
    A -- "Non" --> N["Coder 2 : non"]
    A -- "Oui" --> B{"5 jours au plus<br/>depuis la sortie ?"}
    B -- "Non" --> N
    B -- "Oui" --> C{"Le médecin confirme-t-il<br/>le même projet ?"}
    C -- "Oui" --> O["Coder 1 : oui"]
    C -- "Non" --> N
    C -- "Pas de réponse" --> Q["Interroger<br/>le médecin"]
```

## 3.3 Choisir la MMP et l'AE de la semaine

```mermaid
flowchart TD
    S(["Fin de la semaine"]) --> A{"Quel problème a pris<br/>l'essentiel de l'effort ?"}
    A -- "Une complication<br/>aiguë" --> C["MMP = la complication"]
    A -- "La réadaptation ou<br/>les suites opératoires" --> R["MMP = l'état traité :<br/>hémiplégie, prothèse,<br/>amputation..."]
    A -- "Des soins palliatifs" --> P["MMP = Z51.5<br/>AE = la maladie"]
    A -- "Aucun soin : attente<br/>d'une place" --> Z["MMP = Z75.1<br/>AE = la maladie qui<br/>impose cette place"]
    C --> E{"Cet état a-t-il une cause<br/>différente de lui-même ?"}
    R --> E
    E -- "Oui" --> E1["AE = la cause<br/>(ni symptôme,<br/>ni code Z)"]
    E -- "Non" --> E2["Pas d'AE,<br/>sauf si MMP = Z96.6 :<br/>AE obligatoire"]
```

## 3.4 Coder ce diagnostic associé cette semaine ?

```mermaid
flowchart TD
    S(["Un autre problème de santé<br/>que la MMP et l'AE"]) --> A{"Est-il écrit au dossier<br/>par un médecin ?"}
    A -- "Non" --> N0["Ne pas coder.<br/>Si un soin le suggère,<br/>interroger le médecin"]
    A -- "Oui" --> B{"Exploré, surveillé ou<br/>traité cette semaine ?"}
    B -- "Oui" --> D["DAS"]
    B -- "Non" --> C{"A-t-il alourdi une autre<br/>prise en charge<br/>cette semaine ?"}
    C -- "Oui" --> D
    C -- "Non" --> N["Ne pas coder<br/>dans ce RHS"]
```

## 3.5 Lire le groupage

Pour l'hospitalisation complète d'un adulte, dans un GN qui propose les trois types de réadaptation.

### Étape 1 : le type de réadaptation

```mermaid
flowchart TD
    S(["GN du séjour :<br/>MMP et AE"]) --> A{"Actes spécialisés :<br/>les deux seuils<br/>sont-ils atteints ?"}
    A -- "Oui" --> SP["S : spécialisée"]
    A -- "Non" --> B{"Tous les actes :<br/>les deux seuils<br/>sont-ils atteints ?"}
    B -- "Oui" --> T["T : globale"]
    B -- "Non" --> U["U : autre"]
```

### Étape 2 : la lourdeur et la sévérité

```mermaid
flowchart TD
    S(["GN et type<br/>de réadaptation"]) --> L["Lourdeur A, B ou C :<br/>dépendance maximale<br/>du séjour"]
    L --> C{"Un code de la liste<br/>des CMA du SMR ?"}
    C -- "Non" --> N1["Sévérité 1"]
    C -- "Oui" --> E{"Exclu par la MMP<br/>ou l'AE ?"}
    E -- "Oui" --> N1
    E -- "Non" --> N2["Sévérité 2"]
```

## 3.6 Calculer le tarif d'un séjour complet

```mermaid
flowchart TD
    S(["Journées<br/>de présence"]) --> A{"Moins de 8 jours, avec<br/>transfert, mutation<br/>ou décès ?"}
    A -- "Oui" --> J["Jours × tarif<br/>journalier"]
    A -- "Non" --> B{"Plus de 90 jours ?"}
    B -- "Oui" --> H["90 premiers jours<br/>au GMT habituel,<br/>puis tarif par semaine"]
    B -- "Non" --> C{"Où se situe<br/>la durée ?"}
    C -- "Sous la zone" --> Z1["Forfait − jours<br/>manquants × supplément"]
    C -- "Dans la zone" --> Z2["Forfait de<br/>la semaine"]
    C -- "Au-dessus" --> Z3["Dernier forfait +<br/>jours en plus ×<br/>supplément"]
```

Les soins palliatifs, en hospitalisation complète, sont payés par jour. L'hôpital de jour aussi : voir [2.5](02-financement-smr.md#25-lhopital-de-jour).

## 3.7 Un acte réalisé hors de l'établissement

```mermaid
flowchart TD
    S(["Patient en SMR,<br/>acte fait ailleurs"]) --> D{"Retour sous<br/>2 journées ?"}
    D -- "Non" --> X["Sortie : transfert<br/>ou mutation"]
    D -- "Oui" --> A{"Chez qui ?"}
    A -- "Un autre SMR" --> B["Prestation entre<br/>établissements : coder<br/>l'acte et Z75.80 en DAS"]
    A -- "Un service de MCO" --> C["Prestation entre activités :<br/>le MCO facture<br/>l'Assurance maladie"]
    C --> E["Séance de dialyse,<br/>radiothérapie ou chimio-<br/>thérapie : ne pas la coder<br/>dans le RHS"]
```

➡️ Suite : [Cas pratiques](04-cas-pratiques.md)
