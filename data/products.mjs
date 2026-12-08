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
 * Ce qui reste visible sans interaction : la photographie, la référence, le
 * nom, deux phrases de présentation, le prix, le conditionnement et le
 * minimum d'achat. Tout le reste — description, points forts, données
 * techniques, logistique, secteurs, certifications — se déplie.
 *
 * Ton : commercial, sobre et factuel. Pas de métaphore, pas d'argument qui ne
 * repose pas sur une caractéristique vérifiée.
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
        tagline:
          'Bobine multi-usages en pure cellulose deux plis, micro-gaufrée et collée. Absorption immédiate et tenue à l’humide pour l’essuyage quotidien en cuisine, en atelier et en zone sanitaire.',
        brandLabel: 'Marque',
        brandValue: 'AF LIX LOX',
        priceUnit: '/ paquet de {rollsPerPack} rouleaux',
        priceNotes: ['Soit {pricePerRoll} CHF HT le rouleau, à titre indicatif.'],
        packaging: 'Paquet de {rollsPerPack} rouleaux · {sheets} feuilles par rouleau',
        moq: '{moqPacks} paquets ({moqRolls} rouleaux) — {moqAmount} CHF HT',
        description: [
          'Bobine d’essuyage professionnelle en 100 % pure cellulose, composée de deux plis micro-gaufrés et collés. Le micro-gaufrage augmente la surface d’absorption et maintient les deux plis solidaires, y compris sur surface humide.',
          'Chaque rouleau comporte {sheets} feuilles prédécoupées au format {sheetSize}, pour un dosage précis et une consommation maîtrisée. Le papier est apte au contact alimentaire : une seule référence couvre les plans de travail et les postes techniques.',
          'Conditionnement par paquet de {rollsPerPack} rouleaux sous film, adapté au stockage en réserve et au remplacement rapide. Papier certifié {fscLicence}.',
        ],
        advantages: [
          'Deux plis de pure cellulose : absorption immédiate, sans peluches.',
          'Micro-gaufrage collé : tenue des plis à l’état humide.',
          '{sheets} feuilles prédécoupées par rouleau : dosage précis.',
          'Apte au contact alimentaire : usage en cuisine comme en atelier.',
          'Papier certifié {fscLicence}.',
          'Paquet de {rollsPerPack} rouleaux : stockage compact.',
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
          'Papier certifié FSC® MIX, licence C106996.',
          'Apte au contact alimentaire.',
          'Emballage et mandrin recyclables.',
        ],
        imageAlt:
          'Paquet de deux bobines d’essuyage AF LIX LOX sous film, étiquette « 2 rouleaux multi-usages, 100 % pure cellulose, 2 plis, 479 feuilles », référence AFL135.',
      },

      de: {
        name: 'Professionelle Mehrzweck-Papierrollen',
        tagline:
          'Mehrzweckrolle aus zweilagigem reinem Zellstoff, mikrogeprägt und verklebt. Sofortige Saugkraft und Nassfestigkeit für das tägliche Wischen in Küche, Werkstatt und Sanitärbereich.',
        brandLabel: 'Marke',
        brandValue: 'AF LIX LOX',
        priceUnit: '/ Packung mit {rollsPerPack} Rollen',
        priceNotes: ['Das entspricht {pricePerRoll} CHF exkl. MwSt. pro Rolle, als Richtwert.'],
        packaging: 'Packung mit {rollsPerPack} Rollen · {sheets} Blatt pro Rolle',
        moq: '{moqPacks} Packungen ({moqRolls} Rollen) — {moqAmount} CHF exkl. MwSt.',
        description: [
          'Professionelle Mehrzweckrolle aus 100 % reinem Zellstoff, zweilagig, mikrogeprägt und verklebt. Die Mikroprägung vergrössert die Saugfläche und hält die beiden Lagen zusammen, auch auf feuchtem Untergrund.',
          'Jede Rolle umfasst {sheets} vorgestanzte Blätter im Format {sheetSize} — für genaue Dosierung und kontrollierten Verbrauch. Das Papier ist für Lebensmittelkontakt geeignet: Eine einzige Referenz deckt Arbeitsflächen und technische Arbeitsplätze ab.',
          'Verpackt in Packungen zu {rollsPerPack} Rollen unter Folie, geeignet für die Lagerhaltung und den schnellen Wechsel. Papier zertifiziert nach {fscLicence}.',
        ],
        advantages: [
          'Zwei Lagen reiner Zellstoff: sofortige Saugkraft, fusselfrei.',
          'Verklebte Mikroprägung: Lagenhaftung auch im feuchten Zustand.',
          '{sheets} vorgestanzte Blätter pro Rolle: genaue Dosierung.',
          'Für Lebensmittelkontakt geeignet: Einsatz in Küche wie Werkstatt.',
          'Papier zertifiziert nach {fscLicence}.',
          'Packung mit {rollsPerPack} Rollen: kompakte Lagerung.',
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
          'Papier zertifiziert nach FSC® MIX, Lizenz C106996.',
          'Für Lebensmittelkontakt geeignet.',
          'Verpackung und Hülse recycelbar.',
        ],
        imageAlt:
          'Packung mit zwei folienverpackten Mehrzweck-Papierrollen AF LIX LOX, Etikett «2 Rollen Mehrzweck, 100 % reiner Zellstoff, 2 Lagen, 479 Blatt», Artikelnummer AFL135.',
      },

      it: {
        name: 'Bobine di carta professionali multiuso',
        tagline:
          'Bobina multiuso in pura cellulosa a due veli, microgoffrata e incollata. Assorbimento immediato e tenuta a umido per l’asciugatura quotidiana in cucina, in officina e nei locali igienici.',
        brandLabel: 'Marchio',
        brandValue: 'AF LIX LOX',
        priceUnit: '/ confezione da {rollsPerPack} rotoli',
        priceNotes: ['Pari a {pricePerRoll} CHF IVA esclusa al rotolo, a titolo indicativo.'],
        packaging: 'Confezione da {rollsPerPack} rotoli · {sheets} fogli per rotolo',
        moq: '{moqPacks} confezioni ({moqRolls} rotoli) — {moqAmount} CHF IVA esclusa',
        description: [
          'Bobina di carta professionale in 100% pura cellulosa, a due veli microgoffrati e incollati. La microgoffratura aumenta la superficie di assorbimento e mantiene uniti i due veli, anche su superficie umida.',
          'Ogni rotolo comprende {sheets} fogli prefustellati nel formato {sheetSize}, per un dosaggio preciso e un consumo controllato. La carta è idonea al contatto alimentare: una sola referenza copre i piani di lavoro e le postazioni tecniche.',
          'Confezionamento in {rollsPerPack} rotoli sotto film, adatto allo stoccaggio in magazzino e alla sostituzione rapida. Carta certificata {fscLicence}.',
        ],
        advantages: [
          'Due veli di pura cellulosa: assorbimento immediato, senza pelucchi.',
          'Microgoffratura incollata: tenuta dei veli allo stato umido.',
          '{sheets} fogli prefustellati per rotolo: dosaggio preciso.',
          'Idonea al contatto alimentare: impiego in cucina come in officina.',
          'Carta certificata {fscLicence}.',
          'Confezione da {rollsPerPack} rotoli: stoccaggio compatto.',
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
          'Carta certificata FSC® MIX, licenza C106996.',
          'Idonea al contatto alimentare.',
          'Confezione e anima riciclabili.',
        ],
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
      { k: 'sourceRef', v: { fr: 'WALL135 (gamme Paper Wall)', de: 'WALL135 (Linie Paper Wall)', it: 'WALL135 (linea Paper Wall)' } },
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
        tagline:
          'Essuie-mains deux plis en pure cellulose gaufrée collée, pliage en V intercalé. Prélèvement feuille à feuille, adapté aux sanitaires à fort passage.',
        brandLabel: 'Gamme',
        brandValue: 'Paper Wall — Realcarta',
        priceUnit: '/ carton',
        priceNotes: ['Soit {pricePer1000} CHF HT les 1 000 feuilles, à titre indicatif.'],
        packaging: 'Carton de {packsPerCase} paquets · {sheetsPerCase} feuilles',
        moq: '{moqCases} cartons ({moqPacks} paquets, {moqSheets} feuilles) — {moqAmount} CHF HT',
        description: [
          'Essuie-mains professionnel de la gamme Paper Wall, en pure cellulose deux plis gaufrés et collés. Le gaufrage en trame briquetée donne au papier son épaisseur et sa tenue à l’humide : une seule feuille suffit au séchage des mains.',
          'Le pliage en V intercalé présente automatiquement la feuille suivante au prélèvement, ce qui limite la consommation et les contacts avec la pile. Format de la feuille : {sheetSize}, {sheetsPerPack} feuilles par paquet.',
          'Le paquet intègre le système de démarrage Easy Ply, une ouverture centrale et une ouverture latérale pour la recharge du distributeur, ainsi qu’un marquage de traçabilité individuel. Papier apte au contact alimentaire, certifié EU Ecolabel et PEFC.',
        ],
        advantages: [
          'Pliage en V intercalé : prélèvement feuille à feuille.',
          'Deux plis gaufrés collés : séchage en une seule feuille.',
          'Démarrage facilité Easy Ply : premier prélèvement sans déchirure.',
          'Ouverture centrale et latérale : recharge rapide du distributeur.',
          'Traçabilité imprimée sur chaque paquet.',
          'Certifié EU Ecolabel ({ecolabel}) et PEFC.',
          'Apte au contact alimentaire.',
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
        imageAlt:
          'Carton Paper Wall orange et blanc des essuie-mains pliés en V, référence 0491, mentions 100 % pure cellulose, 2 plis, 20,5 × 21 cm, EU Ecolabel et PEFC.',
      },

      de: {
        name: 'Papierhandtücher mit V-Falz',
        tagline:
          'Zweilagiges Papierhandtuch aus reinem Zellstoff, geprägt und verklebt, mit ineinandergelegtem V-Falz. Entnahme Blatt für Blatt, ausgelegt auf stark frequentierte Sanitärbereiche.',
        brandLabel: 'Linie',
        brandValue: 'Paper Wall — Realcarta',
        priceUnit: '/ Karton',
        priceNotes: ['Das entspricht {pricePer1000} CHF exkl. MwSt. pro 1 000 Blatt, als Richtwert.'],
        packaging: 'Karton mit {packsPerCase} Packungen · {sheetsPerCase} Blatt',
        moq: '{moqCases} Kartons ({moqPacks} Packungen, {moqSheets} Blatt) — {moqAmount} CHF exkl. MwSt.',
        description: [
          'Professionelles Papierhandtuch der Linie Paper Wall, aus reinem Zellstoff, zweilagig, geprägt und verklebt. Die Prägung im Ziegelmuster verleiht dem Papier Dicke und Nassfestigkeit: Ein einziges Blatt genügt zum Händetrocknen.',
          'Der ineinandergelegte V-Falz bringt bei der Entnahme automatisch das nächste Blatt nach und begrenzt so Verbrauch und Kontakt mit dem Stapel. Blattformat: {sheetSize}, {sheetsPerPack} Blatt pro Packung.',
          'Die Packung verfügt über das Startsystem Easy Ply, eine zentrale und eine seitliche Öffnung zum Nachfüllen des Spenders sowie eine individuelle Rückverfolgbarkeitskennzeichnung. Papier für Lebensmittelkontakt geeignet, zertifiziert nach EU Ecolabel und PEFC.',
        ],
        advantages: [
          'Ineinandergelegter V-Falz: Entnahme Blatt für Blatt.',
          'Zwei geprägte, verklebte Lagen: Trocknen mit einem einzigen Blatt.',
          'Erleichterter Start mit Easy Ply: erste Entnahme ohne Einreissen.',
          'Zentrale und seitliche Öffnung: schnelles Nachfüllen des Spenders.',
          'Rückverfolgbarkeit auf jeder einzelnen Packung aufgedruckt.',
          'Zertifiziert nach EU Ecolabel ({ecolabel}) und PEFC.',
          'Für Lebensmittelkontakt geeignet.',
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
        imageAlt:
          'Orange-weisser Paper-Wall-Karton der Papierhandtücher mit V-Falz, Referenz 0491, Angaben 100 % reiner Zellstoff, 2 Lagen, 20,5 × 21 cm, EU Ecolabel und PEFC.',
      },

      it: {
        name: 'Asciugamani di carta piegati a V',
        tagline:
          'Asciugamani a due veli in pura cellulosa goffrata e incollata, con piegatura a V intercalata. Prelievo foglio per foglio, adatto ai servizi igienici ad alto traffico.',
        brandLabel: 'Linea',
        brandValue: 'Paper Wall — Realcarta',
        priceUnit: '/ cartone',
        priceNotes: ['Pari a {pricePer1000} CHF IVA esclusa ogni 1 000 fogli, a titolo indicativo.'],
        packaging: 'Cartone da {packsPerCase} confezioni · {sheetsPerCase} fogli',
        moq: '{moqCases} cartoni ({moqPacks} confezioni, {moqSheets} fogli) — {moqAmount} CHF IVA esclusa',
        description: [
          'Asciugamani professionale della linea Paper Wall, in pura cellulosa a due veli goffrati e incollati. La goffratura a mattoncino conferisce alla carta spessore e tenuta a umido: un solo foglio basta ad asciugare le mani.',
          'La piegatura a V intercalata presenta automaticamente il foglio successivo al prelievo, limitando il consumo e i contatti con la pila. Formato del foglio: {sheetSize}, {sheetsPerPack} fogli per confezione.',
          'La confezione integra il sistema di avvio Easy Ply, un’apertura centrale e un’apertura laterale per la ricarica del dispenser, oltre a una marcatura di tracciabilità individuale. Carta idonea al contatto alimentare, certificata EU Ecolabel e PEFC.',
        ],
        advantages: [
          'Piegatura a V intercalata: prelievo foglio per foglio.',
          'Due veli goffrati incollati: asciugatura con un solo foglio.',
          'Avvio facilitato con Easy Ply: primo prelievo senza strappi.',
          'Apertura centrale e laterale: ricarica rapida del dispenser.',
          'Tracciabilità stampata su ogni singola confezione.',
          'Certificato EU Ecolabel ({ecolabel}) e PEFC.',
          'Idonea al contatto alimentare.',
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
        imageAlt:
          'Cartone Paper Wall arancione e bianco degli asciugamani piegati a V, codice 0491, diciture 100% pura cellulosa, 2 veli, 20,5 × 21 cm, EU Ecolabel e PEFC.',
      },
    },

    specs: [
      { k: 'composition', v: { fr: 'Pure cellulose', de: 'Reiner Zellstoff', it: 'Pura cellulosa' } },
      { k: 'plies', v: '2' },
      { k: 'finish', v: { fr: 'Gaufré collé — trame Paper Wall', de: 'Geprägt und verklebt — Paper-Wall-Prägung', it: 'Goffrata incollata — trama Paper Wall' } },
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
        tagline:
          'Serviette de table {size}, deux plis en cellulose extra, finition lisse. Format standard de la restauration, pliage net et aspect soigné sur table dressée.',
        brandLabel: 'Gamme',
        brandValue: 'Calipso® Professional — ligne Roll Suffy, Realcarta',
        priceUnit: '/ carton',
        priceNotes: ['Soit {pricePerPack} CHF HT le paquet de {napkinsPerPack} serviettes, à titre indicatif.'],
        packaging: 'Carton de {packsPerCase} paquets · {napkinsPerCase} serviettes',
        moq: '{moqCases} cartons ({moqPacks} paquets, {moqNapkins} serviettes) — {moqAmount} CHF HT',
        description: [
          'Serviette de table professionnelle Calipso Professional, ligne Roll Suffy, au format standard {size}. Deux plis de cellulose extra assurent la tenue en main et l’absence de transparence.',
          'La finition lisse donne un aspect mat et régulier, adapté à une table dressée, et permet un pliage net qui se maintient — ce qui la distingue des serviettes gaufrées.',
          'Les serviettes sont pré-emballées mécaniquement par {napkinsPerPack}. Le papier est apte au contact alimentaire. Carton de {packsPerCase} paquets, soit {napkinsPerCase} serviettes.',
        ],
        advantages: [
          'Format {size} : standard de la restauration.',
          'Deux plis de cellulose extra : tenue en main, pas de transparence.',
          'Finition lisse : pliage net et aspect soigné.',
          'Paquets de {napkinsPerPack}, pré-emballés mécaniquement.',
          'Apte au contact alimentaire.',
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
          'Papier apte au contact alimentaire.',
          'Emballage recyclable.',
          'Produit en Italie par Realcarta S.r.l., entreprise certifiée UNI EN ISO 9001.',
        ],
        imageAlt:
          'Paquet de 100 serviettes de table Calipso Professional 33 × 33, ligne Roll Suffy, emballage bleu, mentions 2 plis et 100 % cellulose extra, code PERE0012.',
      },

      de: {
        name: 'Servietten Calipso Professional',
        tagline:
          'Serviette im Format {size}, zweilagig aus Extra-Zellstoff, glatt verarbeitet. Standardformat der Gastronomie, sauberer Bruch und gepflegtes Bild auf dem gedeckten Tisch.',
        brandLabel: 'Linie',
        brandValue: 'Calipso® Professional — Linie Roll Suffy, Realcarta',
        priceUnit: '/ Karton',
        priceNotes: ['Das entspricht {pricePerPack} CHF exkl. MwSt. pro Packung mit {napkinsPerPack} Servietten, als Richtwert.'],
        packaging: 'Karton mit {packsPerCase} Packungen · {napkinsPerCase} Servietten',
        moq: '{moqCases} Kartons ({moqPacks} Packungen, {moqNapkins} Servietten) — {moqAmount} CHF exkl. MwSt.',
        description: [
          'Professionelle Gastronomieserviette Calipso Professional, Linie Roll Suffy, im Standardformat {size}. Zwei Lagen Extra-Zellstoff sorgen für Griffigkeit und verhindern Durchscheinen.',
          'Die glatte Verarbeitung ergibt ein mattes, gleichmässiges Erscheinungsbild für den gedeckten Tisch und einen sauberen Bruch, der hält — darin unterscheidet sie sich von geprägten Servietten.',
          'Die Servietten werden maschinell zu je {napkinsPerPack} Stück vorverpackt. Das Papier ist für Lebensmittelkontakt geeignet. Karton mit {packsPerCase} Packungen, also {napkinsPerCase} Servietten.',
        ],
        advantages: [
          'Format {size}: Standard der Gastronomie.',
          'Zwei Lagen Extra-Zellstoff: griffig, nicht durchscheinend.',
          'Glatte Verarbeitung: sauberer Bruch, gepflegtes Erscheinungsbild.',
          'Packungen zu {napkinsPerPack} Stück, maschinell vorverpackt.',
          'Für Lebensmittelkontakt geeignet.',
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
          'Papier für Lebensmittelkontakt geeignet.',
          'Verpackung recycelbar.',
          'Hergestellt in Italien von Realcarta S.r.l., Unternehmen zertifiziert nach UNI EN ISO 9001.',
        ],
        imageAlt:
          'Packung mit 100 Servietten Calipso Professional 33 × 33, Linie Roll Suffy, blaue Verpackung, Angaben 2 Lagen und 100 % Extra-Zellstoff, Code PERE0012.',
      },

      it: {
        name: 'Tovaglioli Calipso Professional',
        tagline:
          'Tovagliolo da tavola {size}, a due veli in cellulosa extra, finitura liscia. Formato standard della ristorazione, piega netta e resa curata sulla tavola apparecchiata.',
        brandLabel: 'Linea',
        brandValue: 'Calipso® Professional — linea Roll Suffy, Realcarta',
        priceUnit: '/ cartone',
        priceNotes: ['Pari a {pricePerPack} CHF IVA esclusa a confezione da {napkinsPerPack} tovaglioli, a titolo indicativo.'],
        packaging: 'Cartone da {packsPerCase} confezioni · {napkinsPerCase} tovaglioli',
        moq: '{moqCases} cartoni ({moqPacks} confezioni, {moqNapkins} tovaglioli) — {moqAmount} CHF IVA esclusa',
        description: [
          'Tovagliolo da tavola professionale Calipso Professional, linea Roll Suffy, nel formato standard {size}. Due veli di cellulosa extra garantiscono tenuta in mano e assenza di trasparenza.',
          'La finitura liscia dà un aspetto opaco e regolare, adatto alla tavola apparecchiata, e consente una piega netta che si mantiene — ciò che lo distingue dai tovaglioli goffrati.',
          'I tovaglioli sono preincartati meccanicamente da {napkinsPerPack}. La carta è idonea al contatto alimentare. Cartone da {packsPerCase} confezioni, pari a {napkinsPerCase} tovaglioli.',
        ],
        advantages: [
          'Formato {size}: standard della ristorazione.',
          'Due veli di cellulosa extra: tenuta in mano, nessuna trasparenza.',
          'Finitura liscia: piega netta e resa curata.',
          'Confezioni da {napkinsPerPack}, preincartate meccanicamente.',
          'Idonea al contatto alimentare.',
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
          'Carta idonea al contatto alimentare.',
          'Confezione riciclabile.',
          'Prodotto in Italia da Realcarta S.r.l., azienda certificata UNI EN ISO 9001.',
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
        tagline:
          'Drap d’examen en pure cellulose deux plis, gaufré et collé, rouleau de {rollLength} m × {rollWidth} cm. Chaque rouleau est emballé individuellement et le papier est certifié EU Ecolabel.',
        brandLabel: 'Gamme',
        brandValue: 'Paper Wall — ligne médicale, Realcarta',
        priceUnit: '/ rouleau',
        priceNotes: [
          '{pricePerCase} CHF HT le carton de {rollsPerCase} rouleaux.',
          'La commande se fait par carton : les rouleaux ne sont pas vendus à l’unité.',
        ],
        packaging: 'Carton de {rollsPerCase} rouleaux · {metersPerCase} mètres',
        moq: '{moqCases} cartons ({moqRolls} rouleaux, {moqMeters} mètres) — {moqAmount} CHF HT',
        description: [
          'Drap d’examen professionnel de la ligne médicale Paper Wall, destiné à la protection des tables de soin et d’examen. Rouleau de {rollLength} mètres sur {rollWidth} cm de largeur, dimension adaptée aux tables d’examen standard.',
          'Le papier est en pure cellulose deux plis, gaufré et collé : il absorbe sans se percer, ne colle pas à la peau et conserve la cohésion de ses plis au déroulage.',
          'Chaque rouleau est emballé individuellement, ce qui préserve son état en réserve jusqu’à la mise en place. Carton de {rollsPerCase} rouleaux, soit {metersPerCase} mètres. Papier certifié EU Ecolabel.',
        ],
        advantages: [
          'Rouleau {rollLength} m × {rollWidth} cm : adapté aux tables d’examen standard.',
          'Deux plis gaufrés collés : absorption sans perforation.',
          'Rouleaux emballés individuellement : hygiène préservée en réserve.',
          'Pure cellulose : contact doux, sans peluches.',
          'Certifié EU Ecolabel.',
          'Carton de {rollsPerCase} rouleaux, soit {metersPerCase} mètres.',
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
          'Papier de protection à usage unique. Produit non stérile, non présenté comme dispositif médical.',
        ],
        imageAlt:
          'Rouleau de drap d’examen médical blanc posé à côté de son carton, le carton portant un pictogramme bleu représentant un rouleau déroulé sur une table d’examen.',
      },

      de: {
        name: 'Medizinische Ärzterollen',
        tagline:
          'Ärzterolle aus zweilagigem reinem Zellstoff, geprägt und verklebt, Rolle {rollLength} m × {rollWidth} cm. Jede Rolle ist einzeln verpackt, das Papier ist EU-Ecolabel-zertifiziert.',
        brandLabel: 'Linie',
        brandValue: 'Paper Wall — Medizinlinie, Realcarta',
        priceUnit: '/ Rolle',
        priceNotes: [
          '{pricePerCase} CHF exkl. MwSt. pro Karton mit {rollsPerCase} Rollen.',
          'Die Bestellung erfolgt kartonweise: Einzelrollen werden nicht verkauft.',
        ],
        packaging: 'Karton mit {rollsPerCase} Rollen · {metersPerCase} Meter',
        moq: '{moqCases} Kartons ({moqRolls} Rollen, {moqMeters} Meter) — {moqAmount} CHF exkl. MwSt.',
        description: [
          'Professionelle Ärzterolle der Medizinlinie Paper Wall, für den Schutz von Behandlungs- und Untersuchungsliegen. Rolle von {rollLength} Metern Länge und {rollWidth} cm Breite, abgestimmt auf Standard-Untersuchungsliegen.',
          'Das Papier besteht aus zwei Lagen reinem Zellstoff, geprägt und verklebt: Es saugt auf, ohne durchzureissen, klebt nicht auf der Haut und behält beim Abrollen den Verbund seiner Lagen.',
          'Jede Rolle ist einzeln verpackt und bleibt damit im Lager bis zum Einsetzen unversehrt. Karton mit {rollsPerCase} Rollen, also {metersPerCase} Meter. Papier EU-Ecolabel-zertifiziert.',
        ],
        advantages: [
          'Rolle {rollLength} m × {rollWidth} cm: abgestimmt auf Standard-Untersuchungsliegen.',
          'Zwei geprägte, verklebte Lagen: Saugfähigkeit ohne Durchreissen.',
          'Einzeln verpackte Rollen: Hygiene bleibt im Lager gewahrt.',
          'Reiner Zellstoff: weicher Kontakt, fusselfrei.',
          'EU-Ecolabel-zertifiziert.',
          'Karton mit {rollsPerCase} Rollen, also {metersPerCase} Meter.',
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
          'Schutzpapier zum einmaligen Gebrauch. Nicht steril, kein zertifiziertes Medizinprodukt.',
        ],
        imageAlt:
          'Weisse medizinische Ärzterolle neben ihrem Karton, der Karton mit einem blauen Piktogramm einer auf einer Untersuchungsliege abgerollten Papierbahn.',
      },

      it: {
        name: 'Lenzuolini medici professionali',
        tagline:
          'Lenzuolino in pura cellulosa a due veli, goffrato e incollato, rotolo da {rollLength} m × {rollWidth} cm. Ogni rotolo è confezionato singolarmente e la carta è certificata EU Ecolabel.',
        brandLabel: 'Linea',
        brandValue: 'Paper Wall — linea medica, Realcarta',
        priceUnit: '/ rotolo',
        priceNotes: [
          '{pricePerCase} CHF IVA esclusa il cartone da {rollsPerCase} rotoli.',
          'L’ordine si effettua a cartone: i rotoli non si vendono singolarmente.',
        ],
        packaging: 'Cartone da {rollsPerCase} rotoli · {metersPerCase} metri',
        moq: '{moqCases} cartoni ({moqRolls} rotoli, {moqMeters} metri) — {moqAmount} CHF IVA esclusa',
        description: [
          'Lenzuolino professionale della linea medica Paper Wall, destinato alla protezione dei lettini da cura e da visita. Rotolo da {rollLength} metri per {rollWidth} cm di altezza, dimensione adatta ai lettini da visita standard.',
          'La carta è in pura cellulosa a due veli, goffrata e incollata: assorbe senza bucarsi, non si attacca alla pelle e mantiene la coesione dei veli durante lo svolgimento.',
          'Ogni rotolo è confezionato singolarmente e resta quindi integro in magazzino fino alla messa in opera. Cartone da {rollsPerCase} rotoli, pari a {metersPerCase} metri. Carta certificata EU Ecolabel.',
        ],
        advantages: [
          'Rotolo {rollLength} m × {rollWidth} cm: adatto ai lettini da visita standard.',
          'Due veli goffrati incollati: assorbimento senza perforazione.',
          'Rotoli confezionati singolarmente: igiene preservata in magazzino.',
          'Pura cellulosa: contatto morbido, senza pelucchi.',
          'Certificato EU Ecolabel.',
          'Cartone da {rollsPerCase} rotoli, pari a {metersPerCase} metri.',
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
          'Carta di protezione monouso. Prodotto non sterile, non dispositivo medico certificato.',
        ],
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
