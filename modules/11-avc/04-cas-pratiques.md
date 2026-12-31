# 4. Cas pratiques

Pour chaque cas : proposer **DP, DR, DAS**, les **actes** principaux et les points à vérifier auprès du médecin. Tous les dossiers sont fictifs.

---

## Cas 1 : thrombolyse, thrombectomie, puis une fausse route

Mme A., 72 ans, FA **permanente** connue, HTA traitée. À 8 h, elle ne bouge plus le côté droit et ne parle plus. IRM avec séquences de diffusion, de perfusion et angio-IRM : infarctus sylvien gauche, **occlusion M1**. **Ténectéplase** intraveineuse à 9 h 40, puis **thrombectomie mécanique** dans le même hôpital : recanalisation TICI 2b.

En USINV, la surveillance montre une **hémiparésie droite** et une **aphasie** toujours présentes au 6ᵉ jour. Test de déglutition anormal : alimentation mixée. Au 3ᵉ jour, fièvre, foyer de la base droite : le médecin conclut à une **pneumopathie d'inhalation**, traitée par antibiotiques. Anticoagulant repris au 8ᵉ jour. Sortie en SMR après 12 nuits. Conclusion : « AVC ischémique sylvien gauche **cardio-embolique** ».

<details>
<summary>Corrigé</summary>

- **DP : I63.4**, embolie d'une artère **cérébrale** (M1 = artère cérébrale moyenne).
- **DAS : G81.00** (hémiparésie de plus de 24 heures), **R47.00** (aphasie de plus de 24 heures), **J69.0**, **I48.2**, **I10**, **R13**.
- **Actes : EAJF341**, **ACQJ001**. **Rien** pour la ténectéplase : EANF002 décrit une fibrinolyse **in situ**.
- **Racine 01K03**, à cause de EAJF341.
- **CMA** : J69.0 (4) et G81.00 (3) comptent. R47.00 et I48.2 sont **exclus** par le DP. R13 et I10 ne sont pas des CMA. Séjour de 12 nuits : **01K034**.

</details>

---

## Cas 2 : vingt minutes sans parler

M. B., 68 ans, tabagique. Pendant vingt minutes, il ne trouve plus ses mots et lâche sa tasse de la main droite. À l'arrivée, l'examen est normal. L'IRM ne montre **aucune lésion récente**. L'angio-IRM trouve une **sténose de 75 % de la carotide interne gauche**. Conclusion : « AIT sylvien gauche sur sténose carotidienne ». Il sort après 2 nuits sous antiagrégant. Une **endartériectomie** est programmée la semaine suivante.

1. Comment coder ce séjour ?
2. Et le séjour de chirurgie, sans nouvel accident ?

<details>
<summary>Corrigé</summary>

**1. Séjour pour AIT**

- **DP : G45.1** (territoire carotidien), et non G45.9.
- **DAS : I65.2**, la sténose carotidienne. Elle est ici **permise**, car il n'y a pas d'infarctus. Puis **R47.01** (aphasie de moins de 24 heures) et **G83.2** (bras).
- **Racine 01M16** (moins de 80 ans). Avec 2 nuits : **01M16T**.

**2. Séjour de chirurgie**

- **DP : I65.2**. **DAS : Z86.60**, antécédent d'**AIT** (Z86.70 est réservé à l'AVC).
- **Acte** : code d'endartériectomie de la bifurcation carotidienne selon la technique, par exemple **EBFA012**. Racine **01C06**.

**Et si l'IRM avait montré un petit infarctus récent ?** DP **I63.-**, même après vingt minutes de symptômes, et **plus de I65.2**.

</details>

---

## Cas 3 : hématome sous anticoagulant

M. C., 84 ans, sous **apixaban** pour une FA permanente, dose respectée. Trouvé dans le coma. Scanner : volumineux hématome **capsulo-thalamique** droit avec **engagement** temporal. Antidote administré. Après avis neurochirurgical, pas d'intervention. Il décède le lendemain.

<details>
<summary>Corrigé</summary>

- **DP : I61.0**, hémorragie hémisphérique **sous-corticale**, c'est-à-dire profonde.
- **DAS : D68.3** et **Y44.2** (traitement pris comme prescrit), **G93.5** (engagement), **R40.28** (coma, sans précision de stade), **I48.2**.
- **Pas de Z92.1** : le code exclut les situations avec hémorragie.
- **Racine 01M36E** : décès en moins de 2 jours, GHM sans niveau de sévérité.

**Et s'il avait survécu ?** Dans la racine 01M30, D68.3, G93.5, R40.28 et I48.2 sont **tous exclus** par le DP I61.0. Une hémiplégie de plus de 24 heures (**G81.00**, niveau 3) aurait compté.

</details>

---

## Cas 4 : le mal de tête en coup de tonnerre

Mme D., 49 ans. Céphalée brutale, scanner : hémorragie sous-arachnoïdienne. L'artériographie trouve un **anévrisme rompu de l'artère communicante antérieure**. **Embolisation** par coils le jour même. Au 2ᵉ jour, somnolence : **hydrocéphalie communicante**, traitée par **dérivation ventriculaire externe**. Retour à domicile après 21 nuits, sans déficit.

<details>
<summary>Corrigé</summary>

- **DP : I60.2**, l'artère de l'anévrisme donne le 4ᵉ caractère.
- **DAS : G91.0**, hydrocéphalie communicante (niveau 4, compte).
- **Pas de I67.1** : ce code décrit un anévrisme **non rompu**.
- **Actes : EASF010** (un seul anévrisme, période aiguë hémorragique) et **ABCB001** (dérivation externe).
- **Racine 01C04** : ABCB001 est un acte opératoire de la liste des craniotomies, et la chirurgie passe avant l'embolisation. Sans la dérivation, le séjour irait en **01K07**.

**Trois mois plus tard**, elle revient pour une artériographie de contrôle, normale, sans séquelle : DP **Z86.70**, sans DR.

</details>

---

## Cas 5 : une nuit ailleurs

M. E., 61 ans, est admis à l'hôpital A pour un infarctus sylvien droit. Il y reçoit l'altéplase, puis part au centre B pour une **thrombectomie**. Il passe **une nuit** en B, revient en A le lendemain matin et y reste 7 nuits.

1. Combien de séjours pour A ? Où code-t-on la thrombectomie ?
2. Et s'il était resté 3 nuits en B, avant de revenir en A ?

<details>
<summary>Corrigé</summary>

**1. Une seule nuit en B : prestation interétablissement**

- **A : un seul séjour**, non interrompu. DP **I63.-**, acte **EAJF341**, et **Z75.80** en DAS.
- **B** produit un RSS avec entrée et sortie en mode **0** (transfert provisoire) et facture la prestation à A.

**2. Trois nuits en B : transferts définitifs**

- A clôt son premier séjour, B code le sien avec EAJF341, puis A ouvre un **nouveau** séjour.
- **DP : I63.- dans les trois séjours** : le patient n'a jamais quitté le MCO, l'AVC est donc toujours aigu.

</details>

---

## Cas 6 : une crise, deux mois après

Mme A. (cas 1) est rentrée chez elle après la rééducation. Deux mois après l'AVC, elle fait une crise convulsive : secousses du bras droit, puis perte de conscience. Scanner : pas de lésion nouvelle. Le neurologue retient une **épilepsie focale séquellaire de l'infarctus**, avec crise secondairement généralisée, et débute un traitement. Elle garde une **hémiplégie droite spastique** et une **aphasie**, prises en charge pendant le séjour. Sortie après 4 nuits.

<details>
<summary>Corrigé</summary>

- **DP : G40.1** : épilepsie focale symptomatique, crises partielles simples « évoluant vers des crises secondairement généralisées ». Si la conscience est altérée **dès le début** de la crise, c'est **G40.2** : vérifier avec le neurologue.
- **DAS : G81.1** (hémiplégie spastique), **R47.02** (aphasie ancienne), **I69.3** (séquelles d'infarctus).
- **Pas de I63.4** : elle est passée par le SMR et son domicile. « Deux mois seulement » n'y change rien.
- **Racine 01M25**. G81.1 (2) et R47.02 (2) **comptent** cette fois, car le DP n'est plus un AVC : **01M252**. Les deux codes ne s'additionnent pas.

</details>

---

## Cas 7 : deux bilans à un an

Deux patients sont hospitalisés pour leur bilan à un an d'un infarctus cérébral. Aucune anomalie nouvelle.

- **M. F.** garde une **hémiparésie droite spastique**, évaluée pendant le séjour.
- **Mme G.** a totalement récupéré.

<details>
<summary>Corrigé</summary>

- **M. F. : DP Z09.8** (code Z de surveillance), **DR I69.3**, **DAS G81.1**.
- **Mme G. : DP Z86.70**, **sans DR**. Racine **01M32Z**.

**Deux erreurs classiques** : mettre **I63.-** en DP, comme si l'AVC était aigu, ou mettre **I69.3** en DP, ce qui mène à la CMD 90.

**Et si le bilan de M. F. découvrait une dépression ?** La surveillance devient **positive** : DP **F32.-**, DAS G81.1 et I69.3.

</details>

---

## Cas 8 : l'AVC survient à l'hôpital

Mme H., 86 ans, est opérée d'une fracture du col du fémur. Au 3ᵉ jour, paralysie brutale du **bras et de la jambe gauches** et dysarthrie. Scanner : infarctus sylvien droit récent. Le mécanisme n'est pas précisé. Le déficit persiste. Elle reste dans l'unité d'orthopédie, 15 nuits au total.

<details>
<summary>Corrigé</summary>

- **DP : S72.0-**, le motif d'admission. L'AVC est survenu **pendant** le séjour.
- **DAS : I63.5** (niveau 4), **G81.00** (3), **R47.1** (2).
- Ici, **tous comptent**, puisque le DP n'est pas un AVC.
- **Question au médecin** : quel est le mécanisme ? I63.3, I63.4 et I63.5 ont le même niveau, mais le code doit être juste.

**Et si elle avait été mutée en USINV ?** L'AVC serait le **DP du RUM d'USINV**, car il motive l'admission dans cette unité.

</details>

---

## Cas 9 : l'hématome qui prend son temps

M. K., 81 ans. Depuis trois semaines, maux de tête et confusion croissante. Pas de chute retrouvée, malgré une recherche attentive. Scanner : hématome sous-dural **chronique** gauche, évacué par **craniotomie**. Le médecin note « syndrome confusionnel aigu dû à l'hématome », sans démence. Il récupère bien. Sortie après 7 nuits.

<details>
<summary>Corrigé</summary>

- **DP : I62.0**. Chronique et sans traumatisme précisé : c'est la règle AGORA n° 21760. Si une chute était en cause : **S06.5-**.
- **DAS : F05.0** (niveau 3, compte).
- **Acte : ABJA003**, évacuation d'un hématome sous-dural chronique **unilatéral**, par craniotomie.
- **Racine 01C04**, niveau 3 : **01C043**.

</details>

---

## Quiz express

1. Déficit de 30 minutes, lésion récente à l'IRM : AIT ou infarctus ?
2. « Occlusion M2 cardio-embolique » : quel code ?
3. Transfert vers un autre hôpital MCO au 5ᵉ jour : I63.- ou I69.- en DP ?
4. Réhospitalisation 3 semaines après l'AVC, après un retour à domicile, avec une hémiplégie : I63.- ou I69.- ?
5. Thrombolyse intraveineuse : quel code CCAM ?
6. Parésie du visage et du bras gauches : quels codes ?
7. DP infarctus : l'aphasie de plus de 24 heures compte-t-elle comme CMA ?
8. I69.3 peut-il être en DP ?
9. Antécédent d'AIT : Z86.70 ?
10. Soins palliatifs dès la prise en charge initiale d'un infarctus : DP et DR ?

<details>
<summary>Réponses</summary>

1. **Infarctus**, I63.-.
2. **I63.4** : M2 est une branche de l'artère cérébrale moyenne.
3. **I63.-** : le patient n'a pas quitté le MCO.
4. **I69.-**, en DAS, avec le code de l'hémiplégie.
5. **Aucun**.
6. **G83.6 + G83.2**.
7. **Non**, elle est exclue. On la code quand même.
8. **Non** : CMD 90. Il va en DAS ou en DR.
9. **Non** : **Z86.60**.
10. DP **Z51.5**, DR **I63.-**.

</details>

➡️ Suite : [Références et glossaire](05-references.md)
