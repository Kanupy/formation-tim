# 2. Les règles du DP, du DR et des DAS

> 📚 Source : guide méthodologique MCO **2026**, chapitre IV (définitions), chapitre V (codes Z, séquelles, complications) et chapitre VI (« Guide des situations cliniques »). Les numéros de règles (D1, T3, S1…) sont ceux du guide.

## 2.1 Le DP : une définition, trois situations

> 📖 Le DP est « le problème de santé qui a **motivé l'admission** du patient dans l'unité médicale, **pris en charge** pendant le séjour et **déterminé à la sortie** de celle-ci conformément au guide des situations cliniques ».

Avant de choisir un code, on nomme la **situation clinique**. Il n'y en a que trois.

| Situation | Le patient vient… | Le DP est en général |
|---|---|---|
| **Diagnostic** (règles D) | avec un **symptôme** ou un résultat anormal, pour savoir ce qu'il a | La **maladie trouvée**, sinon le symptôme |
| **Traitement** (règles T) | pour **traiter** une maladie déjà diagnostiquée | La **maladie traitée**, ou un **code Z** si le traitement est répétitif |
| **Surveillance** (règles S) | pour **suivre** une maladie connue, déjà traitée ou en cours de traitement | Un **code Z**, ou la **complication découverte** |

> 💡 **Diagnostic ou traitement ?** Tout dépend du moment de l'**entrée dans l'unité**. Une pneumonie déjà reconnue aux urgences : situation de traitement. Une fièvre dont la cause est trouvée dans le service : situation de diagnostic. Le DP est souvent le même, mais le raisonnement évite les erreurs.

**Jamais en DP** : une maladie apparue pendant le séjour, les causes externes (codes **V, W, X, Y**), et les codes trop imprécis que l'ATIH interdit à cette place (T81.4, par exemple).

## 2.2 Situation de diagnostic

| Règle | Situation | DP |
|---|---|---|
| **D1** | La cause est **trouvée**, traitée ou non pendant le séjour | **La maladie** |
| **D2** | La cause n'est **pas trouvée**, ou la suspicion n'est pas confirmée | **Le symptôme**, même s'il a disparu |
| **D3** | Enregistrement du sommeil, électroencéphalogramme de longue durée, tests allergologiques, bilan préopératoire | Le code **imposé** : Z04.801, Z04.800, Z01.5, Z04.802 |
| **D4** | Examen motivé par un **antécédent** ou un résultat anormal, et **rien** n'est trouvé | L'antécédent (Z80 et suivants) ou l'anomalie |
| **D9** | Premier **bilan d'extension** d'un cancer | **Le cancer primitif**, même si une métastase est découverte |

La règle D2 est la **seule exception** au principe « on ne code que ce qui est présent » : une douleur abdominale disparue en deux jours, sans cause, reste le DP.

> ⚠️ **Z03 est un code rare.** Quand une suspicion est écartée, on code le symptôme ou le résultat qui l'a fait naître. Z03.- ne sert que s'il n'y en a pas.

### Quand la maladie chronique est déjà connue

| Règle | Ce qui a motivé l'admission | DP |
|---|---|---|
| **D5** | Une **poussée aigüe** de la maladie | La maladie (maladie de Crohn, hypertension…) |
| **D6** | Une poussée qui a **son propre code** | Ce code : **J44.1** (BPCO), **E10.1** ou **E11.1-** (acidocétose), **I20.0** (angor instable), J46, K85.-, E05.5 |
| **D7** | Une **complication** de la maladie ou de son traitement | La **complication** |
| **D8** | Une affection **sans rapport** | Cette affection |

**La poussée doit être prouvée** : rupture dans la prise en charge, traitement inhabituel et transitoire. Une simple adaptation progressive des doses ne suffit pas.

> ⚠️ **D7 ou D1 ?** Tout dépend de ce qu'on savait **avant**.
>
> - Cancer bronchique **connu**, admission pour un trouble neurologique, métastase cérébrale découverte : DP = **la métastase** (D7).
> - Anémie qui **révèle** un cancer du côlon : DP = **le cancer** (D1). L'anémie est un DAS.

> 📌 **Soins critiques : une règle de l'établissement s'ajoute.** Quand un **choc** motive l'admission en soins critiques, il est le DP du RUM de cette unité. Voir le [module 03](../03-etats-de-choc/02-codage-pmsi.md#le-rum-de-soins-critiques) et, pour le sepsis, le [module 06](../06-sepsis/02-codage-pmsi.md).

## 2.3 Situation de traitement

La question : ce traitement est-il, **par nature**, fait pour être répété ?

### Traitement répétitif : un code Z

| Motif du séjour | DP | DR |
|---|---|---|
| Chimiothérapie pour **tumeur** | **Z51.1** | Le cancer |
| Biothérapie pour une maladie **non** tumorale, fer injectable | **Z51.2** | La maladie, si elle répond à la définition du DR |
| Transfusion | **Z51.30** | La maladie du sang |
| Hémodialyse chronique | **Z49.1** (change en 2027, voir 2.9) | La maladie rénale |

C'est la **nature** du traitement qui compte (règle **T1**) : une cure de chimiothérapie qui n'aura lieu qu'une fois reste un Z51.1.

**Les exceptions (règle T2)** : le DP n'est **pas** un code Z, donc il n'y a **pas de DR**.

- Évacuation d'**ascite** : **R18**. Évacuation d'un **épanchement pleural** : J90, J91 ou J94.-.
- Prise en charge de la **douleur chronique rebelle** : R52.10 ou R52.18.
- Injection de **toxine botulique** : la maladie neurologique.

### Traitement unique : la maladie traitée

| Règle | Situation | DP |
|---|---|---|
| **T3, T8, T9** | Opération, geste interventionnel, traitement médical | **La maladie traitée** |
| **T14** | **Second temps** d'un même traitement (« berges douteuses ») | Encore la maladie, même si la seconde pièce est saine |
| **T7** | Fermeture de stomie, changement de boîtier de stimulateur, chambre implantable, fistule de dialyse | **Z43 à Z47**, **Z49.0** |
| **T15** | Opération **prophylactique** | **Z40.-** |
| **T4, T5, T6** | Chirurgie esthétique, réparatrice, de confort | Z41.0 ou Z41.1 ; la lésion ou Z42.- ; Z41.80 |
| **T10, T11** | Irradiation en dose unique ; **soins palliatifs** | Z51.01 ; **Z51.5** |

> ⚠️ **Première pose ou changement de stimulateur ?** À la **première pose**, le DP est la **cardiopathie** (I44.2, par exemple), jamais Z45.0. Au **changement de boîtier** usé, c'est **Z45.0**.

> 💡 **Le DP peut changer après l'opération.** Opéré pour un adénome de la prostate, l'anatomopathologie trouve un cancer : le DP est le **cancer**.

### Commencer un traitement au long cours

Si le séjour est motivé par la **mise en route** d'un traitement d'une maladie chronique, on est en situation de traitement unique : le DP est la **maladie**. S'il s'agit de la première administration d'un traitement répétitif, le DP est un code **Z**.

**Modifier** un traitement pendant un bilan ne change rien : le séjour reste une surveillance. Seule exception prévue par le guide : le patient **diabétique** dont toute la prise en charge est réévaluée, avec changement de stratégie, sur critères précis (chapitre VI, point 1.2.3).

## 2.4 Situation de surveillance

| Règle | Ce que le bilan trouve | DP | DR |
|---|---|---|---|
| **S1** | **Rien de nouveau** | Code Z : Z08, Z09… | **La maladie surveillée**, si elle répond à la définition |
| **S2, S3** | Rien de nouveau, patient **greffé** ou porteur d'un **stent**, d'un pontage, d'une valve | **Z94.-**, **Z95.-** | Idem |
| **SD1** | Une **complication** ou une nouvelle métastase | **Ce qui est découvert** | Aucun |
| **SD2** | Une **récidive** de cancer | **Le cancer** | Aucun |

Une découverte **sans rapport** avec la maladie surveillée (des calculs biliaires lors d'un contrôle de cancer) ne change pas le DP : la surveillance reste **négative**, et la découverte est un **DAS**.

> 📌 **Règle de l'établissement : pour les bilans, privilégier les codes Z.** Bilan d'une maladie chronique connue et traitée : **Z09.-** en DP, la maladie en DR. Bilan préopératoire : **Z04.802**. Voir le [module 04](../04-insuffisance-renale/02-codage-pmsi.md).

### Le « bilan » d'un cancer

| Moment | Résultat | DP |
|---|---|---|
| **Premier** bilan d'extension, avant traitement | Quel qu'il soit | Le **cancer primitif** (D9) |
| Plus tard, pendant ou après le traitement | Rien de nouveau | **Z08.-**, DR le cancer |
| Plus tard | Nouvelle métastase | **La métastase** (SD1) |
| En rémission complète | Récidive | **Le cancer** (SD2) |

### Quand une maladie chronique peut-elle être le DP ?

Le guide en donne la liste fermée : premier diagnostic (D1), poussée aigüe (D5), bilan initial d'extension d'un cancer (D9), rupture de prise en charge chez le diabétique, traitement unique (règles T), récidive (SD2), et éventuellement décès. **Dans tous les autres cas**, le DP est un code Z ou la complication.

## 2.5 Les cas difficiles

### Deux motifs d'admission

| Règle | Situation | DP |
|---|---|---|
| **M1** | Un des deux problèmes a mobilisé **l'essentiel** des soins | Celui-là |
| **M2** | Efforts **vraiment comparables**, prouvés par le dossier | Au choix de l'établissement |

L'autre problème est un DAS. Le guide précise que cette situation « ne peut être que rare » : avant d'invoquer M2, on relit le motif d'admission.

> ⚠️ **On ne choisit pas le DP selon le tarif.** Le choix libre n'existe qu'avec M2, et le dossier doit montrer que les deux prises en charge étaient équivalentes.

### Le soin prévu n'a pas eu lieu

Un patient programmé ne peut finalement pas recevoir le soin prévu.

- La cause de l'annulation est **explorée ou traitée** : elle est le **DP**, avec **Z53.-** en DAS.
- Elle n'a demandé qu'une surveillance, sans maladie trouvée : DP **Z53.-**, ce qui est rare.
- Simple consultation, panne de matériel : **aucun RUM**.

### Plusieurs unités

Chaque RUM a **son** DP, choisi pour **son** unité. Deux unités qui poursuivent le même traitement ont le même DP. Le DP du séjour entier est ensuite choisi par le logiciel de groupage : voir le [module 00](../00-pmsi-t2a/02-financement-t2a.md#23-le-groupage-du-rss-au-ghm).

## 2.6 Le DR : pour quelle maladie ?

Le DR complète un DP trop vague. Il faut **trois conditions**, toutes nécessaires :

1. le DP est un **code Z** ;
2. le DR est une maladie **chronique ou de longue durée**, un **état permanent** ou une maladie justifiant des soins palliatifs, **présent** pendant le séjour ;
3. il répond à la question « **pour quelle maladie ou état** la prise en charge enregistrée comme DP a-t-elle été effectuée ? ».

| DP | Un DR ? |
|---|---|
| Z51.-, Z08, Z09 | **Le plus souvent oui** : la maladie traitée ou surveillée |
| Z04.801 (sommeil) | **Oui** : l'apnée du sommeil, ou à défaut le ronflement |
| Z04.802 (bilan préopératoire) | **Non**, sauf cas particulier. Une affection découverte est un DAS |
| Z80 à Z87 (antécédent) | **Jamais** |
| Z43.3 (fermeture de stomie) après une maladie **guérie** | **Non** : la maladie n'existe plus |
| Z42.1 (reconstruction du sein) | **Oui** : Z85.3 ou Z90.1, un état permanent |
| Un code qui n'est **pas** en Z | **Jamais** |

Un DR ne peut pas être une **affection aigüe**, sauf une hémopathie maligne, ni une maladie suspectée puis écartée.

> ⚠️ **DR ou DAS, pas l'un pour l'autre.** Le DR fait partie du **motif** du séjour. Le DAS est un problème **en plus**. Une maladie placée en DR n'est pas recopiée en DAS dans le même RUM.

## 2.7 Les DAS : trier sans oublier

Un diagnostic associé est **significatif** s'il coexiste avec le DP et :

- s'il est **pris en charge** pour le diagnostic : examen, avis d'un spécialiste ou d'un auxiliaire médical ;
- **ou** s'il est **traité** : médicament (« y compris la simple poursuite d'un traitement suivi à domicile »), geste, soins d'escarre, régime, kinésithérapie ;
- **ou** s'il **alourdit** la prise en charge d'une autre affection : handicap sévère, par exemple.

> 📖 « L'enregistrement dans le résumé d'unité médicale d'une affection correspondant à la définition d'un DAS est **obligatoire**. » Ce n'est pas une option selon l'effet sur le tarif.

| À coder | À ne pas coder |
|---|---|
| L'hypertension dont le traitement est poursuivi | L'antécédent guéri, sauf code Z utile |
| Le diabète surveillé et traité | La maladie stabilisée dont personne ne s'est occupé |
| La plaie suturée **aux urgences** avant l'admission | Le facteur de risque sans aucune prise en charge |
| La complication apparue dans l'unité | L'hypothèse écartée |
| La difficulté sociale qui a mobilisé l'assistante sociale (Z55 à Z65) | Le symptôme habituel de la maladie déjà codée |

### Les diagnostics associés « par convention »

On les code même s'ils ne répondent pas à la définition du DAS, parce que le guide le demande.

| Situation | Ce qu'on ajoute |
|---|---|
| Code **dague †** et code **astérisque \*** | **Les deux** codes. En DP ou DR, celui qui correspond le mieux à la prise en charge |
| **Séquelle** | La manifestation d'abord, puis « séquelles de… » en associé |
| **Complication d'un acte** | La nature de la complication, puis le code **T80 à T88**, puis la circonstance **Y60 à Y84** |
| **Accident**, chute | La cause externe **V, W, X** |
| **Germe**, résistance | **B95 à B98**, **U82 à U84** |
| Patient **détenu** | **Z65.1** |
| Soin prévu non réalisé | **Z53.-** |

> ⚠️ **Complication d'un acte : la nature d'abord.** Abcès de paroi après appendicectomie : **L02.2 + T81.4 + Y83.6**. T81.4 seul ne dit pas de quoi il s'agit, et il est interdit en DP.

### Les codes Z redondants

Quand un **acte CCAM** décrit déjà le soin, on n'ajoute pas le code Z correspondant en DAS dans le même RUM : pas de **Z51.30** avec l'acte de transfusion, pas de **Z95.0** avec la pose du stimulateur, pas de **Z96.6** avec la pose de la prothèse.

## 2.8 Les erreurs les plus fréquentes

| Erreur | Pourquoi c'est faux | Correction |
|---|---|---|
| Garder le symptôme en DP alors que la cause est trouvée | Règle D1 | La maladie |
| Coder la cause **supposée** d'un symptôme | Suspicion non confirmée | Le symptôme (D2) |
| DP = cancer pour un contrôle normal | Surveillance négative (S1) | Z08.-, DR le cancer |
| DP = Z51.30 pour une transfusion pendant un bilan d'anémie | Le motif était le diagnostic | La cause de l'anémie, et l'acte |
| DP = complication survenue au 3e jour | Absente à l'admission | DAS |
| DR avec un DP qui n'est pas en Z | Interdit | Mettre en DAS si la définition est remplie |
| Recoder la fracture lors de l'ablation du matériel | La fracture est consolidée | **Z47.0** seul, sans la fracture |
| E11.90 pour un diabétique sous comprimés, passé à l'insuline le temps d'une anesthésie | Réservé à l'insuline **au long cours** | **E11.98** |
| N30.0 devant un examen d'urines positif sans signe | Pas de cystite sans signes fonctionnels | Demander au médecin ; s'il la retient et la prend en charge, **N39.0** |
| Escarre décalée d'un stade | Le dernier chiffre n'est pas le stade | **L89.0** = stade I, **L89.1** = stade II, L89.2 = III, L89.3 = IV |

## 2.9 Ce qui change en 2027

Dans la version **provisoire** du guide 2027, les règles D, T, S et M sont les mêmes. Les nouveautés viennent de la réforme de la dialyse et de la radiothérapie :

- **DR** : il peut désormais être une affection aigüe dans un cas de plus, la radiothérapie dite « **symptomatique** ». Si l'irradiation traite un symptôme et non la tumeur, c'est ce symptôme qu'on code, et le cancer passe en diagnostic associé ;
- **Diagnostics associés** : pour les séquences de dialyse et les épisodes de radiothérapie, ils peuvent décrire des **caractéristiques du patient** (obésité, handicap…). Cette tolérance ne vaut **pas** pour les hospitalisations ;
- **Codes** : Z49.3 à Z49.5 pour la dialyse, Z51.02 pour la radiothérapie. Voir le [module 04](../04-insuffisance-renale/02-codage-pmsi.md).

➡️ Suite : [Arbres de décision](03-arbres-decision.md)
