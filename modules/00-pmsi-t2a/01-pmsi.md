# 1. Le PMSI MCO : décrire le séjour

## 1.1 À quoi sert le PMSI ?

Deux hôpitaux accueillent chacun 20 000 patients par an. L'un fait surtout de la chirurgie ambulatoire, l'autre de la réanimation. Compter les entrées ne suffit pas à comparer leur activité : il faut savoir **qui** a été soigné, **pour quoi**, et **avec quels moyens**.

C'est le rôle du **PMSI**, le programme de médicalisation des systèmes d'information : résumer chaque séjour avec les mêmes mots, sous forme de codes, dans tous les établissements publics et privés.

Ces résumés servent à :

| Usage | Exemple |
|---|---|
| **Financer** | Calculer les recettes d'activité de l'hôpital (partie 2) |
| **Piloter** | Suivre l'activité d'un service, préparer un projet |
| **Planifier** | Décrire les besoins de soins d'un territoire (agence régionale de santé, ARS) |
| **Connaître** | Étudier la fréquence d'une maladie, un parcours de soins, une complication |

> 💡 Le PMSI est né pour **décrire**, avant de servir à payer. Le financement à l'activité n'est arrivé qu'en 2004.

## 1.2 Quatre champs, quatre recueils

Le PMSI couvre toute l'hospitalisation, mais chaque champ a ses propres règles.

| Champ | Ce qu'on y soigne | Résumé produit | Classement |
|---|---|---|---|
| **MCO** : médecine, chirurgie, obstétrique | Les épisodes aigus | **RUM**, réunis en **RSS**, par séjour | **GHM** |
| **SMR** : soins médicaux et de réadaptation | La rééducation, la convalescence | **RHS**, par semaine | **GME** |
| **HAD** : hospitalisation à domicile | Les soins hospitaliers au domicile | **RPSS**, par sous-séquence de soins | **GHPC** |
| **Psychiatrie** | Les soins psychiatriques, à l'hôpital et en ambulatoire | **RPS** et **RAA** | Pas de groupage tarifaire |

**La suite du module concerne le MCO.** Les consultations externes et les passages aux urgences sans hospitalisation n'y donnent **pas** lieu à un RUM.

## 1.3 Le DIM : qui fait quoi ?

Le **DIM**, département de l'information médicale, organise le recueil. Il est placé sous la responsabilité d'un **médecin**.

| Acteur | Son rôle |
|---|---|
| **Le médecin qui soigne** | Écrit le dossier. Il est **garant de l'exhaustivité et de la qualité** des informations transmises |
| **Le TIM** | Lit le dossier, code ou contrôle le codage, repère les manques, prépare les questions au médecin |
| **Le médecin DIM** | Conseille les praticiens, veille à la qualité des données et à la confidentialité, répond aux contrôles |
| **Le bureau des entrées** | Crée le séjour : identité, dates, couverture sociale |
| **Le directeur** | Est responsable des informations transmises à l'extérieur |

L'**interne de santé publique** peut intervenir à chaque étape : contrôle qualité, analyse d'activité, étude à partir de la base.

> 📖 **La règle qui commande toutes les autres** : « Les informations du RUM doivent être conformes au contenu du dossier médical du patient. » (guide méthodologique). **Ce qui n'est pas dans le dossier ne se code pas.** Quand le dossier est ambigu, on interroge le médecin, on ne devine pas.

## 1.4 Du dossier à la base nationale : RUM, RSS, RSA

![Le circuit de l'information : le dossier médical, un RUM par unité, le RSS du séjour groupé en GHM, le RSA anonyme, puis l'envoi mensuel sur e-PMSI](images/circuit-pmsi.svg)

| Sigle | Ce que c'est | À retenir |
|---|---|---|
| **RUM** | Résumé d'**unité médicale** | Un RUM **par unité** traversée |
| **RSS** | Résumé de **sortie standardisé** | Tous les RUM **du même séjour**. Une seule unité : le RSS équivaut au RUM |
| **RSA** | Résumé de sortie **anonyme** | Produit automatiquement à partir du RSS groupé ; un seul enregistrement, sans numéro de séjour, avec l'âge au lieu de la date de naissance |

Exemple : une patiente passe 2 nuits en pneumologie, 5 nuits en réanimation, puis revient 7 nuits en pneumologie. Elle a **3 RUM**, **1 RSS** et **1 RSA**.

Les fichiers anonymes sont transmis chaque **mois** sur la plateforme **e-PMSI**. L'envoi est **cumulatif** : celui de mars reprend janvier et février. Il ne compte que lorsque l'établissement l'a **validé**. Le logiciel de l'ATIH qui anonymise et prépare les fichiers s'appelle **DRUIDES**.

> 💡 **Sorti puis réadmis le même jour ?** C'est en principe **un seul séjour**, donc un seul RSS. Seule exception : un retour pour un évènement indépendant du premier séjour.

## 1.5 Que contient un RUM ?

- **Des informations administratives** : date de naissance, sexe, code postal, unité, dates d'entrée et de sortie, **modes d'entrée et de sortie**.
- **Des informations médicales** : diagnostics, actes, et selon les cas poids du nouveau-né, âge gestationnel, indice de gravité (IGS II), nombre de séances.

Les modes d'entrée et de sortie se confondent facilement :

| Code | Mode | Le patient vient de, ou va vers |
|---|---|---|
| **8** | Domicile | Son domicile ou ce qui en tient lieu, **EHPAD compris** |
| **6** | **Mutation** | Une autre unité de la **même** entité géographique |
| **7** | **Transfert** définitif | Une **autre** entité géographique |
| **0** | Transfert provisoire | Un autre établissement, le temps d'un acte |
| **9** | Décès | (sortie seulement) |
| **N** | Naissance | (entrée seulement) nouveau-né né dans l'établissement |

### Deux nomenclatures

| | **CIM-10** | **CCAM** |
|---|---|---|
| Elle code | Les **diagnostics** et motifs de soins | Les **actes** médicaux |
| Forme | Une lettre et des chiffres : **J18.9** | 4 lettres et 3 chiffres : **HMFC004** |
| Exemple | Pneumopathie, sans précision | Cholécystectomie par cœlioscopie |
| Édition | « à usage PMSI », publiée chaque année par l'ATIH | « descriptive à usage PMSI », publiée par l'ATIH |

Les codes qui commencent par **Z** décrivent un **motif de recours** plutôt qu'une maladie : séance de chimiothérapie (Z51.1), examen de contrôle (Z09.-).

## 1.6 DP, DR, DAS : la hiérarchie des diagnostics

### Le diagnostic principal (DP)

> 📖 « Le problème de santé qui a **motivé l'admission** du patient dans l'unité médicale, **pris en charge** pendant le séjour et **déterminé à la sortie** de celle-ci. »

Trois conséquences :

1. Le DP se choisit **à la fin**, quand tous les résultats sont connus, même ceux arrivés après la sortie. Entrée pour « douleur thoracique », conclusion « infarctus » : le DP est l'infarctus.
2. Un problème **apparu pendant** le séjour ne peut **jamais** être le DP de l'unité.
3. Chaque RUM a **son** DP. Celui du RSS est choisi par le logiciel de groupage (voir [2.3](02-financement-t2a.md#23-le-groupage-du-rss-au-ghm)).

### Le diagnostic relié (DR)

Il complète un DP codé en **Z** et répond à la question : **pour quelle maladie ?** C'est une maladie chronique ou un état permanent, présent pendant le séjour.

> Exemple : séance de chimiothérapie pour cancer du sigmoïde. DP **Z51.1** (la séance), DR **C18.7** (le cancer).

Un DP en Z n'impose pas toujours un DR, mais il n'y a **pas de DR sans DP en Z**.

### Le diagnostic associé significatif (DAS)

C'est un autre problème de santé présent pendant le séjour. Il est significatif :

- s'il est **pris en charge**, pour le diagnostic (examens, avis) ou le traitement, **y compris la simple poursuite d'un traitement habituel** ;
- **ou** s'il **alourdit** la prise en charge d'une autre maladie.

| On code en DAS | On ne code pas en DAS |
|---|---|
| Le diabète surveillé et traité pendant le séjour | Un antécédent **guéri** (au besoin, un code Z d'antécédent) |
| La cystite apparue et traitée au 4e jour | Une maladie stabilisée dont personne ne s'est occupé |
| L'escarre soignée | Une hypothèse finalement **écartée** |
| Le handicap qui complique les soins | Un résultat anormal que le médecin n'a ni commenté ni traité |

### Les actes

On ne code que les actes **réalisés pendant le séjour**, avec leur **date** : depuis 2026, un acte CCAM sans date bloque le groupage.

> 💡 Pour s'entraîner à choisir le DP, le DR et les DAS : [module 13](../13-choix-dp-dr-das/README.md).

## 1.7 Un dossier, pas à pas

Mme L., 68 ans, diabétique de type 2 sous insuline, vient de chez elle pour fièvre, toux et essoufflement. Elle reste 8 nuits en pneumologie. Compte rendu : « pneumopathie, sans germe retrouvé, avec insuffisance respiratoire aiguë hypoxique ; oxygène ; insuline adaptée ; ancienne appendicectomie ». Retour à domicile.

| Question | Réponse | Code |
|---|---|---|
| Quel problème a motivé l'admission, une fois le bilan fait ? | La pneumopathie | DP **J18.9** |
| Quelles complications traitées ? | L'insuffisance respiratoire aiguë hypoxique | DAS **J96.00** |
| Quelles maladies chroniques prises en charge ? | Le diabète de type 2 insulinotraité | DAS **E11.90** |
| Et l'appendicectomie ? | Antécédent sans effet sur le séjour | Pas de DAS |
| Un DR ? | Non : le DP n'est pas un code Z | |
| Entrée et sortie ? | Domicile | 8 et 8 |

Ce séjour nous servira à comprendre le tarif, en [2.4](02-financement-t2a.md#24-les-cma-et-les-niveaux-de-severite).

## 1.8 Qualité et confidentialité

**Une donnée de qualité** est :

- **exhaustive** : tous les séjours sont là, et tous les diagnostics pris en charge ;
- **conforme** au dossier et aux règles de codage ;
- **cohérente** : pas de séjour sans DP, pas d'acte en dehors des dates du séjour ;
- **transmise à temps**.

Le sous-codage et le surcodage sont **deux erreurs de même nature** : dans les deux cas, le séjour est mal décrit.

**La confidentialité.** Le RUM et le RSS sont **indirectement nominatifs** et couverts par le **secret professionnel**. En pratique :

- on n'ouvre que les dossiers nécessaires à son travail ;
- on n'envoie jamais de RSS ni de liste de patients par une messagerie ordinaire ;
- une étude à partir des données suit un **cadre réglementaire** : voir le médecin DIM **avant** d'extraire ;
- « anonyme » ne veut pas dire sans risque : âge, commune, dates et maladie rare peuvent suffire à reconnaître quelqu'un.

## 1.9 Le PMSI pour la santé publique

### Suivre un patient d'un hôpital à l'autre

Depuis 2001, un **numéro anonyme** relie toutes les hospitalisations d'une même personne, dans tous les champs et tous les établissements. C'est le **chainage**. Il est calculé à partir du numéro d'assuré social, de la date de naissance et du sexe. On ne peut pas remonter du numéro à la personne.

Le PMSI national est l'une des sources du **SNDS**, le système national des données de santé, avec les remboursements de l'Assurance maladie et les causes de décès.

### Lire ces données avec prudence

| Piège | Pourquoi | Réflexe |
|---|---|---|
| Confondre **séjours** et **patients** | Un patient peut revenir cinq fois | Utiliser le numéro de chainage |
| Compter deux fois un même épisode | Un transfert crée un nouveau séjour | Regarder les modes d'entrée et de sortie |
| Ne chercher la maladie qu'en **DP** | Elle peut être en DAS, ou en DR derrière un code Z | Définir l'algorithme de sélection avant d'extraire |
| Prendre une hausse de codage pour une **épidémie** | Règle modifiée, nouveau code, codage plus complet | Vérifier l'historique des consignes |
| Conclure sur la **population** | On ne voit que les patients **hospitalisés** | Croiser avec d'autres sources |
| Chercher un détail clinique | Ni résultat de biologie, ni posologie, ni compte rendu | Retourner au dossier, dans un cadre autorisé |

> 💡 **Pour l'interne** : le meilleur moyen de comprendre une base est de coder soi-même. Une journée avec un TIM sur vingt dossiers en apprend plus qu'un dictionnaire de variables.

➡️ Suite : [La T2A : du séjour au tarif](02-financement-t2a.md)
