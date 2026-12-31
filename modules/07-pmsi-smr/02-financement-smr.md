# 2. Le financement du SMR

> 📚 Tarifs **2026**, secteur public et privé non lucratif (« ex-DAF »), **hors coefficients** : arrêté du 12 janvier 2026. Mécanismes : notices de financement SMR de l'ATIH de juin 2025 et février 2026. Ces montants changent chaque année : retenir le **mécanisme**, pas les chiffres.

## 2.1 Pourquoi une réforme ?

| | Avant | Limite |
|---|---|---|
| Établissements publics et privés non lucratifs | Une **dotation annuelle**, largement fondée sur l'historique | L'activité supplémentaire n'était presque pas financée |
| Cliniques privées | Des **prix de journée** négociés | Peu de lien avec la lourdeur des patients, incitation à allonger les séjours |

La réforme, votée en 2016 et complétée en 2020, est entrée en vigueur le **1er juillet 2023**. Elle vise un modèle **commun** aux deux secteurs, qui mélange activité et dotations. Les tarifs restent distincts entre secteurs, comme en MCO.

> 💡 **Ce n'est pas la T2A du MCO.** Les séjours sont bien payés selon leur classement, mais les tarifs ne représentent qu'**environ la moitié** des recettes prévues par le modèle. Le reste vient surtout de dotations.

## 2.2 De quoi se composent les recettes ?

| Compartiment | Il finance | Lien avec le codage |
|---|---|---|
| **Activité** : les GMT et leurs suppléments | Les séjours et les venues | **Direct** |
| **Dotation populationnelle** | Les besoins de la population d'un territoire | Indirect |
| **Dotation pédiatrique** | La prise en charge des enfants et adolescents | Indirect |
| **Plateaux techniques spécialisés** (PTS) | Six équipements : balnéothérapie, analyse de la marche, isocinétisme, rééducation assistée des membres supérieurs, des membres inférieurs, simulateur de conduite | **Partiel** : l'usage du plateau se code |
| **Missions** (MIGAC) et activités d'expertise | Missions d'intérêt général, prises en charge très spécialisées | Indirect |
| **Molécules onéreuses** | Certains médicaments coûteux, en sus | **Direct**, par un fichier complémentaire |
| **Qualité** (IFAQ) | Les résultats des indicateurs de qualité | Indirect |

### La dotation populationnelle

C'est l'originalité du modèle. L'argent est réparti en deux temps :

1. **De l'État vers les régions**, selon les besoins de la population, avec un **rattrapage** progressif des régions les moins dotées.
2. **De l'agence régionale de santé vers les établissements**, après avis d'un comité où siègent leurs représentants, selon des priorités régionales.

Deux établissements avec la même activité peuvent donc recevoir des dotations différentes.

### Une transition jusqu'en 2028

Une **dotation de transition** amortit les gains et les pertes de chaque établissement. Sa part diminue chaque année.

| 2023 et 2024 | 2025 | 2026 | 2027 | 2028 |
|---|---|---|---|---|
| 100 % | 75 % | **50 %** | 25 % | 0 % |

Conséquence pratique : une erreur de codage, amortie au début, **pèse de plus en plus** sur les recettes.

## 2.3 Du GME au GMT

Le **GME** classe, le **GMT** paie. En général, un GME donne un GMT. Il existe trois familles d'exceptions, en hospitalisation complète.

| Situation | Tarif appliqué |
|---|---|
| Séjour de **moins de 8 jours** terminé par un transfert, une mutation ou un décès | Un tarif **par jour** |
| Séjour de **plus de 90 jours** | Les 90 premiers jours au GMT habituel, puis un tarif **par semaine** |
| **Soins palliatifs** (GN 2303) | Un tarif selon le lieu : lit standard, lit identifié, unité dédiée |

| Hospitalisation | On paie |
|---|---|
| **Complète** | Le **séjour**, selon sa durée |
| **À temps partiel** | Chaque **jour de venue** |

> ⚠️ Un séjour groupé en **CM 90** (erreur) n'est **pas payé**. Un séjour de moins de 90 jours **non terminé** n'est pas encore payé non plus : il le sera à la sortie.

## 2.4 Le tarif d'un séjour complet

Chaque GMT a une **zone forfaitaire**, entre deux bornes de durée. À l'intérieur, on touche un forfait. En dessous, on retire une somme par jour manquant. Au-dessus, on ajoute une somme par jour en plus.

![Tarif du GME 0831SB1 selon la durée : zone basse, trois paliers de zone forfaitaire, zone haute](images/zones-tarif.svg)

La zone forfaitaire dure **une semaine** (un seul palier) ou **trois semaines** (trois paliers de 7 jours), selon le GMT. La durée se compte en **journées de présence**.

| Zone | Calcul |
|---|---|
| **Basse** | Forfait de zone basse − jours manquants × supplément de zone basse |
| **Forfaitaire** | Le forfait de la semaine atteinte |
| **Haute** | Dernier forfait + jours en plus × supplément de zone haute |

### Mme B. : 0831SB2, 38 journées

Ce GMT a une zone forfaitaire d'une semaine, de **36 à 42 jours**. Avec 38 journées, Mme B. est dans la zone : **7 911,47 €**.

Et si un élément du dossier avait manqué ?

| Ce qui est transmis | GME | Tarif pour 38 journées |
|---|---|---|
| **Dossier complet** | **0831SB2** | **7 911,47 €** |
| Escarre non codée | 0831SB1 | 7 842,86 € |
| Dépendance sous-cotée (physique 8) | 0831SA2 | 6 905,37 € |
| Escarre non codée **et** dépendance sous-cotée | 0831SA1 | 6 732,31 € |
| Actes de réadaptation non saisis | 0831UB2 | 7 277,23 € |
| S72.00 mis en MMP, prothèse oubliée | 0872SB2 | 8 489,67 € |

Trois leçons :

- **L'escarre ne rapporte ici que 68,61 €.** Un niveau de sévérité plus élevé a des bornes plus tardives : son effet se voit surtout sur les séjours longs. On code pour décrire, pas pour gagner.
- **La dépendance et les actes** pèsent davantage dans cet exemple. Leur exhaustivité se contrôle en priorité.
- **La dernière ligne rapporte plus, mais elle est fausse.** C'est une recette indue.

### Un séjour de plus de 90 jours

> Mme D., accident vasculaire cérébral avec hémiplégie, GME **0147SC1**, reste **110 jours**.

| Période | Calcul | Montant |
|---|---|---|
| 90 premiers jours | Zone haute : 16 441,25 + (90 − 70) × 246,04 | 21 362,05 € |
| 20 jours suivants | 20 × 249,28 | 4 985,60 € |
| **Total** | | **26 347,65 €** |

L'établissement n'attend pas la sortie : les 90 premiers jours sont payés dès qu'ils sont atteints, puis chaque semaine ensuite.

## 2.5 L'hôpital de jour

Le calcul est simple : **tarif du jour × nombre de jours de venue**. Mais le tarif peut **changer chaque semaine**, puisque chaque RHS est groupé seul, selon le score de réadaptation **par jour**.

| Prothèse de genou pour arthrose (GN 0841) | Score par jour | Tarif par venue |
|---|---|---|
| **0841KA0**, modérée | Moins de 60 | 105,79 € |
| **0841JA0**, intense | De 60 à moins de 120 | 132,63 € |
| **0841IA0**, très intense | 120 et plus | 141,99 € |

Deux actes oubliés sur une venue peuvent suffire à changer de groupe pour toute la semaine.

## 2.6 Suppléments, coefficients et part du patient

**Suppléments**, qui s'ajoutent au GMT :

| Supplément | Quand ? | Combien ? |
|---|---|---|
| Transport **ST4** | Transfert vers un autre établissement pour **plus de 2 jours** | Selon la distance, une fois par séjour |
| Transport **ST5** | Aller-retour pour un acte ou une consultation **externe** | Selon la distance, à chaque aller-retour |
| Transport **ST6** | **Permission** de sortie | Selon la distance, à chaque aller-retour |
| **Dialyse péritonéale** | Dialyse poursuivie pendant le séjour, automatisée (DPA) ou manuelle (DPCA) | Forfait par **semaine** de traitement, facturé par la structure de dialyse |
| **Cancérologie** (ONC), nouveau en 2026 | Tumeur maligne (8 groupes nosologiques) **et** unité autorisée en oncologie | **17 € par jour** |

> ⚠️ **Pas de ST5 pendant une prestation** faite dans un autre établissement ou un autre champ (voir [3.7](03-arbres-decision.md#37-un-acte-realise-hors-de-letablissement)).

Les 8 groupes du supplément cancérologie : **0106**, **0303**, **0403**, **0603**, **0821**, **0912**, **1103** et **1603**. Une MMP ou une AE imprécise, qui oriente vers un autre groupe, fait donc perdre le supplément.

**Coefficients**, qui multiplient les tarifs : le coefficient **géographique** (7 % en Île-de-France, 11 % en Corse, de 27 à 34 % outre-mer), un coefficient lié aux revalorisations salariales, un coefficient prudentiel. Le montant réellement perçu n'est donc jamais exactement celui de la grille.

**Qui paie quoi, et comment ?**

| | Public et privé non lucratif (ex-DAF) | Cliniques privées (ex-OQN) |
|---|---|---|
| Circuit | Versements calculés à partir du **PMSI transmis** | **Facture** adressée à l'Assurance maladie |
| Honoraires des médecins libéraux | Compris dans le tarif, en règle générale | Facturés à part |
| 0831SB1, 38 journées | 7 842,86 € | 4 544,28 € |

Les deux grilles ne se comparent donc pas directement.

Le patient, ou sa complémentaire, paie le **ticket modérateur**, sauf exonération, et le **forfait journalier** : **23 €** par jour depuis le 1er mars 2026, comme en MCO.

## 2.7 Lire le modèle avec un regard critique

| Question | Ce que le modèle peut provoquer | Ce qui le limite |
|---|---|---|
| Choisir les patients ? | Préférer ceux dont la durée est prévisible | Lourdeur prise en compte, dotation populationnelle |
| Allonger ou raccourcir ? | Viser l'entrée d'un palier | Sous et au-dessus de la zone, chaque jour compte séparément : pas de saut |
| Multiplier les actes ? | Saisir pour dépasser un seuil | Traçabilité au dossier, seuils à la fois par séjour et par jour |
| Attendre une place en aval ? | Le séjour s'allonge sans besoin de soins | Z75.1 permet de **mesurer** le problème |

> 💡 **Pour l'interne de santé publique.** Une région peut avoir peu de séjours SMR par habitant parce que les besoins sont faibles, ou parce que l'offre manque. Le PMSI seul ne tranche pas : c'est pourquoi la dotation populationnelle s'appuie sur des indicateurs de besoins, et pas seulement sur l'activité passée.

*Ce tableau est une grille de lecture proposée pour la formation, pas le résultat d'une évaluation officielle.*

## 2.8 Ce qui change en 2027

| Sujet | Changement |
|---|---|
| **CSAR** | Il devient la **nomenclature de référence au 1er janvier 2027**, à la place du CSARR |
| **Période de tolérance** | Le CSARR reste accepté pour les actes réalisés **jusqu'au 27 juin 2027**. Au-delà, il provoque une **erreur** : séjour en CM 90, non payé |
| **Classification** | GME et formats de fichiers **inchangés** |
| **Semaine à cheval** (28 décembre 2026 au 3 janvier 2027) | Son RHS se transmet **deux fois** : avec décembre 2026 **et** avec janvier 2027 |
| **Dotation de transition** | Ramenée à **25 %** |
| **Tarifs** | Non trouvés au 30 décembre 2026 |

> ⚠️ **La semaine à cheval est un vrai piège.** Si elle manque dans l'un des deux envois, le séjour complet est classé en erreur. En hôpital de jour, les journées oubliées ne sont pas payées.

➡️ Suite : [Arbres de décision](03-arbres-decision.md)
