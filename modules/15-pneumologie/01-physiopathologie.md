# 1. Physiopathologie respiratoire

## 1.1 À quoi sert un poumon ?

Le poumon fait passer l'**oxygène** de l'air vers le sang, et rejette le **gaz carbonique** (CO₂) produit par le corps. Pour y arriver, il faut quatre choses :

1. des **bronches ouvertes**, pour que l'air circule ;
2. des **alvéoles** remplies d'air : ce sont de minuscules sacs au bout des bronches ;
3. des **vaisseaux** perméables autour des alvéoles, pour emporter l'oxygène ;
4. une **plèvre** souple : cette double enveloppe permet au poumon de glisser et de se gonfler.

Chaque maladie de ce module touche d'abord l'un de ces quatre éléments.

![Les poumons et les maladies à coder : bronches, alvéoles, vaisseaux et plèvre, avec les codes correspondants](images/carte-poumon.svg)

| Élément touché | Ce qui se passe | Maladies |
|---|---|---|
| **Bronches** | L'air passe mal | Bronchite, asthme, **BPCO** |
| **Alvéoles** | Elles se remplissent de pus ou de liquide | **Pneumopathie**, œdème pulmonaire, SDRA |
| **Vaisseaux** | Le sang ne passe plus | **Embolie pulmonaire** |
| **Plèvre** | De l'eau, du pus ou de l'air comprime le poumon | Épanchement, pyothorax, pneumothorax |

Quand l'une de ces atteintes devient grave, le sang manque d'oxygène : c'est l'**insuffisance respiratoire**. Elle est une **conséquence**, pas une maladie de départ.

## 1.2 Les pneumopathies

Une pneumopathie infectieuse (ou **pneumonie**) est une infection des alvéoles. Elles se remplissent de pus : le patient tousse, a de la fièvre, s'essouffle, et une zone blanche apparaît à la radiographie ou au scanner. Une **bronchite** touche seulement les bronches : la radiographie est normale.

### D'où vient l'infection ?

| Type | Définition | Germes fréquents |
|---|---|---|
| **Communautaire** | Débute en ville ou dans les premières heures d'hospitalisation | Pneumocoque, virus (grippe, VRS, SARS-CoV-2), *Haemophilus*, *Mycoplasma*, légionelle |
| **Acquise à l'hôpital** (nosocomiale) | Débute au moins 48 heures après l'entrée | *Pseudomonas*, staphylocoque doré, entérobactéries |
| **D'inhalation** (« fausse route ») | Des aliments, de la salive ou des vomissements passent dans les bronches | Souvent aucun germe retrouvé |
| **Du patient immunodéprimé** | Défenses affaiblies : greffe, chimiothérapie, VIH | *Pneumocystis*, *Aspergillus*, cytomégalovirus |

Le germe reste souvent **inconnu**. C'est normal, et le codage le prévoit. Mais quand le laboratoire l'a trouvé, le code change, et parfois la racine de GHM aussi.

> 💡 **L'inhalation est un mécanisme, pas un germe.** On la cherche chez le patient âgé dément, après un AVC, dans la maladie de Parkinson, l'épilepsie, l'alcoolisation aiguë ou le coma. L'image est souvent à la **base droite**, car la bronche droite est plus verticale.

### Les complications

- **Épanchement parapneumonique** : du liquide réactionnel dans la plèvre.
- **Pyothorax** (ou empyème) : du **pus** dans la plèvre. Il faut le drainer.
- **Abcès du poumon** : une cavité pleine de pus.
- **Sepsis et choc septique** : voir le [module 06](../06-sepsis/README.md).
- **Insuffisance respiratoire aiguë**, jusqu'au **SDRA** : voir 1.4.

## 1.3 La BPCO

La **bronchopneumopathie chronique obstructive** est une maladie des bronches due, le plus souvent, au **tabac**. Les bronches sont enflammées, rétrécies et pleines de sécrétions ; les alvéoles peuvent se détruire (**emphysème**). L'air entre, mais ressort mal.

Le diagnostic se fait par la mesure du souffle (**spirométrie**) : le rapport **VEMS/CVF** reste inférieur à 0,70 après un bronchodilatateur. Le VEMS est le volume soufflé en une seconde ; la CVF, tout l'air que l'on peut souffler.

| Stade (HAS, 2019) | VEMS, en % de la valeur attendue |
|---|---|
| I, légère | 80 % et plus |
| II, modérée | 50 à 79 % |
| III, sévère | 30 à 49 % |
| IV, très sévère | Moins de 30 %, ou moins de 50 % avec insuffisance respiratoire chronique grave |

Selon la HAS, la BPCO touche plus de 3 millions de personnes en France, et environ 7,5 % des plus de 45 ans. Entre 100 000 et 160 000 hospitalisations par an sont dues à une exacerbation (chiffres de 2014).

> 💡 Le stade n'a **pas de code CIM-10**. Il aide surtout à savoir si la maladie est grave et à chercher une insuffisance respiratoire **chronique**.

### L'exacerbation

C'est une aggravation de l'essoufflement, de la toux ou des crachats, qui s'installe en moins de 14 jours et oblige à changer le traitement. Les médecins écrivent aussi « décompensation », « poussée » ou « BPCO surinfectée ». Causes fréquentes : infection virale ou bactérienne, pollution. L'embolie pulmonaire, le pneumothorax, l'insuffisance cardiaque et la pneumopathie peuvent lui ressembler ou s'y associer.

### Ne pas confondre

| Maladie | Ce qui la distingue |
|---|---|
| **Asthme** | Bronches qui se ferment par crises, souffle normal entre les crises |
| **Dilatation des bronches** (bronchectasie) | Bronches élargies et infectées à répétition |
| **Emphysème** | Alvéoles détruites ; il accompagne souvent la BPCO |
| **Syndrome d'apnées du sommeil** | La respiration s'arrête par moments pendant la nuit |
| **Fibrose pulmonaire** | Poumon rigide : maladie **restrictive**, et non obstructive |

## 1.4 L'insuffisance respiratoire

Elle se définit par les **gaz du sang**, prélevés dans une artère, au poignet.

![Trois alvéoles : échanges normaux, insuffisance de type I où l'oxygène ne passe plus, insuffisance de type II où le CO₂ s'accumule](images/echanges-gazeux.svg)

| Mesure | Normale | Anomalie |
|---|---|---|
| **PaO₂** (oxygène) | 80 à 100 mmHg, un peu moins avec l'âge | Moins de 60 : **hypoxémie** grave |
| **SaO₂** (saturation) | 95 % et plus | Moins de 90 % |
| **PaCO₂** (gaz carbonique) | 35 à 45 mmHg | Plus de 45 : **hypercapnie** |
| **pH** | 7,38 à 7,42 | Moins de 7,35 : **acidose** |

Deux mécanismes donnent les deux types de la CIM-10 :

- **type I, hypoxique** : l'échange se fait mal, l'oxygène baisse, le CO₂ reste normal ou bas. Exemples : pneumopathie, embolie pulmonaire, œdème pulmonaire ;
- **type II, hypercapnique** : la « pompe » est épuisée, l'air n'est plus renouvelé, le CO₂ monte. Exemples : BPCO grave, obésité majeure, maladies neuromusculaires.

| | Aiguë | Chronique |
|---|---|---|
| Installation | Quelques heures ou jours | Mois ou années |
| Signes | Respiration rapide, tirage, sueurs, cyanose, confusion | Essoufflement permanent, parfois compensé |
| Traitement | Oxygène, ventilation au masque (VNI), intubation | Oxygène au domicile au moins 15 heures par jour, ventilation à domicile |

Un patient chronique peut avoir une poussée **aiguë** : on parle d'« insuffisance respiratoire aiguë **sur** chronique » ou de « décompensation ».

### Le SDRA

Le **syndrome de détresse respiratoire aiguë** est la forme la plus grave. Les alvéoles des **deux** poumons sont inondées par un liquide inflammatoire. Le médecin le classe selon la définition de Berlin (2012) : début en moins d'une semaine, images des deux côtés, œdème non expliqué par le cœur, et oxygénation effondrée.

### Les traitements qui se voient dans le dossier

| Support | Ce que c'est |
|---|---|
| **Lunettes, masque à oxygène** | Oxygène simple, en litres par minute |
| **Oxygène à haut débit** (OHDN, Optiflow) | Air réchauffé enrichi en oxygène, jusqu'à 60 L/min |
| **CPAP** (PPC) | Pression continue au masque, sans aide à l'inspiration |
| **VNI** (BiPAP) | Machine qui aide à inspirer, au masque |
| **Ventilation invasive** | Machine reliée à une sonde d'intubation ou à une trachéotomie |

## 1.5 L'embolie pulmonaire

Un caillot se forme dans une veine profonde, le plus souvent de la jambe : c'est la **thrombose veineuse profonde** (TVP, ou phlébite). Il se détache, traverse le cœur droit et **bouche une artère pulmonaire**. L'air arrive aux alvéoles, mais le sang ne passe plus.

![Le trajet du caillot : de la veine de la jambe au cœur droit, puis à l'artère pulmonaire, avec les codes de chaque étape](images/trajet-caillot.svg)

**Facteurs favorisants** : chirurgie récente (surtout hanche et genou), immobilisation, cancer, grossesse, contraception par œstrogènes, antécédent de thrombose, anomalie de la coagulation.

**Diagnostic** : D-dimères (un résultat négatif écarte le diagnostic si la suspicion n'est pas forte), puis **angioscanner thoracique**, ou scintigraphie pulmonaire. L'écho-doppler des jambes cherche la phlébite.

### Le cœur pulmonaire aigu

Quand beaucoup d'artères sont bouchées, le **ventricule droit** pousse contre un obstacle. Il se dilate et se fatigue : c'est le **cœur pulmonaire aigu**. On le voit au scanner ou à l'échographie du cœur. S'il ne suffit plus, la pression artérielle s'effondre : c'est un **choc obstructif** (voir le [module 03](../03-etats-de-choc/01-physiopathologie.md)).

| Gravité | Signes | Traitement habituel |
|---|---|---|
| **Faible** | Patient stable, cœur droit normal | Anticoagulant par comprimés, parfois à domicile |
| **Intermédiaire** | Stable, mais ventricule droit dilaté ou troponine élevée | Anticoagulant et surveillance rapprochée |
| **Élevée** | Hypotension, choc, arrêt cardiaque | **Fibrinolyse** en urgence, parfois retrait du caillot par cathéter |

L'anticoagulation dure au moins **3 mois**. Rarement (2 à 3 % des cas), les caillots persistent et créent une **hypertension pulmonaire** chronique.

> 💡 Les sociétés américaines (AHA/ACC) ont publié en 2026 un nouveau classement en catégories **A à E**. On peut le rencontrer dans un compte rendu. Il ne change pas le codage, qui ne connaît qu'une question : cœur pulmonaire aigu, oui ou non ?

## 1.6 La plèvre

| Contenu | Nom | Remarque |
|---|---|---|
| Liquide clair | **Épanchement pleural**, pleurésie | Causes : infection, insuffisance cardiaque, cancer |
| Pus | **Pyothorax**, empyème | À drainer |
| Sang | **Hémothorax** | Souvent après un traumatisme |
| Air | **Pneumothorax** | Spontané, traumatique ou après un geste |

## 1.7 Lire un dossier : indices utiles au codage

| Où chercher | Ce que l'on cherche |
|---|---|
| **Gaz du sang des urgences**, feuille du SAMU | PaO₂ ou SaO₂ **en air ambiant**, avant l'oxygène ; PaCO₂, pH |
| **Scanner thoracique** | Foyer, épanchement, embolie, dilatation du ventricule droit, emphysème |
| **Bactériologie et virologie** | Crachat, lavage bronchioloalvéolaire, antigènes urinaires (pneumocoque, légionelle), PCR, hémocultures |
| **Antibiogramme** | Résistance qui a changé le traitement |
| **Prescriptions** | Antibiotiques, héparine, fibrinolyse, oxygène, corticoïdes |
| **Feuille de surveillance** | Heures de VNI, débit d'oxygène, isolement |
| **Kinésithérapeute, orthophoniste, diététicien** | Fausses routes, encombrement, dénutrition |
| **Courrier du pneumologue** | Stade de BPCO, EFR, oxygène ou ventilation à domicile |

**Mots à faire préciser** :

| On lit | Question à poser |
|---|---|
| « Foyer de la base droite » | Est-ce une pneumopathie ? Une inhalation ? |
| « Désaturation », « patient oxygénorequérant » | Est-ce une insuffisance respiratoire **aiguë** ? |
| « Décompensation respiratoire » | De quelle maladie ? Avec infection des bronches ? |
| « Retentissement cardiaque droit » | Est-ce un **cœur pulmonaire aigu** ? |

➡️ Suite : [Codage PMSI](02-codage-pmsi.md)
