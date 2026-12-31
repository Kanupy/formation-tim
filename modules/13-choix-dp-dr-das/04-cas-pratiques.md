# 4. Cas pratiques

Pour chaque cas : nommer d'abord la **situation** (diagnostic, traitement, surveillance), puis choisir le **DP**, chercher un **DR**, trier les **DAS**. Les corrigés sont repliés. Tous les dossiers sont fictifs.

> 💡 Une façon de travailler à plusieurs : chacun note son DP **et la règle** qui le justifie, avant d'ouvrir le corrigé. Les désaccords sont les moments les plus utiles.

---

## Série A : situation de diagnostic

Le patient arrive avec un symptôme ou un résultat anormal.

### Cas 1 : la fatigue qui cache autre chose

Une femme de 74 ans est hospitalisée pour une grande fatigue et une anémie. La coloscopie trouve un cancer du côlon ascendant. L'anémie par carence en fer, due au saignement de la tumeur, est traitée. L'opération est prévue un mois plus tard.

<details>
<summary>Corrigé</summary>

- **DP : C18.2** (cancer du côlon ascendant), règle **D1** : la cause est trouvée. Peu importe que le traitement soit remis à plus tard.
- **DAS : D50.0**, anémie par carence en fer due à un saignement chronique : elle a été traitée.
- Pas de DR : le DP n'est pas un code Z.
- La fatigue ne se code pas : elle est expliquée.

</details>

### Cas 2 : tout est normal

Un homme de 45 ans est hospitalisé pour douleurs abdominales. Les examens sont normaux et la douleur disparaît en 48 heures. Conclusion : « douleurs abdominales sans cause retrouvée ».

<details>
<summary>Corrigé</summary>

- **DP : R10.4**, règle **D2** : sans cause trouvée, le symptôme est le DP, **même s'il a disparu**.
- Pas de code Z, donc pas de DR.

</details>

### Cas 3 : l'embolie pulmonaire écartée

Une femme de 58 ans est hospitalisée pour une douleur thoracique. « Suspicion d'embolie pulmonaire. » L'angioscanner est normal. Aucune cause n'est retenue à la sortie.

<details>
<summary>Corrigé</summary>

- **DP : R07.4**, douleur thoracique (règle **D2**).
- **Ni I26.-**, puisque l'embolie est écartée, **ni Z03.5** : le symptôme est plus précis que « mise en observation pour suspicion ».

</details>

### Cas 4 : la nuit d'enregistrement

Un homme de 52 ans passe une nuit programmée pour un enregistrement polysomnographique, à cause de ronflements. Conclusion : syndrome d'apnées du sommeil.

<details>
<summary>Corrigé</summary>

- **DP : Z04.801**, règle **D3** : le code est imposé, quel que soit le résultat.
- **DR : G47.3**, apnée du sommeil.
- Si l'examen avait été normal : même DP, et **DR R06.5**, le code qui contient le ronflement.

</details>

### Cas 5 : la coloscopie de contrôle familial

Un homme de 50 ans, dont le père a eu un cancer du côlon, est hospitalisé pour une coloscopie. Il n'a aucun symptôme.

1. La coloscopie est normale.
2. Même patient, mais on retire un adénome du côlon sigmoïde.

<details>
<summary>Corrigé</summary>

- **1. DP : Z80.00**, l'antécédent familial de cancer digestif (règle **D4**). **Jamais de DR** derrière un antécédent. Ce n'est **pas** un dépistage au sens de la CIM-10 : pas de Z12.-.
- **2. DP : D12.5**, tumeur bénigne du côlon sigmoïde : une lésion est trouvée, elle devient le DP.

</details>

### Cas 6 : la bronchite chronique qui s'aggrave

Un homme de 69 ans, suivi pour une BPCO, est hospitalisé pour un essoufflement brutalement augmenté. Conclusion : « exacerbation de BPCO, sans infection ». Aérosols et corticoïdes pendant cinq jours.

<details>
<summary>Corrigé</summary>

- **DP : J44.1**, règle **D6** : cette poussée aigüe a **son propre code**.
- Le traitement inhabituel et transitoire **prouve** la poussée : il doit être retrouvé dans le dossier.
- Avec une infection aigüe des voies respiratoires inférieures, on irait vers **J44.0**.

</details>

### Cas 7 : un cancer connu, un signe nouveau

Une femme de 66 ans est traitée depuis un an pour un cancer du lobe supérieur du poumon. Elle est hospitalisée pour une faiblesse du bras droit. L'IRM découvre une métastase cérébrale.

<details>
<summary>Corrigé</summary>

- **DP : C79.3**, métastase cérébrale, règle **D7** : complication d'une maladie **déjà connue**.
- **DAS : C34.1**, le cancer primitif, toujours présent et traité.
- Comparer avec le cas 1 : là, le cancer n'était **pas** connu et c'est lui qu'on découvrait.

</details>

### Cas 8 : deux raisons d'entrer

Un homme de 81 ans est admis pour une détresse respiratoire. Le médecin conclut à une pneumopathie **et** à une décompensation cardiaque, toutes deux présentes à l'entrée. Le TIM hésite pour le DP.

<details>
<summary>Corrigé</summary>

- On relit d'abord : l'un des deux a-t-il mobilisé **l'essentiel** des soins ? Si oui, c'est le DP (règle **M1**).
- Seulement si les efforts sont **vraiment comparables**, et que le dossier le montre, l'établissement choisit (règle **M2**).
- L'autre problème est un **DAS** dans tous les cas.
- « Celui qui rapporte le plus » n'est **pas** un critère.

</details>

## Série B : situation de traitement

La maladie est déjà connue à l'entrée dans l'unité.

### Cas 9 : la perfusion qui n'est pas une chimiothérapie de cancer

Une femme de 34 ans vient en hôpital de jour pour sa perfusion d'infliximab, prescrite pour une maladie de Crohn du gros intestin.

<details>
<summary>Corrigé</summary>

- **DP : Z51.2**, règle **T1** : traitement répétitif. Dans la CIM-10, « chimiothérapie » veut dire « traitement par un produit chimique », pas seulement contre un cancer.
- **DR : K50.1**, la maladie traitée, chronique et présente.
- **Z51.1** serait faux : il est réservé aux tumeurs.

</details>

### Cas 10 : deux transfusions, deux codages

1. Un patient suivi pour une anémie réfractaire vient pour être transfusé, comme chaque mois.
2. Une patiente hospitalisée pour le bilan d'une anémie est transfusée le deuxième jour. Le bilan trouve un cancer de l'estomac.

<details>
<summary>Corrigé</summary>

- **1. DP : Z51.30**, **DR : D46.4**. Il vient **pour** la transfusion.
- **2. DP : le cancer de l'estomac** (C16.-), règle D1. La transfusion est codée par son **acte CCAM**. On n'ajoute **pas** Z51.30 en DAS : le guide le juge redondant.

</details>

### Cas 11 : l'ascite

Un homme de 61 ans, atteint d'une cirrhose alcoolique connue, vient pour une évacuation d'ascite, comme le mois dernier. Son traitement diurétique est poursuivi.

<details>
<summary>Corrigé</summary>

- **DP : R18**, règle **T2** : c'est une exception aux traitements répétitifs.
- **Pas de DR** : R18 n'est pas un code Z.
- **DAS : K70.3**, la cirrhose.

</details>

### Cas 12 : la prostate, avant et après l'analyse

Un homme de 72 ans est opéré d'un adénome de la prostate. Il sort au 3e jour. Une semaine plus tard, l'anatomopathologie trouve un foyer d'adénocarcinome.

<details>
<summary>Corrigé</summary>

- **DP : C61**, cancer de la prostate, et non N40. Le DP tient compte de **tous** les examens faits pendant le séjour, même si le résultat arrive après la sortie.
- En pratique : prévoir une **relecture** des séjours opérés quand l'anatomopathologie n'est pas encore arrivée.

</details>

### Cas 13 : refermer la colostomie

Il y a six mois, une femme de 63 ans a été opérée d'une perforation sur diverticule, avec colostomie. Elle revient pour la fermeture. L'infection est guérie.

<details>
<summary>Corrigé</summary>

- **DP : Z43.3**, règle **T7**. C'est un exemple du guide.
- **Pas de DR** : la perforation n'existe plus.
- On code aussi l'**acte** de fermeture.

</details>

### Cas 14 : le stimulateur, deux séjours

1. Un homme de 79 ans est hospitalisé pour la pose d'un stimulateur cardiaque, en raison d'un bloc auriculoventriculaire complet.
2. Huit ans plus tard, il revient pour changer le boîtier, dont la pile est usée.

<details>
<summary>Corrigé</summary>

- **1. DP : I44.2**, le bloc : à la première pose, le DP est la **cardiopathie**. Ni Z45.0 ni Z95.0 en DAS, l'acte suffit.
- **2. DP : Z45.0**, règle **T7**.

</details>

### Cas 15 : retirer les vis

Une femme de 40 ans revient un an après une fracture de la cheville, consolidée, pour l'ablation de la plaque et des vis.

<details>
<summary>Corrigé</summary>

- **DP : Z47.0**.
- On ne recode **pas** la fracture, ni en DP, ni en DR, ni en DAS : elle est guérie.

</details>

### Cas 16 : les berges douteuses

Une femme de 55 ans a été opérée il y a trois semaines d'un cancer du quadrant supéroexterne du sein. L'analyse montre des « berges douteuses ». Elle est réopérée. La nouvelle pièce ne contient aucune cellule cancéreuse.

<details>
<summary>Corrigé</summary>

- **DP : C50.4**, règle **T14** : c'est un **traitement unique en deux temps**. Le DP reste le cancer, même si la seconde pièce est saine.

</details>

### Cas 17 : la chimiothérapie annulée

Un homme de 64 ans, traité pour un cancer du côlon sigmoïde, vient pour sa cure de chimiothérapie. Il a de la fièvre à l'arrivée. La cure est annulée. Il est gardé 6 jours pour une pneumopathie, traitée par antibiotique.

<details>
<summary>Corrigé</summary>

- **DP : J18.9**, la pneumopathie : c'est la cause de l'annulation, et elle a été traitée.
- **DAS : Z53.0**, acte non effectué en raison d'une contre-indication.
- **DAS : C18.7** : le cancer est toujours là, il a pesé sur la décision et sur les soins.
- Pas de Z51.1 : la chimiothérapie n'a **pas** eu lieu.

</details>

## Série C : situation de surveillance

La maladie est connue et déjà traitée, ou en cours de traitement.

### Cas 18 : le contrôle de cancer, trois résultats

Un homme de 67 ans a été opéré l'an dernier d'un cancer du côlon sigmoïde. Le médecin écrit « cancer du sigmoïde, surveillance ». Il est hospitalisé pour le bilan prévu.

1. Tout est normal.
2. Rien sur le cancer, mais l'échographie découvre des calculs de la vésicule.
3. Le scanner montre une métastase du foie.

<details>
<summary>Corrigé</summary>

- **1. DP : Z08.0**, **DR : C18.7** (règle **S1**, surveillance négative).
- **2. Même DP, même DR**. Les calculs, sans rapport, sont un **DAS : K80.2**.
- **3. DP : C78.7**, la métastase (règle **SD1**, surveillance positive). **DAS : C18.7**. Plus de code Z en DP, donc plus de DR.
- Si le médecin écrivait « **antécédent** de cancer », on utiliserait **Z85.0** : c'est à **lui** de trancher, pas au TIM.

</details>

### Cas 19 : le traitement modifié pendant le bilan

Une femme de 38 ans, suivie pour une maladie de Crohn du gros intestin traitée par médicaments, est hospitalisée une journée pour son bilan annuel. Pas de poussée, rien de nouveau. Le médecin augmente la dose du traitement.

<details>
<summary>Corrigé</summary>

- **DP : Z09.2**, **DR : K50.1** (règle **S1**).
- Modifier le traitement **ne transforme pas** une surveillance en traitement : K50.1 ne passe pas en DP.
- 📌 Privilégier un code Z pour un bilan est aussi la règle de l'établissement.

</details>

### Cas 20 : le porteur de stent

Un homme de 60 ans, porteur d'un stent coronaire posé il y a un an, est hospitalisé pour un bilan de contrôle programmé. Aucune anomalie nouvelle.

<details>
<summary>Corrigé</summary>

- **DP : Z95.5**, règle **S3** : ce code s'impose pour la surveillance négative d'un porteur d'implant coronaire. Z09.- serait moins précis.
- **DR : I25.1**, la maladie coronaire, chronique et surveillée.
- Si le bilan trouvait une **nouvelle sténose significative**, elle deviendrait le DP.

</details>

## Série D : les diagnostics associés

Le DP est donné ou facile. Tout l'enjeu est dans les DAS.

### Cas 21 : l'appendicite et son abcès

Une femme de 29 ans a été opérée de l'appendicite il y a dix jours. Elle est réadmise pour un abcès de la paroi, drainé au bloc.

<details>
<summary>Corrigé</summary>

- **DP : L02.2**, l'abcès : on privilégie la **nature** de la complication.
- **DAS : T81.4** (infection après un acte) et **Y83.6** (la circonstance).
- **T81.4 est interdit en DP.** L'appendicite ne se code plus : elle est guérie.
- Penser à **Y95** si le médecin retient une infection liée aux soins à l'hôpital.

</details>

### Cas 22 : l'infarctus cérébral en gastroentérologie

Un homme de 70 ans est admis en gastroentérologie pour une pancréatite aigüe. Au 4e jour, il fait un infarctus cérébral. Il est muté en neurologie, où il est traité. La pancréatite est encore surveillée.

<details>
<summary>Corrigé</summary>

- **RUM de gastroentérologie. DP : K85.-**, la pancréatite. **DAS : I63.-**, l'infarctus cérébral : apparu dans l'unité, il ne peut pas être son DP.
- **RUM de neurologie. DP : I63.-** : il était présent à l'entrée **dans cette unité** et a motivé la mutation. **DAS : K85.-**.
- Le DP du **séjour** est choisi par le logiciel de groupage. Le TIM ne modifie pas un RUM pour l'orienter.

</details>

### Cas 23 : l'épilepsie d'après AVC

Une femme de 77 ans, qui a eu un infarctus cérébral il y a trois ans, est hospitalisée pour une crise. Conclusion : « épilepsie séquellaire de l'infarctus cérébral ».

<details>
<summary>Corrigé</summary>

- **DP : G40.-**, l'épilepsie, avec la forme précisée par le médecin.
- **DAS : I69.3**, séquelles d'infarctus cérébral.
- **Pas de I63.-** : l'infarctus n'est plus en phase aigüe. **Pas de Z86.70** non plus : ce code suppose qu'il ne reste **aucune** séquelle.

</details>

### Cas 24 : trier une liste

Un homme de 75 ans est opéré d'une arthrose du genou (prothèse). Dans le dossier :

1. diabète de type 2 sous metformine, remplacée par l'insuline pendant trois jours ;
2. hypertension, traitement poursuivi ;
3. ulcère de l'estomac « il y a 20 ans », sans traitement ;
4. maladie de Parkinson traitée ;
5. « état grabataire » noté le lendemain de l'opération ; il marche au 4e jour ;
6. potassium à 3,4 mmol/L, sans commentaire ;
7. une fille « très présente », sans intervention sociale.

Que codez-vous en DAS ?

<details>
<summary>Corrigé</summary>

- **1. Oui, E11.98.** L'insuline est transitoire : E11.90 est réservé à l'insuline au long cours.
- **2. Oui, I10** : poursuivre le traitement est une prise en charge.
- **3. Non** : antécédent guéri, sans prise en charge.
- **4. Oui, G20** : maladie chronique traitée.
- **5. Non** : un état transitoire après une opération n'est pas un état grabataire (**R26.30** suppose la chronicité).
- **6. Non** : résultat ni commenté ni traité.
- **7. Non** : aucun problème pris en charge.
- Pas de **Z96.6** pour la prothèse posée ce jour-là : l'acte le dit déjà.

</details>

## Série E : deux dossiers complets

Ici, l'information est dispersée, comme dans la réalité. Lire toutes les pièces avant de répondre.

### Dossier 1 : Mme B., 84 ans, chirurgie orthopédique

**Mouvements.** Arrivée aux urgences le 3 mars, admise en orthopédie le jour même. Sortie le 14 mars vers un établissement de SMR.

**Urgences, 3 mars.** Vit chez elle avec son mari. Retrouvée au sol, circonstances inconnues. Fracture fermée du col du fémur gauche. Plaie du cuir chevelu, suturée. Scanner cérébral normal.

**Observation d'entrée.** Maladie d'Alzheimer à début tardif, avec démence, aide pour tous les repas. Fibrillation atriale permanente sous apixaban depuis 4 ans. Hypertension sous amlodipine. Cholécystectomie en 1998. Traitements habituels poursuivis, apixaban suspendu puis repris au 3e jour.

**Compte rendu opératoire, 4 mars.** Prothèse de hanche. Pas d'incident. « Pertes sanguines habituelles pour cette intervention. »

**Biologie.** Hémoglobine 12,4 g/dL à l'entrée, 8,9 le 5 mars. Potassium à 3,3 le 6 mars, normal le 7, sans commentaire ni traitement.

**Prescriptions.** Deux concentrés de globules rouges le 5 mars. Compléments nutritionnels à partir du 8 mars.

**Suivi médical.** 5 mars : « Agitée, désorientée, bien plus que d'habitude : syndrome confusionnel sur démence. Surveillance, traitement ponctuel. » 7 mars : « Mollet douloureux, suspicion de phlébite. Écho-doppler normal. » 9 mars : « Escarre du sacrum de stade II. »

**Transmissions.** Soins d'escarre chaque jour à partir du 9 mars. Diététicienne, 8 mars : « 47 kg, contre 52 il y a un mois. IMC 19. Mange la moitié des repas. »

**Courrier de sortie.** « Fracture du col du fémur gauche opérée. Suites simples. »

Quel DP ? Quels DAS ? Quelles questions posez-vous ?

<details>
<summary>Corrigé</summary>

**Situation** : traitement. La fracture est diagnostiquée aux urgences, la patiente est admise pour être opérée.

**DP : S72.00**, fracture fermée du col du fémur (règle **T3**). Pas de DR.

| Information | Décision | Code |
|---|---|---|
| Plaie du cuir chevelu | **DAS** : traitée aux urgences | **S01.0** |
| Chute | **Par convention** : cause externe | **W19.-**, à compléter (lieu, activité) |
| Démence de la maladie d'Alzheimer | **DAS** : elle alourdit les soins. Astérisque **et** dague | **F00.1** et **G30.1** |
| Confusion sur démence | **DAS** : nommée par le médecin, surveillée, traitée | **F05.1** |
| Fibrillation atriale permanente | **DAS** | **I48.2** |
| Anticoagulant au long cours, suspendu puis repris | **DAS** : il a fallu le gérer | **Z92.1** |
| Hypertension | **DAS** : traitement poursuivi | **I10** |
| Escarre de stade II | **DAS** : retenue par le médecin, soignée | **L89.1** |
| Hémoglobine à 8,9, deux concentrés | **Pas D62** : les pertes sont « habituelles » (voir le [module 05](../05-anemies/02-codage-pmsi.md#23-d62-lanemie-aigue-apres-une-intervention)). La transfusion est codée par son acte | |
| Potassium à 3,3 | **Non** : ni commenté, ni traité | |
| Suspicion de phlébite | **Non** : écartée | |
| Cholécystectomie | **Non** : antécédent sans effet | |
| Poids, IMC, compléments | **Question au médecin** | Voir ci-dessous |

**La question** : « Poids passé de 52 à 47 kg en un mois, IMC à 19, moitié des repas consommée, compléments prescrits le 8 mars. Retenez-vous un diagnostic nutritionnel ? Si oui, lequel et avec quel degré de sévérité ? »

Les critères du guide sont réunis chez cette patiente de plus de 70 ans, et un IMC inférieur à 20 oriente vers une forme sévère (**E43**). Mais tant que le médecin ne l'a pas écrit, **on ne code pas**.

**Ce qu'apprend ce dossier** : le courrier disait « suites simples ». S'y limiter faisait perdre la confusion, l'escarre et la plaie. À l'inverse, coder D62 parce qu'il y a eu une transfusion aurait été une erreur.

</details>

### Dossier 2 : M. R., 68 ans, deux unités

**Mouvements.** Gastroentérologie du 10 au 16 mai, puis mutation en chirurgie digestive du 16 au 31 mai. Retour à domicile.

**Motif d'entrée.** Envoyé par son médecin traitant pour essoufflement et pâleur. Hémoglobine à 7,1 g/dL.

**Observation d'entrée.** Diabète de type 2 sous metformine. Hypertension sous ramipril. Tabac arrêté il y a 20 ans. Appendicectomie dans l'enfance.

**Gastroentérologie.** « Anémie par carence en fer, par saignement chronique. » Deux concentrés de globules rouges le 11 mai. Coloscopie le 13 mai : tumeur du côlon ascendant, biopsies. Scanner le 14 mai : « nodule du foie de 8 mm, d'allure bénigne, à contrôler par IRM ». Conclusion : tumeur du côlon, à opérer. Traitements habituels poursuivis.

**Anatomopathologie des biopsies, reçue le 18 mai.** Adénocarcinome du côlon.

**Chirurgie.** Hémicolectomie droite le 17 mai. Metformine remplacée par de l'insuline du 17 au 21 mai, puis reprise. Ramipril poursuivi. Fer prescrit, hémoglobine contrôlée tous les trois jours. 24 mai : « abcès de la paroi », ouvert et drainé, antibiotique. IRM du foie le 28 mai, conclusion reprise par le chirurgien : « hémangiome du foie, bénin, pas de traitement ».

Que contient chaque RUM ?

<details>
<summary>Corrigé</summary>

**RUM 1, gastroentérologie.** Situation de **diagnostic**.

- **DP : C18.2**, cancer du côlon ascendant (règle **D1**). La biopsie a été faite dans cette unité : son résultat compte, même s'il arrive le 18 mai, après la mutation.
- **DAS** : **D50.0** (anémie, traitée), **E11.98** (diabète sous comprimés), **I10**.
- **Pas de Z51.30** : le patient n'est pas venu pour être transfusé. On code l'acte.
- **Pas de C78.7** : aucun médecin ne parle de métastase. À ce stade, le nodule est une image non expliquée.

**RUM 2, chirurgie.** Situation de **traitement**.

- **DP : C18.2** (règle **T3**). Même DP que l'unité précédente, et c'est normal.
- **DAS** : **L02.2 + T81.4 + Y83.6** pour l'abcès de paroi, **E11.98**, **I10**, **D50.0** (fer et contrôles).
- **E11.98 et non E11.90** : l'insuline n'a duré que le temps de l'opération.
- **DAS : D13.4**, l'hémangiome du foie : il a été **exploré** par IRM dans cette unité, et le médecin le retient. Être bénin et sans traitement ne suffit pas à l'écarter. Le guide réserve D18.0 aux hémangiomes superficiels et demande, pour un organe profond, le code de tumeur bénigne de l'organe.

**Pour les deux RUM** : pas de tabac (arrêté depuis 20 ans, aucune prise en charge), pas d'appendicectomie.

**Au niveau du séjour** : le logiciel retient le RUM de chirurgie, le premier qui contient un acte opératoire classant.

**Ce qu'apprend ce dossier** : sans l'anatomopathologie, le premier RUM aurait été codé « tumeur » sans précision. Il faut **revenir** sur les dossiers dont un résultat manque.

</details>

➡️ Suite : [Références et glossaire](05-references.md)
