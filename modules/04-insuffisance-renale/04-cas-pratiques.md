# 4. Cas pratiques

Pour chaque cas : proposer **DP, DAS**, les **actes** principaux et, quand c'est demandé, la **racine de GHM** attendue. Les corrigés sont repliés. Les corrigés appliquent les règles de l'établissement (fiche de codage interne) là où les textes laissent le choix.

---

## Cas 1 : déshydratation de la personne âgée

Femme de 86 ans, adressée par son EHPAD pour asthénie et confusion après 4 jours de diarrhée pendant une épidémie de gastroentérite. Elle prend un diurétique et un inhibiteur de l'enzyme de conversion. Créatinine 210 µmol/L (85 il y a deux mois), urée 28 mmol/L, natriurèse effondrée. Arrêt du diurétique et de l'IEC, réhydratation intraveineuse. Créatinine à 98 µmol/L à J3. Conclusion du gériatre : « **déshydratation extracellulaire avec insuffisance rénale aiguë fonctionnelle** sur gastroentérite ». Sortie à J5.

<details>
<summary>Corrigé</summary>

- **DP : E86** Hypovolémie : la déshydratation est l'affection causale de l'insuffisance rénale fonctionnelle (règle D1, AGORA n° 168587).
- **DAS : R39.2** Urémie extrarénale (insuffisance rénale fonctionnelle : consigne du guide méthodologique ; DAS car prise en charge : arrêt des traitements néphrotoxiques, surveillance de la créatinine) ; **A09.-** gastroentérite selon ce qu'en dit le dossier ; la confusion si elle a fait l'objet d'une prise en charge propre.
- **Pas de N17** : le mécanisme est écrit (fonctionnel), la créatinine est revenue à la normale en 72 heures.
- Discussion : si le compte rendu avait seulement dit « IRA », sans mécanisme, la question au médecin s'imposait : N17.9 (CMA de niveau 3) n'est justifié que si le mécanisme reste **incertain**.

</details>

---

## Cas 2 : chute et nuit au sol

Homme de 78 ans retrouvé au sol par son fils, après une nuit entière sans pouvoir se relever. Urines « porto », CPK à 85 000 UI/L, créatinine 480 µmol/L, kaliémie 6,9 mmol/L, oligurie. Admis en néphrologie : traitement de l'hyperkaliémie, pose d'un **cathéter fémoral non tunnellisé**, **hémodialyse discontinue** les lundi, mardi et jeudi. Conclusion : « **nécrose tubulaire aiguë sur rhabdomyolyse** ». Reprise de diurèse à J6, sortie à J12 avec une créatinine à 160 µmol/L.

<details>
<summary>Corrigé</summary>

- **DP : N17.0** insuffisance rénale aiguë avec nécrose tubulaire.
- **DAS : M62.8-0** rhabdomyolyse, avec le 5ᵉ caractère du siège (**M62.800** sièges multiples, M62.890 siège non précisé) ; **E87.50** hyperkaliémie supérieure à 6,5 mmol/L ; la cause de la chute si elle est identifiée et prise en charge.
- **Actes** : **EPLF005** pose de cathéter veineux central non tunnellisé pour circulation extracorporelle ; **JVJF002** × 3 (épuration extrarénale discontinue pour IRA, une fois par jour civil de réalisation).
- **Racine : 11K02** Insuffisance rénale, avec dialyse (DP de la liste D-1103 et acte de la liste A-143).
- **CMA** : E87.50 et M62.8-0 sont des CMA de niveau 2, non exclues par un DP N17.0.
- Pas de **Z99.2** : la dialyse est faite pour une IRA.

</details>

---

## Cas 3 : IRA sur maladie rénale chronique

Homme de 74 ans, suivi pour une **néphroangiosclérose** avec une MRC **stade 3b** (créatinine habituelle 160 µmol/L, DFG 38 mL/min/1,73 m²). Admis en néphrologie pour créatinine à 390 µmol/L découverte au bilan systématique, sans déshydratation ni obstacle à l'échographie. Pas de biopsie. Amélioration lente sous surveillance, créatinine à 210 µmol/L à la sortie (J8). Conclusion : « **IRA sur IRC**, mécanisme indéterminé ».

<details>
<summary>Corrigé</summary>

- **DP : N17.9** insuffisance rénale aiguë sans précision (mécanisme incertain : consigne du guide méthodologique) ; l'épisode aigu motive l'admission (règle de l'établissement : IRA sur MRC, DP N17.-).
- **DAS : I12.0** néphropathie hypertensive avec insuffisance rénale ; **N18.3** maladie rénale chronique stade 3 (le **stade de base**, pas celui que donnerait la créatinine de l'épisode aigu).
- **Racine : 11M06** Insuffisance rénale, sans dialyse.
- **CMA** : ni I12.0 ni N18.3 ne sont des CMA.
- Discussion : avec N18.3 en DP, le séjour resterait en 11M06 et **N17.9 en DAS compterait comme CMA de niveau 3** (la liste d'exclusion n° 908 ne contient pas N18). L'ordre des codes change donc le niveau de sévérité : c'est pourquoi la règle de l'établissement est écrite, et elle retient le motif d'hospitalisation, l'épisode aigu.

</details>

---

## Cas 4 : hyperkaliémie

Femme de 69 ans, MRC **stade 4** sur **néphropathie diabétique** (diabète de type 2 sous insuline depuis 10 ans). Admise aux urgences puis en néphrologie pour faiblesse musculaire : kaliémie 7,2 mmol/L, bicarbonates 15 mmol/L, ECG modifié. Créatinine à son niveau habituel. Insuline glucosée, résines, bicarbonates ; arrêt d'un sartan. Kaliémie normalisée en 48 heures. Conclusion : « **hyperkaliémie sévère** sur IRC stade 4, acidose métabolique ». Sortie à J3.

<details>
<summary>Corrigé</summary>

- **DP : E87.50** hyperkaliémie supérieure à 6,5 mmol/L : complication d'une maladie chronique connue qui motive l'admission (règle D7).
- **DAS : N18.4** ; **E11.20†** diabète de type 2 insulinotraité avec complications rénales + **N08.3*** ; **E87.2** acidose ; l'effet indésirable du sartan si le médecin le retient.
- **Pas d'IRA** : la créatinine est à son niveau habituel.
- **CMA** : N18.4 n'est pas une CMA ; **E87.2** ne compte pas (sa liste d'exclusion n° 777 contient les DP E7-E9) ; **E11.20** non plus (sa liste n° 939 contient les DP E87). Seul **N08.3*** compte, CMA de niveau 2 (sa liste n° 89 ne contient pas E87). **Les codes N18 ne rapportent rien : ce sont les complications, et leur bon codage, qui font la sévérité.**

</details>

---

## Cas 5 : scanner injecté

Homme de 62 ans hospitalisé en pneumologie pour bilan d'un **nodule pulmonaire**. Créatinine de base 105 µmol/L. Scanner thoracique **injecté** à J1. À J3, créatinine 230 µmol/L. Hydratation, arrêt de la metformine. Créatinine 130 µmol/L à J7. Conclusion : « **néphropathie au produit de contraste iodé** ». Le bilan conclut à un adénocarcinome bronchique.

<details>
<summary>Corrigé</summary>

- **DP : C34.-** tumeur maligne des bronches et du poumon, selon la localisation (motif d'admission, diagnostic posé pendant le séjour).
- **DAS : N14.1** néphropathie due à d'autres médicaments et substances biologiques + **Y57.5** produit de contraste utilisé en radiologie + **N17.9** insuffisance rénale aiguë sans précision (ou **N17.0** si une nécrose tubulaire est écrite), pour préciser le type d'IRA.
- N14 est exclu du groupe N17-N19, mais l'ATIH admet l'association : « exclusion facultative du monocodage étiologique » (AGORA n° 225776, et n° 209956).
- **CMA** : N17.9 est de niveau 3, N14.1 de niveau 2 : le séjour peut atteindre le niveau 3 selon sa durée.

</details>

---

## Cas 6 : création de fistule

Femme de 58 ans, MRC **stade 4** évolutive (DFG 17 mL/min/1,73 m²) sur **polykystose rénale**, anémie traitée par darbépoétine. Hospitalisée en chirurgie vasculaire pour **création d'une fistule artérioveineuse** radiocéphalique au poignet gauche, sans superficialisation, en vue d'une hémodialyse. Sortie le lendemain.

<details>
<summary>Corrigé</summary>

- **DP : Z49.0** soins préparatoires en vue d'une dialyse (et **non Z45.2** : consigne du guide méthodologique).
- **DAS : N18.4** maladie rénale chronique stade 4 ; **Q61.2** rein polykystique, autosomique dominant (ou Q61.3 sans précision) ; **D63.8*** anémie, avec N18.4 comme code dague, si elle a été prise en charge pendant le séjour.
- **Acte : EZMA001** création d'une fistule artérioveineuse pour accès vasculaire par abord direct sans superficialisation veineuse, chez un sujet de plus de 20 kg.
- **Racine : 11C09** Créations et réfections de fistules artérioveineuses pour affections de la CMD 11.
- Pas de Z99.2 : la patiente n'est pas encore dialysée.

</details>

---

## Cas 7 : dialysé en vacances

Homme de 66 ans en **hémodialyse chronique** pour IRC terminale d'origine diabétique (type 2 insulinotraité), en vacances dans la région. Il vient trois fois par semaine pendant deux semaines dans l'unité d'hémodialyse en centre de l'hôpital. Chaque séance dure 4 heures.

<details>
<summary>Corrigé</summary>

Pour des dialyses faites **à partir du 1er janvier 2027** :

- **Un RSS par semaine calendaire**, donc deux RSS pour deux semaines, et non six séances.
- Dans chacun : **DP Z49.3** prise en charge forfaitisée de dialyse ; **DR N18.5** maladie rénale chronique, stade 5 ; DAS **E11.20†** + **N08.3*** s'ils sont documentés.
- **Actes : JVJF004** × 3 par semaine (ou **JVJF008** si hémodiafiltration), chacun avec ses dates et horaires de début et de fin.
- **GHM : 29Z40Z**. Trois actes dans la semaine : la séquence est **complète**.
- Pas de **Z49.4** (le patient n'est pas hospitalisé) ni de **Z49.5** (il ne change pas de technique).
- Discussion : s'il repart après deux dialyses, l'établissement produit une séquence **partielle** ; son centre habituel produit la sienne pour la même semaine.
- 📖 Jusqu'au **31 décembre 2026** : un RSS par séance, DP **Z49.1**, DR **N18.5**, GHM **28Z04Z**.

</details>

---

## Cas 8 : dialysé essoufflé

Femme de 71 ans en **hémodialyse chronique** (fistule humérale) pour IRCT sur néphroangiosclérose. Elle a manqué sa séance du vendredi. Admise le dimanche aux urgences puis en néphrologie : orthopnée, crépitants, prise de poids de 4 kg, kaliémie 6,7 mmol/L. Échographie cardiaque : FEVG normale. Hémodialyse **dans le centre de l'hôpital** en urgence le dimanche, puis lundi et mercredi. Conclusion : « **OAP de surcharge** par séance manquée, hyperkaliémie ». Sortie le jeudi.

<details>
<summary>Corrigé</summary>

Pour un séjour de **2027**, il y a deux recueils : le séjour et la dialyse.

**RSS du séjour**

- **DP : J81** œdème pulmonaire : le guide méthodologique classe en J81 « l'œdème pulmonaire de surcharge observé au cours de l'insuffisance rénale » (et non I50.1, réservé à l'origine cardiaque ; la FEVG est d'ailleurs normale).
- **DAS : E87.50** hyperkaliémie supérieure à 6,5 mmol/L ; **I12.0** + **N18.5** ; **Z99.2+0** dépendance envers une hémodialyse ; **Z91.1** antécédent personnel de non-observance d'un traitement si le médecin le retient comme ayant pesé sur la prise en charge.
- **Pas d'acte de dialyse ici** : les JVJF004 vont dans le RSS de dialyse.
- Racine : le séjour est orienté par J81 dans la CMD 04.

**RSS de dialyse**

- **Deux séquences**, car la semaine calendaire change dans la nuit du dimanche au lundi : une pour la semaine du dimanche, une pour celle du lundi et du mercredi. Chacune regroupe **toutes** les dialyses faites dans l'établissement cette semaine-là, y compris celles d'avant ou d'après l'hospitalisation.
- **DP Z49.3**, **DR N18.5**, et **Z49.4** dialyse en situation de repli : hospitalisation complète de 4 nuits, dialyse en centre.
- **Actes : JVJF004**, un par dialyse (**pas JVJF002**, réservé à l'IRA).
- 📖 Jusqu'au **31 décembre 2026** : un seul RSS, avec **JVJF004** × 3 dans le séjour ; le DP J81 n'appartenant pas à la liste D-1103, il ne va pas en 11K02 malgré les dialyses.

</details>

---

## Quiz express

1. « Insuffisance rénale prérénale » : quel code ?
2. « IRA, nécrose tubulaire aiguë » : N17.0 ou N17.9 ? Quel niveau de CMA ?
3. MRC stade 3b : quel code ?
4. N18.5 est-il une CMA ?
5. Néphroangiosclérose avec MRC stade 4 : quels codes ?
6. Patient dialysé pour une IRA en réanimation : faut-il coder Z99.2 ?
7. Hémofiltration continue du mardi midi au vendredi matin : quel acte, combien de fois ?
8. DP d'un séjour pour création de fistule artérioveineuse ?
9. Greffé rénal hospitalisé pour rejet aigu : quel code ?
10. DP R39.2 : dans quelle racine ?
11. En 2027, trois hémodialyses chroniques dans la même semaine : combien de RSS, et quel DP ?

<details>
<summary>Réponses</summary>

1. **R39.2** Urémie extrarénale (guide méthodologique).
2. **N17.0**, CMA de niveau **4** (N17.9 n'est que de niveau 3).
3. **N18.3** : la CIM-10 ne distingue pas 3a et 3b.
4. **Non** : aucun code N18 n'est une CMA.
5. **I12.0** + **N18.4**.
6. **Non** : Z99.2 est interdit pour la dialyse d'une IRA (guide méthodologique).
7. **JVJF005**, **4 fois** (mardi, mercredi, jeudi, vendredi) : un acte par jour civil.
8. **Z49.0** (et non Z45.2).
9. **T86.1** Échec et rejet d'une greffe de rein.
10. **11M19** Autres symptômes et recours aux soins de la CMD 11.
11. **Un seul** RSS de séquence hebdomadaire, DP **Z49.3**, DR **N18.-**.

</details>

➡️ Suite : [Références et glossaire](05-references.md)
