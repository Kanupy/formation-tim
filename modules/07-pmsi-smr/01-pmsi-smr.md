# 1. Le PMSI SMR : décrire la semaine

> 📚 Source principale : **guide méthodologique SMR 2026** (ATIH), comparé à la version provisoire 2027. La fin de la partie s'appuie aussi sur le manuel des GME 2026.

## 1.1 Pourquoi un PMSI différent du MCO ?

En MCO, un séjour dure quelques jours et tourne autour d'un problème. En SMR, il dure des semaines, et le patient change : il marche mieux, une complication survient, l'objectif évolue. Un seul résumé en fin de séjour effacerait tout cela. On décrit donc **chaque semaine**.

| | MCO | SMR |
|---|---|---|
| Unité de recueil | Le passage dans une unité | **La semaine**, du lundi au dimanche |
| Résumé | RUM, puis RSS | **RHS** : résumé hebdomadaire standardisé |
| Résumé anonyme | RSA | **RHA** |
| Diagnostic central | DP (et DR) | **MMP** (et **AE**) |
| Dépendance | Non recueillie | **6 variables AVQ** |
| Actes | CCAM | CCAM **et** actes de réadaptation (CSARR, puis **CSAR**) |
| Classement | GHM | **GME** : groupe médicoéconomique |
| Tarif | GHS | **GMT** : groupe médicotarifaire |

Le recueil est obligatoire dans le public depuis 1998 et dans le privé depuis 2003.

## 1.2 Un séjour, plusieurs RHS

Règle de base : **un RHS par semaine calendaire et par unité médicale**.

![Un séjour du 4 mars au 11 avril 2026 touche six semaines, donc six RHS](images/semaines-rhs.svg)

- **L'entrée et la sortie coupent les semaines.** Une semaine de 2 jours donne un RHS, comme une semaine de 7.
- **Deux unités SMR dans la même semaine** : deux RHS, et une mutation entre les deux.
- **Hôpital de jour** : un RHS par semaine où le patient est venu. Une semaine sans venue ne donne pas de RHS, et le séjour continue.

### Un séjour = un seul type d'hospitalisation

| Code | Type |
|---|---|
| 1 | Hospitalisation **complète** (y compris de semaine) |
| 2 | Hospitalisation partielle de **jour** |
| 3 | Hospitalisation partielle de **nuit** |
| 4 | **Séances** : traitements et cures ambulatoires |

Le patient passe de l'hospitalisation complète à l'hôpital de jour ? C'est un **nouveau séjour**. De même, venir du MCO de son propre hôpital ouvre un nouveau séjour SMR.

### Ce qui n'interrompt pas le séjour

- une **permission** de 48 heures au plus ;
- un passage de **2 journées** au plus dans un autre champ (MCO, par exemple) ou un autre établissement ;
- le **changement d'année** ;
- une sortie suivie d'une réadmission **le même jour**.

> 💡 **Poursuite du même projet thérapeutique.** Un patient revient en hospitalisation complète dans le même établissement, **5 jours au plus** après sa sortie, pour le même projet : on ouvre un nouveau séjour, mais on code cette variable « 1 ». C'est une information **médicale**, déclarée par le médecin.

## 1.3 Les journées de présence

Le RHS indique, pour chaque jour de la semaine, 1 ou 0.

| Situation | Codage |
|---|---|
| Hospitalisation complète ou de nuit | 1 si le patient est **présent à minuit** |
| Jour de sortie | **0** |
| Jour du **décès** | **1** |
| Jour de départ en permission | 0 si le patient n'est pas là à minuit |
| Hôpital de jour, séances | 1 pour chaque jour de venue |

> ⚠️ **Le jour de sortie compte 0, mais ses actes se codent.** Une séance de kinésithérapie faite le matin du départ entre dans le dernier RHS.

## 1.4 La morbidité : MMP, AE et diagnostics associés

### La MMP

La **manifestation morbide principale** est le problème de santé qui a **mobilisé l'essentiel de l'effort médical et soignant pendant la semaine**.

- Elle se détermine **à la fin de la semaine**.
- Elle peut **changer** d'une semaine à l'autre.
- C'est souvent un **état** (une hémiplégie, une prothèse en place), pas la maladie de départ.

### L'AE

L'**affection étiologique** est la **cause** de la MMP. On ne la remplit que si elle est **différente** de la MMP. Elle ne peut être ni un symptôme (chapitre R) ni un code Z, V, W, X ou Y.

| Situation | MMP | AE |
|---|---|---|
| Rééducation d'une hémiplégie spastique après AVC | **G81.1** | **I63.4** (selon le type d'infarctus) |
| Prothèse de hanche posée pour fracture du col | **Z96.6** | **S72.00** |
| Prothèse de genou posée pour arthrose | **Z96.6** | **M17.-** |
| Ostéosynthèse d'une fracture de la diaphyse du fémur | **Z96.7** | **S72.30** |
| Pontage après infarctus | **Z95.1** | **I21.-** |
| Amputation de jambe pour artériopathie | **Z89.5** | **I70.21** |
| Pneumopathie traitée cette semaine, qui occupe tout l'effort | la pneumopathie | |

> ⚠️ **Avec Z96.6 en MMP, l'AE est obligatoire** : « prothèse articulaire » ne dit pas pourquoi elle a été posée.

> 📖 Dans d'anciens documents, vous verrez une troisième variable, la **finalité principale de prise en charge** (FPP). Elle a été supprimée en 2023. Les codes de rééducation **Z50.-** et **Z51.-** ne peuvent pas être une MMP, sauf **Z51.5**, soins palliatifs.

### Les diagnostics associés

Même logique qu'en MCO : on code une affection associée si, dans la semaine, elle a été **prise en charge** (exploration, traitement, y compris un traitement habituel poursuivi) ou si elle a **alourdi** la prise en charge d'une autre.

On ne code pas l'antécédent guéri, ni la maladie stabilisée qui n'a demandé aucun soin cette semaine-là.

> ⚠️ **Chaque RHS se code pour sa semaine.** Recopier les diagnostics de la semaine précédente est le piège le plus courant : une cystite guérie le 10 mars n'a plus sa place dans le RHS du 23.

> 💡 **Z75.1**, attente de place dans un autre établissement, ne se code en MMP que si l'attente est la **seule** raison de la présence. Ce code n'oriente vers aucun groupe : sans **AE** qui dise pourquoi le patient a besoin de cette place (une démence, par exemple), le RHS part en erreur (manuel des GME 2026, volume 1, point 2.2.1, page 18).

## 1.5 La dépendance : la grille AVQ

Six **activités de la vie quotidienne** sont cotées de 1 à 4.

| Dépendance **physique** (score 4 à 16) | Dépendance **cognitive** (score 2 à 8) |
|---|---|
| Habillage ou toilette | Comportement |
| Déplacement et locomotion | Communication |
| Alimentation | |
| Continence, hygiène de l'élimination | |

| Cote | Signification | Exemple pour la toilette |
|---|---|---|
| **1** | Indépendance | Amené au lavabo, il se lave seul |
| **2** | Supervision ou arrangement, **sans contact** | On reste à côté, on l'encourage |
| **3** | Assistance **partielle** | On lui lave les jambes |
| **4** | Assistance **totale** | On fait tout à sa place |

Trois règles suffisent presque toujours :

1. On cote ce que le patient **fait réellement**, pas ce qu'il pourrait faire. Un patient qui refuse de s'habiller et qu'on habille entièrement est coté 4.
2. On retient l'action **la plus dépendante** : habillage du haut 3, du bas 4, donc **4**.
3. On retient le jour **le plus dépendant** de la semaine.

**À quel rythme ?** Chaque semaine, ou en version allégée pour l'hospitalisation complète : première semaine, dernière semaine, et toutes les 4 semaines entre les deux. En temps partiel, chaque semaine.

> 💡 Les soignants cotent, le TIM contrôle la **cohérence** avec le dossier. Un patient « alité, toilette complète au lit » coté 1 doit alerter.

## 1.6 Les actes

Deux nomenclatures cohabitent dans le RHS :

- la **CCAM** pour les actes **médicaux**, avec leur date ;
- pour la **réadaptation** (kinésithérapeute, ergothérapeute, orthophoniste, diététicien, psychologue, enseignant en activité physique adaptée…), le **CSARR**, remplacé par le **CSAR** en 2027.

### Lire un code CSAR : 07S03

| Caractères | Ici | Signification |
|---|---|---|
| 1 et 2 | **07** | Chapitre : appareil locomoteur et mouvement |
| 3 | **S** | **S** séance, **E** évaluation, **M** mise à disposition d'appareillage, **P** préparation de dossier |
| 4 et 5 | **03** | Numéro d'ordre : ici, membre inférieur |

Le CSAR compte **146 actes**, contre 512 pour le CSARR. Des **modulateurs** complètent le code : lieu, technicité (balnéothérapie, par exemple), durée pour certains actes.

### Les règles à connaître

- **L'acte est global.** Préparation, compte rendu et transmissions sont compris : on ne les code pas à part.
- **Un seul code par acte**, même si deux professionnels l'ont fait ensemble.
- **Le collectif se signale** : même code, modalité « collectif ».
- **Pas d'assimilation** : si l'acte n'existe pas dans la nomenclature, on ne choisit pas le plus proche.
- **La synthèse interdisciplinaire** (11E11) : une fois toutes les 4 semaines au plus.
- **La trace au dossier** : pas de trace, pas de code.

> ⚠️ **Un acte de réadaptation non saisi change le classement.** En SMR, ces actes décident du deuxième étage du GME. C'est une grande différence avec un acte non classant du MCO, qui ne change rien au GHM.

## 1.7 Le groupage : du RHS au GME

Le **GME** se construit en quatre étages. Exemple : **0831SB2**.

| Étage | Ici | Question posée | Ce qui répond |
|---|---|---|---|
| 1. **Groupe nosologique** (GN) | **0831** | Pourquoi est-il là ? | **MMP et AE** |
| 2. **Type de réadaptation** | **S** | Quelle réadaptation a-t-il reçue ? | **Les actes** |
| 3. **Lourdeur** | **B** | Quelle dépendance ? | **AVQ**, parfois âge et statut postchirurgical |
| 4. **Sévérité** | **2** | Y a-t-il une complication lourde ? | **MMP, DAS, quelques actes CCAM** |

Les deux premiers chiffres du GN sont la **catégorie majeure** (CM), ici **08** : système ostéoarticulaire. La classification compte 1 314 GME.

### Étage 1 : un GN pour tout le séjour

Chaque RHS oriente vers un GN, selon sa MMP et son AE. En hospitalisation complète, le séjour prend le GN **le plus fréquent des 10 premiers RHS**. En cas d'égalité, c'est le premier apparu. Une semaine atypique ne fait donc pas basculer le séjour.

En **temps partiel**, chaque RHS est groupé **seul**.

### Étage 2 : la quantité et l'intensité de réadaptation

Chaque acte vaut des points. En hospitalisation complète, on calcule un **score par séjour** et un **score par jour** (le total divisé par les jours de présence du **lundi au vendredi**). Il faut dépasser **les deux** seuils.

| Lettre | Type | Points comptés |
|---|---|---|
| **S** | Spécialisée importante | Seulement les actes de la liste liée au GN |
| **T** | Globale importante | Tous les actes |
| **U** | Autre | Les seuils ne sont pas atteints |
| **P** | Pédiatrique (moins de 18 ans) | Pas de seuil |

Pour le GN 0831, les seuils sont de **600 points par séjour** et **30 points par jour**.

En **hôpital de jour**, les lettres changent : **I** très intense, **J** intense, **K** modérée, **L** indifférenciée, **H** pédiatrique.

### Étage 3 : A, B ou C

Pour le GN 0831 :

| Niveau | Dépendance physique | ou dépendance cognitive |
|---|---|---|
| **A** | 4 à 8 | 2 à 6 |
| **B** | **9 à 12** | **7 ou 8** |
| **C** | **13 à 16** | |

Les seuils varient selon le groupe. On retient le **maximum** du séjour : une cotation oubliée la première semaine, souvent la plus lourde, sous-estime tout le séjour. En temps partiel, la lourdeur est toujours A.

### Étage 4 : 1 ou 2

- **1** : pas de complication lourde. **2** : au moins une **CMA** non exclue. **0** : temps partiel.
- Il n'y a **qu'un** niveau de CMA, et **pas de durée minimale**, contrairement au MCO.

> ⚠️ **La liste des CMA du SMR n'est pas celle du MCO.** En SMR, la dénutrition (**E43**, **E44.0**), l'anémie posthémorragique aiguë (**D62**), l'infection urinaire (**N39.0**) ou le diabète insulinotraité (**E11.90**) **ne sont pas** des CMA. Une escarre de stade 3 (**L89.2**) ou 4 (**L89.3**), une pyélonéphrite aiguë (**N10**), une hémiplégie (**G81.1**) ou une infection à *Clostridioides difficile* (**A04.7**) **en sont**.

On code quand même la dénutrition : elle a été soignée, et les statistiques nationales en dépendent.

## 1.8 Un dossier pas à pas

> **Mme B., 84 ans**, est opérée le 26 février 2026 d'une fracture fermée du col du fémur : prothèse de hanche. Elle arrive en SMR le **4 mars**, venant du service de chirurgie, et rentre chez elle le **samedi 11 avril**.
>
> La première semaine : aide partielle pour s'habiller et se déplacer, simple présence aux toilettes, mange seule, orientée, communique bien. Kinésithérapie quotidienne. Pansements d'une **escarre du talon, stade 3**. Dénutrition modérée, compléments prescrits. Diabète de type 2 traité par comprimés.

| Étape | Raisonnement | Résultat |
|---|---|---|
| RHS | Six semaines touchées, une seule unité | **6 RHS** |
| Journées | Du 4 mars au 10 avril ; le 11 compte 0 | **38 journées** |
| MMP | L'effort porte sur la rééducation de la hanche opérée | **Z96.6** |
| AE | Pourquoi une prothèse ? | **S72.00** |
| DAS | Soignés dans la semaine | **L89.2**, **E44.0**, **E11.98** |
| AVQ | Habillage 3, déplacement 3, alimentation 1, continence 2 | Physique **9**, cognitif **2** |
| Actes | 1 260 points spécialisés pour 28 jours ouvrés : 45 par jour | Seuils **600 et 30** dépassés |

Le groupage suit :

| Étage | Résultat |
|---|---|
| Z96.6 + S72.00 | GN **0831**, fracture de l'extrémité supérieure du fémur avec implant articulaire |
| 45 points par jour, 1 260 par séjour | **S** |
| Dépendance physique 9 | **B** |
| L89.2, CMA non exclue (E44.0 et E11.98 n'en sont pas) | **2** |

GME : **0831SB2**. Son tarif est calculé en [2.4](02-financement-smr.md#24-le-tarif-dun-sejour-complet).

> ⚠️ **Si S72.00 est mis en MMP**, sans Z96.6, le séjour part dans un **autre GN** : 0872, fractures de l'extrémité supérieure du fémur **sans** implant. Le codage serait faux, et le tarif aussi.

## 1.9 De l'hôpital à la base nationale

1. Le **praticien** est garant de l'information médicale de son patient. Les soignants et rééducateurs saisissent la dépendance et les actes.
2. Le **DIM** contrôle, code ou aide à coder, groupe les RHS.
3. Le logiciel **DRUIDES** produit les **RHA**, anonymes, et contrôle les fichiers.
4. L'établissement transmet **chaque mois** sur **e-PMSI**, en cumulé depuis janvier, puis valide.

Le **chainage anonyme** permet de suivre un même patient du MCO au SMR, sans connaître son identité.

### Usages en santé publique, et précautions

Le PMSI SMR est l'une des rares bases nationales qui mesurent la **dépendance** et son évolution, et qui décrivent le **contenu** de la rééducation. On peut étudier l'accès à la rééducation après un AVC, les délais, les différences entre territoires.

| Piège | Pourquoi |
|---|---|
| Compter des RHA en croyant compter des séjours | Un séjour de 6 semaines donne 6 RHA |
| Compter des séjours en croyant compter des patients | Un même patient passe souvent de l'hospitalisation complète à l'hôpital de jour |
| Lire la MMP comme la maladie | Z96.6 ne dit rien : il faut lire l'**AE** |
| Comparer 2026 et 2027 sur les actes | Le passage du CSARR au CSAR crée une **rupture de série** |

➡️ Suite : [Le financement du SMR](02-financement-smr.md)
