# 4. Cas pratiques

Les corrigés sont repliés. Tous les dossiers sont fictifs. Les montants sont les tarifs publics **2026**, **hors coefficients**.

---

## Cas 1 : combien de RUM, combien de RSS ?

Monsieur A. entre en cardiologie le 5 mars. Il est muté en soins intensifs le 6, revient en cardiologie le 8, et rentre chez lui le 9 au matin. Le 9 au soir, il revient pour la **même** maladie et reste en cardiologie jusqu'au 11.

<details>
<summary>Corrigé</summary>

- **3 RUM** : cardiologie (5 au 6), soins intensifs (6 au 8), cardiologie (8 au 11).
- **1 seul RSS**, du 5 au 11 mars. Sorti puis réadmis le même jour, dans la même unité et pour la même maladie : on fait comme s'il n'était pas sorti.
- **1 RSA**.
- Modes : entrée **8** (domicile), puis **6** (mutation) entre les unités, sortie **8**.
- S'il était revenu **le 10**, il y aurait eu **deux** RSS.

</details>

---

## Cas 2 : le motif d'entrée n'est pas le DP

Une femme de 61 ans est hospitalisée en cardiologie pour « douleur thoracique ». Le bilan conclut à un **infarctus du myocarde**, traité pendant le séjour. Au 4e jour, elle présente une cystite, traitée par antibiotique.

<details>
<summary>Corrigé</summary>

- **DP : l'infarctus** (I21.-). Le DP est déterminé **à la sortie** : la douleur thoracique a trouvé sa cause.
- **On ne code pas la douleur thoracique** en plus : c'est un symptôme de l'infarctus.
- **DAS : la cystite**. Apparue pendant le séjour, elle ne pouvait pas être le DP, mais elle a été diagnostiquée et traitée.

</details>

---

## Cas 3 : trier les diagnostics associés

Un homme de 70 ans est opéré de la prostate (hypertrophie bénigne). Vous trouvez dans le dossier :

1. hypertension artérielle, traitement habituel poursuivi ;
2. appendicectomie à 12 ans ;
3. rétention d'urine, sondée aux urgences juste avant l'admission ;
4. potassium à 3,3 mmol/L un matin, sans commentaire ni traitement ;
5. « suspicion d'embolie pulmonaire », scanner normal.

Que codez-vous en DAS ?

<details>
<summary>Corrigé</summary>

1. **Oui** : poursuivre un traitement habituel est une prise en charge (**I10**).
2. **Non** : antécédent sans effet sur le séjour.
3. **Oui** (**R33**) : ce qui est diagnostiqué ou traité **aux urgences** de l'établissement s'enregistre dans le RUM de la première unité. C'est un exemple du guide méthodologique.
4. **Non** en l'état : ni diagnostic, ni traitement. On n'écrit pas « hypokaliémie » à la place du médecin. Si un traitement avait été donné, il faudrait l'interroger.
5. **Non** : une hypothèse écartée ne se code pas.

</details>

---

## Cas 4 : une séance de chimiothérapie

Un patient suivi pour un cancer du sigmoïde vient en hôpital de jour pour sa quatrième cure de chimiothérapie. Il repart le soir.

<details>
<summary>Corrigé</summary>

- **DP : Z51.1** séance de chimiothérapie pour tumeur. **DR : C18.7** tumeur maligne du côlon sigmoïde.
- Nombre de séances : **1**.
- **GHM 28Z07Z**, soit **464,40 €** en 2026. Pas de niveau de sévérité.
- Les médicaments inscrits sur la **liste en sus** sont déclarés à part.
- Pour l'étude des cancers : ce séjour serait **invisible** si l'on ne cherchait le cancer qu'en DP.

</details>

---

## Cas 5 : la même patiente, trois séjours

On reprend Mme L., 68 ans : DP **J18.9**, DAS **E11.90** (niveau 2) et **J96.00** (niveau 3). La racine est **04M05**.

| GHM | Tarif | Borne haute | EXH par jour |
|---|---|---|---|
| 04M051 | 2 284,79 € | 9 | 189,82 € |
| 04M052 | 3 757,21 € | 16 | 183,57 € |
| 04M053 | 5 289,02 € | 23 | 168,16 € |
| 04M054 | 7 979,51 € | 39 | 338,21 € |

Donner le GHM et la valorisation :

- **a.** pour un séjour de 3 nuits ;
- **b.** pour un séjour de 26 nuits ;
- **c.** pour un séjour de 8 nuits, avec en plus une **escarre de stade 3** soignée (**L89.2**, niveau 4).

<details>
<summary>Corrigé</summary>

- **a. 04M052, 3 757,21 €.** J96.00 est de niveau 3, mais il faut 4 nuits pour l'atteindre : le séjour descend au niveau 2.
- **b. 04M053, avec 3 journées EXH** (26 − 23) : 5 289,02 + 3 × 168,16 = **5 793,50 €**.
- **c. 04M054, 7 979,51 €.** La CMA la plus élevée l'emporte. Les autres ne s'ajoutent pas, mais restent codées.
- Pour l'escarre, le **stade** doit être écrit : c'est lui qui choisit le code.

</details>

---

## Cas 6 : trois unités et un passage en réanimation

Un homme de 58 ans entre en pneumologie pour pneumonie à pneumocoque (**J13**). Après 2 nuits, il fait un **choc septique** et passe en **réanimation**, où il reste 5 nuits et remplit les critères du supplément. Il revient ensuite 7 nuits en pneumologie, puis rentre chez lui.

- RUM 1, pneumologie : DP **J13**.
- RUM 2, réanimation : DP **R57.2** choc septique ; DAS **A40.3**, **J13**, **J96.00**.
- RUM 3, pneumologie : DP **J13**.

Quel est le DP du séjour ? Le GHM ? La valorisation ?

<details>
<summary>Corrigé</summary>

- **Pas d'acte opératoire** : la fonction groupage applique les points de pénalité. Le RUM 1 a duré 2 nuits et son DP est précis : 0 point. Le RUM 2 en a 100, le RUM 3 en a 200. Le **DP du séjour est J13**.
- **R57.2 devient un diagnostic associé** du séjour. C'est une CMA de niveau 4, non exclue par J13. **A40.3** est aussi de niveau 4.
- Durée totale : 14 nuits. **GHM 04M054.**
- Valorisation : 7 979,51 + 5 × 1 034,68 (REA) = **13 152,91 €**. La borne haute (39) n'est pas atteinte.
- 📌 Règle de l'établissement : le choc qui motive l'admission en soins critiques est le DP de cette unité. Voir le [module 03](../03-etats-de-choc/README.md) et le [module 06](../06-sepsis/README.md).

</details>

---

## Cas 7 : l'âge compte, le diabète non

Une femme de 82 ans est opérée d'une prothèse totale de hanche pour **arthrose** (DP **M16.1**, acte **NEKA020**). DAS : **E11.90** diabète insulinotraité, **D62** anémie posthémorragique aiguë traitée. Séjour de 5 nuits.

Racine **08C48** : 08C481 à 5 654,51 €, 08C482 à 6 311,71 €. Les deux DAS sont des CMA de niveau 2.

<details>
<summary>Corrigé</summary>

- L'acte est **opératoire** et classant : racine **chirurgicale** de la CMD 08.
- **E11.90** est sans effet dans les racines chirurgicales. **D62** est exclue par le DP M16.1. **Aucune CMA n'agit.**
- Mais dans la racine 08C48, un âge **supérieur à 79 ans** fait passer du niveau 1 au niveau 2, si le séjour dure au moins 3 nuits.
- **GHM 08C482, 6 311,71 €.**
- On code quand même le diabète et l'anémie : ils ont été pris en charge.

</details>

---

## Cas 8 : une chirurgie ambulatoire qui se prolonge

Cholécystectomie par cœlioscopie programmée (**HMFC004**) pour calculs de la vésicule sans cholécystite (**K80.2**). Le patient, 45 ans, sans autre problème, doit sortir le soir. Il se sent fatigué et reste une nuit.

<details>
<summary>Corrigé</summary>

- Sortie le soir même : **07C14J**, 2 724,82 €. Avec une nuit : **07C141**, 2 724,82 €. **Le tarif est le même.**
- L'hôpital a pourtant dépensé davantage : l'ambulatoire est encouragé par ce tarif unique.
- On ne cherche pas à « justifier » la nuit par un diagnostic. La fatigue simple n'est pas une complication, et avec une seule nuit aucune CMA n'agirait.

</details>

---

## Cas 9 : hôpital de jour ou consultation ?

Une patiente diabétique, sans autre particularité, vient pour un bilan annuel. Dans la journée : consultation du diabétologue, éducation avec la diététicienne, examen du fond d'œil. Tout est tracé, et le diabétologue rédige la synthèse.

<details>
<summary>Corrigé</summary>

- Ni acte classant, ni anesthésie, ni surveillance particulière. **3 interventions** coordonnées : **GHS intermédiaire**.
- Avec une **quatrième** intervention (consultation de podologie, par exemple), le GHS serait **plein**.
- Avec **deux**, il s'agirait de **soins externes**.
- Sans synthèse ni trace de chaque intervention, le GHS serait contesté en cas de contrôle.
- Un regard critique : la règle peut inciter à ajouter une intervention. C'est le **besoin du patient** qui doit décider.

</details>

---

## Cas 10 : le contrôleur est dans le bureau

Séjour de 5 nuits pour pneumopathie (**J18.9**), avec pour seul DAS **E44.0** dénutrition modérée (niveau 3). GHM facturé : **04M053**. Dans le dossier, le médecin contrôleur trouve « patient dénutri » dans une transmission infirmière, sans poids, ni critère, ni avis de diététicienne, ni complément prescrit.

Que risque l'établissement ? Qu'aurait-il fallu faire ?

<details>
<summary>Corrigé</summary>

- Le DAS n'est **pas défendable** : pas de diagnostic médical, pas de critère, pas de prise en charge.
- Sans E44.0, le séjour passe en **04M051**. Indu : 5 289,02 − 2 284,79 = **3 004,23 €**, et peut-être une sanction.
- **En amont**, le TIM aurait dû poser la question au médecin **avant** l'envoi, et ne pas coder sans réponse.
- **En prévention** : peser les patients à l'entrée, noter les critères de dénutrition, écrire le diagnostic dans le compte rendu.
- Si le patient était vraiment dénutri, le défaut est aussi un problème de **soins** : personne ne l'a pris en charge.

</details>

---

## Cas 11 : compter les accidents vasculaires cérébraux

*Cas destiné surtout aux internes de santé publique.* L'ARS demande : « Combien d'habitants du département ont eu un AVC l'an dernier ? » Votre collègue extrait les séjours de votre hôpital avec un DP d'AVC et répond : 1 240.

Quelles critiques faites-vous, et que proposez-vous ?

<details>
<summary>Corrigé</summary>

- **Séjours, pas patients** : utiliser le **numéro de chainage**.
- **Transferts** : un patient passé par deux hôpitaux compte deux fois.
- **Lieu de soins, pas de résidence** : partir de la base régionale ou nationale et sélectionner sur le **code géographique de résidence**.
- **DP seulement** : un AVC survenu pendant un séjour pour autre chose est en DAS.
- **Définition** : quels codes ? Avec ou sans accident ischémique transitoire ? Et les **séquelles**, qui ne sont pas des AVC nouveaux ?
- **Angle mort** : les AVC non hospitalisés et les décès à domicile manquent. Croiser avec les causes de décès.
- **Réponse honnête** : « nombre de patients résidant dans le département et **hospitalisés** pour AVC », avec l'algorithme, l'année et les limites.
- Avant l'extraction : vérifier avec le médecin DIM le **cadre réglementaire** d'accès aux données.

</details>

---

## Vérifier ses acquis

Répondre à voix haute, puis ouvrir.

<details>
<summary>1. Combien de RUM pour un séjour dans trois unités différentes ?</summary>

Trois, réunis en un seul RSS.

</details>

<details>
<summary>2. Une complication apparue pendant le séjour peut-elle être le DP de l'unité ?</summary>

Non, jamais. Elle peut le devenir pour l'unité **suivante**, si elle motive la mutation.

</details>

<details>
<summary>3. Quand code-t-on un DR ?</summary>

Seulement si le DP est un code Z, et si une maladie chronique ou un état permanent explique la prise en charge.

</details>

<details>
<summary>4. Que signifient le « C » et le « 2 » de 08C482 ?</summary>

« C » : racine chirurgicale. « 2 » : niveau de sévérité 2.

</details>

<details>
<summary>5. Deux CMA de niveau 2 donnent-elles un niveau 4, ou un niveau 3 ?</summary>

Ni l'un ni l'autre : niveau 2. Les CMA ne s'additionnent pas.

</details>

<details>
<summary>6. Pourquoi une CMA de niveau 4 peut-elle rester sans effet ?</summary>

Elle est exclue par le DP, le DR ou la racine, ou le séjour est trop court.

</details>

<details>
<summary>7. Qui est responsable de la qualité des informations médicales transmises au DIM ?</summary>

Le praticien qui a soigné le patient, ou le responsable de la structure. Le médecin DIM conseille et veille à la qualité.

</details>

<details>
<summary>8. La T2A finance-t-elle tout l'hôpital ?</summary>

Non. Elle s'ajoute à des dotations pour les objectifs de santé publique et les missions spécifiques. La psychiatrie, le SMR et l'HAD ont leurs propres modèles.

</details>

➡️ Suite : [Références et glossaire](05-references.md)
