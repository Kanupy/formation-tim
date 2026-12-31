# 4. Cas pratiques

Pour chaque cas : proposer **DP, DAS**, les **actes** principaux et, quand c'est demandé, la **racine de GHM** attendue. Les corrigés sont repliés. Tous les dossiers sont fictifs.

---

## Cas 1 : pyélonéphrite et confusion

Femme de 74 ans, autonome, sans trouble cognitif connu, hospitalisée en **médecine** pour fièvre à 39,2 °C, douleur lombaire droite et confusion depuis la veille. PA 95/55, lactates 1,8 mmol/L. Créatinine 165 µmol/L, revenue à 80 après 48 heures de perfusion : « insuffisance rénale fonctionnelle ». ECBU et hémocultures positifs à *Escherichia coli* sensible. Conclusion : « **pyélonéphrite aiguë droite à *E. coli* avec sepsis** ; confusion liée au sepsis ». Sortie à J7.

<details>
<summary>Corrigé</summary>

- **DP : N10** néphrite tubulo-interstitielle aiguë (inclut la pyélonéphrite) : un foyer est trouvé, l'unité n'est pas une unité de soins critiques.
- **DAS : A41.5** sepsis à d'autres microorganismes Gram négatif ; **B96.2** *Escherichia coli*, car ni N10 ni A41.5 ne le nomment ; **F05.0** pour la confusion (AGORA n° 279213) ; **R39.2** insuffisance rénale fonctionnelle.
- **Pas de A49.8** pour l'hémoculture positive, **pas de R65.0**.
- **CMA** : A41.5 (niveau 4) et B96.2 (niveau 2) sont **exclus** par le DP N10, et R39.2 n'est pas une CMA. C'est **F05.0** (niveau 3) qui décrit la gravité. L'oublier ferait perdre l'effet du sepsis sur le séjour.
- **Racine : 11M04.**

</details>

---

## Cas 2 : pneumonie et choc septique en réanimation

Homme de 58 ans, amené par le SAMU et admis **directement en réanimation** pour choc septique. Toux et fièvre depuis 3 jours. Lactates 4,6 mmol/L ; noradrénaline du lundi 23 h au jeudi 9 h. Insuffisance respiratoire aiguë hypoxémique : intubation, ventilation avec PEP à 10 pendant 5 jours civils. Hémocultures : **pneumocoque**. Conclusion : « **choc septique** sur pneumonie à pneumocoque ».

<details>
<summary>Corrigé</summary>

- **DP : R57.2** choc septique : c'est le motif d'admission en soins critiques.
- **DAS : A40.3** sepsis à *Streptococcus pneumoniae* ; **J13** pneumonie due à *Streptococcus pneumoniae* ; **J96.00** insuffisance respiratoire aiguë hypoxique (**J80** à la place si le SDRA est écrit).
- **Pas de B95.3** : A40.3 et J13 nomment déjà le pneumocoque.
- **Actes** : **EQLF003 × 4** (lundi, mardi, mercredi, jeudi) ; **GELD004** ; **GLLD008 × 5** (PEP supérieure à 6) ; voie veineuse et cathéter artériel selon le dossier.
- **CMA** : A40.3 (niveau 4), J13 (3) et J96.00 (3) comptent avec un DP R57.2.
- **Racine : 05M09** (CMD 05), et non la CMD 18.
- Discussion : dans une unité de **pneumologie**, sans passage en soins critiques, le DP serait **J13**.

</details>

---

## Cas 3 : diverticulite perforée, deux unités

Femme de 66 ans, hospitalisée en **chirurgie digestive** pour diverticulite sigmoïdienne perforée avec péritonite. Colectomie gauche sans rétablissement de la continuité, par laparotomie. Quelques heures après, dans le service : hypotension, lactates à 5. Diagnostic de **choc septique** ; mutation en **réanimation**, où elle reste 6 jours : noradrénaline 3 jours civils, hémodiafiltration continue 4 jours civils pour « nécrose tubulaire aiguë ». Prélèvements et hémocultures : *E. coli*. Retour en chirurgie, sortie à J20.

<details>
<summary>Corrigé</summary>

- **1er RUM de chirurgie** : DP **K57.2** diverticulose du gros intestin, avec perforation et abcès (inclut la diverticulose du côlon **avec péritonite**) ; DAS **A41.5**, **R57.2**, **B96.2**. Acte de colectomie gauche sans rétablissement (**HHFA014** ou **HHFA024**, selon la libération de l'angle colique gauche).
- **RUM de réanimation** : DP **R57.2**, motif de la mutation ; DAS **A41.5**, **B96.2**, **K57.2**, **N17.0** nécrose tubulaire aiguë. Actes : **EQLF003 × 3**, **JVJF005 × 4**.
- **2e RUM de chirurgie** : le DP dépend de ce qui motive le retour (suite de la prise en charge de la diverticulite opérée) ; ne garder en DAS que ce qui est **encore pris en charge**.
- C'est l'exemple même du fascicule ATIH, complété par les défaillances et les actes.
- **Pas de T81.4** : l'infection est la **cause** de l'intervention, pas sa complication. **Pas de T81.1** : le mécanisme du choc est connu.

</details>

---

## Cas 4 : chambre implantable, bactériémie ou sepsis ?

Deux patients suivis pour un cancer du côlon, tous deux hospitalisés en médecine pour fièvre après l'utilisation de leur **chambre implantable**. Dans les deux cas, hémocultures positives à **staphylocoque doré** sensible, infection de la chambre retenue, ablation de la chambre, antibiotiques.

- **Patient A** : aucun signe de gravité. « Bactériémie à staphylocoque doré sur chambre implantable. »
- **Patient B** : confusion, plaquettes à 60 000. « **Sepsis** à staphylocoque doré sur chambre implantable. »

<details>
<summary>Corrigé</summary>

- **Patient A** : DP **T82.7** infection et réaction inflammatoire dues à d'autres prothèses, implants et greffes cardiaques et vasculaires ; DAS **A49.0** infection à staphylocoques, siège non précisé + **B95.6** *Staphylococcus aureus* ; **Y83.1** ; le cancer selon sa prise en charge.
- **Patient B** : DP **T82.7** ; DAS **A41.0** sepsis à staphylocoques dorés (sans B95.6 : le germe est nommé) ; **F05.0** ; **D69.5** thrombopénie secondaire si le médecin la rattache au sepsis ; **Y83.1**.
- **Y95** si le caractère nosocomial est écrit.
- **Acte** : **EBGA001** ablation d'un système diffuseur implanté et du cathéter relié à une veine profonde du membre supérieur ou du cou.
- **CMA** : A41.0 (niveau 4) et F05.0 (niveau 3) comptent avec un DP T82.7.
- Leçon : même germe, même matériel, même DP. C'est le mot **« sepsis »** du médecin, et les organes défaillants, qui changent le codage.

</details>

---

## Cas 5 : « urosepsis »

Homme de 45 ans hospitalisé 3 jours en médecine. Courrier : « **urosepsis** à *E. coli* sur prostatite aiguë ». Température 39,5 °C, pouls 105/min, PA 130/75, conscience normale, créatinine, plaquettes et bilirubine normales, pas d'oxygène. Une hémoculture positive à *E. coli*.

<details>
<summary>Corrigé</summary>

- Aucune défaillance d'organe dans le dossier : « urosepsis » décrit ici une infection fébrile. **Interroger le médecin** avant de coder un sepsis.
- S'il confirme l'**absence de sepsis** : DP **N41.0** prostatite aiguë ; DAS **B96.2**.
- **Pas de A49.8** : la prostatite est l'infection d'organe, elle l'emporte sur la bactériémie.
- **R65.0** est possible s'il apporte une information sur la sévérité, mais il ne compte pas comme CMA avec ce DP.
- Coder A41.5 sur le seul mot « urosepsis » serait fragile en cas de contrôle.

</details>

---

## Cas 6 : sepsis sans foyer

Femme de 81 ans, hospitalisée en **gériatrie** pour fièvre, somnolence et hypoxémie. Scanner, échographie cardiaque et ECBU négatifs. Hémocultures : *Klebsiella pneumoniae* **BLSE**. Le laboratoire signale la résistance ; le céfotaxime est remplacé par le méropénem, isolement « contact ». Conclusion : « **sepsis à *Klebsiella pneumoniae* BLSE, sans foyer retrouvé** ; insuffisance rénale aiguë avec nécrose tubulaire ; insuffisance respiratoire aiguë hypoxémique ».

<details>
<summary>Corrigé</summary>

- **DP : A41.5** : aucun foyer, le sepsis est codé en DP par dérogation.
- **DAS : B96.1** *Klebsiella pneumoniae* ; **U82.2+0** BLSE en situation d'infection (résistance mentionnée par le laboratoire **et** traitement modifié) ; **Z29.0** isolement ; **N17.0** ; **J96.00**.
- **CMA** : avec un DP A41.5, N17.0 (niveau 4), J96.00 (3) et U82.2+0 (3) comptent. Avec un DP **A41.9**, N17.0 aurait été exclu.
- **Racine : 18M07** Sepsis, âge supérieur à 17 ans.
- Discussion : si une pyélonéphrite avait été trouvée, le DP serait **N10** et la racine 11M04. S'il y avait eu un **choc septique** sans foyer, le DP serait **R57.2**.

</details>

---

## Cas 7 : angiocholite

Homme de 70 ans, hospitalisé en **gastro-entérologie** pour douleur, fièvre et ictère : angiocholite sur calcul de la voie biliaire principale. Hémocultures à *E. coli* et à *Enterococcus faecalis*. PA 80/45, remplissage de **2 litres** de cristalloïdes (poids 75 kg), pas d'amines. Sphinctérotomie endoscopique avec extraction du calcul. Conclusion : « angiocholite lithiasique avec **sepsis** à *E. coli* et entérocoque ». La tension se normalise.

<details>
<summary>Corrigé</summary>

- **DP : K80.3** calcul des canaux biliaires avec angiocholite.
- **DAS : A41.5** (*E. coli*) + **B96.2** ; **A40.2** sepsis à streptocoques groupe D et **entérocoques**. A40.2 ne précise pas l'espèce, mais aucun code B95 n'est plus précis (B95.2 regroupe aussi streptocoques D et entérocoques).
- **Pas de R57.2** : pas de choc septique écrit, ni d'amines.
- **Pas de EQLF002** : 2 litres pour 75 kg font 27 mL/kg, loin du seuil de 50 mL/kg.
- **CMA** : A41.5 et A40.2 (niveau 4) **comptent** avec un DP K80.3, à la différence de A41.5 avec N10.

</details>

---

## Cas 8 : sepsis après une intervention

Femme de 52 ans, opérée d'une cholécystectomie dix jours plus tôt, **réhospitalisée en chirurgie** pour fièvre et douleur. Scanner : abcès sous-phrénique. Évacuation par cœlioscopie. Prélèvements : *E. coli*. Le soir : noradrénaline (un jour civil), lactates 3,2, plaquettes normales. Conclusion : « **choc septique** sur abcès sous-phrénique postopératoire ». Pas de place en réanimation, prise en charge en chirurgie.

<details>
<summary>Corrigé</summary>

- **DP : K65.0** péritonite aiguë (l'abcès sous-phrénique y est classé : exemple du guide méthodologique).
- **DAS : A41.5**, **R57.2**, **B96.2** ; **T81.4** infection après un acte ; **Y83.6** ablation d'organe, comme dans l'exemple du guide ; **Y95** si le caractère nosocomial est écrit.
- **Pourquoi pas T81.4 en DP ?** Le guide demande de préférer le code qui décrit la nature de la complication, et de mettre le code T en DAS.
- **Pourquoi pas T81.1 ?** Le mécanisme du choc est connu : R57.2 (règle de l'établissement).
- **Actes** : **ZCJC001** évacuation de collection intraabdominale, par cœlioscopie ou par rétropéritonéoscopie ; **EQLF003 × 1**.
- **CMA** : A41.5 et R57.2 (niveau 4), T81.4 (niveau 3) comptent avec un DP K65.0.

</details>

---

## Quiz express

1. Hémocultures positives : peut-on coder un sepsis ?
2. Sepsis à entérocoque : quel code ?
3. R57.2 peut-il être codé sans code de sepsis ?
4. Pneumonie avec sepsis, germe jamais retrouvé : quel code de sepsis ? Compte-t-il comme CMA ?
5. Bactériémie à *Candida* isolée, traitée : B37.7 ou B37.8 ?
6. Choc septique écrit, noradrénaline, lactates à 1,6 : code-t-on R57.2 ?
7. Où est classé un RUM de DP R57.2 ? De DP A41.0 ?
8. Sepsis après l'accouchement : A41.- ou autre chose ?
9. « Sepsis sévère » dans le courrier : R65.1 ?

<details>
<summary>Réponses</summary>

1. **Non**, pas sur ce seul résultat : il faut le diagnostic du médecin.
2. **A40.2**.
3. **Non** : R57.2 est toujours **associé** au code du sepsis.
4. **A41.9**. Non : A41.9 est exclu par les DP de pneumonie ; R57.2 compterait en cas de choc.
5. **B37.8**. B37.7 est réservé au **sepsis** à *Candida*.
6. **Oui** : le diagnostic du praticien suffit (AGORA n° 212320).
7. **05M09** ; **18M07**.
8. **O85**, avec le germe et les défaillances.
9. **Non** : R65.1 est interdit. Code du sepsis selon le germe + défaillances.

</details>

➡️ Suite : [Références et glossaire](05-references.md)
