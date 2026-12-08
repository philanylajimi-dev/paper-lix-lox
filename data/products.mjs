/**
 * PAPER LIX LOX — fiches produits.
 *
 * Règle de l'architecture : un chiffre n'est écrit qu'une seule fois.
 *   - `facts`  : tous les nombres (prix, formats, conditionnements, minimums).
 *   - `i18n`   : uniquement des mots, avec des marqueurs {clé} repris de `facts`.
 *
 * Changer un prix ou une quantité minimale se fait donc dans `facts`, et la
 * valeur se propage aux trois langues. Voir README.md § « Ajouter un produit ».
 *
 * Les champs `specs` et `pack` sont des listes de paires :
 *   { k: 'cléDeLibellé', v: 'valeur' }
 * `k` est traduit via ui[lang].specLabels, `v` est soit une valeur universelle
 * (un nombre, un format), soit { fr, de, it } quand la valeur est un mot.
 *
 * Sources : voir docs/product-sources.md. Aucune donnée n'y figure qui ne
 * provienne de l'emballage du produit ou de la fiche officielle du fabricant.
 */

export const products = [
  /* ================================================================== *
   * 01 — AFL135 — Bobines d'essuyage professionnelles AF LIX LOX
   * ================================================================== */
  {
    id: 'afl135',
    ref: 'AFL135',

    image: {
      src: 'assets/images/bobines-afl135.webp',
      width: 900,
      height: 1110,
      ratio: 'portrait',
    },

    facts: {
      price: 9.9,
      pricePerRoll: 4.95,
      sheets: 479,
      rollsPerPack: 2,
      moqPacks: 6,
      moqRolls: 12,
      moqAmount: 59.4,
      sheetSize: '22,8 × 24 cm',
      fscLicence: 'FSC® C106996',
    },

    i18n: {
      fr: {
        name: 'Bobines d’essuyage professionnelles multi-usages',
        tagline: 'Le rouleau à tout faire d’un établissement, en pure cellulose deux plis.',
        brandLabel: 'Marque',
        brandValue: 'AF LIX LOX',
        priceUnit: '/ paquet de {rollsPerPack} rouleaux',
        priceNotes: [
          'Soit {pricePerRoll} CHF HT le rouleau, à titre indicatif.',
        ],
        moq: '{moqPacks} paquets ({moqRolls} rouleaux) — {moqAmount} CHF HT',
        highlights: [
          '100 % pure cellulose',
          '2 plis',
          '{sheets} feuilles',
          '{sheetSize}',
          'Micro-gaufré',
        ],
        description: [
          'La bobine d’essuyage AF LIX LOX est le consommable à tout faire d’un établissement professionnel : on l’installe là où le travail se fait — plan de travail, poste de montage, comptoir, local sanitaire — et elle encaisse le reste. Deux plis de pure cellulose et un micro-gaufrage qui multiplie la surface de contact du papier : la feuille absorbe immédiatement, sans se déliter ni laisser de peluches sur la surface essuyée.',
          'Le format de la feuille, {sheetSize}, correspond au geste quotidien : assez grand pour une main ouverte, assez mesuré pour qu’on n’en gaspille pas la moitié à chaque passage. Les {sheets} feuilles prédécoupées se détachent nettement, une à une, sans entraîner la suivante — c’est le micro-gaufrage collé qui maintient les deux plis solidaires, y compris une fois le papier humide.',
          'Le conditionnement par deux rouleaux sous film se range en hauteur dans un placard de service et se remplace sans outil. Le papier porte le pictogramme de contact alimentaire : la même référence passe de la cuisine à l’atelier sans qu’il faille en stocker deux.',
        ],
        advantages: [
          'Deux plis de pure cellulose : absorption immédiate, sans peluches.',
          'Micro-gaufrage collé : les plis restent solidaires, même humides.',
          '{sheets} feuilles prédécoupées par rouleau : un dosage net, pas de gaspillage.',
          'Papier apte au contact alimentaire : une seule référence pour la cuisine et l’atelier.',
          'Papier certifié {fscLicence} (mention portée par notre emballage).',
          'Paquet de {rollsPerPack} rouleaux : stockage compact, remplacement immédiat.',
        ],
        sectors: [
          'Restaurants, brasseries et cuisines professionnelles',
          'Hôtels, cafés, bars',
          'Traiteurs, boulangeries, pâtisseries',
          'Ateliers, garages, industries',
          'Laboratoires et locaux techniques',
          'Bureaux, entreprises, collectivités',
          'Locaux sanitaires et d’entretien',
        ],
        certifications: [
          'Papier certifié {fscLicence} — mention FSC® MIX portée par l’emballage du produit.',
          'Apte au contact alimentaire — pictogramme porté par l’emballage du produit.',
          'Emballage et mandrin recyclables — pictogramme porté par l’emballage du produit.',
        ],
        notCommunicated: [
          'Grammage du papier',
          'Longueur totale du rouleau',
          'Diamètre du rouleau et du mandrin',
          'Dimensions et poids du carton, données palette',
        ],
        note:
          'Cette référence est conditionnée sous notre propre emballage AF LIX LOX. Les caractéristiques publiées ici sont celles qui figurent sur cet emballage : elles font foi. Les données de la fiche documentaire du fabricant qui ne s’appliquent pas à notre version — à commencer par le nombre de feuilles — n’ont volontairement pas été reprises.',
        imageAlt:
          'Paquet de deux bobines d’essuyage AF LIX LOX sous film, étiquette « 2 rouleaux multi-usages, 100 % pure cellulose, 2 plis, 479 feuilles », référence AFL135.',
      },

      de: {
        name: 'Professionelle Mehrzweck-Papierrollen',
        tagline: 'Die Allzweckrolle für den Betrieb, aus zweilagigem reinem Zellstoff.',
        brandLabel: 'Marke',
        brandValue: 'AF LIX LOX',
        priceUnit: '/ Packung mit {rollsPerPack} Rollen',
        priceNotes: [
          'Das entspricht {pricePerRoll} CHF exkl. MwSt. pro Rolle, als Richtwert.',
        ],
        moq: '{moqPacks} Packungen ({moqRolls} Rollen) — {moqAmount} CHF exkl. MwSt.',
        highlights: [
          '100 % reiner Zellstoff',
          '2 Lagen',
          '{sheets} Blatt',
          '{sheetSize}',
          'Mikrogeprägt',
        ],
        description: [
          'Die Mehrzweckrolle von AF LIX LOX ist das Allzweck-Verbrauchsmaterial eines Fachbetriebs: Sie wird dort angebracht, wo gearbeitet wird — Arbeitsfläche, Montageplatz, Theke, Sanitärraum — und hält den Rest aus. Zwei Lagen reiner Zellstoff und eine Mikroprägung, welche die Kontaktfläche des Papiers vervielfacht: Das Blatt saugt sofort auf, ohne sich aufzulösen oder Fusseln auf der abgewischten Fläche zu hinterlassen.',
          'Das Blattformat von {sheetSize} ist auf den täglichen Handgriff abgestimmt: gross genug für eine offene Hand, knapp genug, dass nicht bei jedem Griff die Hälfte verschwendet wird. Die {sheets} vorgestanzten Blätter lösen sich sauber einzeln ab, ohne das nächste mitzuziehen — die verklebte Mikroprägung hält die beiden Lagen zusammen, auch wenn das Papier feucht ist.',
          'Die Packung mit zwei folienverpackten Rollen lässt sich hochkant im Materialschrank verstauen und ohne Werkzeug austauschen. Das Papier trägt das Piktogramm für Lebensmittelkontakt: Dieselbe Referenz wechselt von der Küche in die Werkstatt, ohne dass zwei Artikel gelagert werden müssen.',
        ],
        advantages: [
          'Zwei Lagen reiner Zellstoff: sofortige Saugkraft, fusselfrei.',
          'Verklebte Mikroprägung: Die Lagen bleiben verbunden, auch feucht.',
          '{sheets} vorgestanzte Blätter pro Rolle: sauber dosiert, ohne Verschwendung.',
          'Für Lebensmittelkontakt geeignet: eine einzige Referenz für Küche und Werkstatt.',
          'Papier zertifiziert nach {fscLicence} (Angabe auf unserer Verpackung).',
          'Packung mit {rollsPerPack} Rollen: kompakte Lagerung, sofortiger Ersatz.',
        ],
        sectors: [
          'Restaurants, Gaststätten und Profiküchen',
          'Hotels, Cafés, Bars',
          'Traiteure, Bäckereien, Konditoreien',
          'Werkstätten, Garagen, Industrie',
          'Labore und technische Räume',
          'Büros, Unternehmen, öffentliche Einrichtungen',
          'Sanitär- und Reinigungsräume',
        ],
        certifications: [
          'Papier zertifiziert nach {fscLicence} — Angabe FSC® MIX auf der Produktverpackung.',
          'Für Lebensmittelkontakt geeignet — Piktogramm auf der Produktverpackung.',
          'Verpackung und Hülse recycelbar — Piktogramm auf der Produktverpackung.',
        ],
        notCommunicated: [
          'Flächengewicht des Papiers',
          'Gesamtlänge der Rolle',
          'Rollen- und Hülsendurchmesser',
          'Kartonmasse und -gewicht, Palettendaten',
        ],
        note:
          'Diese Referenz wird unter unserer eigenen Verpackung AF LIX LOX konfektioniert. Die hier veröffentlichten Eigenschaften sind jene, die auf dieser Verpackung stehen: Sie sind massgebend. Angaben aus dem technischen Datenblatt des Herstellers, die für unsere Version nicht gelten — allen voran die Blattzahl —, wurden bewusst nicht übernommen.',
        imageAlt:
          'Packung mit zwei folienverpackten Mehrzweck-Papierrollen AF LIX LOX, Etikett «2 Rollen Mehrzweck, 100 % reiner Zellstoff, 2 Lagen, 479 Blatt», Artikelnummer AFL135.',
      },

      it: {
        name: 'Bobine di carta professionali multiuso',
        tagline: 'Il rotolo buono per tutto in un’attività, in pura cellulosa a due veli.',
        brandLabel: 'Marchio',
        brandValue: 'AF LIX LOX',
        priceUnit: '/ confezione da {rollsPerPack} rotoli',
        priceNotes: [
          'Pari a {pricePerRoll} CHF IVA esclusa al rotolo, a titolo indicativo.',
        ],
        moq: '{moqPacks} confezioni ({moqRolls} rotoli) — {moqAmount} CHF IVA esclusa',
        highlights: [
          '100% pura cellulosa',
          '2 veli',
          '{sheets} fogli',
          '{sheetSize}',
          'Microgoffrata',
        ],
        description: [
          'La bobina multiuso AF LIX LOX è il materiale di consumo buono per tutto in un’attività professionale: si installa dove si lavora — piano di lavoro, postazione di montaggio, bancone, locale igienico — e regge il resto. Due veli di pura cellulosa e una microgoffratura che moltiplica la superficie di contatto della carta: il foglio assorbe subito, senza sfaldarsi né lasciare pelucchi sulla superficie asciugata.',
          'Il formato del foglio, {sheetSize}, corrisponde al gesto quotidiano: abbastanza grande per una mano aperta, abbastanza contenuto da non sprecarne metà a ogni passaggio. I {sheets} fogli prefustellati si staccano in modo netto, uno alla volta, senza trascinare il successivo — è la microgoffratura incollata a tenere uniti i due veli, anche a carta umida.',
          'Il confezionamento in due rotoli sotto film si ripone in verticale in un armadio di servizio e si sostituisce senza attrezzi. La carta riporta il pittogramma di idoneità al contatto alimentare: la stessa referenza passa dalla cucina all’officina senza doverne stoccare due.',
        ],
        advantages: [
          'Due veli di pura cellulosa: assorbimento immediato, senza pelucchi.',
          'Microgoffratura incollata: i veli restano uniti, anche umidi.',
          '{sheets} fogli prefustellati per rotolo: dosaggio netto, nessuno spreco.',
          'Carta idonea al contatto alimentare: una sola referenza per cucina e officina.',
          'Carta certificata {fscLicence} (dicitura riportata sulla nostra confezione).',
          'Confezione da {rollsPerPack} rotoli: stoccaggio compatto, sostituzione immediata.',
        ],
        sectors: [
          'Ristoranti, trattorie e cucine professionali',
          'Hotel, caffè, bar',
          'Catering, panetterie, pasticcerie',
          'Officine, autofficine, industria',
          'Laboratori e locali tecnici',
          'Uffici, aziende, enti pubblici',
          'Locali igienici e di pulizia',
        ],
        certifications: [
          'Carta certificata {fscLicence} — dicitura FSC® MIX riportata sulla confezione del prodotto.',
          'Idonea al contatto alimentare — pittogramma riportato sulla confezione del prodotto.',
          'Confezione e anima riciclabili — pittogramma riportato sulla confezione del prodotto.',
        ],
        notCommunicated: [
          'Grammatura della carta',
          'Lunghezza totale del rotolo',
          'Diametro del rotolo e dell’anima',
          'Dimensioni e peso del cartone, dati pallet',
        ],
        note:
          'Questa referenza è confezionata sotto il nostro marchio AF LIX LOX. Le caratteristiche qui pubblicate sono quelle riportate su tale confezione: fanno fede. I dati della scheda tecnica del produttore che non si applicano alla nostra versione — a partire dal numero di fogli — non sono stati volutamente ripresi.',
        imageAlt:
          'Confezione da due bobine multiuso AF LIX LOX sotto film, etichetta «2 rotoli multiuso, 100% pura cellulosa, 2 veli, 479 fogli», codice AFL135.',
      },
    },

    specs: [
      { k: 'composition', v: { fr: '100 % pure cellulose', de: '100 % reiner Zellstoff', it: '100% pura cellulosa' } },
      { k: 'plies', v: '2' },
      { k: 'finish', v: { fr: 'Micro-gaufré collé', de: 'Mikrogeprägt, verklebt', it: 'Microgoffrata incollata' } },
      { k: 'sheetsPerRoll', v: { fr: '{sheets}, prédécoupées', de: '{sheets}, vorgestanzt', it: '{sheets}, prefustellati' } },
      { k: 'sheetSize', v: '{sheetSize}' },
      { k: 'ref', v: 'AFL135' },
      { k: 'sourceRef', v: { fr: 'WALL135 (gamme Paper Wall — Roll 1000)', de: 'WALL135 (Linie Paper Wall — Roll 1000)', it: 'WALL135 (linea Paper Wall — Roll 1000)' } },
    ],

    pack: [
      { k: 'packContent', v: { fr: '{rollsPerPack} rouleaux sous film', de: '{rollsPerPack} Rollen, folienverpackt', it: '{rollsPerPack} rotoli sotto film' } },
      { k: 'minOrder', v: { fr: '{moqPacks} paquets, soit {moqRolls} rouleaux', de: '{moqPacks} Packungen, also {moqRolls} Rollen', it: '{moqPacks} confezioni, pari a {moqRolls} rotoli' } },
      { k: 'minOrderValue', v: { fr: '{moqAmount} CHF HT', de: '{moqAmount} CHF exkl. MwSt.', it: '{moqAmount} CHF IVA esclusa' } },
    ],
  },

  /* ================================================================== *
   * 02 — WALL0491 — Essuie-mains pliés en V
   * ================================================================== */
  {
    id: 'wall0491',
    ref: 'WALL0491',

    image: {
      src: 'assets/images/essuie-mains-wall0491.webp',
      width: 1200,
      height: 590,
      ratio: 'landscape',
    },

    facts: {
      price: 24.0,
      pricePer1000: 8.0,
      sheetsPerPack: 200,
      packsPerCase: 15,
      sheetsPerCase: 3000,
      palletCases: 40,
      moqCases: 5,
      moqPacks: 75,
      moqSheets: 15000,
      moqAmount: 120.0,
      sheetSize: '20,5 × 21 cm',
      ecolabel: 'IT/004/051',
    },

    i18n: {
      fr: {
        name: 'Essuie-mains professionnels pliés en V',
        tagline: 'La référence des sanitaires à fort passage : une feuille, un geste.',
        brandLabel: 'Gamme',
        brandValue: 'Paper Wall — Realcarta',
        priceUnit: '/ carton',
        priceNotes: [
          '{sheetsPerCase} feuilles par carton ({packsPerCase} paquets de {sheetsPerPack}).',
          'Soit {pricePer1000} CHF HT les 1 000 feuilles, à titre indicatif.',
        ],
        moq: '{moqCases} cartons ({moqPacks} paquets, {moqSheets} feuilles) — {moqAmount} CHF HT',
        highlights: [
          'Pure cellulose',
          '2 plis',
          'Pliage en V intercalé',
          '{sheetSize}',
          'EU Ecolabel · PEFC',
        ],
        description: [
          'L’essuie-mains plié en V est la solution de référence des sanitaires à fort passage : une feuille, un geste, aucun contact avec la pile suivante. Les feuilles sont intercalées — en retirant la première, on présente automatiquement la suivante — ce qui réduit la consommation par rapport à un rouleau et limite les manipulations du distributeur.',
          'Le papier appartient à la gamme Paper Wall, reconnaissable à sa trame gaufrée en briques. Les deux plis de pure cellulose y sont collés point par point : c’est ce qui donne au papier son épaisseur et sa tenue à l’humide. Une seule feuille suffit alors à sécher des mains, là où un papier plus mince en demande deux ou trois — l’économie se fait sur la consommation réelle, pas sur le prix à la feuille.',
          'Le paquet a été pensé pour le personnel d’entretien : le système Easy Ply amorce la première feuille sans la déchirer, l’ouverture centrale « Sorriso » et l’ouverture latérale permettent de recharger le distributeur dans n’importe quelle configuration, et chaque paquet porte son propre marquage de traçabilité. Le papier est apte au contact alimentaire, ce qui autorise son emploi en zone de production comme en zone sanitaire.',
        ],
        advantages: [
          'Pliage en V intercalé : une feuille à la fois, pas de gaspillage.',
          'Deux plis gaufrés collés : séchage en une seule feuille.',
          'Démarrage facilité Easy Ply : premier prélèvement sans déchirure.',
          'Double ouverture, centrale « Sorriso » et latérale : recharge rapide du distributeur.',
          'Traçabilité imprimée sur chaque paquet.',
          'Certifié EU Ecolabel ({ecolabel}) et PEFC.',
          'Papier apte au contact alimentaire.',
          '{sheetsPerCase} feuilles par carton : réassort espacé.',
        ],
        sectors: [
          'Sanitaires d’entreprises et de bureaux',
          'Restaurants, cafés, bars, hôtels',
          'Traiteurs, boulangeries, zones de production alimentaire',
          'Cabinets médicaux et dentaires, cliniques',
          'Salons de coiffure, barbiers, instituts de beauté',
          'Écoles, collectivités, établissements publics',
          'Ateliers et sites industriels',
        ],
        certifications: [
          'EU Ecolabel — licence {ecolabel}.',
          'PEFC — gestion forestière durable.',
          'Papier apte au contact alimentaire.',
          'Fabriqué en Italie par Realcarta S.r.l., entreprise certifiée UNI EN ISO 9001.',
        ],
        notCommunicated: [
          'Grammage du papier',
          'Dimensions et poids du carton',
          'Références des distributeurs compatibles',
        ],
        imageAlt:
          'Carton Paper Wall orange et blanc des essuie-mains pliés en V, référence 0491, mentions 100 % pure cellulose, 2 plis, 20,5 × 21 cm, EU Ecolabel et PEFC.',
      },

      de: {
        name: 'Papierhandtücher mit V-Falz',
        tagline: 'Der Standard für stark frequentierte Sanitärbereiche: ein Blatt, ein Griff.',
        brandLabel: 'Linie',
        brandValue: 'Paper Wall — Realcarta',
        priceUnit: '/ Karton',
        priceNotes: [
          '{sheetsPerCase} Blatt pro Karton ({packsPerCase} Packungen à {sheetsPerPack}).',
          'Das entspricht {pricePer1000} CHF exkl. MwSt. pro 1 000 Blatt, als Richtwert.',
        ],
        moq: '{moqCases} Kartons ({moqPacks} Packungen, {moqSheets} Blatt) — {moqAmount} CHF exkl. MwSt.',
        highlights: [
          'Reiner Zellstoff',
          '2 Lagen',
          'V-Falz, ineinandergelegt',
          '{sheetSize}',
          'EU Ecolabel · PEFC',
        ],
        description: [
          'Das Papierhandtuch mit V-Falz ist die Referenzlösung für stark frequentierte Sanitärbereiche: ein Blatt, ein Griff, kein Kontakt mit dem darunterliegenden Stapel. Die Blätter sind ineinandergelegt — beim Entnehmen des ersten rückt das nächste automatisch nach —, was den Verbrauch gegenüber einer Rolle senkt und das Hantieren am Spender begrenzt.',
          'Das Papier gehört zur Linie Paper Wall, erkennbar an ihrer Prägung im Ziegelmuster. Die beiden Lagen aus reinem Zellstoff sind Punkt für Punkt verklebt: Das verleiht dem Papier seine Dicke und seine Nassfestigkeit. Ein einziges Blatt genügt dann zum Händetrocknen, wo ein dünneres Papier zwei oder drei verlangt — gespart wird beim tatsächlichen Verbrauch, nicht am Blattpreis.',
          'Die Packung ist auf das Reinigungspersonal zugeschnitten: Das System Easy Ply zieht das erste Blatt an, ohne es zu zerreissen, die zentrale Öffnung «Sorriso» und die seitliche Öffnung erlauben das Nachfüllen des Spenders in jeder Einbaulage, und jede Packung trägt ihre eigene Rückverfolgbarkeitskennzeichnung. Das Papier ist für Lebensmittelkontakt geeignet und darf damit sowohl im Produktions- als auch im Sanitärbereich eingesetzt werden.',
        ],
        advantages: [
          'V-Falz, ineinandergelegt: ein Blatt nach dem anderen, ohne Verschwendung.',
          'Zwei geprägte, verklebte Lagen: Trocknen mit einem einzigen Blatt.',
          'Erleichterter Start mit Easy Ply: erste Entnahme ohne Einreissen.',
          'Doppelte Öffnung, zentral «Sorriso» und seitlich: schnelles Nachfüllen des Spenders.',
          'Rückverfolgbarkeit auf jeder einzelnen Packung aufgedruckt.',
          'Zertifiziert nach EU Ecolabel ({ecolabel}) und PEFC.',
          'Papier für Lebensmittelkontakt geeignet.',
          '{sheetsPerCase} Blatt pro Karton: seltener nachbestellen.',
        ],
        sectors: [
          'Sanitärbereiche in Unternehmen und Büros',
          'Restaurants, Cafés, Bars, Hotels',
          'Traiteure, Bäckereien, Lebensmittelproduktion',
          'Arzt- und Zahnarztpraxen, Kliniken',
          'Coiffeursalons, Barbiere, Kosmetikinstitute',
          'Schulen, Gemeinden, öffentliche Einrichtungen',
          'Werkstätten und Industriestandorte',
        ],
        certifications: [
          'EU Ecolabel — Lizenz {ecolabel}.',
          'PEFC — nachhaltige Waldbewirtschaftung.',
          'Papier für Lebensmittelkontakt geeignet.',
          'Hergestellt in Italien von Realcarta S.r.l., Unternehmen zertifiziert nach UNI EN ISO 9001.',
        ],
        notCommunicated: [
          'Flächengewicht des Papiers',
          'Kartonmasse und -gewicht',
          'Referenzen kompatibler Spender',
        ],
        imageAlt:
          'Orange-weisser Paper-Wall-Karton der Papierhandtücher mit V-Falz, Referenz 0491, Angaben 100 % reiner Zellstoff, 2 Lagen, 20,5 × 21 cm, EU Ecolabel und PEFC.',
      },

      it: {
        name: 'Asciugamani di carta piegati a V',
        tagline: 'Lo standard dei servizi igienici ad alto traffico: un foglio, un gesto.',
        brandLabel: 'Linea',
        brandValue: 'Paper Wall — Realcarta',
        priceUnit: '/ cartone',
        priceNotes: [
          '{sheetsPerCase} fogli per cartone ({packsPerCase} confezioni da {sheetsPerPack}).',
          'Pari a {pricePer1000} CHF IVA esclusa ogni 1 000 fogli, a titolo indicativo.',
        ],
        moq: '{moqCases} cartoni ({moqPacks} confezioni, {moqSheets} fogli) — {moqAmount} CHF IVA esclusa',
        highlights: [
          'Pura cellulosa',
          '2 veli',
          'Piegatura a V intercalata',
          '{sheetSize}',
          'EU Ecolabel · PEFC',
        ],
        description: [
          'L’asciugamani piegato a V è la soluzione di riferimento per i servizi igienici ad alto traffico: un foglio, un gesto, nessun contatto con la pila sottostante. I fogli sono intercalati — togliendo il primo si presenta automaticamente il successivo — il che riduce il consumo rispetto a un rotolo e limita le manipolazioni del dispenser.',
          'La carta appartiene alla linea Paper Wall, riconoscibile per la sua trama goffrata a mattoncino. I due veli di pura cellulosa sono incollati punto per punto: è questo a dare alla carta il suo spessore e la sua tenuta a umido. Un solo foglio basta allora ad asciugare le mani, là dove una carta più sottile ne richiede due o tre — il risparmio si fa sul consumo reale, non sul prezzo al foglio.',
          'La confezione è pensata per il personale addetto alle pulizie: il sistema Easy Ply avvia il primo foglio senza strapparlo, l’apertura centrale «Sorriso» e l’apertura laterale permettono di ricaricare il dispenser in qualsiasi configurazione, e ogni confezione riporta la propria marcatura di tracciabilità. La carta è idonea al contatto alimentare, il che ne autorizza l’impiego tanto in zona di produzione quanto in zona igienica.',
        ],
        advantages: [
          'Piegatura a V intercalata: un foglio alla volta, nessuno spreco.',
          'Due veli goffrati incollati: asciugatura con un solo foglio.',
          'Avvio facilitato con Easy Ply: primo prelievo senza strappi.',
          'Doppia apertura, centrale «Sorriso» e laterale: ricarica rapida del dispenser.',
          'Tracciabilità stampata su ogni singola confezione.',
          'Certificato EU Ecolabel ({ecolabel}) e PEFC.',
          'Carta idonea al contatto alimentare.',
          '{sheetsPerCase} fogli per cartone: riassortimento più diradato.',
        ],
        sectors: [
          'Servizi igienici di aziende e uffici',
          'Ristoranti, caffè, bar, hotel',
          'Catering, panetterie, zone di produzione alimentare',
          'Studi medici e dentistici, cliniche',
          'Parrucchieri, barbieri, istituti di bellezza',
          'Scuole, enti pubblici, collettività',
          'Officine e siti industriali',
        ],
        certifications: [
          'EU Ecolabel — licenza {ecolabel}.',
          'PEFC — gestione forestale sostenibile.',
          'Carta idonea al contatto alimentare.',
          'Prodotto in Italia da Realcarta S.r.l., azienda certificata UNI EN ISO 9001.',
        ],
        notCommunicated: [
          'Grammatura della carta',
          'Dimensioni e peso del cartone',
          'Codici dei dispenser compatibili',
        ],
        imageAlt:
          'Cartone Paper Wall arancione e bianco degli asciugamani piegati a V, codice 0491, diciture 100% pura cellulosa, 2 veli, 20,5 × 21 cm, EU Ecolabel e PEFC.',
      },
    },

    specs: [
      { k: 'composition', v: { fr: 'Pure cellulose', de: 'Reiner Zellstoff', it: 'Pura cellulosa' } },
      { k: 'plies', v: '2' },
      { k: 'finish', v: { fr: 'Gaufré collé — trame Paper Wall « à briques »', de: 'Geprägt und verklebt — Paper-Wall-Ziegelmuster', it: 'Goffrata incollata — trama Paper Wall «a mattoncino»' } },
      { k: 'fold', v: { fr: 'En V, feuilles intercalées', de: 'V-Falz, Blätter ineinandergelegt', it: 'A V, fogli intercalati' } },
      { k: 'sheetSize', v: '{sheetSize}' },
      { k: 'sheetsPerPack', v: '{sheetsPerPack}' },
      { k: 'ref', v: 'WALL0491' },
      { k: 'line', v: 'Paper Wall' },
      { k: 'madeIn', v: { fr: 'Italie — Realcarta S.r.l.', de: 'Italien — Realcarta S.r.l.', it: 'Italia — Realcarta S.r.l.' } },
    ],

    pack: [
      { k: 'packContent', v: { fr: '{sheetsPerPack} feuilles', de: '{sheetsPerPack} Blatt', it: '{sheetsPerPack} fogli' } },
      { k: 'packsPerCase', v: '{packsPerCase}' },
      { k: 'sheetsPerCase', v: '{sheetsPerCase}' },
      { k: 'pallet', v: { fr: '{palletCases} cartons', de: '{palletCases} Kartons', it: '{palletCases} cartoni' } },
      { k: 'minOrder', v: { fr: '{moqCases} cartons, soit {moqPacks} paquets et {moqSheets} feuilles', de: '{moqCases} Kartons, also {moqPacks} Packungen und {moqSheets} Blatt', it: '{moqCases} cartoni, pari a {moqPacks} confezioni e {moqSheets} fogli' } },
      { k: 'minOrderValue', v: { fr: '{moqAmount} CHF HT', de: '{moqAmount} CHF exkl. MwSt.', it: '{moqAmount} CHF IVA esclusa' } },
    ],
  },

  /* ================================================================== *
   * 03 — PERE0012 — Serviettes Calipso Professional
   * ================================================================== */
  {
    id: 'pere0012',
    ref: 'PERE0012',

    image: {
      src: 'assets/images/serviettes-pere0012.webp',
      width: 1200,
      height: 800,
      ratio: 'landscape',
    },

    facts: {
      price: 48.0,
      pricePerPack: 2.0,
      napkinsPerPack: 100,
      packsPerCase: 24,
      napkinsPerCase: 2400,
      palletCases: '14 + 14',
      moqCases: 3,
      moqPacks: 72,
      moqNapkins: 7200,
      moqAmount: 144.0,
      size: '33 × 33 cm',
    },

    i18n: {
      fr: {
        name: 'Serviettes de table Calipso Professional',
        tagline: 'Le format 33 × 33 de la restauration, en finition lisse qui plie net.',
        brandLabel: 'Gamme',
        brandValue: 'Calipso® Professional — ligne Roll Suffy, Realcarta',
        priceUnit: '/ carton',
        priceNotes: [
          'Soit {pricePerPack} CHF HT le paquet de {napkinsPerPack} serviettes, à titre indicatif.',
          '{napkinsPerCase} serviettes par carton ({packsPerCase} paquets de {napkinsPerPack}).',
        ],
        moq: '{moqCases} cartons ({moqPacks} paquets, {moqNapkins} serviettes) — {moqAmount} CHF HT',
        highlights: [
          '100 % cellulose extra',
          '2 plis',
          'Finition lisse',
          '{size}',
          'Contact alimentaire',
        ],
        description: [
          'La serviette Calipso Professional est une serviette de table de restauration au format standard {size} : celui qui se plie en quatre dans un rond de serviette comme il se pose à plat sous un verre, et qui ne demande donc aucune adaptation du dressage existant.',
          'Deux plis de cellulose extra, finition lisse : la serviette reste blanche, mate et régulière, sans grain apparent. C’est ce qui la distingue d’une serviette gaufrée — plus épaisse, mais moins nette sur une table dressée. La finition lisse a un second avantage, pratique celui-là : elle plie net. Le pli tient sans rebondir, ce qui change tout quand il faut en préparer deux cents avant le service.',
          'Les serviettes sont pré-emballées mécaniquement par {napkinsPerPack} : le paquet n’est jamais ouvert à la main avant d’arriver en salle. Le papier est apte au contact alimentaire et le carton de {napkinsPerCase} serviettes couvre plusieurs semaines de service dans un établissement de taille moyenne.',
        ],
        advantages: [
          'Format {size}, le standard de la restauration.',
          'Deux plis de cellulose extra : tenue en main, pas de transparence.',
          'Finition lisse : pliage net, aspect soigné sur table dressée.',
          'Paquets de {napkinsPerPack}, pré-emballés mécaniquement.',
          'Papier apte au contact alimentaire.',
          '{napkinsPerCase} serviettes par carton : réassort espacé.',
        ],
        sectors: [
          'Restaurants, brasseries, pizzerias',
          'Cafés, bars, salons de thé',
          'Traiteurs et traiteurs événementiels',
          'Boulangeries, pâtisseries, snacks',
          'Hôtels et petits-déjeuners',
          'Cantines, collectivités, cafétérias d’entreprise',
          'Food trucks et vente à emporter',
        ],
        certifications: [
          'Papier apte au contact alimentaire — pictogramme porté par l’emballage du produit.',
          'Emballage recyclable — pictogramme porté par l’emballage du produit.',
          'Produit en Italie par Realcarta S.r.l., entreprise certifiée UNI EN ISO 9001.',
        ],
        notCommunicated: [
          'Grammage du papier',
          'Dimensions et poids du carton',
          'Certification forestière (FSC ou PEFC) pour cette référence',
        ],
        imageAlt:
          'Paquet de 100 serviettes de table Calipso Professional 33 × 33, ligne Roll Suffy, emballage bleu, mentions 2 plis et 100 % cellulose extra, code PERE0012.',
      },

      de: {
        name: 'Servietten Calipso Professional',
        tagline: 'Das Gastronomieformat 33 × 33, glatt verarbeitet und mit sauberem Bruch.',
        brandLabel: 'Linie',
        brandValue: 'Calipso® Professional — Linie Roll Suffy, Realcarta',
        priceUnit: '/ Karton',
        priceNotes: [
          'Das entspricht {pricePerPack} CHF exkl. MwSt. pro Packung mit {napkinsPerPack} Servietten, als Richtwert.',
          '{napkinsPerCase} Servietten pro Karton ({packsPerCase} Packungen à {napkinsPerPack}).',
        ],
        moq: '{moqCases} Kartons ({moqPacks} Packungen, {moqNapkins} Servietten) — {moqAmount} CHF exkl. MwSt.',
        highlights: [
          '100 % Extra-Zellstoff',
          '2 Lagen',
          'Glatte Verarbeitung',
          '{size}',
          'Lebensmittelkontakt',
        ],
        description: [
          'Die Serviette Calipso Professional ist eine Gastronomieserviette im Standardformat {size}: jenem, das sich zu viert in einen Serviettenring falten lässt und ebenso flach unter ein Glas legt — und das deshalb keine Anpassung des bestehenden Gedecks verlangt.',
          'Zwei Lagen Extra-Zellstoff, glatte Verarbeitung: Die Serviette bleibt weiss, matt und gleichmässig, ohne sichtbare Körnung. Das unterscheidet sie von einer geprägten Serviette — dicker, aber auf einem gedeckten Tisch weniger klar. Die glatte Verarbeitung hat einen zweiten, praktischen Vorteil: Sie bricht sauber. Der Bruch hält, ohne zurückzufedern, und das macht den Unterschied, wenn vor dem Service zweihundert Stück vorzubereiten sind.',
          'Die Servietten werden maschinell zu je {napkinsPerPack} Stück vorverpackt: Die Packung wird vor dem Einsatz im Service nie von Hand geöffnet. Das Papier ist für Lebensmittelkontakt geeignet, und der Karton mit {napkinsPerCase} Servietten deckt in einem mittelgrossen Betrieb mehrere Servicewochen ab.',
        ],
        advantages: [
          'Format {size}, der Standard der Gastronomie.',
          'Zwei Lagen Extra-Zellstoff: griffig, nicht durchscheinend.',
          'Glatte Verarbeitung: sauberer Bruch, gepflegtes Bild auf dem gedeckten Tisch.',
          'Packungen zu {napkinsPerPack} Stück, maschinell vorverpackt.',
          'Papier für Lebensmittelkontakt geeignet.',
          '{napkinsPerCase} Servietten pro Karton: seltener nachbestellen.',
        ],
        sectors: [
          'Restaurants, Gaststätten, Pizzerias',
          'Cafés, Bars, Teestuben',
          'Traiteure und Event-Catering',
          'Bäckereien, Konditoreien, Imbisse',
          'Hotels und Frühstücksservice',
          'Kantinen, Gemeinden, Betriebsrestaurants',
          'Food Trucks und Take-away',
        ],
        certifications: [
          'Papier für Lebensmittelkontakt geeignet — Piktogramm auf der Produktverpackung.',
          'Verpackung recycelbar — Piktogramm auf der Produktverpackung.',
          'Hergestellt in Italien von Realcarta S.r.l., Unternehmen zertifiziert nach UNI EN ISO 9001.',
        ],
        notCommunicated: [
          'Flächengewicht des Papiers',
          'Kartonmasse und -gewicht',
          'Waldzertifizierung (FSC oder PEFC) für diese Referenz',
        ],
        imageAlt:
          'Packung mit 100 Servietten Calipso Professional 33 × 33, Linie Roll Suffy, blaue Verpackung, Angaben 2 Lagen und 100 % Extra-Zellstoff, Code PERE0012.',
      },

      it: {
        name: 'Tovaglioli Calipso Professional',
        tagline: 'Il formato 33 × 33 della ristorazione, in finitura liscia che piega netto.',
        brandLabel: 'Linea',
        brandValue: 'Calipso® Professional — linea Roll Suffy, Realcarta',
        priceUnit: '/ cartone',
        priceNotes: [
          'Pari a {pricePerPack} CHF IVA esclusa a confezione da {napkinsPerPack} tovaglioli, a titolo indicativo.',
          '{napkinsPerCase} tovaglioli per cartone ({packsPerCase} confezioni da {napkinsPerPack}).',
        ],
        moq: '{moqCases} cartoni ({moqPacks} confezioni, {moqNapkins} tovaglioli) — {moqAmount} CHF IVA esclusa',
        highlights: [
          '100% cellulosa extra',
          '2 veli',
          'Finitura liscia',
          '{size}',
          'Contatto alimentare',
        ],
        description: [
          'Il tovagliolo Calipso Professional è un tovagliolo da tavola per la ristorazione nel formato standard {size}: quello che si piega in quattro dentro un anello portatovagliolo così come si posa disteso sotto un bicchiere, e che non richiede quindi alcun adattamento della mise en place esistente.',
          'Due veli di cellulosa extra, finitura liscia: il tovagliolo resta bianco, opaco e regolare, senza grana apparente. È ciò che lo distingue da un tovagliolo goffrato — più spesso, ma meno netto su una tavola apparecchiata. La finitura liscia ha un secondo vantaggio, pratico: piega netto. La piega tiene senza tornare indietro, e questo cambia tutto quando se ne devono preparare duecento prima del servizio.',
          'I tovaglioli sono preincartati meccanicamente da {napkinsPerPack}: la confezione non viene mai aperta a mano prima di arrivare in sala. La carta è idonea al contatto alimentare e il cartone da {napkinsPerCase} tovaglioli copre diverse settimane di servizio in un locale di media dimensione.',
        ],
        advantages: [
          'Formato {size}, lo standard della ristorazione.',
          'Due veli di cellulosa extra: tenuta in mano, nessuna trasparenza.',
          'Finitura liscia: piega netta, resa curata sulla tavola apparecchiata.',
          'Confezioni da {napkinsPerPack}, preincartate meccanicamente.',
          'Carta idonea al contatto alimentare.',
          '{napkinsPerCase} tovaglioli per cartone: riassortimento più diradato.',
        ],
        sectors: [
          'Ristoranti, trattorie, pizzerie',
          'Caffè, bar, sale da tè',
          'Catering e catering per eventi',
          'Panetterie, pasticcerie, tavole calde',
          'Hotel e servizio colazione',
          'Mense, enti pubblici, ristorazione aziendale',
          'Food truck e asporto',
        ],
        certifications: [
          'Carta idonea al contatto alimentare — pittogramma riportato sulla confezione del prodotto.',
          'Confezione riciclabile — pittogramma riportato sulla confezione del prodotto.',
          'Prodotto in Italia da Realcarta S.r.l., azienda certificata UNI EN ISO 9001.',
        ],
        notCommunicated: [
          'Grammatura della carta',
          'Dimensioni e peso del cartone',
          'Certificazione forestale (FSC o PEFC) per questa referenza',
        ],
        imageAlt:
          'Confezione da 100 tovaglioli Calipso Professional 33 × 33, linea Roll Suffy, confezione azzurra, diciture 2 veli e 100% cellulosa extra, codice PERE0012.',
      },
    },

    specs: [
      { k: 'composition', v: { fr: '100 % cellulose extra', de: '100 % Extra-Zellstoff', it: '100% cellulosa extra' } },
      { k: 'plies', v: '2' },
      { k: 'finish', v: { fr: 'Lisse', de: 'Glatt', it: 'Liscia' } },
      { k: 'sheetSize', v: '{size}' },
      { k: 'napkinsPerPack', v: '{napkinsPerPack}' },
      { k: 'ref', v: 'PERE0012' },
      { k: 'line', v: 'Roll Suffy — Calipso® Professional' },
      { k: 'madeIn', v: { fr: 'Italie — Realcarta S.r.l.', de: 'Italien — Realcarta S.r.l.', it: 'Italia — Realcarta S.r.l.' } },
    ],

    pack: [
      { k: 'packContent', v: { fr: '{napkinsPerPack} serviettes, pré-emballées mécaniquement', de: '{napkinsPerPack} Servietten, maschinell vorverpackt', it: '{napkinsPerPack} tovaglioli, preincartati meccanicamente' } },
      { k: 'packsPerCase', v: '{packsPerCase}' },
      { k: 'napkinsPerCase', v: '{napkinsPerCase}' },
      { k: 'pallet', v: { fr: '{palletCases} cartons', de: '{palletCases} Kartons', it: '{palletCases} cartoni' } },
      { k: 'minOrder', v: { fr: '{moqCases} cartons, soit {moqPacks} paquets et {moqNapkins} serviettes', de: '{moqCases} Kartons, also {moqPacks} Packungen und {moqNapkins} Servietten', it: '{moqCases} cartoni, pari a {moqPacks} confezioni e {moqNapkins} tovaglioli' } },
      { k: 'minOrderValue', v: { fr: '{moqAmount} CHF HT', de: '{moqAmount} CHF exkl. MwSt.', it: '{moqAmount} CHF IVA esclusa' } },
    ],
  },

  /* ================================================================== *
   * 04 — WALL085 — Draps d'examen médicaux
   * ================================================================== */
  {
    id: 'wall085',
    ref: 'WALL085',

    image: {
      src: 'assets/images/draps-examen-wall085.webp',
      width: 1200,
      height: 800,
      ratio: 'landscape',
    },

    facts: {
      price: 4.9,
      pricePerCase: 44.1,
      rollsPerCase: 9,
      rollLength: 50,
      rollWidth: 50,
      metersPerCase: 450,
      palletCases: 30,
      moqCases: 3,
      moqRolls: 27,
      moqMeters: 1350,
      moqAmount: 132.3,
    },

    i18n: {
      fr: {
        name: 'Draps d’examen médicaux professionnels',
        tagline: 'Rouleau {rollLength} m × {rollWidth} cm, emballé individuellement, certifié EU Ecolabel.',
        brandLabel: 'Gamme',
        brandValue: 'Paper Wall — ligne médicale, Realcarta',
        priceUnit: '/ rouleau',
        priceNotes: [
          '{pricePerCase} CHF HT le carton de {rollsPerCase} rouleaux.',
          'Les rouleaux ne sont pas vendus à l’unité : la commande se fait par carton.',
        ],
        moq: '{moqCases} cartons ({moqRolls} rouleaux, {moqMeters} mètres) — {moqAmount} CHF HT',
        highlights: [
          'Pure cellulose',
          '2 plis',
          'Gaufré collé',
          '{rollLength} m × {rollWidth} cm',
          'EU Ecolabel',
        ],
        description: [
          'Le drap d’examen protège la table entre deux patients. C’est un geste d’hygiène visible — celui que le patient suivant remarque en entrant dans la salle — et c’est aussi ce qui évite le nettoyage complet de la surface après chaque consultation.',
          'Le rouleau mesure {rollWidth} cm de large et {rollLength} mètres de long : la largeur couvre une table d’examen standard, la longueur représente plusieurs dizaines de patients avant le changement de rouleau. Le papier est en pure cellulose deux plis, gaufré et collé : il absorbe sans se percer et ne colle pas à la peau, ce qui compte sur une table de soin où le patient reste allongé plusieurs minutes. Les deux plis restent solidaires lorsqu’on déroule, même en tirant d’une seule main.',
          'Chaque rouleau est emballé individuellement. Il reste donc propre dans le stock et jusqu’à sa mise en place — c’est précisément ce qu’on attend d’un consommable de cabinet, où le rouleau de réserve attend parfois plusieurs semaines dans un placard. Le papier est certifié EU Ecolabel.',
        ],
        advantages: [
          'Rouleau {rollLength} m × {rollWidth} cm : couvre une table d’examen standard.',
          'Deux plis gaufrés collés : absorbe sans percer, ne colle pas à la peau.',
          'Chaque rouleau emballé individuellement : hygiène préservée en stock.',
          'Pure cellulose : papier doux au contact, sans peluches.',
          'Certifié EU Ecolabel.',
          'Carton de {rollsPerCase} rouleaux, soit {metersPerCase} mètres de papier.',
        ],
        sectors: [
          'Cabinets médicaux et cliniques',
          'Cabinets dentaires',
          'Centres de soins et de rééducation',
          'Physiothérapie, kinésithérapie, ostéopathie',
          'Instituts de beauté et centres esthétiques',
          'Spas et centres de bien-être',
          'Tout établissement équipé de tables de soin ou d’examen',
        ],
        certifications: [
          'EU Ecolabel.',
          'Papier en pure cellulose, recyclable.',
          'Fabriqué en Italie par Realcarta S.r.l., entreprise certifiée UNI EN ISO 9001.',
        ],
        notCommunicated: [
          'Prédécoupe et format des feuilles prédécoupées',
          'Grammage du papier',
          'Diamètre du rouleau et du mandrin',
          'Dimensions et poids du carton',
        ],
        note:
          'Papier de protection à usage unique. Le fabricant ne présente pas cette référence comme un produit stérile ni comme un dispositif médical certifié, et nous ne la présentons pas davantage comme tel.',
        imageAlt:
          'Rouleau de drap d’examen médical blanc posé à côté de son carton, le carton portant un pictogramme bleu représentant un rouleau déroulé sur une table d’examen.',
      },

      de: {
        name: 'Medizinische Ärzterollen',
        tagline: 'Rolle {rollLength} m × {rollWidth} cm, einzeln verpackt, EU-Ecolabel-zertifiziert.',
        brandLabel: 'Linie',
        brandValue: 'Paper Wall — Medizinlinie, Realcarta',
        priceUnit: '/ Rolle',
        priceNotes: [
          '{pricePerCase} CHF exkl. MwSt. pro Karton mit {rollsPerCase} Rollen.',
          'Die Rollen werden nicht einzeln verkauft: Die Bestellung erfolgt kartonweise.',
        ],
        moq: '{moqCases} Kartons ({moqRolls} Rollen, {moqMeters} Meter) — {moqAmount} CHF exkl. MwSt.',
        highlights: [
          'Reiner Zellstoff',
          '2 Lagen',
          'Geprägt und verklebt',
          '{rollLength} m × {rollWidth} cm',
          'EU Ecolabel',
        ],
        description: [
          'Die Ärzterolle schützt die Liege zwischen zwei Patientinnen und Patienten. Das ist eine sichtbare Hygienegeste — jene, welche die nächste Person beim Betreten des Raums bemerkt — und sie erspart zugleich die vollständige Reinigung der Fläche nach jeder Konsultation.',
          'Die Rolle misst {rollWidth} cm in der Breite und {rollLength} Meter in der Länge: Die Breite deckt eine Standard-Untersuchungsliege ab, die Länge entspricht mehreren Dutzend Behandlungen bis zum Rollenwechsel. Das Papier besteht aus zwei Lagen reinem Zellstoff, geprägt und verklebt: Es saugt auf, ohne durchzureissen, und klebt nicht auf der Haut — was zählt, wenn eine Person mehrere Minuten auf der Liege verbringt. Die beiden Lagen bleiben beim Abrollen verbunden, auch wenn einhändig gezogen wird.',
          'Jede Rolle ist einzeln verpackt. Sie bleibt damit im Lager und bis zum Einsetzen sauber — genau das erwartet man von einem Praxisverbrauchsmaterial, bei dem die Reserverolle mitunter wochenlang im Schrank wartet. Das Papier ist EU-Ecolabel-zertifiziert.',
        ],
        advantages: [
          'Rolle {rollLength} m × {rollWidth} cm: deckt eine Standard-Untersuchungsliege ab.',
          'Zwei geprägte, verklebte Lagen: saugt auf, ohne durchzureissen, klebt nicht auf der Haut.',
          'Jede Rolle einzeln verpackt: Hygiene bleibt im Lager gewahrt.',
          'Reiner Zellstoff: weich im Kontakt, fusselfrei.',
          'EU-Ecolabel-zertifiziert.',
          'Karton mit {rollsPerCase} Rollen, also {metersPerCase} Meter Papier.',
        ],
        sectors: [
          'Arztpraxen und Kliniken',
          'Zahnarztpraxen',
          'Pflege- und Rehabilitationszentren',
          'Physiotherapie, Krankengymnastik, Osteopathie',
          'Kosmetikinstitute und Schönheitszentren',
          'Spas und Wellnesszentren',
          'Alle Betriebe mit Behandlungs- oder Untersuchungsliegen',
        ],
        certifications: [
          'EU Ecolabel.',
          'Papier aus reinem Zellstoff, recycelbar.',
          'Hergestellt in Italien von Realcarta S.r.l., Unternehmen zertifiziert nach UNI EN ISO 9001.',
        ],
        notCommunicated: [
          'Perforation und Format der vorgestanzten Blätter',
          'Flächengewicht des Papiers',
          'Rollen- und Hülsendurchmesser',
          'Kartonmasse und -gewicht',
        ],
        note:
          'Schutzpapier zum einmaligen Gebrauch. Der Hersteller führt diese Referenz weder als steriles Produkt noch als zertifiziertes Medizinprodukt, und wir stellen sie ebenso wenig als solches dar.',
        imageAlt:
          'Weisse medizinische Ärzterolle neben ihrem Karton, der Karton mit einem blauen Piktogramm einer auf einer Untersuchungsliege abgerollten Papierbahn.',
      },

      it: {
        name: 'Lenzuolini medici professionali',
        tagline: 'Rotolo {rollLength} m × {rollWidth} cm, confezionato singolarmente, certificato EU Ecolabel.',
        brandLabel: 'Linea',
        brandValue: 'Paper Wall — linea medica, Realcarta',
        priceUnit: '/ rotolo',
        priceNotes: [
          '{pricePerCase} CHF IVA esclusa il cartone da {rollsPerCase} rotoli.',
          'I rotoli non si vendono singolarmente: l’ordine si effettua a cartone.',
        ],
        moq: '{moqCases} cartoni ({moqRolls} rotoli, {moqMeters} metri) — {moqAmount} CHF IVA esclusa',
        highlights: [
          'Pura cellulosa',
          '2 veli',
          'Goffrata incollata',
          '{rollLength} m × {rollWidth} cm',
          'EU Ecolabel',
        ],
        description: [
          'Il lenzuolino protegge il lettino tra un paziente e l’altro. È un gesto d’igiene visibile — quello che il paziente successivo nota entrando nella stanza — ed è anche ciò che evita la pulizia completa della superficie dopo ogni visita.',
          'Il rotolo misura {rollWidth} cm di altezza e {rollLength} metri di lunghezza: l’altezza copre un lettino da visita standard, la lunghezza corrisponde a diverse decine di pazienti prima del cambio rotolo. La carta è in pura cellulosa a due veli, goffrata e incollata: assorbe senza bucarsi e non si attacca alla pelle, aspetto che conta su un lettino dove il paziente resta disteso diversi minuti. I due veli restano uniti durante lo svolgimento, anche tirando con una sola mano.',
          'Ogni rotolo è confezionato singolarmente. Resta quindi pulito in magazzino e fino alla messa in opera — esattamente ciò che si chiede a un materiale di consumo da studio, dove il rotolo di scorta attende talvolta settimane in un armadio. La carta è certificata EU Ecolabel.',
        ],
        advantages: [
          'Rotolo {rollLength} m × {rollWidth} cm: copre un lettino da visita standard.',
          'Due veli goffrati incollati: assorbe senza bucarsi, non si attacca alla pelle.',
          'Ogni rotolo confezionato singolarmente: igiene preservata in magazzino.',
          'Pura cellulosa: carta morbida al contatto, senza pelucchi.',
          'Certificato EU Ecolabel.',
          'Cartone da {rollsPerCase} rotoli, pari a {metersPerCase} metri di carta.',
        ],
        sectors: [
          'Studi medici e cliniche',
          'Studi dentistici',
          'Centri di cura e riabilitazione',
          'Fisioterapia, chinesiterapia, osteopatia',
          'Istituti di bellezza e centri estetici',
          'Spa e centri benessere',
          'Ogni struttura dotata di lettini da cura o da visita',
        ],
        certifications: [
          'EU Ecolabel.',
          'Carta in pura cellulosa, riciclabile.',
          'Prodotto in Italia da Realcarta S.r.l., azienda certificata UNI EN ISO 9001.',
        ],
        notCommunicated: [
          'Prefustellatura e formato dei fogli prefustellati',
          'Grammatura della carta',
          'Diametro del rotolo e dell’anima',
          'Dimensioni e peso del cartone',
        ],
        note:
          'Carta di protezione monouso. Il produttore non presenta questa referenza come prodotto sterile né come dispositivo medico certificato, e nemmeno noi la presentiamo come tale.',
        imageAlt:
          'Rotolo di lenzuolino medico bianco accanto al suo cartone, con un pittogramma blu raffigurante un rotolo svolto su un lettino da visita.',
      },
    },

    specs: [
      { k: 'composition', v: { fr: 'Pure cellulose', de: 'Reiner Zellstoff', it: 'Pura cellulosa' } },
      { k: 'plies', v: '2' },
      { k: 'finish', v: { fr: 'Gaufré collé', de: 'Geprägt und verklebt', it: 'Goffrata incollata' } },
      { k: 'rollLength', v: { fr: '{rollLength} mètres', de: '{rollLength} Meter', it: '{rollLength} metri' } },
      { k: 'rollWidth', v: '{rollWidth} cm' },
      { k: 'ref', v: 'WALL085' },
      { k: 'line', v: { fr: 'Paper Wall — ligne médicale', de: 'Paper Wall — Medizinlinie', it: 'Paper Wall — linea medica' } },
      { k: 'madeIn', v: { fr: 'Italie — Realcarta S.r.l.', de: 'Italien — Realcarta S.r.l.', it: 'Italia — Realcarta S.r.l.' } },
    ],

    pack: [
      { k: 'individualWrap', v: { fr: 'Chaque rouleau emballé individuellement', de: 'Jede Rolle einzeln verpackt', it: 'Ogni rotolo confezionato singolarmente' } },
      { k: 'rollsPerCase', v: '{rollsPerCase}' },
      { k: 'perCaseLength', v: { fr: '{metersPerCase} mètres', de: '{metersPerCase} Meter', it: '{metersPerCase} metri' } },
      { k: 'pallet', v: { fr: '{palletCases} cartons', de: '{palletCases} Kartons', it: '{palletCases} cartoni' } },
      { k: 'minOrder', v: { fr: '{moqCases} cartons, soit {moqRolls} rouleaux et {moqMeters} mètres', de: '{moqCases} Kartons, also {moqRolls} Rollen und {moqMeters} Meter', it: '{moqCases} cartoni, pari a {moqRolls} rotoli e {moqMeters} metri' } },
      { k: 'minOrderValue', v: { fr: '{moqAmount} CHF HT', de: '{moqAmount} CHF exkl. MwSt.', it: '{moqAmount} CHF IVA esclusa' } },
    ],
  },
];
