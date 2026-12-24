# 3. Arbres de décision

Ces arbres résument le raisonnement du [chapitre codage](02-codage-pmsi.md). Ils sont à utiliser **dossier en main**.

## 3.1 Peut-on coder un sepsis ?

```mermaid
flowchart TD
    S(["Infection grave ou<br/>hémoculture positive"]) --> A{"Le médecin a-t-il écrit<br/>« sepsis » ou<br/>« choc septique » ?"}
    A -- "Oui" --> OK["Coder le sepsis :<br/>voir 3.2, puis 3.3"]
    A -- "Non, mais « septicémie »,<br/>« urosepsis »,<br/>« syndrome septique »" --> Q1["Faire préciser<br/>par le médecin"]
    A -- "Non" --> B{"Un organe est-il défaillant ?<br/>confusion, IRA, hypoxémie,<br/>plaquettes basses, amines"}
    B -- "Oui" --> Q2["Interroger le médecin :<br/>est-ce un sepsis ?"]
    B -- "Non" --> C{"Un foyer est-il trouvé ?"}
    C -- "Oui" --> INF["Coder l'infection<br/>et son germe"]
    C -- "Non" --> D["Voir 3.4 :<br/>bactériémie sans sepsis"]
```

## 3.2 Choisir le code du sepsis

### Étape 1 : le contexte

```mermaid
flowchart TD
    S(["Sepsis écrit<br/>par le médecin"]) --> C{"Contexte particulier ?"}
    C -- "Nouveau-né" --> P["P36.-0"]
    C -- "Pendant le travail" --> O1["O75.3"]
    C -- "Après l'accouchement" --> O2["O85"]
    C -- "Après avortement,<br/>grossesse extra-utérine<br/>ou molaire" --> O3["O08.0"]
    C -- "Non" --> G["Voir l'étape 2 :<br/>le germe"]
```

### Étape 2 : le germe

```mermaid
flowchart LR
    G{"Quel germe ?"}
    G -- "Streptocoque, entérocoque,<br/>pneumocoque" --> A40["A40.-"]
    G -- "Staphylocoque doré" --> A410["A41.0"]
    G -- "Autre staphylocoque" --> A411["A41.1 (A41.2 si<br/>non précisé)"]
    G -- "Haemophilus influenzae" --> A413["A41.3"]
    G -- "E. coli, Klebsiella, Proteus,<br/>Pseudomonas" --> A415["A41.5 + B96.-"]
    G -- "Anaérobie" --> A414["A41.4"]
    G -- "Candida" --> B377["B37.7"]
    G -- "Virus, ou germe nommé<br/>par le code de l'infection" --> A418["A41.8"]
    G -- "Non retrouvé" --> A419["A41.9"]
```

Dans tous les cas : ajouter **R57.2** en cas de choc septique, puis les **défaillances d'organes**.

## 3.3 Choisir le DP

```mermaid
flowchart TD
    S(["RUM avec sepsis"]) --> M{"L'infection, le sepsis<br/>ou le choc septique ont-ils<br/>motivé l'admission<br/>dans l'unité ?"}
    M -- "Non : survenus<br/>pendant le séjour" --> N["DP = motif d'admission<br/>DAS = infection, sepsis,<br/>choc, défaillances"]
    M -- "Oui" --> R{"Admission en soins critiques<br/>pour le sepsis ou le choc ?"}
    R -- "Oui, choc septique" --> R1["DP = R57.2<br/>DAS = sepsis, infection,<br/>défaillances"]
    R -- "Oui, sepsis sans choc" --> R2["DP = le sepsis<br/>DAS = infection,<br/>défaillances"]
    R -- "Non" --> F{"Un foyer infectieux<br/>est-il trouvé ?"}
    F -- "Oui" --> F1["DP = l'infection<br/>DAS = sepsis, R57.2 si choc,<br/>défaillances"]
    F -- "Non" --> H{"Choc septique ?"}
    H -- "Oui" --> H1["DP = R57.2<br/>DAS = sepsis, défaillances"]
    H -- "Non" --> H2["DP = le sepsis<br/>DAS = défaillances"]
```

Source : fascicule ATIH « Maladies infectieuses », mise à jour 2023, figure 1.

## 3.4 Bactériémie sans sepsis

```mermaid
flowchart TD
    S(["Hémoculture positive,<br/>pas de sepsis"]) --> T{"Le médecin la retient-il<br/>et la traite-t-il ?"}
    T -- "Non : contamination" --> Z["Ne rien coder"]
    T -- "Oui" --> F{"Une infection d'organe<br/>est-elle identifiée ?"}
    F -- "Oui" --> F1["Coder l'infection<br/>et le germe,<br/>sans A49.-"]
    F -- "Non" --> M{"Chambre implantable<br/>ou autre matériel<br/>vasculaire en cause ?"}
    M -- "Oui" --> M1["T82.7 + A49.-<br/>+ germe"]
    M -- "Non" --> C{"Quel germe ?"}
    C -- "Bactérie" --> C1["A49.- + germe<br/>si besoin"]
    C -- "Candida" --> C2["B37.8"]
```

## 3.5 Ne rien oublier dans un séjour de sepsis

```mermaid
flowchart TD
    D(["Dossier de sepsis"]) --> D1["1. L'infection causale<br/>et son foyer"]
    D1 --> D2["2. Le sepsis,<br/>selon le germe"]
    D2 --> D3["3. R57.2 si<br/>choc septique"]
    D3 --> D4["4. Le germe (B95-B98)<br/>s'il n'est pas déjà nommé"]
    D4 --> D5["5. La résistance (U82-U84)<br/>et l'isolement (Z29.0)"]
    D5 --> D6["6. Chaque défaillance :<br/>cerveau, poumon, rein,<br/>foie, coagulation"]
    D6 --> D7["7. L'acte ou le matériel en cause :<br/>T80 à T88, Y83-Y84, Y95"]
    D7 --> D8["8. Les actes, jour par jour"]
```

➡️ Suite : [Cas pratiques](04-cas-pratiques.md)
