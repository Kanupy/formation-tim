# 4. Cas pratiques

Pour chaque cas : proposer **DP, DR, DAS**, les **actes** principaux et, quand c'est demandé, la **racine de GHM** attendue. Les corrigés sont repliés.

---

## Cas 1 : une anémie qui révèle autre chose

Homme de 71 ans, hospitalisé 5 jours en gastroentérologie pour bilan d'une anémie découverte sur une fatigue. Hb 7,4 g/dL, VGM 68 fL, ferritine 6 µg/L. Transfusion de 2 culots. Coloscopie totale avec franchissement de l'orifice iléocolique : tumeur du **côlon ascendant**, biopsies : adénocarcinome. Conclusion : « adénocarcinome du côlon droit révélé par une **anémie ferriprive par saignement chronique** ».

<details>
<summary>Corrigé</summary>

- **DP : C18.2** tumeur maligne du côlon ascendant. C'est l'exemple du guide méthodologique, règle D1 : hospitalisation en raison d'une anémie, découverte d'un cancer colique.
- **DAS : D50.0** anémie par carence en fer secondaire à une perte de sang chronique. Pas D62 (le saignement n'est pas aigu), ni D63.0 (le mécanisme écrit est la carence en fer).
- **Actes** : **HHQE002** coloscopie totale avec franchissement de l'orifice iléocolique (code adapté si des biopsies ou une exérèse ont leur propre libellé) ; **FELF011** transfusion. Pas de Z51.30 en DAS.
- **CMA** : D50.0 est de niveau 2, et sa liste d'exclusion n° 571 ne contient pas C18 : elle compte (séjour d'au moins 3 jours).
- **Racine** : 06M05 Autres tumeurs malignes du tube digestif.

</details>

---

## Cas 2 : prothèse de hanche et culots

Femme de 74 ans, prothèse totale de hanche droite programmée pour coxarthrose primaire. Hb préopératoire 13,1 g/dL ; à J1, 8,9 g/dL. Le compte rendu opératoire signale des « pertes sanguines habituelles ». Transfusion de 2 culots à J1 selon le protocole. Suites simples. Le courrier de sortie mentionne « anémie postopératoire transfusée ».

<details>
<summary>Corrigé</summary>

- **DP : M16.1** autres coxarthroses primaires.
- **DAS : pas de D62.** L'hémoglobine est bien passée sous 12 g/dL, mais les pertes sont décrites comme habituelles et la transfusion les compense. Le guide méthodologique conclut : « dans ces conditions le code D62 ne doit pas être mentionné ».
- **Actes** : prothèse totale de hanche (**NEKA020**) ; **FELF011**. La transfusion est tracée par l'acte.
- Discussion : si le chirurgien avait décrit une **plaie vasculaire** peropératoire avec transfusion très supérieure aux prévisions, **D62** aurait été justifié, avec le code de la complication. Il n'aurait pourtant pas compté comme CMA : la liste n° 542 contient M16.

</details>

---

## Cas 3 : ulcère hémorragique hors réanimation

Homme de 63 ans, admis en gastroentérologie pour méléna abondant depuis la veille, sans état de choc. Il prend de l'ibuprofène depuis 3 semaines, à la dose prescrite. Hb 7,8 g/dL (14,2 le mois précédent). Fibroscopie : ulcère duodénal avec saignement actif, hémostase endoscopique. Transfusion de 2 culots. Conclusion : « hémorragie digestive sur ulcère duodénal sous AINS, **anémie aiguë** ». Sortie à J4.

<details>
<summary>Corrigé</summary>

- **DP : K26.4** ulcère du duodénum, chronique ou sans précision, avec hémorragie (règle D1 : la cause du méléna).
- **DAS : D62** anémie posthémorragique aiguë, écrite par le médecin et transfusée ; **Y45.2** dérivés de l'acide propionique (l'ibuprofène) comme cause externe de l'effet indésirable.
- **Actes** : **HESE002** hémostase sans laser par œso-gastro-duodénoscopie ; **FELF011**.
- **CMA** : D62 est exclu par K26.4 (liste n° 542). On le code quand même : il décrit la réalité du séjour.
- **Racine** : 06M04 Hémorragies digestives.
- Comparaison avec le [cas 1 du module 03](../03-etats-de-choc/04-cas-pratiques.md) : en réanimation avec un choc hémorragique, le DP est R57.1 (règle de l'établissement), et D62 est là aussi exclu.

</details>

---

## Cas 4 : perfusion de fer

Femme de 42 ans, règles très abondantes et régulières depuis 2 ans, anémie ferriprive connue (Hb 8,6 g/dL, ferritine 4 µg/L), intolérante au fer oral. Venue d'une journée en hôpital de jour pour une perfusion unique de carboxymaltose ferrique. Conditions d'hospitalisation remplies et tracées.

<details>
<summary>Corrigé</summary>

- **DP : Z51.2** autres formes de chimiothérapie (règle T10 : fer en injection unique).
- **DR : D50.0** : l'anémie dure depuis longtemps et c'est bien pour elle que la patiente vient (définition du DR). Le guide laisse la place « en DAS ou en DR ».
- **DAS : N92.0** ménorragies, seulement si elles sont prises en charge pendant la venue.
- **Actes** : aucun code CCAM pour la perfusion de fer.
- **Racine** : **28Z17Z** si la venue est déclarée en séance (nombre de séances supérieur à 0) ; sinon 23M09.
- Discussion : si la patiente avait une **carence sans anémie**, le DR serait **E61.1**.

</details>

---

## Cas 5 : transfusion régulière

Homme de 82 ans, suivi pour un **syndrome myélodysplasique** (« anémie réfractaire »), transfusé toutes les trois semaines. Venue en séance : Hb 7,6 g/dL, 2 culots, retour à domicile le soir.

<details>
<summary>Corrigé</summary>

- **DP : Z51.30** séance de transfusion de produit sanguin labile (règle T1, exemple du guide).
- **DR : D46.4** anémie réfractaire, non précisée. Pas de D64.- : l'anémie réfractaire en est exclue.
- **Acte : FELF011**.
- **Racine : 28Z14Z** Transfusions, en séances, à condition que le nombre de séances soit renseigné.
- Discussion : le type exact de myélodysplasie (avec sidéroblastes, avec excès de blastes, délétion 5q) figure souvent dans le dossier d'hématologie et donne un code plus précis (D46.1, D46.2, D46.6).

</details>

---

## Cas 6 : cœur, rein et anémie

Femme de 79 ans, hospitalisée 8 jours en cardiologie pour décompensation cardiaque gauche, FEVG 55 %. Maladie rénale chronique stade 4 connue. Hb 9,1 g/dL, normocytaire, ferritine 210 µg/L. Le néphrologue conclut : « **anémie de la maladie rénale chronique** » et augmente la dose de darbépoétine.

<details>
<summary>Corrigé</summary>

- **DP : I50.10** insuffisance ventriculaire gauche, FEVG supérieure ou égale à 50 % (voir le [module 01](../01-insuffisance-cardiaque/02-codage-pmsi.md)).
- **DAS : N18.4** maladie rénale chronique, stade 4 (code dague) **et D63.8\*** anémie au cours d'autres maladies chroniques. Les **deux** codes sont obligatoires.
- **CMA** : D63.8 est de niveau 2, et sa liste d'exclusion n° 942 ne contient pas I50. N18.4 n'est pas une CMA.
- Discussion : avec un simple « anémie » dans le courrier, on aurait codé D64.9, qui n'est pas une CMA. C'est l'avis du néphrologue qui fait la différence.

</details>

---

## Cas 7 : une anémie profonde

Homme de 68 ans, admis pour essoufflement et pâleur. Hb 5,8 g/dL, VGM 124 fL, globules blancs et plaquettes un peu bas. Vitamine B12 effondrée, anticorps anti-facteur intrinsèque positifs. Myélogramme : moelle riche, mégaloblastique. Transfusion d'un culot, injections de vitamine B12. Conclusion : « **maladie de Biermer** ». Sortie à J6.

<details>
<summary>Corrigé</summary>

- **DP : D51.0** anémie par carence en vitamine B12 due à une carence en facteur intrinsèque (inclusion : Biermer). Ici, l'anémie **est** la maladie.
- **DAS** : pas de D61.- : les trois lignées sont basses, mais la moelle est **riche**, ce n'est pas une aplasie.
- **Actes : FDHB001** ponction de moelle osseuse pour myélogramme ; **FELF011**.
- **Racine : 16M11** Autres troubles de la lignée érythrocytaire, âge supérieur à 17 ans.

</details>

---

## Cas 8 : anémie sous chimiothérapie

Femme de 59 ans, chimiothérapie en cours pour un cancer du sein. Hospitalisée 6 jours en pneumologie pour embolie pulmonaire sans retentissement sur le cœur droit. Hb 7,1 g/dL, globules blancs et plaquettes normaux : « **anémie chimio-induite** », transfusion de 2 culots.

<details>
<summary>Corrigé</summary>

- **DP : I26.9** embolie pulmonaire, sans mention de cœur pulmonaire aigu.
- **DAS : D64.8** autres anémies précisées + **Y43.3** autres médicaments antitumoraux (AGORA n° 213864 : cause de l'anémie non précisée ; le 4ᵉ caractère de Y43 dépend du produit) ; **C50.-** tumeur maligne du sein (C50.9 si le siège n'est pas précisé).
- **Pas D61.1** : une seule lignée est touchée (AGORA n° 215418). **Pas D63.0** : le mécanisme écrit est la chimiothérapie, pas le cancer lui-même.
- **Acte : FELF011**.
- **CMA** : D64.8 est de niveau 2 ; I26 n'est pas dans sa liste d'exclusion n° 649.

</details>

---

## Quiz express

1. « Anémie ferriprive » sans autre précision : quel code ?
2. Quelle est la différence entre D62 et D50.0 ?
3. Carence en fer **sans** anémie : quel code ?
4. Prothèse de genou, 2 culots, pertes attendues : D62 ?
5. Anémie de la maladie rénale chronique stade 5 : quels codes ?
6. Bilan d'anémie sans cause trouvée : quel DP ?
7. Quel code d'anémie de la catégorie D64 n'est pas une CMA ?
8. Un patient hospitalisé pour pneumopathie est transfusé : faut-il ajouter Z51.30 en DAS ?
9. Anémie ferriprive chez une femme enceinte : quels codes ?
10. « Anémie inflammatoire » : quel code ?

<details>
<summary>Réponses</summary>

1. **D50.9**.
2. **D62** : hémorragie **aiguë** ; **D50.0** : carence en fer due à un saignement **chronique**.
3. **E61.1**.
4. **Non** : pertes prévisibles et compensées.
5. **N18.5†** + **D63.8\***.
6. **L'anémie**, avec le code le plus précis possible.
7. **D64.9**.
8. **Non** : l'acte de transfusion suffit.
9. **O99.0** + **D50.9**.
10. **D50.8** + **R70.0** (règle de l'établissement).

</details>

➡️ Suite : [Références et glossaire](05-references.md)
