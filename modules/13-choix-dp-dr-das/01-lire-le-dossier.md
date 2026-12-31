# 1. Lire le dossier

## 1.1 Ce que l'on cherche

On n'ouvre pas un dossier pour y trouver des codes, mais pour répondre à quatre questions :

1. **Pourquoi** le patient a-t-il été admis dans **cette unité** ?
2. **Qu'a-t-on conclu**, une fois tous les résultats connus ?
3. **De quoi d'autre** s'est-on occupé pendant le séjour ?
4. **Qu'est-ce qui a compliqué** les soins ?

Les deux premières mènent au **DP** (et au DR), les deux dernières aux **DAS**. Les codes viennent après.

> 📖 **La règle de départ** : « Le résumé d'unité médicale doit être conforme au contenu du dossier médical du patient. » Les informations qui l'étayent doivent y être « présentes » et « vérifiables » en cas de contrôle (guide méthodologique, chapitre IV).

## 1.2 Dans quel ordre lire ?

| Étape | Document | Ce qu'on y cherche |
|---|---|---|
| **1** | Mouvements | Les unités, les dates, les modes d'entrée et de sortie : **combien de RUM ?** |
| **2** | Courrier ou compte rendu de sortie | Le motif, la **conclusion**, le traitement de sortie |
| **3** | Urgences et observation d'entrée | Le motif réel, ce qui était **déjà présent**, les maladies connues |
| **4** | Comptes rendus : bloc, anesthésie, endoscopie, imagerie, **anatomopathologie** | La preuve du diagnostic, les actes, les incidents |
| **5** | Prescriptions et biologie | Ce qui a été **traité** ou surveillé sans être dans le courrier |
| **6** | Transmissions des soignants, diététicien, kinésithérapeute, assistante sociale | Escarre, chute, confusion, dénutrition, situation sociale |

Le courrier donne la trame. Il est rarement complet : il parle de la spécialité du service, moins du reste. Les étapes 3 à 6 servent à trouver ce qu'il oublie, et à vérifier ce qu'il affirme.

> 💡 **Attention au copier-coller.** Une liste d'antécédents recopiée de séjour en séjour peut contenir une maladie guérie, une hypothèse abandonnée ou une erreur. On vérifie qu'il s'est passé quelque chose **pendant ce séjour**.

## 1.3 Le moment où le problème apparaît décide de sa place

![Frise du séjour : avant l'admission, à l'admission, pendant le séjour, après la sortie, et la place de chaque problème de santé dans le RUM](images/frise-sejour.svg)

- **Présent à l'admission et motif de celle-ci** : c'est le candidat au DP. Le passage aux **urgences** de l'établissement compte comme le début du séjour.
- **Apparu dans l'unité** : jamais DP de cette unité, au mieux DAS.
- **Résultat arrivé après la sortie** : il compte si l'examen a été fait **pendant** le séjour. Une anatomopathologie reçue dix jours plus tard peut changer le DP.

> 💡 **Tout se raisonne par unité.** Un infarctus cérébral qui survient en gastroentérologie est un DAS pour la gastroentérologie. S'il motive la mutation en neurologie, il devient le DP du RUM de neurologie.

## 1.4 Qu'est-ce qui prouve un diagnostic ?

| Dans le dossier | Peut-on coder ? |
|---|---|
| Diagnostic **écrit par le médecin** et suivi d'un examen, d'un avis ou d'un traitement | **Oui** |
| Diagnostic écrit, sans aucune trace de prise en charge | En général **non** : voir la définition du DAS en [2.7](02-regles-dp-dr-das.md#27-les-das-trier-sans-oublier) |
| **Traitement** sans diagnostic (un médicament pour la thyroïde, par exemple) | **Pas encore** : poser la question |
| **Résultat anormal** sans commentaire ni traitement | **Non** |
| Résultat anormal **traité**, mais jamais nommé | **Pas encore** : poser la question |
| Constat d'un soignant (escarre, poids, chute) | Il prouve les **soins**. Le diagnostic doit être confirmé par le médecin |
| « Suspicion de… », « probable », « ? » à la sortie | **Pas encore** : voir l'encadré |

> ⚠️ **Un diagnostic « suspecté » ne se code pas comme s'il était certain.** L'OMS l'admet, mais le guide méthodologique écarte cette consigne pour le PMSI : il faut « interroger le médecin qui a donné les soins ou consulter le dossier ».

### Ce que le TIM ne tranche pas

Le guide réserve trois décisions au médecin qui a soigné le patient :

- **cancer** ou **antécédent** de cancer ;
- maladie **présente** ou **séquelle** ;
- chirurgie **esthétique** ou réparatrice, intervention **de confort** ou non.

## 1.5 Les mots qui trompent

| Le dossier dit | Le piège | Le réflexe |
|---|---|---|
| **« Bilan »** | Coder un Z par habitude | Chercher le **but** : trouver une cause (diagnostic) ou suivre une maladie connue (surveillance) |
| **« Suspicion de… »** | Coder la maladie, ou Z03 | Écartée : coder le **symptôme** qui l'a fait évoquer |
| **« Dépistage »** | Coder Z11 à Z13 | Chez un patient qui a un symptôme ou un antécédent, ce n'est pas un dépistage au sens de la CIM-10 : coder ce **motif** |
| **« Antécédent de… »** | Oublier une maladie toujours active | « Antécédent de diabète » traité tous les jours : c'est un **diabète** |
| **« Décompensation », « poussée »** | Accepter le mot sans preuve | Chercher un traitement **inhabituel et transitoire** |
| **« Aggravation »** | La prendre pour une poussée | Une tumeur qui grossit ou un rétrécissement qui se serre n'est **pas** une poussée aigüe |
| **« Séquelle »** | Coder encore la maladie aigüe | Coder d'abord la **manifestation**, puis « séquelles de… » |
| **« Récidive »** | L'employer pour tout cancer qui progresse | Réservé au cancer en **rémission complète** après traitement, non métastatique d'emblée |
| **« Grabataire »** | Coder tout patient alité | R26.30 suppose un état **chronique** et une dépendance pour **tous** les besoins cités par le guide |

## 1.6 Poser une question au médecin

On interroge quand le dossier est **muet**, **ambigu** ou **contradictoire**. La question doit laisser le médecin libre de sa réponse : elle cite les faits, ne suggère pas de code et ne parle jamais de tarif.

| À éviter | Préférable |
|---|---|
| « Peut-on mettre dénutrition sévère ? » | « Poids passé de 52 à 47 kg en un mois, IMC à 19, compléments prescrits. Retenez-vous un diagnostic ? Si oui, lequel ? » |
| « C'est bien un sepsis ? » | « Fièvre, hypotension, hémocultures positives. Quel diagnostic retenez-vous ? » |
| « Le séjour serait mieux valorisé avec… » | Ne jamais l'écrire |

La réponse doit être **tracée dans le dossier médical**, par le médecin. Un accord oral ne prouve rien lors d'un contrôle.

> 💡 Ces formulations sont des propositions pédagogiques : le guide méthodologique dit d'interroger le médecin, il n'impose pas de modèle. Suivre la procédure de votre DIM si elle existe.

➡️ Suite : [Les règles du DP, du DR et des DAS](02-regles-dp-dr-das.md)
