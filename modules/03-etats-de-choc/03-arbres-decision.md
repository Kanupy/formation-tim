# 3. Arbres de décision

Ces arbres résument le raisonnement du [chapitre codage](02-codage-pmsi.md). Ils sont à utiliser **dossier en main**.

## 3.1 Choisir le code d'un état de choc

### Étape 1 : le contexte

```mermaid
flowchart TD
    START(["Le médecin conclut<br/>à un état de choc"]) --> C{"Dans quel contexte ?"}
    C -- "Allergie" --> AL["Voir « Choc<br/>anaphylactique »"]
    C -- "Travail,<br/>accouchement" --> O751["O75.1"]
    C -- "Anesthésie" --> T882["T88.2 + Y48.-"]
    C -- "Infection" --> SEP{"Laquelle ?"}
    SEP -- "Syndrome du<br/>choc toxique" --> A483["A48.3"]
    SEP -- "Sepsis" --> R572["R57.2 + code du sepsis"]
    C -- "Traumatisme,<br/>intervention,<br/>autre" --> M["Voir l'étape 2 :<br/>le mécanisme"]
```

### Choc anaphylactique : la cause

```mermaid
flowchart TD
    AL(["Choc anaphylactique"]) --> Q{"Cause ?"}
    Q -- "Médicament correctement<br/>administré, produit de contraste" --> T886["T88.6<br/>+ code Y du produit"]
    Q -- "Aliment" --> T780["T78.0"]
    Q -- "Sérum" --> T805["T80.5"]
    Q -- "Piqûre d'hyménoptère,<br/>autre ou inconnue" --> T782["T78.2<br/>(+ T63.4 + X23.- si piqûre)"]
```

### Étape 2 : le mécanisme

```mermaid
flowchart TD
    M(["Le mécanisme est-il écrit,<br/>ou précisé par le médecin interrogé ?"])
    M -- "Cardiogénique" --> R570["R57.0"]
    M -- "Hypovolémique,<br/>hémorragique" --> R571["R57.1"]
    M -- "Obstructif, neurogénique,<br/>endotoxique" --> R578["R57.8<br/>(règle de l'établissement)"]
    M -- "Non précisé" --> N{"Contexte ?"}
    N -- "Traumatisme" --> T794["T79.4"]
    N -- "Pendant ou après<br/>une intervention" --> T811["T81.1"]
    N -- "Autre" --> R579["R57.9"]
```

> Le choc anaphylactique (T78.-, T80.5, T88.6) contient déjà le choc : **pas de R57 en plus**.

## 3.2 Déterminer le DP d'un séjour avec état de choc

```mermaid
flowchart TD
    S(["Séjour avec état de choc"]) --> A{"Le choc est-il le motif<br/>d'admission dans l'unité ?"}
    A -- "Non : il survient pendant<br/>le séjour" --> DAS["DP = le motif d'admission<br/>DAS = code du choc<br/>+ défaillances"]
    A -- "Oui" --> B{"Une cause a-t-elle<br/>été trouvée ?"}
    B -- "Non : décès précoce<br/>ou cause inconnue" --> DPC["DP = le choc<br/>(règle D2, exemple du guide)"]
    B -- "Oui" --> T{"Le code du choc contient-il<br/>sa cause ? (T78.-, T88.6,<br/>T80.5, T88.2, T81.1, T79.4, O75.1)"}
    T -- "Oui" --> DPT["DP = ce code"]
    T -- "Non" --> U{"RUM de soins critiques ?<br/>(réanimation, soins intensifs,<br/>surveillance continue)"}
    U -- "Non" --> DPE["DP = la cause<br/>(règle D1, ou D7 si maladie<br/>chronique connue)<br/>DAS = R57.-"]
    U -- "Oui, choc septique" --> R572["DP du RUM = R57.2<br/>(consigne ATIH reprise par CoCoA)"]
    U -- "Oui, autre choc" --> V["DP du RUM = le choc R57.x<br/>(règle de l'établissement)<br/>DAS = la cause"]
```

## 3.3 Ne rien oublier dans un séjour de choc

```mermaid
flowchart TD
    D(["Dossier de choc"]) --> D1["1. Le type de choc<br/>(R57.- ou hors R57)"]
    D1 --> D2["2. La cause<br/>(DP ou DAS)"]
    D2 --> D3{"3. Défaillances<br/>prises en charge ?"}
    D3 --> R1["Rein : N17.0 / N17.9"]
    D3 --> R2["Poumon : J96.0-,<br/>ou J80 seul si SDRA"]
    D3 --> R3["Foie : K72.0"]
    D3 --> R4["Coagulation : D65"]
    D3 --> R5["Sang : D62"]
    R1 & R2 & R3 & R4 & R5 --> D4["4. Les actes, jour par jour :<br/>EQLF003, EQLF002, FELF004,<br/>GLLD008, JVJF005, EQQP004..."]
    D4 --> D5["5. L'IGS II<br/>(unités de réanimation, de soins<br/>intensifs, de surveillance continue)"]
```

## 3.4 Le choc en DAS compte-t-il comme CMA ?

```mermaid
flowchart TD
    Z(["Choc codé en DAS"]) --> Q1{"Quel code ?"}
    Q1 -- "T78.-, T80.5, T88.6,<br/>T81.1, T88.2, O75.1" --> N["Non CMA"]
    Q1 -- "R57.0, R57.1, R57.9" --> N3{"DP = sepsis, autre choc,<br/>symptôme R50-R69 ?"}
    Q1 -- "R57.2, R57.8" --> N4{"DP = sepsis, autre choc,<br/>symptôme R50-R69 ?"}
    N3 -- "Oui" --> X["Pas de CMA"]
    N3 -- "Non" --> R9{"R57.9 avec DP I20, I25,<br/>I35, I38, I46, I95<br/>ou intoxication T40-T49 ?"}
    R9 -- "Oui" --> X
    R9 -- "Non" --> C3["CMA de niveau 3"]
    N4 -- "Oui" --> X
    N4 -- "Non" --> R8{"R57.8 avec DP I20, I25, I35, I38,<br/>ou R57.2 avec DP T40-T49 ?"}
    R8 -- "Oui" --> X
    R8 -- "Non" --> C4["CMA de niveau 4"]
```

Les listes complètes figurent dans l'annexe du manuel des GHM 2026 (volume 1 : listes n° 1015, 605, 782, 177 et 722). Dans tous les cas, **on code ce que le médecin a conclu et ce qui a été pris en charge** : la valorisation n'est qu'une conséquence.

➡️ Suite : [Cas pratiques](04-cas-pratiques.md)
