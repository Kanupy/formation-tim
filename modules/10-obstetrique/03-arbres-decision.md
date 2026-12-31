# 3. Arbres de décision

Ces arbres résument le raisonnement du [chapitre codage](02-codage-pmsi.md). Ils sont à utiliser **dossier en main**.

## 3.1 Dans quelle période se situe le séjour ?

### Étape 1 : la grossesse est-elle terminée ?

```mermaid
flowchart TD
    S(["Séjour d'une femme enceinte<br/>ou qui vient de l'être"]) --> L{"Le motif du séjour a-t-il<br/>un lien avec la grossesse ?"}
    L -- "Non" --> Z33["Coder la maladie en DP<br/>Z33 en DAS si elle est enceinte"]
    L -- "Oui" --> F{"La grossesse se termine-t-elle<br/>pendant ce séjour ?"}
    F -- "Oui" --> T["Voir l'étape 2 :<br/>le terme"]
    F -- "Non, elle continue" --> A["Séjour de grossesse<br/>Z35.- obligatoire"]
    F -- "Non, elle était<br/>déjà terminée" --> P{"Comment s'était-elle<br/>terminée ?"}
    P -- "Accouchement" --> D["Suites de couches<br/>Z39.- obligatoire"]
    P -- "Accouchement imprévu<br/>juste avant l'arrivée" --> I["DP Z39.00<br/>DAS Z37.-<br/>pas d'acte d'accouchement"]
    P -- "Fausse couche,<br/>IVG ou GEU" --> O["O08.- ou O04.4-<br/>pas de Z39"]
```

### Étape 2 : le terme

```mermaid
flowchart TD
    T{"Quel est le terme ?"}
    T -- "Avant 22 SA" --> C{"Que s'est-il passé ?"}
    T -- "22 SA ou plus" --> A["Accouchement :<br/>Z37.- en DAS + acte<br/>voir 3.2"]
    C -- "Fausse couche" --> O3["O03.-"]
    C -- "Grossesse arrêtée,<br/>non expulsée" --> O2["O02.1"]
    C -- "Grossesse extra-utérine" --> O0["O00.-"]
    C -- "IVG" --> O4["O04.90"]
    C -- "IMG" --> O41["O04.-1, .-2 ou .-3<br/>selon la cause"]
```

## 3.2 Choisir le DP d'un accouchement

```mermaid
flowchart TD
    S(["Accouchement<br/>à partir de 22 SA"]) --> I{"IMG ou enfant<br/>mort in utero ?"}
    I -- "IMG" --> I1["DP = la cause<br/>O35.- ou maladie de la mère<br/>DAS Z37.11 (un enfant)"]
    I -- "Mort in utero" --> I2["DP O36.4<br/>DAS Z37.10 (un enfant)"]
    I -- "Non" --> C{"Une complication ou<br/>une maladie de la grossesse ?"}
    C -- "Oui" --> C1["DP = le problème principal<br/>O14.-, O24.4, O42.-, O72.-"]
    C -- "Non" --> V{"Césarienne ou<br/>extraction instrumentale ?"}
    V -- "Oui" --> V1["DP = la raison<br/>O34.2, O32.1, O64 à O68<br/>jamais O81 à O84"]
    V -- "Non" --> N["DP O80.0<br/>(O80.1 pour un siège)"]
```

## 3.3 Coder une hémorragie du postpartum

### Étape 1 : la gravité

```mermaid
flowchart TD
    S(["Saignement après<br/>l'accouchement"]) --> Q{"500 mL ou plus, ou<br/>« hémorragie » écrite<br/>par le médecin ?"}
    Q -- "Non" --> N["Ne pas coder O72"]
    Q -- "Oui" --> G{"1000 mL ou plus ?"}
    G -- "Oui" --> S0["Sévère : 5e caractère 0<br/>Voir l'étape 2"]
    G -- "Non" --> F{"Mal tolérée, avec transfusion,<br/>ballon, embolisation, chirurgie<br/>ou réanimation ?"}
    F -- "Oui" --> S0
    F -- "Non" --> S8["Non sévère : 5e caractère 8<br/>Voir l'étape 2"]
```

### Étape 2 : le moment et la cause

```mermaid
flowchart LR
    M{"Quand et pourquoi ?"}
    M -- "Placenta retenu<br/>ou adhérent" --> A["O72.00 ou O72.08"]
    M -- "Dans les 24 heures,<br/>utérus mou ou autre cause" --> B["O72.10 ou O72.18"]
    M -- "De 24 heures<br/>à six semaines" --> C["O72.20 ou O72.28"]
    M -- "Trouble de<br/>la coagulation" --> D["O72.3"]
```

Dans tous les cas, compléter : **O99.0 + D62** pour l'anémie aiguë, **O75.1** pour le choc, les actes de transfusion et d'hémostase.

## 3.4 Coder une hypertension de la grossesse

```mermaid
flowchart TD
    S(["Hypertension pendant la<br/>grossesse ou juste après"]) --> E{"Convulsions<br/>(éclampsie) ?"}
    E -- "Oui" --> E1["O15.0, O15.1 ou O15.2<br/>selon le moment"]
    E -- "Non" --> C{"Hypertension connue<br/>avant la grossesse ?"}
    C -- "Oui" --> C1{"Prééclampsie<br/>surajoutée ?"}
    C1 -- "Oui" --> O11["O11"]
    C1 -- "Non" --> O10["O10.-"]
    C -- "Non" --> P{"Prééclampsie<br/>écrite au dossier ?"}
    P -- "Non" --> O13["O13"]
    P -- "Oui, HELLP" --> O142["O14.2"]
    P -- "Oui, sévère" --> O141["O14.1"]
    P -- "Oui, légère<br/>à modérée" --> O140["O14.0"]
    P -- "Oui, sans précision" --> O149["O14.9, après avoir<br/>interrogé le médecin"]
```

## 3.5 Contractions avant 37 SA

```mermaid
flowchart TD
    S(["Contractions<br/>avant 37 SA"]) --> T{"Terme inférieur<br/>à 22 SA ?"}
    T -- "Oui" --> O20["O20.0"]
    T -- "Non" --> C{"Le col est-il modifié ?"}
    C -- "Non" --> O47["O47.0 : faux travail"]
    C -- "Oui" --> A{"Accouchement pendant<br/>ce séjour ?"}
    A -- "Non" --> O600["O60.0 + Z35.-"]
    A -- "Oui, avant 37 SA" --> SP{"Travail spontané ?"}
    A -- "Oui, à 37 SA ou plus" --> O602["O60.2 + Z37.-"]
    SP -- "Oui" --> O601["O60.1 + Z37.-"]
    SP -- "Non : césarienne<br/>ou déclenchement" --> O603["O60.3 + Z37.-"]
```

## 3.6 Choisir le DP du nouveau-né

```mermaid
flowchart TD
    S(["Enfant né dans<br/>l'établissement"]) --> V{"Né vivant ?"}
    V -- "Non" --> M{"22 SA ou plus,<br/>ou 500 g ou plus ?"}
    M -- "Oui" --> P95["DP P95.+0, +1, +2 ou +8<br/>cause en DAS"]
    M -- "Non" --> R["Pas de RUM<br/>pour l'enfant"]
    V -- "Oui" --> H{"Hospitalisé pour<br/>un problème de santé ?"}
    H -- "Non, il reste<br/>avec sa mère" --> Z38["DP Z38.0 (jumeaux Z38.3)<br/>problèmes éventuels en DAS"]
    H -- "Oui, en néonatologie<br/>ou en réanimation" --> P["DP = ce problème<br/>chapitre P d'abord"]
```

➡️ Suite : [Cas pratiques](04-cas-pratiques.md)
