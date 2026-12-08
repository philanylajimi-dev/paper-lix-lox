# PAPER LIX LOX

Catalogue professionnel de produits papier, hygiène et essuyage distribués en
Suisse par **AF LIX LOX**.

Catalogue vitrine, en trois langues (français, allemand, italien), hébergé en
statique sur GitHub Pages. Ce n'est pas une boutique en ligne : il n'y a ni
panier, ni compte, ni paiement. Le client consulte les produits, les prix et les
conditions, puis contacte l'entreprise par téléphone ou par e-mail.

**Adresse publique :** <https://philanylajimi-dev.github.io/paper-lix-lox/>

---

## Ce qu'il faut savoir en trois lignes

1. Le contenu ne s'édite **jamais** dans `index.html` : ce fichier est généré.
2. On édite `data/products.mjs` et `data/site.mjs`, puis on lance `node build.mjs`.
3. On commite le résultat (`index.html`, `assets/i18n/*.json`, `sitemap.xml`).

---

## Organisation des fichiers

```
paper-lix-lox/
├── index.html              ← GÉNÉRÉ — ne pas éditer à la main
├── build.mjs                  le générateur
├── verifier.mjs               contrôles avant publication
├── serve.mjs                  petit serveur local de développement
├── .github/workflows/
│   └── deploiement.yml        génère et publie à chaque poussée sur main
├── data/
│   ├── site.mjs               coordonnées, conditions, libellés des 3 langues
│   └── products.mjs           les fiches produits — le fichier à éditer
├── assets/
│   ├── css/
│   │   ├── styles.css         la feuille de style du catalogue
│   │   └── _fonts.css         déclarations @font-face (généré une fois)
│   ├── js/app.js              bascule de langue, apparitions, retour en haut
│   ├── i18n/{fr,de,it}.json ← GÉNÉRÉS — paquets de langue
│   ├── fonts/                 Jost, Cormorant Garamond, IBM Plex Mono (woff2)
│   └── images/                logo, photographies, image de partage
├── _interne/              ← JAMAIS PUBLIÉ (voir .gitignore)
│   ├── product-sources.md     d'où vient chaque information publiée
│   ├── originaux/             fichiers sources intacts (photos, logo)
│   └── captures/              captures de recette
├── robots.txt · sitemap.xml · .nojekyll
└── README.md
```

### Pourquoi un générateur plutôt que du HTML écrit à la main

Trois raisons, dans cet ordre :

- **Un chiffre n'est écrit qu'une fois.** Les prix, les quantités minimales et
  les conditionnements vivent dans `facts`, et les trois langues les
  reprennent par des marqueurs `{clé}`. Changer un prix ne peut donc pas
  laisser une incohérence entre le français et l'italien.
- **La page reste lisible sans JavaScript.** Le français est écrit en dur dans
  `index.html` : les moteurs de recherche et les aperçus de lien le voient
  immédiatement, et le premier affichage n'attend aucune requête.
- **Le build refuse de produire un catalogue incomplet.** Il s'arrête si une
  langue a une clé de moins que les autres, si une liste n'a pas le même nombre
  d'entrées dans les trois langues, ou si un marqueur `{clé}` ne trouve pas sa
  valeur.

---

## Développer en local

Il faut **Node.js 18 ou plus récent**. Aucune dépendance à installer.

```bash
node build.mjs
```

Puis, pour voir le résultat dans un navigateur :

```bash
node serve.mjs
```

Le catalogue est alors sur <http://localhost:8777>. Après chaque modification
des données, relancer `node build.mjs` et rafraîchir la page.

---

## Ajouter un produit

Le catalogue s'adapte automatiquement au nombre de produits : la mise en page
alterne les fonds et le sens de lecture, et la numérotation se recalcule. Il n'y
a rien à modifier dans le CSS ni dans le HTML.

### 1. Préparer la photographie

Placer l'original dans `_interne/originaux/`, puis produire la version web :

```bash
# Depuis un dossier où sharp est installé (npm i sharp)
node -e "require('sharp')('_interne/originaux/ma-photo.png')
  .resize({width:1200, withoutEnlargement:true})
  .webp({quality:86, effort:6})
  .toFile('assets/images/mon-produit.webp')"
```

Viser **1200 px de large** et moins de 150 Ko. Garder les proportions
d'origine : le cadre du catalogue s'adapte, il ne faut pas recadrer.

### 2. Ajouter la fiche dans `data/products.mjs`

Copier un bloc produit existant à la fin du tableau `products` et remplir :

```js
{
  id: 'mon-produit',            // minuscules, sans espace — sert d'ancre #produit-…
  ref: 'REF123',                // référence affichée dans l'angle de la photo

  image: {
    src: 'assets/images/mon-produit.webp',
    width: 1200, height: 800,   // dimensions réelles du fichier, obligatoires
  },

  // TOUS les nombres du produit, écrits une seule fois.
  facts: {
    price: 19.5,                // prix principal affiché en gros
    pricePerUnit: 3.25,
    unitsPerCase: 6,
    moqCases: 4,
    moqAmount: 78.0,
    size: '30 × 40 cm',
  },

  i18n: {
    fr: { /* … */ },
    de: { /* … */ },
    it: { /* … */ },
  },

  specs: [ /* … */ ],
  pack:  [ /* … */ ],
}
```

**Les trois langues sont obligatoires et doivent avoir exactement la même
structure** : mêmes clés, et le même nombre d'entrées dans chaque liste
(`priceNotes`, `description`, `advantages`, `sectors`, `certifications`).
Le build le vérifie et refuse de produire le catalogue sinon.

Chaque langue porte ces champs :

| Champ | Rôle | Visible sans clic |
|---|---|---|
| `name` | Nom du produit | oui |
| `tagline` | Présentation commerciale, **deux phrases maximum** | oui |
| `brandLabel` / `brandValue` | Marque ou gamme, en surtitre | oui |
| `priceUnit` / `priceNotes` | Unité du prix et mentions tarifaires | oui |
| `packaging` | Conditionnement, en une ligne | oui |
| `moq` | Minimum d'achat | oui |
| `description` | Paragraphes de fond | panneau 1 |
| `advantages` | Points forts | panneau 2 |
| `sectors` | Secteurs d'utilisation | panneau 5 |
| `certifications` | Certifications vérifiées | panneau 6 |
| `imageAlt` | Texte alternatif de la photographie | — |

Les panneaux 3 et 4 (caractéristiques techniques, conditionnement et
logistique) sont construits à partir de `specs` et `pack`, hors de `i18n`.

Un panneau dont la liste est vide n'est pas produit : une référence sans
certification vérifiée n'affiche pas de rubrique « Certifications » vide.

**Ton des textes :** commercial, sobre, direct. Pas de métaphore, pas
d'argument qui ne repose pas sur une caractéristique vérifiée. La `tagline`
est la seule présentation visible sans clic : elle doit tenir en deux phrases
et dire ce qu'est le produit, pas le vanter.

Dans les textes, on écrit `{price}`, `{moqCases}`, `{size}` — jamais le chiffre
lui-même. Le build le remplace, formaté : `19.5` devient `19,50` pour un prix,
`15000` devient `15 000` pour une quantité.

### 3. Si une caractéristique technique est nouvelle

Les libellés des tableaux techniques vivent dans `specLabels`, dans
`data/site.mjs`. En ajouter un veut dire l'ajouter **dans les trois langues** :

```js
// data/site.mjs — section ui.fr.specLabels, puis ui.de, puis ui.it
grammage: 'Grammage',          // fr
grammage: 'Flächengewicht',    // de
grammage: 'Grammatura',        // it
```

### 4. Régénérer et vérifier

```bash
node build.mjs
```

En cas d'oubli, le build affiche précisément ce qui manque, par exemple :

```
Build interrompu — incohérences dans les données :
  · REF123.i18n.advantages : 6 entrées en fr, 5 en de
  · Libellé de spec manquant : specLabels.grammage en it
```

Puis vérifier dans le navigateur, **aux trois langues**, en particulier
l'allemand dont les mots sont les plus longs.

### 5. Documenter la source

Ajouter une section au fichier `_interne/product-sources.md` : d'où viennent les
caractéristiques, l'adresse de la fiche du fabricant, l'origine de la
photographie, et ce qui a été volontairement exclu. C'est ce document qui permet
de vérifier une information un an plus tard sans tout refaire.

---

## Modifier un prix ou une condition commerciale

Un seul endroit : le bloc `facts` du produit concerné dans
`data/products.mjs`.

```js
facts: {
  price: 9.9,        // 9,90 CHF HT
  moqPacks: 6,       // minimum d'achat
  moqAmount: 59.4,   // montant minimum correspondant
}
```

Les trois langues se mettent à jour toutes seules au prochain `node build.mjs`.

Les coordonnées (téléphone, e-mail), le taux de TVA et le texte de livraison
sont dans `data/site.mjs`, objet `site` et objet `ui`.

> **Attention :** `moqAmount` n'est pas recalculé automatiquement à partir du
> prix et de la quantité minimale — les deux valeurs sont saisies. Après avoir
> changé un prix, vérifier que le montant minimum suit.

---

## Publier

La publication est automatique : à chaque poussée sur `main`, le workflow
`.github/workflows/deploiement.yml` régénère le catalogue depuis les données,
le vérifie, puis le déploie sur GitHub Pages.

```bash
git add -A
git commit -m "Mise à jour du catalogue"
git push
```

Le déploiement prend une à deux minutes. Son avancement se suit dans l'onglet
**Actions** du dépôt. Penser à **vider le cache** du navigateur pour vérifier
(ou ouvrir en navigation privée).

### Pourquoi le site est régénéré en ligne plutôt que simplement copié

Parce qu'un prix modifié dans `data/products.mjs` sans `node build.mjs` en
local donnerait un site en ligne qui affiche encore l'ancien. Le workflow
relance le générateur : le site publié ne peut pas se désynchroniser des
données.

Le déploiement est bloqué si une vérification échoue — image manquante,
langue incomplète, chemin absolu. Mieux vaut garder l'ancienne version en
ligne qu'en publier une cassée.

Seuls les fichiers servis au visiteur sont déployés : `index.html`, `assets/`,
`robots.txt`, `sitemap.xml`, `.nojekyll`. Le générateur, les données et la
documentation restent dans le dépôt sans être publiés.

### Vérifier avant de pousser

```bash
node build.mjs && node verifier.mjs
```

`verifier.mjs` contrôle que tous les chemins sont relatifs (le site vit dans
un sous-répertoire, `/paper-lix-lox/`), que chaque ressource référencée existe
à la casse près (le disque local ne distingue pas les majuscules, le serveur
de GitHub si), que les trois paquets de langue sont complets, et qu'aucune
mention du fournisseur ne part en ligne.

### Ce qu'il ne faut pas faire

- Ne pas publier de clé, de jeton ou de mot de passe : le dépôt est public.
- Ne pas toucher au dépôt `af-lix-lox-catalogue` ni au projet Shopify : ce
  catalogue est totalement indépendant.
- Ne pas supprimer `_interne/` : ce sont les fichiers sources, dont la
  photographie d'origine des bobines, et la documentation des sources.
- Ne pas retirer `_interne/` du `.gitignore` : ce dossier nomme le
  fournisseur et n'a pas sa place dans un dépôt public.

---

## Choix techniques, en bref

| Sujet | Décision |
|---|---|
| Identité graphique | Typographies, échelle d'espacement et grammaire (pas d'arrondi, pas d'ombre) reprises du catalogue AF LIX LOX. La palette vient de l'étiquette AF LIX LOX des rouleaux multi-usages : bleu pétrole #00435D, bleu glacier #D8E7EC, bleu pastel #A9C6D2, noir et blanc |
| Polices | Hébergées localement (`assets/fonts/`) — pas de requête vers Google Fonts, donc pas de tiers qui observe les visiteurs |
| Images | WebP, dimensions déclarées dans le HTML pour éviter tout décalage au chargement, chargement différé sauf la première |
| Langue par défaut | Français, écrit dans `index.html`. L'allemand et l'italien sont chargés à la demande |
| Mémorisation de la langue | `localStorage`, clé `plx-langue` |
| Mesure d'audience | Aucune. Pas de cookie, pas de traceur, pas de script tiers |
| Confidentialité fournisseur | Le catalogue ne nomme aucun fournisseur. Les fiches disent le pays de fabrication et les certifications, jamais la raison sociale ni la ligne du fabricant. La documentation qui les cite vit dans `_interne/`, hors du dépôt |
| Données structurées | `Organization` et `ItemList` seulement. Volontairement **sans** balises d'offre commerciale : elles feraient apparaître le catalogue comme une boutique en ligne dans les résultats de recherche, alors qu'on ne vend pas à l'unité |
| Panneaux dépliables | Vrais `<details>` : sans JavaScript, et pour les moteurs de recherche, tout le contenu est présent et s'ouvre normalement. Le script ne fait qu'animer la hauteur à l'ouverture et à la fermeture |
| Année du copyright | Calculée par le navigateur, jamais écrite en dur |

---

## Contact

AF LIX LOX
Téléphone : +41 78 206 24 44
E-mail : Filani4966@gmail.com

Tous les prix du catalogue sont exprimés en CHF, hors TVA de 8,1 %.
Livraison gratuite sous 48 h dans toute la Suisse.
