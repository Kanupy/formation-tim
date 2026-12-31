# 3. Arbres de décision

Ces arbres résument le raisonnement du [chapitre codage](02-codage-pmsi.md). Ils sont à utiliser **dossier en main**.

## 3.1 Construire le code du diabète

### Étape 1 : le type

```mermaid
flowchart TD
    S(["Le médecin écrit « diabète »"]) --> G{"Grossesse ou<br/>suites de couches ?"}
    G -- "Oui" --> O["O24.-<br/>(voir le module 10)"]
    G -- "Non" --> T{"Quel type ?"}
    T -- "Type 1" --> E10["E10.-<br/>Voir l'étape 2"]
    T -- "Type 2, même<br/>sous insuline" --> E11["E11.-<br/>Voir l'étape 2,<br/>puis l'étape 3"]
    T -- "Autre cause précisée :<br/>corticoïdes, pancréas,<br/>mucoviscidose" --> E13["E13.-<br/>Voir l'étape 2"]
    T -- "Après ablation<br/>du pancréas" --> E89["E89.1"]
    T -- "Non précisé" --> Q["Interroger le médecin.<br/>À défaut : E14.-"]
```

### Étape 2 : le quatrième caractère

```mermaid
flowchart TD
    S(["Quelle complication<br/>est écrite ?"]) --> A{"Coma diabétique ?"}
    A -- "Oui" --> C0[".0"]
    A -- "Non" --> B{"Acidocétose<br/>ou cétose ?"}
    B -- "Oui" --> C1[".1"]
    B -- "Non" --> C{"Atteinte d'organe<br/>liée au diabète ?"}
    C -- "Non, ou seulement<br/>« déséquilibré »" --> C9[".9"]
    C -- "Oui" --> D{"Laquelle ?"}
    D -- "Rein" --> C2[".2 + N08.3*"]
    D -- "Œil" --> C3[".3 + H36.0* ou H28.0*"]
    D -- "Nerfs" --> C4[".4 + G63.2*, G99.0*,<br/>G59.0* ou G73.0*"]
    D -- "Artères des membres" --> C5[".5 + I79.2*"]
    D -- "Articulations, pied de Charcot" --> C6[".6 + M14.2* ou M14.6*"]
```

Plusieurs complications : un code de diabète **par complication**, voir [2.4](02-codage-pmsi.md#24-les-complications-chroniques-dague-et-asterisque).

### Étape 3 : type 2, le cinquième caractère

```mermaid
flowchart TD
    S(["Diabète de type 2, E11.-"]) --> A{"Insuline au domicile<br/>avant l'entrée ?"}
    A -- "Oui" --> Z["5e caractère 0<br/>insulinotraité"]
    A -- "Non" --> B{"Insuline sur l'ordonnance<br/>de sortie, à poursuivre ?"}
    B -- "Oui" --> Z
    B -- "Non : insuline<br/>pendant le séjour<br/>seulement, ou aucune" --> H["5e caractère 8<br/>non insulinotraité"]
```

## 3.2 Hypoglycémie

```mermaid
flowchart TD
    S(["Hypoglycémie"]) --> D{"Patient diabétique ?"}
    D -- "Non, avec coma" --> E15["E15"]
    D -- "Non, sans coma" --> E16N["E16.0 si médicament,<br/>E16.1 autre cause précisée,<br/>E16.2 sans précision"]
    D -- "Oui" --> P{"Traitement pris<br/>correctement ?"}
    P -- "Non : erreur de dose<br/>ou geste volontaire" --> T["DP T38.3 + X44.- ou X64.-<br/>DAS : le diabète et l'effet"]
    P -- "Oui" --> C{"Coma écrit ?"}
    C -- "Non" --> E160["E16.0 + Y42.3<br/>+ le diabète"]
    C -- "Oui" --> E1X0["E1x.0 + Y42.3<br/>(jamais E15)"]
```

## 3.3 Plaie du pied

```mermaid
flowchart TD
    S(["Plaie du pied chez<br/>un diabétique"]) --> M{"Mécanisme écrit ?"}
    M -- "Non précisé" --> Q["Interroger le médecin :<br/>nerfs, artères, ou les deux ?"]
    M -- "Nerfs : mal<br/>perforant plantaire" --> N["L97 + G63.2* + E1x.4†"]
    M -- "Artères : ulcère<br/>ou gangrène" --> A["E1x.5† + I79.2*<br/>(pas de R02 pour<br/>la gangrène diabétique)"]
    M -- "Les deux" --> D["Les deux séries de codes"]
    N --> I{"Autre atteinte ?"}
    A --> I
    D --> I
    I -- "Os infecté" --> O["+ M86.- et le germe B95-B98"]
    I -- "Nécrose sur un mal<br/>perforant plantaire" --> R["+ R02"]
    I -- "Non" --> F["Codage terminé"]
```

## 3.4 Déterminer le DP

### Selon le motif d'admission

```mermaid
flowchart TD
    S(["Séjour d'un<br/>patient diabétique"]) --> A{"Motif d'admission ?"}
    A -- "Découverte<br/>du diabète" --> D1["DP = le diabète<br/>(règle D1)"]
    A -- "Acidocétose,<br/>coma" --> D6["DP = E1x.1<br/>ou E1x.0<br/>(règle D6)"]
    A -- "Complication" --> D7["DP = la<br/>complication<br/>(règle D7)"]
    A -- "Bilan, diabète<br/>déséquilibré" --> B["Voir l'arbre<br/>suivant"]
    A -- "Autre chose" --> X["DP = ce motif<br/>DAS = le diabète<br/>surveillé ou traité"]
```

### Bilan ou diabète déséquilibré

```mermaid
flowchart TD
    S(["Bilan ou diabète<br/>déséquilibré"]) --> N{"Nouvelle complication,<br/>ou affection qui<br/>déséquilibre le diabète ?"}
    N -- "Oui" --> SD["DP = cette affection<br/>DAS = le diabète"]
    N -- "Non" --> V{"Traitement déjà adapté<br/>en ville, sans succès ?"}
    V -- "Non" --> Z["DP = Z09.8<br/>DR = le diabète<br/>(règle de l'établissement)"]
    V -- "Oui" --> R{"Au moins un critère<br/>de rupture tracé ?<br/>(voir 2.6)"}
    R -- "Non : doses<br/>adaptées seulement" --> Z
    R -- "Oui" --> G{"Toute la prise<br/>en charge réévaluée ?"}
    G -- "Non" --> Z
    G -- "Oui" --> T["DP = le diabète"]
```

Séjour consacré à la prise en charge diététique : **Z71.3** possible à la place de Z09.8, voir [2.6](02-codage-pmsi.md#26-le-diagnostic-principal). Mise sous pompe d'un patient équilibré : **Z45.1**.

## 3.5 Le diabète en DAS compte-t-il comme CMA ?

```mermaid
flowchart TD
    S(["Diabète en DAS"]) --> A{"Quel code ?"}
    A -- "E10.9, E11.98, E13.9,<br/>E14.9, E11.58 à E11.88" --> N["Non CMA"]
    A -- "E11.90 ou une<br/>complication codée" --> B{"DP dans la liste<br/>d'exclusion ?"}
    B -- "Oui : autre code<br/>de diabète, O24.-..." --> X["Pas d'effet CMA"]
    B -- "Non" --> C{"Séjour de<br/>3 jours ou plus ?"}
    C -- "Non" --> X
    C -- "Oui" --> OK["CMA de niveau 2"]
```

Dans tous les cas, **on code ce que le médecin a conclu et ce qui a été pris en charge** : la valorisation n'est qu'une conséquence.

➡️ Suite : [Cas pratiques](04-cas-pratiques.md)
