# 4. Cas pratiques

Pour chaque cas : proposer **DP, DAS** (avec extension FEVG le cas échéant) et la **racine de GHM** attendue. Les corrigés sont repliés.

---

## Cas 1 : OAP

Femme de 78 ans, admise aux urgences pour dyspnée brutale nocturne, orthopnée, crépitants aux deux bases. NT-proBNP 4 800 pg/mL. Radio : surcharge alvéolaire bilatérale. Traitement : furosémide IV, oxygène. ETT du séjour : FEVG 58 %, HVG. Antécédent : HTA traitée. Le cardiologue conclut : « OAP sur IC à FE préservée, facteur déclenchant : poussée hypertensive à 210/110 ». Pas de lien explicite entre l'IC et l'HTA. Sortie à J5.

<details>
<summary>Corrigé</summary>

- **DP : I50.10** (insuffisance ventriculaire gauche, FEVG ≥ 50 %). OAP = I50.1, pas J81.
- **DAS : I10** (HTA essentielle, poussée hypertensive prise en charge).
- Pas de I11.0- : le médecin ne dit pas que l'IC est **due** à l'HTA. Si le compte rendu parlait de « cardiopathie hypertensive », on coderait **I11.00**.
- Racine **05M09**.

</details>

---

## Cas 2 : décompensation globale

Homme de 71 ans, cardiopathie ischémique (infarctus il y a 6 ans, stent), IC connue à FEVG 30 %. Admis pour prise de 6 kg, œdèmes des membres inférieurs jusqu'aux genoux, dyspnée de repos, turgescence jugulaire. Il avoue avoir arrêté son traitement depuis 3 semaines. Créatinine à l'entrée 180 µmol/L (base 110), normalisée sous adaptation des diurétiques avec surveillance quotidienne ; le compte rendu parle d'« insuffisance rénale aiguë », sans mécanisme. Interrogé, le cardiologue répond que le mécanisme reste incertain. Natrémie 133 mmol/L, non traitée, non surveillée spécifiquement. Sortie à J9.

<details>
<summary>Corrigé</summary>

- **DP : I50.02** (IC congestive : signes gauches + droits, FEVG < 40 %).
- **DAS** :
  - **I25.5** cardiomyopathie ischémique (étiologie) ; **I25.2** infarctus ancien ;
  - **N17.9** insuffisance rénale aiguë : diagnostic écrit par le médecin, prise en charge (adaptation thérapeutique et surveillance), mécanisme **incertain** (consigne du guide méthodologique) ;
  - **Z91.1** non-observance du traitement (facteur déclenchant documenté) ;
  - **Z95.5** présence d'implant coronaire.
- **Pas d'E87.18** : hyponatrémie ni traitée, ni explorée, ni surveillée spécifiquement.
- Discussion : une créatinine élevée ne suffit pas à coder, il faut la conclusion du médecin. S'il avait répondu « **fonctionnelle** », le code serait **R39.2**, qui n'est pas une CMA (voir le [module 04](../04-insuffisance-renale/02-codage-pmsi.md#22-coder-linsuffisance-renale-aigue)).
- Racine **05M09**. N17.9 est une CMA de niveau **3** : avec une durée de séjour suffisante, le séjour peut monter en niveau 3.

</details>

---

## Cas 3 : FA rapide

Femme de 82 ans, admise pour palpitations et dyspnée. ECG : FA à 150/min, découverte. Signes congestifs modérés. Prise en charge : contrôle de la fréquence (bêtabloquant, digoxine), anticoagulation instaurée, furosémide per os 2 jours. ETT : FEVG 45 %. Conclusion : « FA de découverte récente, révélée par une IC modérée ». L'essentiel de la prise en charge a porté sur la FA. Sortie à J4.

<details>
<summary>Corrigé</summary>

- **DP : I48.-** (FA, 4ᵉ caractère selon le type documenté) : affection qui a mobilisé l'essentiel des soins.
- **DAS : I50.11** (IVG, FEVG 40-49 %) ou **I50.01** si signes droits associés.
- Racine : **05M08** Arythmies et troubles de la conduction cardiaque, **pas** 05M09.
- **CMA** : I50.- en DAS ne compte pas avec un DP I48 (liste d'exclusion n° 540).
- Discussion : si l'IC avait nécessité l'essentiel des soins (diurétiques IV, O2, VNI), le DP aurait été I50.-.

</details>

---

## Cas 4 : choc cardiogénique sur infarctus

Homme de 64 ans, douleur thoracique depuis 2 heures, sus-décalage ST antérieur. Admis en **cardiologie** : coronarographie et angioplastie de l'IVA en urgence. Évolution vers un choc cardiogénique (PA 75/40, lactates 5 mmol/L), qui motive la mutation en **réanimation** : dobutamine et noradrénaline. ETT : FEVG 25 %. Décès à J3.

<details>
<summary>Corrigé</summary>

- **RUM de cardiologie** : DP **I21.000** infarctus transmural aigu de la paroi antérieure, prise en charge initiale, 24 heures ou moins ; DAS **R57.0** si le choc a été pris en charge dans l'unité avant la mutation.
- **RUM de réanimation** : DP **R57.0** choc cardiogénique, motif d'admission dans l'unité (règle de l'établissement, voir le [module 03](../03-etats-de-choc/02-codage-pmsi.md#le-rum-de-soins-critiques)) ; DAS **I21.08** infarctus, « autres prises en charge » ; **I50.12** IVG à FEVG < 40 % si l'IC est mentionnée par le médecin.
- **Pourquoi I21.08 en réanimation ?** La prise en charge initiale, avec la recanalisation, a eu lieu en cardiologie. L'unité suivante utilise « autres prises en charge » (guide méthodologique MCO 2026, page 104 ; voir le [module 12](../12-sca/02-codage-pmsi.md)).
- **CMA** : R57.0 est de niveau 3, et sa liste d'exclusion ne contient pas I21.
- Actes CCAM : coronarographie, angioplastie (acte classant) : racine interventionnelle de la CMD 05, **pas** 05M09.
- Mode de sortie : décès.

</details>

---

## Cas 5 : FEVG à 40 %

Patiente de 69 ans, décompensation cardiaque gauche, ETT du séjour : « FEVG 40 %, IC à FE réduite ». Quel code ?

<details>
<summary>Corrigé</summary>

- **I50.11** : la CIM-10 FR range 40 % dans l'extension **1** (< 50 % et ≥ 40 %), même si le cardiologue parle de « FE réduite » selon l'ESC (≤ 40 %).
- On code la **valeur chiffrée**.

</details>

---

## Cas 6 : plusieurs FEVG

Homme de 75 ans, IC connue. Le courrier d'admission cite une ETT d'il y a 8 mois : FEVG 35 %. ETT du séjour après traitement : FEVG 45 %. Signes gauches et droits. Quelle extension ?

<details>
<summary>Corrigé</summary>

- **I50.02** : consigne de la formation, on retient la **FEVG la plus basse** documentée (35 %, < 40 %).
- Rappel : cette convention n'est pas écrite dans les référentiels ATIH ; elle doit être partagée par le DIM de l'établissement.

</details>

---

## Quiz express

1. Un OAP cardiogénique se code-t-il J81 ?
2. Quelle extension pour une FEVG non retrouvée dans le dossier ?
3. HTA + IC sans lien établi : quel(s) code(s) ?
4. Quelle racine de GHM pour un DP I50.- sans acte classant ?
5. Une kaliémie à 5,4 mmol/L notée au dossier, sans prise en charge : DAS ?

<details>
<summary>Réponses</summary>

1. Non : **I50.1-**.
2. **9** (non précisée), après avoir vérifié l'absence d'ETT. Si plusieurs FEVG : la plus basse.
3. **I50.-** + **I10** (si l'HTA remplit les critères de DAS).
4. **05M09** Insuffisances cardiaques et états de choc circulatoire.
5. Non : pas de prise en charge, pas de DAS.

</details>

➡️ Suite : [Références et glossaire](05-references.md)
