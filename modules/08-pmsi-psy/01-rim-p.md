# 1. Le RIM-P : décrire la prise en charge

> 📚 Source principale : guide méthodologique de production du RIM-P, éditions 2026 et 2027 (provisoire).

## 1.1 Un patient, plusieurs lieux de soins

Un même patient peut être hospitalisé trois semaines, venir ensuite deux jours par semaine en hôpital de jour, voir une infirmière au centre médicopsychologique (CMP) et recevoir des visites à domicile. En 2025, les établissements ont déclaré :

| Activité 2025 | Patients | Volume |
|---|---|---|
| Temps complet | 306 000 | 16,6 millions de journées |
| Temps partiel | 150 000 | 4,0 millions de journées |
| Ambulatoire (établissements ex-DAF seulement) | 2,3 millions | 24,6 millions d'actes |

Source : ATIH, analyse de l'activité 2025. Les patients de l'ambulatoire sont comptés par établissement : ces lignes ne s'additionnent pas.

Le recueil doit donc décrire un **parcours**, pas seulement un séjour. C'est obligatoire pour tout établissement, public ou privé, autorisé en psychiatrie.

**Hors du recueil** : les structures médicosociales (comme les CSAPA, en addictologie), les actions pour la communauté et les expertises, dont les expertises médicolégales.

### Deux familles d'établissements

| Nom usuel | Qui ? | Particularité du recueil |
|---|---|---|
| **Ex-DAF** | Hôpitaux publics et privés non lucratifs autrefois sous dotation annuelle | RPS **et** RAA |
| **Ex-OQN** | Surtout des cliniques privées | RPS, et **RSF** pour la facturation. Ambulatoire : règle en discussion (voir [1.11](#111-ce-qui-change-en-2027)) |

## 1.2 Trois formes de prise en charge, deux résumés

![Le temps complet et le temps partiel produisent des RPS, l'ambulatoire des RAA ; après anonymisation, RPSA et R3A sont envoyés chaque mois sur e-PMSI](images/circuit-rim-p.svg)

| Forme de prise en charge | Forme d'activité et code | Unité de compte | Résumé |
|---|---|---|---|
| **Temps complet** | **01** temps plein · **05** appartement thérapeutique · **06** centre de soins post-aigus (ex « postcure ») · **07** centre d'accueil et de crise | Journée | **RPS** |
| **Accueil familial thérapeutique** | **04** | Journée | **RPS** |
| **Temps partiel** | **20** hôpital de jour · **21** hôpital de nuit | Journée ou demi-journée ; nuitée | **RPS** |
| **Ambulatoire** | **30** CMP · **31** autres dispositifs, dont la psychiatrie de liaison · **32** CATTG · **33** soins à domicile | Acte | **RAA** |

- Une unité médicale exerce **une seule** forme d'activité.
- Une lettre précise certains cas : **01D** unité pour malades difficiles (UMD), **01S** UHSA (détenus hospitalisés), **P** psychiatrie périnatale.
- Le **CATTG**, centre d'accueil thérapeutique et de temps de groupe, a remplacé le CATTP.

> 💡 **Liaison et urgences** : quand l'équipe de psychiatrie voit un patient hospitalisé en cardiologie ou aux urgences, elle produit un **RAA**, avec la forme d'activité 31. Le séjour de cardiologie garde son RUM.

## 1.3 Le séjour

Un séjour correspond à **une seule forme de prise en charge**. Il commence le premier jour des soins et se termine le dernier.

| Le séjour se termine | Le séjour continue |
|---|---|
| Sortie de l'établissement | Permission |
| Sortie temporaire (plus longue qu'une permission) | Absence de **12 heures au plus** |
| Sortie sans autorisation (fugue, sortie contre avis médical) | Changement d'unité ou de forme d'activité **dans la même forme** (temps plein vers soins post-aigus) |
| Passage du temps complet au temps partiel ou à l'ambulatoire, et inversement | Changement d'année civile |
| Mutation vers le MCO ou le SMR | Transfert provisoire pour un acte (voir [1.9](#19-les-autres-informations)) |

**Sorti puis réadmis le même jour ?** Comme en MCO, c'est **un seul séjour**, sauf retour pour une tout autre raison.

**Deux séjours en même temps ?** C'est possible seulement entre plusieurs structures de temps partiel, ou entre du temps partiel et un appartement ou un accueil familial thérapeutiques. Un hôpital de jour suivi **pendant** une hospitalisation à temps plein dans le même établissement **ne se recueille pas**.

## 1.4 La séquence : l'unité du RPS

Un séjour contient une ou plusieurs **séquences**. On en ouvre une nouvelle à chaque changement :

1. de **mois civil** ;
2. d'**unité médicale** ;
3. de **forme d'activité** ;
4. de **mode légal de soins**.

Les séquences se suivent sans trou : **le dernier jour de l'une est le premier jour de la suivante**. Celle qui se termine avec le mois est close le dernier jour du mois, et la suivante s'ouvre le même jour.

![Un séjour du 8 janvier au 6 mars découpé en cinq séquences : fin janvier, changement d'unité le 1er février, passage en soins libres le 4 février, fin février, sortie le 6 mars](images/decoupage-sequences.svg)

Chaque séquence a son diagnostic, ses journées, son mode légal. Le numéro de séjour, lui, ne change pas.

> ⚠️ Des documents plus anciens parlent de fin de **trimestre** civil. La règle actuelle est la fin de **mois**.

## 1.5 Compter la présence

| Prise en charge | Règle |
|---|---|
| **Temps complet** | Présence **à minuit** : date de fin moins date de début, **moins les permissions**, plus 1 jour en cas de décès |
| **Hôpital de jour, journée** | Venue d'au moins **6 heures** |
| **Hôpital de jour, demi-journée** | Venue d'au moins **3 heures** |
| **Hôpital de nuit** | Nuitées, saisies en « jours de présence » |
| **Ambulatoire** | Actes, par patient et par jour |

La durée d'une venue va de l'**entrée** à la **sortie** de la structure. Dans les établissements ex-OQN, on parle de **séances**, de 3 à 4 heures ou de 6 à 8 heures.

Le RPS ne donne qu'un **nombre** de venues. Leurs **dates** et leur contenu (individuel ou groupe, un ou plusieurs intervenants, sismothérapie) figurent dans un fichier à part, le **FICHCOMP temps partiel**. Les deux doivent concorder.

## 1.6 Le mode légal de soins

Il est renseigné dans chaque RPS et chaque RAA.

| Code | Mode | En pratique |
|---|---|---|
| **1** | Soins psychiatriques **libres** | Le cas le plus fréquent |
| **3** | Décision du **représentant de l'État** (préfet) | SDRE |
| **4** | Personne jugée **pénalement irresponsable** | Décision de justice |
| **5** | Ordonnance provisoire de placement | Mineurs surtout |
| **6** | Soins aux **détenus** sans consentement | |
| **7** | À la **demande d'un tiers** | Deux certificats, ou un seul en urgence |
| **8** | **Péril imminent** | Un certificat, sans tiers |

Trois vérifications :

- **UMD** : jamais de soins libres. **UHSA** : 1 ou 6. **Accueil familial thérapeutique** : toujours 1.
- Quand le mode change, la **séquence change**. Une hospitalisation sous contrainte qui se poursuit en soins libres donne deux séquences.
- Un patient suivi en CMP dans le cadre d'un **programme de soins** reste en soins sans consentement : son RAA n'est **pas** en mode 1. À l'inverse, une **injonction de soins** suppose le consentement : mode 1.

> 💡 Les certificats, les décisions et le contrôle du juge (au plus tard au 12e jour d'hospitalisation complète) sont suivis par le bureau des entrées et l'équipe. Le TIM vérifie que les **dates du recueil** sont celles des **décisions**.

## 1.7 Coder les diagnostics

### Le diagnostic principal

> 📖 « Celui qui a mobilisé **l'essentiel de l'effort de soins pendant la séquence**. » (guide méthodologique du RIM-P)

La différence avec le MCO est nette : on ne cherche pas le motif d'admission. Le DP se code **au terme de chaque séquence** et peut changer de l'une à l'autre. En ambulatoire, il correspond en général à la maladie chronique suivie.

Ordre de priorité, précisé dans le guide 2027 :

1. **la maladie** : le plus souvent un code **F** ;
2. à défaut, **le symptôme** : un code **R**. Exemple : **R44.0** hallucinations auditives, quand aucun diagnostic n'est encore posé ;
3. à défaut, **le motif de recours** : un code **Z**.

### Se repérer dans le chapitre V

| Codes | Famille | Exemples | Part des journées à temps complet, 2025 |
|---|---|---|---|
| **F00-F09** | Troubles organiques | Démences | 2 % |
| **F10-F19** | Substances psychoactives | Alcool **F10**, cannabis **F12** | 8 % |
| **F20-F29** | Schizophrénie et troubles délirants | **F20.0** schizophrénie paranoïde | **32 %** |
| **F30-F39** | Troubles de l'humeur | **F31** bipolaire, **F32** épisode dépressif, **F33** dépression récurrente | **30 %** |
| **F40-F48** | Anxiété, stress | **F41.1** anxiété généralisée, **F43.1** stress posttraumatique | 10 % |
| **F50-F59** | Syndromes comportementaux | **F50.0** anorexie mentale | 1 % |
| **F60-F69** | Personnalité | **F60.31** personnalité borderline | 5 % |
| **F70-F79** | Retard mental | | 3 % |
| **F80-F89** | Développement | **F84.0** autisme infantile | 2 % |
| **F90-F98** | Troubles de l'enfance | | 1 % |

Le reste correspond à d'autres codes et à des diagnostics manquants (2 %).

### Quatre règles de précision

- **Quatre caractères au moins** quand la catégorie est subdivisée : **F20** seul est interdit, **F20.0** est accepté. **F03**, non subdivisé, s'emploie tel quel.
- Les **extensions** à 5 ou 6 caractères sont recommandées : le 5e caractère de **F20** décrit l'évolution, celui de **F32** la présence de symptômes somatiques.
- **F09, F69, F89 et F99** (« sans précision ») sont à éviter. Ils ne comptent pas comme un DP valide dans la dotation qualité du codage ([2.5](02-financement.md#25-la-dotation-qualite-du-codage-ce-que-le-tim-maitrise)).
- **Un épisode dépressif ou une dépression récurrente ?** Premier épisode : **F32**. Au moins un épisode antérieur : **F33**. C'est au dossier, ou au médecin, de le dire.

### Les diagnostics et facteurs associés

On en saisit jusqu'à 99 par séquence, dans n'importe quel ordre :

- une **autre maladie psychiatrique** : chacune a son code. Schizophrénie et dépendance au cannabis : **F20.0** et **F12.2-** ;
- une **maladie somatique** prise en charge : diabète **E11.-**, constipation **K59.0** ;
- un **effet indésirable** : la manifestation, plus un code **Y**. Prise de poids sous neuroleptique : **E66.1-** et **Y49.3** ;
- une **difficulté sociale** qui pèse sur la prise en charge : **Z59.0** sans abri, **Z60.20** personne vivant seule, **Z59.70** absence de couverture sociale ;
- une **résistance au traitement** constatée par le médecin (**U90.9**), une non-observance passée (**Z91.1**).

Un code des chapitres V, W, X ou Y n'est **jamais** en DP.

### Tentative de suicide et idées suicidaires

La question à poser : **la prise en charge concerne-t-elle les lésions elles-mêmes, ou la suite ?**

| Situation | Codes | Exemple : benzodiazépines, au domicile |
|---|---|---|
| Tentative **prise en charge maintenant** | La lésion (**T36-T50**, **S00-T35**) + **X60-X84** | **T42.4** + **X61.0** |
| Lésions déjà traitées, tentative dans le **mois** précédent | **Z91.50** + **X60-X84** | **Z91.50** + **X61.0** |
| Tentative **plus ancienne** | **Z91.58** + **X60-X84** | **Z91.58** + **X61.0** |

Le dernier chiffre du code X indique le **lieu** : 0 pour le domicile, **2 pour l'hôpital** (« école, autre institution et lieu d'administration publique »). Ces codes s'ajoutent à celui du trouble mental.

> ⚠️ **R45.8** (idées suicidaires) ne s'emploie **pas** quand un trouble mental F00-F99 les explique : la CIM-10 l'exclut. Une dépression sévère avec idées suicidaires se code **F32.2**, sans R45.8.

### Qui code ?

Le **diagnostic** est posé par un médecin. Le **code** peut être saisi par tout professionnel de santé ou socio-éducatif qui prend en charge le patient et que l'établissement a habilité. Le médecin DIM reste responsable de la production finale.

## 1.8 L'ambulatoire et la grille EDGARX

Un RAA est un relevé d'actes. Chaque acte se décrit par sa **nature**, son **lieu**, sa **modalité**, la **catégorie** et le **nombre** des intervenants.

| Code | Nature | Le patient est-il là ? | Exemples |
|---|---|---|---|
| **E** | **Entretien** | Oui, un seul patient | Consultation, bilan, psychothérapie individuelle, soins |
| **EF** | Entretien avec le patient **et ses proches** | Oui | |
| **EA** | Entretien avec les proches **sans le patient** | Non | Les parents reçus seuls : l'acte est au nom de l'enfant |
| **D** | **Démarche** faite **à la place** du patient | Non | Dossier d'allocation aux adultes handicapés |
| **G** | **Groupe** | Oui, plusieurs patients | Psychodrame, thérapie **familiale** ou de **couple** |
| **GP** | Prise en charge conjointe parent-bébé | Oui | Psychiatrie périnatale |
| **A** | **Accompagnement**, « faire **avec** » | Oui | Courses, transports, visite d'appartement |
| **R** | **Réunion clinique** sur **un** patient | Non | Projet de soins d'un patient précis |
| **X** | **Téléexpertise** psychiatrique | Non | Avis donné à un confrère à distance : seule l'équipe **qui répond** la recueille |

**Le lieu** est celui où se trouve le **patient** : **L01** CMP, **L07** domicile, **L09** unité de MCO, SMR ou longue durée, **L10** urgences, **L11** CATTG. Pour D, R et X, on code **LNA**, lieu non attendu. Pour un accompagnement, on retient le lieu de **départ**.

**La modalité** : **P** présentiel, **A** audio, **V** vidéo, **M** mixte, **C** courrier.

**L'intervenant** : **M** médecin, sage-femme, dentiste ou pharmacien, **I** infirmier, **V** infirmier en pratique avancée, **P** psychologue, **A** service social, **R** rééducation, **E** éducatif, **S** autres soignants, **X** ou **Y** plusieurs catégories avec ou sans médecin. Le personnel administratif est exclu.

### Ce qui ne se code pas

- Une visite prévue mais non réalisée : patient absent.
- Un appel pour confirmer ou annuler un rendez-vous.
- Les transmissions entre collègues, les échanges « dans le couloir ».
- La réunion de synthèse où l'on passe en revue **tous** les patients.
- La recherche d'un lit : elle n'incombe pas au patient, ce n'est donc pas une démarche.
- Les activités occupationnelles hors projet de soins.

> 📖 « Tout acte recueilli doit faire l'objet d'une consignation explicite dans le dossier médical. » L'inverse n'est pas vrai : une ligne dans le dossier n'est pas toujours un acte.

### Cumuler hospitalisation et actes

| Le patient est en | Peut-on recueillir un acte ambulatoire ? |
|---|---|
| Temps plein, soins post-aigus, centre de crise du même établissement | **Non** |
| Appartement ou accueil familial thérapeutiques | **Oui** |
| Hôpital de jour | **Oui, si l'acte a lieu en dehors** du temps de la venue. Même demi-journée : la venue seule |

## 1.9 Les autres informations

- **Modes d'entrée et de sortie** : **8** domicile, **6** mutation, **7** transfert, **0** transfert provisoire, **9** décès, comme en MCO. S'y ajoute **4**, sortie **sans autorisation**. Après une fugue, le retour est un **nouveau séjour**, entrée par **8**.
- **Provenance 5** : passage par les urgences. Elle l'emporte sur 7 (structure médicosociale).
- **Dépendance** (grille AVQ) : six variables cotées de 1 à 4, pour le temps complet. On cote ce que le patient **fait réellement**, pas ce qu'il pourrait faire.
- **Isolement** : dans le RPS, à temps plein seulement, les jours **calendaires** où l'isolement a duré au moins **2 heures** en continu. Le détail de l'**isolement et de la contention** va dans un **FICHCOMP**, pour les établissements qui assurent les soins sans consentement.
- **Secteur** : cinq caractères, dont la lettre **G** (adultes), **I** (enfants et adolescents), **P** (pénitentiaire), **Z** (intersectoriel) ou **D** (UMD). Le secteur est le territoire dont une équipe de psychiatrie publique a la charge.
- **Actes CCAM** : ceux réalisés pendant l'hospitalisation. Exemple : **AZRP001**, séance d'électroconvulsivothérapie.
- **Acte fait dans un autre établissement de psychiatrie**, une nuit au plus : le séjour continue. On ajoute **Z75.80** et le code de l'acte.

## 1.10 Transmission, qualité, chainage

Les fichiers anonymes, **RPSA** et **R3A**, partent sur **e-PMSI** chaque **mois**, au cours du mois suivant. L'envoi est **cumulatif** et doit être **validé** par l'établissement. Le logiciel **DRUIDES** anonymise les données.

Deux fichiers administratifs permettent de relier les prises en charge d'un même patient :

| Fichier | Pour | Produit par |
|---|---|---|
| **VID-HOSP** | Les séjours (RPS), dans les établissements ex-DAF | Le bureau des entrées |
| **VID-IPP** | L'ambulatoire (RAA) | Le bureau des entrées |

L'**IPP**, identifiant permanent du patient, relie séjours et actes **dans** l'établissement. Un doublon d'IPP coupe un parcours en deux et fausse la file active.

### Lire les données avec prudence

| Piège | Réflexe |
|---|---|
| Additionner patients hospitalisés et patients ambulatoires | Un même patient est souvent dans les deux |
| Croire voir toute la psychiatrie | Il manque les libéraux, une grande part de l'ambulatoire ex-OQN et les séjours psychiatriques faits **en MCO** |
| Compter les séquences comme des séjours | Un séjour de trois mois en contient au moins trois |
| Lire une hausse d'actes comme une hausse des besoins | Vérifier d'abord l'exhaustivité de la saisie |

La confidentialité est la même qu'en MCO, avec une vigilance de plus : un mode légal, un secteur et un âge peuvent suffire à reconnaître quelqu'un.

## 1.11 Ce qui change en 2027

D'après la version provisoire du guide et la notice de l'ATIH « Nouveautés PMSI 2027 ». **Les formats de fichiers ne changent pas** ; ce sont surtout des précisions.

| Sujet | Précision applicable au 1er janvier 2027 |
|---|---|
| **DP** | Ordre de priorité F, puis R, puis Z. En ambulatoire, DP et diagnostics associés réévalués **au moins une fois par an** |
| **Temps partiel** | Séjours simultanés clarifiés ([1.3](#13-le-sejour)) ; durée d'une venue = de l'entrée à la sortie |
| **EDGARX** | Un entretien avec le patient puis avec ses proches ne donne **deux** actes que si ce sont deux temps **formalisés, distincts et tracés**. Sinon, un seul **EF** |
| **Réunion clinique** | Planifiée, ponctuelle, centrée sur un patient, consignée au dossier |
| **Expertises médicolégales** | Exclusion écrite explicitement |
| **Ambulatoire ex-OQN** | Le guide provisoire prévoit des RAA pour les seuls professionnels **non médicaux salariés**, mais signale que la règle est **en cours d'arbitrage** |

## 1.12 Idées reçues

| On entend | En réalité |
|---|---|
| « Le RPS, c'est le RUM de la psychiatrie » | Le RUM suit l'unité. Le RPS suit aussi le mois, la forme d'activité et le mode légal |
| « Le DP, c'est le motif d'entrée » | C'est ce qui a mobilisé l'essentiel des soins **pendant la séquence** |
| « Une fugue ne change rien au séjour » | Elle le clôt, sauf retour le même jour |
| « Tout ce qu'on fait pour le patient est un acte » | Seulement ce qui répond à la définition et figure au dossier |
| « Sans tarif, le codage est sans enjeu » | Il compte pour la file active, la qualité du codage et la connaissance des besoins |

➡️ Suite : [Le financement : des dotations, pas des tarifs](02-financement.md)
