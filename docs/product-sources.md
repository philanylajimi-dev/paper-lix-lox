# Sources des fiches produits — PAPER LIX LOX

Document interne. Il n'est pas affiché dans le catalogue : il sert à vérifier
d'où vient chaque information publiée et à mettre les fiches à jour plus tard
sans refaire la recherche.

Relevé effectué le **8 décembre 2026**, à partir du site officiel du fabricant
<https://www.realcarta.com/> (fiches produits rendues, API REST WordPress et
taxonomies du site) et de nos propres emballages.

**Règle appliquée partout :** aucune donnée n'est publiée si elle ne vient pas
soit de l'emballage du produit que nous vendons, soit de la fiche officielle du
fabricant pour la référence exacte concernée. Ce qui n'est pas documenté est
annoncé comme non communiqué plutôt que comblé par une valeur plausible.

---

## 1. AFL135 — Bobines d'essuyage professionnelles AF LIX LOX

| | |
|---|---|
| Référence commerciale | **AFL135** (la nôtre) |
| Référence documentaire fabricant | **WALL135** |
| Fiche fabricant consultée | <https://www.realcarta.com/catalogo/roll-1000/> (« Roll 1000 ») |
| Ligne fabricant | Paper Wall |
| Catégorie fabricant | Rotoli per pulizia — Bobine industriali |
| Photographie publiée | **Notre emballage**, fichier local fourni par le client |
| Fichier original conservé | `_original/bobines-af-lix-lox-original.PNG` (1129 × 1393) |
| Fichier publié | `assets/images/bobines-afl135.webp` (900 × 1110, 60 Ko) |

### Ce que porte notre emballage (source prioritaire)

Relevé directement sur la photographie du produit :

- `AF LIX LOX — GAMME PROFESSIONNELLE`
- `2 ROULEAUX MULTI-USAGES`
- `100 % PURE CELLULOSE`
- `2 PLIS · 479 FEUILLES`
- `DIMENSIONS : FEUILLE 22,8 × 24 CM`
- Référence `AFL135`
- Pictogrammes d'usage : essuyage, cuisine, atelier, industrie, sanitaire
- Pictogrammes : recyclage, « ECO », contact alimentaire (verre et fourchette)
- Certification : **FSC® MIX — licence FSC® C106996**

### Ce que donne la fiche WALL135 sur Realcarta

| Champ Realcarta | Valeur |
|---|---|
| CODICE | WALL 135 |
| VELI | 2 |
| MATERIALE | Pura Cellulosa |
| LAVORAZIONE | Micro Goffrata Incollata |
| LUNGHEZZA | **1000 strappi** |
| SERVIZIO | **232 × 240 mm** |
| CONFEZIONE | 2 pz |
| IMBALLO | *(vide)* |
| PALLET | 70 cf. |
| Pictogrammes | Carta per uso alimentare ; Prodotto di qualità, controllato in ogni fase della lavorazione ; smaltimento responsabile |
| Certifications (taxonomie du site) | **aucune** |

### Divergences relevées — à vérifier avant diffusion large

1. **Nombre de feuilles.** Realcarta annonce `1000 strappi` pour WALL135 ; notre
   emballage annonce `479 feuilles`. Le catalogue publie **479**, conformément à
   la consigne. La valeur de Realcarta n'apparaît nulle part dans le catalogue.

2. **Format de la feuille — point à faire confirmer.** Le brief de projet
   indiquait `23,2 × 24 cm` (valeur identique au `232 × 240 mm` de Realcarta),
   mais **notre emballage imprime `22,8 × 24 cm`**. Le catalogue publie
   **22,8 × 24 cm**, parce que c'est la mention que le client lit sur le produit
   qu'il reçoit et qu'il peut vérifier lui-même. Écart : 4 mm en largeur.
   *À trancher par l'entreprise.* Pour revenir à l'autre valeur, modifier une
   seule ligne : `facts.sheetSize` du produit `afl135` dans
   `data/products.mjs`, puis relancer `node build.mjs`.

3. **Certification FSC.** Realcarta ne déclare aucune certification pour
   WALL135. Notre emballage porte en revanche `FSC® MIX — FSC® C106996`. Le
   catalogue publie donc cette certification en la rattachant explicitement à
   notre emballage, et non au fabricant. *À vérifier que la licence C106996 est
   bien celle qui couvre ce produit chez nous.*

### Informations volontairement exclues

| Donnée | Raison |
|---|---|
| 1 000 feuilles | Contredite par notre emballage |
| Palette 70 colis | Donnée logistique de WALL135, non confirmée pour notre conditionnement |
| Grammage, longueur totale, diamètre du rouleau et du mandrin, dimensions du carton | Non publiés par le fabricant, et absents de notre emballage |
| « Produit de qualité contrôlé à chaque étape » | Argument marketing du fabricant portant sur sa propre référence ; non repris tel quel |

Le catalogue ne porte **aucune mention** de ces divergences : ce sont des
informations internes, sans place dans un document commercial. Elles sont
tenues ici, et ici seulement. Les fiches publient les caractéristiques de
notre emballage, sans les commenter.

---

## 2. WALL0491 — Essuie-mains professionnels pliés en V

| | |
|---|---|
| Référence | **WALL0491** |
| Fiche fabricant | <https://www.realcarta.com/catalogo/asciugamani-piegati-a-v-wall0491/> |
| Ligne | Paper Wall |
| Catégorie | Asciugamani — Piegati |
| Photographie | Officielle du fabricant |
| Source de la photographie | `https://www.realcarta.com/wp-content/uploads/2021/04/WALL0491.png` (1200 × 590) |
| Original conservé | `_original/realcarta/WALL0491.png` |
| Fichier publié | `assets/images/essuie-mains-wall0491.webp` (1200 × 590, 110 Ko) — conversion WebP seule, aucune retouche |

### Données de la fiche officielle

| Champ | Valeur |
|---|---|
| CODICE | WALL0491 |
| VELI | 2 |
| MATERIALE | Pura Cellulosa |
| LAVORAZIONE | Goffrata Incollata |
| SERVIZIO | 205 × 210 mm |
| CONFEZIONE | 15 pz |
| IMBALLO | 200 conf. |
| PALLET | 40 ct. |
| Certifications | **Ecolabel**, **PEFC** |
| Pictogrammes | Carta per uso alimentare · Apertura centrale · Apertura laterale · Avvio facilitato con Easy Ply · Intercalati · Tracciabilità sul singolo pacchetto |

### Données lues sur l'emballage officiel (photographie WALL0491)

- `COD. 0491`, `PAPER WALL`
- `100 % Pura cellulosa / Pure cellulose`, `2` veli, `GOFFRA INCOLLA`
- `20,5 cm` × `21 cm`
- `Intercalati / Intercalated`
- `= 15` (paquets) et `= 200` (feuilles)
- `PEFC`
- `EU Ecolabel : IT/004/051`
- `UNI EN ISO 9001`, `Made in Italy`, `100 % Quality Guaranteed`
- `Prodotto e distribuito da Realcarta S.r.l., via Osteria S. Martino, 06060 Loc. Agello — Magione (PG)`

### Divergence relevée et tranchée

Les libellés **CONFEZIONE** et **IMBALLO** paraissent **inversés sur le site**
(`CONFEZIONE 15 pz` / `IMBALLO 200 conf.`). L'emballage photographié lève le
doute : il imprime `= 15` pour les paquets et `= 200` pour les feuilles, soit
**200 feuilles par paquet et 15 paquets par carton** — ce que confirment les
données commerciales validées par l'entreprise. Le total de 3 000 feuilles par
carton est identique dans les deux lectures. Le catalogue publie 200 / 15.

Le numéro de licence Ecolabel **IT/004/051** provient de l'emballage et non de
la fiche du site : il est publié parce qu'il est lisible sur le produit.

### Non communiqué par le fabricant

Grammage, dimensions et poids du carton, références des distributeurs
compatibles. Ces données ne sont ni publiées ni estimées.

---

## 3. PERE0012 — Serviettes de table Calipso Professional

| | |
|---|---|
| Référence | **PERE0012** |
| Fiche fabricant | <https://www.realcarta.com/catalogo/tovaglioli-calipso-2/> (« Tovaglioli Calipso ») |
| Ligne | **Roll Suffy** |
| Gamme | **Calipso® Professional** |
| Catégorie | Tovaglioli — 33 × 33 |
| Photographie | Officielle du fabricant |
| Source de la photographie | `https://www.realcarta.com/wp-content/uploads/2021/04/PERE0012.png` (1200 × 800) |
| Original conservé | `_original/realcarta/PERE0012.png` |
| Fichier publié | `assets/images/serviettes-pere0012.webp` (1200 × 800, 106 Ko) — conversion WebP seule |

### Données de la fiche officielle

| Champ | Valeur |
|---|---|
| CODICE | PERE0012 |
| VELI | 2 |
| MATERIALE | Pura Cellulosa |
| LAVORAZIONE | Liscia |
| LUNGHEZZA | 100 tovaglioli |
| SERVIZIO | 330 × 330 mm |
| CONFEZIONE | 100 pz |
| IMBALLO | 24 conf. |
| PALLET | 14 + 14 ct. |
| Certification | **Uso alimentare** |
| Pictogrammes | Carta per alimenti · smaltimento responsabile |

### Vérification du nom de marque

Le brief demandait de vérifier le nom exact avant affichage. L'emballage
photographié porte :

- la ligne **ROLL SUFFY** ;
- la gamme **CALIPSO®**, suivie de **PROFESSIONAL** ;
- `33×33`, `100 TOVAGLIOLI`, `2 VELI`, `100 % CELLULOSA EXTRA` ;
- `COD. PERE0012` ;
- `PRODOTTO DA AZIENDA CERTIFICATA UNI EN ISO 9001` ;
- `PRODOTTO PREINCARTATO MECCANICAMENTE` ;
- marquage `CE`, pictogrammes contact alimentaire et recyclage.

L'appellation « Calipso Professional » employée dans le catalogue est donc
confirmée par l'emballage. La mention « 100 % cellulose extra » vient également
de l'emballage ; la fiche du site indique simplement « Pura Cellulosa ».

### Non communiqué par le fabricant

Grammage, dimensions et poids du carton, certification forestière (ni FSC ni
PEFC ne sont déclarés pour cette référence — à ne pas afficher).

---

## 4. WALL085 — Draps d'examen médicaux

| | |
|---|---|
| Référence | **WALL085** |
| Fiche fabricant | <https://www.realcarta.com/catalogo/lenzuolino-medico-h50-m50/> (« Lenzuolino Medico – h50 m50 ») |
| Ligne | Paper Wall — ligne médicale |
| Catégorie | Linea medica — Lenzuolino |
| Photographie | Officielle du fabricant |
| Source de la photographie | `https://www.realcarta.com/wp-content/uploads/2023/06/WALL085.png` (1200 × 800) |
| Original conservé | `_original/realcarta/WALL085.png` |
| Fichier publié | `assets/images/draps-examen-wall085.webp` (1200 × 800, 23 Ko) — conversion WebP seule |

La photographie correspond bien à celle décrite dans le brief : un rouleau blanc
posé à côté de son carton, le carton portant un pictogramme bleu représentant un
rouleau déroulé sur une table d'examen.

### Données de la fiche officielle

| Champ | Valeur |
|---|---|
| CODICE | WALL 085 |
| VELI | 2 |
| MATERIALE | Pura Cellulosa |
| LAVORAZIONE | Goffrata Incollata |
| LUNGHEZZA | **50 m** |
| SERVIZIO | **h. 500 mm** (50 cm) |
| CONFEZIONE | 1 pz |
| CARTONE | **9 pz** |
| PALLET | 30 ct. |
| Certification | **Ecolabel** |
| Pictogrammes | Confezionato singolarmente · smaltimento responsabile |

Les dimensions demandées à la vérification (50 mètres × 50 cm) et le
conditionnement par 9 rouleaux sont confirmés par la fiche officielle.

### Informations volontairement non publiées

| Donnée | Raison |
|---|---|
| Prédécoupe, format des feuilles prédécoupées | **Non documentée par le fabricant pour cette référence.** Aucune valeur inventée. |
| Diamètre du rouleau et du mandrin | Non publiés |
| Grammage | Non publié |
| Dimensions et poids du carton | Non publiés |
| Caractère stérile, statut de dispositif médical, propriétés antibactériennes | **Jamais revendiqués.** Le fabricant ne les revendique pas. Le panneau « Certifications et environnement » de la fiche porte la mention explicite : papier de protection à usage unique, produit non stérile, non présenté comme dispositif médical. |

---

## Sources documentaires générales consultées

| Page | Usage |
|---|---|
| <https://www.realcarta.com/> | Descriptions officielles des lignes Paper Wall (« la ligne collée, trame exclusive à briques, souple, consistante et résistante ») et Roll Suffy (« rouleaux et bobines à usage industriel, finition lisse ou gaufrée ») |
| <https://www.realcarta.com/utilizzo/> | Secteurs d'utilisation documentés par le fabricant : Industria, Ho.Re.Ca, Hobby e domestico, Medicale, Piegati. A servi à établir les listes de secteurs et les avantages de la gamme Piegati (Easy Ply, ouverture centrale « Sorriso », ouverture latérale, traçabilité par paquet) |
| <https://www.realcarta.com/certificazioni/> | Certifications de l'entreprise : FSC, PEFC, ISO 9001 |
| <https://www.realcarta.com/sostenibilita/> | Politique environnementale du fabricant (énergie 100 % renouvelable, polyoléfine certifiée contact alimentaire). Non repris dans les fiches : il s'agit d'engagements d'entreprise, pas de caractéristiques produit |
| API REST WordPress `/wp-json/wp/v2/portfolio` et taxonomies `materiale`, `veli`, `certificazione`, `marchio`, `lavorazione`, `tipologia` | Vérification croisée des certifications déclarées par le fabricant pour chaque référence |

Aucun catalogue PDF produit n'a été trouvé en accès public sur le site à la date
du relevé : le lien « Scarica il catalogo prodotti » de la page d'accueil ne
pointait vers aucun fichier téléchargeable, et le seul PDF accessible était le
certificat d'énergie renouvelable, sans donnée produit.

---

## Note sur la présentation du catalogue

Depuis la révision du 8 décembre 2026, les fiches ne laissent visibles sans
interaction que la photographie, la référence, le nom, deux phrases de
présentation, le prix, le conditionnement et le minimum d'achat. Le reste —
description, points forts, données techniques, logistique, secteurs,
certifications — se déplie. Aucune information n'a été retirée du catalogue
à cette occasion, à deux exceptions près, toutes deux documentées ci-dessus :
les notes expliquant les divergences entre nos emballages et les fiches du
fabricant, et les listes « non communiqué par le fabricant ».

---

## Droits d'utilisation des photographies

Les photographies des références WALL0491, PERE0012 et WALL085 appartiennent à
**Realcarta S.r.l.**, fabricant des produits que nous distribuons. Elles sont
utilisées pour présenter ces mêmes produits à la revente, dans le cadre d'une
relation de distribution, et le fabricant est crédité en pied de catalogue.

Elles n'ont subi aucune modification graphique : ni recadrage, ni retouche, ni
suppression d'emballage ou de mention. Seule la conversion technique au format
WebP a été appliquée. Les fichiers originaux sont conservés dans
`_original/realcarta/`.

**À faire avant une diffusion large :** obtenir de Realcarta une confirmation
écrite de l'autorisation d'usage de ces visuels. En l'absence de confirmation,
les remplacer par des photographies prises par l'entreprise.

La photographie de la référence AFL135 est celle de notre propre produit, sous
notre emballage.
