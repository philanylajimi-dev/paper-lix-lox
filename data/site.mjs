/**
 * PAPER LIX LOX — données de site et libellés d'interface.
 *
 * Source unique pour tout ce qui n'est pas une fiche produit : coordonnées,
 * conditions commerciales, et les libellés des trois langues du catalogue.
 * Les fiches produits vivent dans ./products.mjs.
 */

export const LANGS = ['fr', 'de', 'it'];
export const DEFAULT_LANG = 'fr';

/** Coordonnées et conditions. Modifier ici se répercute partout. */
export const site = {
  catalogue: 'PAPER LIX LOX',
  company: 'AF LIX LOX',
  phone: '+41 78 206 24 44',
  phoneHref: 'tel:+41782062444',
  email: 'Filani4966@gmail.com',
  emailHref: 'mailto:Filani4966@gmail.com',
  vatRate: '8,1 %',
  currency: 'CHF',
  baseUrl: 'https://philanylajimi-dev.github.io/paper-lix-lox/',
};

/**
 * Libellés d'interface. Les trois langues portent exactement le même
 * nombre de clés : une clé absente dans une langue fait échouer le build.
 */
export const ui = {
  fr: {
    locale: 'fr-CH',
    htmlLang: 'fr',
    langName: 'Français',
    skip: 'Aller aux produits',
    catalogueOf: 'Catalogue AF LIX LOX',
    langLabel: 'Langue du catalogue',

    metaTitle: 'PAPER LIX LOX | Papier, hygiène et essuyage professionnels en Suisse',
    metaDescription:
      'Catalogue professionnel PAPER LIX LOX : bobines d’essuyage, essuie-mains pliés en V, serviettes de table et draps d’examen. Tarifs en CHF hors TVA, livraison gratuite sous 48 h dans toute la Suisse.',
    ogTitle: 'PAPER LIX LOX — papier professionnel, livré en 48 h en Suisse',

    heroKicker: 'Papier · Hygiène · Essuyage',
    heroTitle: 'Le papier professionnel,\nsans compromis.',
    heroLede:
      'Quatre références choisies pour tenir le rythme d’un établissement : la bobine qui encaisse tout, l’essuie-mains des sanitaires à fort passage, la serviette qui tient la table, et le drap qui protège la salle de soin.',
    heroMetaPrices: 'Prix en CHF HT',
    heroMetaCountry: 'Suisse',
    heroMetaB2b: 'Professionnels',

    deliveryTitle: 'Livraison gratuite sous 48 h dans toute la Suisse.',
    deliveryNote:
      'Commande par téléphone ou par e-mail. Nous confirmons la disponibilité et la date de livraison en retour.',

    productsNum: '01',
    productsTitle: 'Les produits',
    productsIntro:
      'Quatre références, chacune documentée : composition, format, conditionnement, quantité minimale et tarif hors taxes. Les fiches techniques complètes se déplient sous chaque produit.',

    htShort: 'HT',
    ref: 'Référence',
    brand: 'Marque',
    range: 'Gamme',
    manufacturer: 'Fabricant',
    sourceRef: 'Référence fabricant',
    moqLabel: 'Minimum d’achat',
    advantages: 'Points forts',
    techTitle: 'Caractéristiques techniques',
    packTitle: 'Conditionnement et logistique',
    sectorsTitle: 'Secteurs d’utilisation',
    certTitle: 'Certifications et environnement',
    notCommunicated: 'Non communiqué par le fabricant pour cette référence',
    openDetails: 'Voir le détail',
    closeDetails: 'Masquer le détail',

    specLabels: {
      composition: 'Composition',
      plies: 'Nombre de plis',
      finish: 'Finition',
      fold: 'Pliage',
      sheetSize: 'Format de la feuille',
      sheetsPerRoll: 'Feuilles par rouleau',
      sheetsPerPack: 'Feuilles par paquet',
      napkinsPerPack: 'Serviettes par paquet',
      rollLength: 'Longueur du rouleau',
      rollWidth: 'Largeur du rouleau',
      ref: 'Référence commerciale',
      sourceRef: 'Référence documentaire fabricant',
      line: 'Ligne du fabricant',
      madeIn: 'Fabrication',
      packContent: 'Paquet',
      packsPerCase: 'Paquets par carton',
      sheetsPerCase: 'Feuilles par carton',
      napkinsPerCase: 'Serviettes par carton',
      rollsPerCase: 'Rouleaux par carton',
      rollsPerPack: 'Rouleaux par paquet',
      perCaseLength: 'Métrage par carton',
      pallet: 'Palette',
      individualWrap: 'Emballage',
      minOrder: 'Quantité minimale de commande',
      minOrderValue: 'Montant minimum',
    },

    contactNum: '02',
    contactTitle: 'Contactez-nous',
    contactIntro:
      'Pour toute commande ou demande d’information, notre équipe est à votre disposition. Indiquez-nous les références et les quantités souhaitées : nous confirmons la disponibilité et la date de livraison.',
    contactPhone: 'Téléphone',
    contactEmail: 'E-mail',
    contactHoursLabel: 'Conditions',
    contactHours: 'Prix en CHF hors TVA · Livraison gratuite sous 48 h en Suisse',

    vatNotice: 'Tous nos prix sont exprimés en CHF, hors TVA de 8,1 %.',
    footerCatalogue: 'Catalogue',
    footerContact: 'Contact',
    footerTerms: 'Conditions',
    footerCompanyLine: 'Distribution professionnelle de produits papier, hygiène et essuyage en Suisse.',
    footerRights: 'Tous droits réservés.',
    footerPhotoCredit:
      'Photographies des références WALL0491, PERE0012 et WALL085 : Realcarta S.r.l., fabricant.',
    backToTop: 'Revenir en haut de page',
  },

  de: {
    locale: 'de-CH',
    htmlLang: 'de',
    langName: 'Deutsch',
    skip: 'Zu den Produkten',
    catalogueOf: 'Katalog AF LIX LOX',
    langLabel: 'Katalogsprache',

    metaTitle: 'PAPER LIX LOX | Professionelles Papier, Hygiene und Wischtücher in der Schweiz',
    metaDescription:
      'Professioneller Katalog PAPER LIX LOX: Mehrzweck-Papierrollen, Papierhandtücher mit V-Falz, Servietten und medizinische Ärzterollen. Preise in CHF exkl. MwSt., kostenlose Lieferung innerhalb von 48 Stunden in der ganzen Schweiz.',
    ogTitle: 'PAPER LIX LOX — professionelles Papier, in 48 Stunden in der Schweiz geliefert',

    heroKicker: 'Papier · Hygiene · Wischtücher',
    heroTitle: 'Professionelles Papier,\nohne Kompromisse.',
    heroLede:
      'Vier Referenzen, die dem Tempo eines Betriebs standhalten: die Rolle, die alles wegsteckt, das Handtuch für stark frequentierte Sanitärbereiche, die Serviette, die den Tisch trägt, und die Rolle, die den Behandlungsraum schützt.',
    heroMetaPrices: 'Preise in CHF exkl. MwSt.',
    heroMetaCountry: 'Schweiz',
    heroMetaB2b: 'Für Fachbetriebe',

    deliveryTitle: 'Kostenlose Lieferung innerhalb von 48 Stunden in der ganzen Schweiz.',
    deliveryNote:
      'Bestellung per Telefon oder E-Mail. Wir bestätigen Ihnen Verfügbarkeit und Liefertermin umgehend.',

    productsNum: '01',
    productsTitle: 'Die Produkte',
    productsIntro:
      'Vier Referenzen, jede vollständig dokumentiert: Zusammensetzung, Format, Verpackung, Mindestbestellmenge und Preis exkl. MwSt. Die vollständigen technischen Datenblätter lassen sich unter jedem Produkt aufklappen.',

    htShort: 'exkl. MwSt.',
    ref: 'Artikelnummer',
    brand: 'Marke',
    range: 'Linie',
    manufacturer: 'Hersteller',
    sourceRef: 'Herstellerreferenz',
    moqLabel: 'Mindestbestellmenge',
    advantages: 'Stärken',
    techTitle: 'Technische Daten',
    packTitle: 'Verpackung und Logistik',
    sectorsTitle: 'Einsatzbereiche',
    certTitle: 'Zertifizierungen und Umwelt',
    notCommunicated: 'Vom Hersteller für diese Referenz nicht angegeben',
    openDetails: 'Details anzeigen',
    closeDetails: 'Details ausblenden',

    specLabels: {
      composition: 'Zusammensetzung',
      plies: 'Anzahl Lagen',
      finish: 'Verarbeitung',
      fold: 'Faltung',
      sheetSize: 'Blattformat',
      sheetsPerRoll: 'Blatt pro Rolle',
      sheetsPerPack: 'Blatt pro Packung',
      napkinsPerPack: 'Servietten pro Packung',
      rollLength: 'Rollenlänge',
      rollWidth: 'Rollenbreite',
      ref: 'Artikelnummer',
      sourceRef: 'Technische Herstellerreferenz',
      line: 'Herstellerlinie',
      madeIn: 'Herstellung',
      packContent: 'Packung',
      packsPerCase: 'Packungen pro Karton',
      sheetsPerCase: 'Blatt pro Karton',
      napkinsPerCase: 'Servietten pro Karton',
      rollsPerCase: 'Rollen pro Karton',
      rollsPerPack: 'Rollen pro Packung',
      perCaseLength: 'Laufmeter pro Karton',
      pallet: 'Palette',
      individualWrap: 'Verpackung',
      minOrder: 'Mindestbestellmenge',
      minOrderValue: 'Mindestbestellwert',
    },

    contactNum: '02',
    contactTitle: 'Kontaktieren Sie uns',
    contactIntro:
      'Für Bestellungen oder Auskünfte steht Ihnen unser Team zur Verfügung. Teilen Sie uns die gewünschten Artikelnummern und Mengen mit: Wir bestätigen Verfügbarkeit und Liefertermin.',
    contactPhone: 'Telefon',
    contactEmail: 'E-Mail',
    contactHoursLabel: 'Konditionen',
    contactHours: 'Preise in CHF exkl. MwSt. · Kostenlose Lieferung innerhalb von 48 Stunden in der Schweiz',

    vatNotice: 'Alle Preise verstehen sich in CHF, exkl. 8,1 % MwSt.',
    footerCatalogue: 'Katalog',
    footerContact: 'Kontakt',
    footerTerms: 'Konditionen',
    footerCompanyLine: 'Professioneller Vertrieb von Papier-, Hygiene- und Wischprodukten in der Schweiz.',
    footerRights: 'Alle Rechte vorbehalten.',
    footerPhotoCredit:
      'Fotografien der Referenzen WALL0491, PERE0012 und WALL085: Realcarta S.r.l., Hersteller.',
    backToTop: 'Zurück nach oben',
  },

  it: {
    locale: 'it-CH',
    htmlLang: 'it',
    langName: 'Italiano',
    skip: 'Vai ai prodotti',
    catalogueOf: 'Catalogo AF LIX LOX',
    langLabel: 'Lingua del catalogo',

    metaTitle: 'PAPER LIX LOX | Carta, igiene e asciugatura professionali in Svizzera',
    metaDescription:
      'Catalogo professionale PAPER LIX LOX: bobine di carta multiuso, asciugamani piegati a V, tovaglioli e lenzuolini medici. Prezzi in CHF IVA esclusa, consegna gratuita entro 48 ore in tutta la Svizzera.',
    ogTitle: 'PAPER LIX LOX — carta professionale, consegnata in 48 ore in Svizzera',

    heroKicker: 'Carta · Igiene · Asciugatura',
    heroTitle: 'La carta professionale,\nsenza compromessi.',
    heroLede:
      'Quattro referenze scelte per reggere il ritmo di un’attività: la bobina che regge ogni lavoro, l’asciugamani per i servizi igienici ad alto traffico, il tovagliolo che tiene la tavola e il lenzuolino che protegge la sala visite.',
    heroMetaPrices: 'Prezzi in CHF IVA esclusa',
    heroMetaCountry: 'Svizzera',
    heroMetaB2b: 'Per professionisti',

    deliveryTitle: 'Consegna gratuita entro 48 ore in tutta la Svizzera.',
    deliveryNote:
      'Ordine per telefono o e-mail. Confermiamo disponibilità e data di consegna in risposta.',

    productsNum: '01',
    productsTitle: 'I prodotti',
    productsIntro:
      'Quattro referenze, ciascuna documentata: composizione, formato, confezionamento, quantità minima e prezzo IVA esclusa. Le schede tecniche complete si aprono sotto ogni prodotto.',

    htShort: 'IVA escl.',
    ref: 'Codice',
    brand: 'Marchio',
    range: 'Linea',
    manufacturer: 'Produttore',
    sourceRef: 'Codice produttore',
    moqLabel: 'Quantità minima',
    advantages: 'Punti di forza',
    techTitle: 'Caratteristiche tecniche',
    packTitle: 'Confezionamento e logistica',
    sectorsTitle: 'Settori di utilizzo',
    certTitle: 'Certificazioni e ambiente',
    notCommunicated: 'Non comunicato dal produttore per questa referenza',
    openDetails: 'Vedi il dettaglio',
    closeDetails: 'Nascondi il dettaglio',

    specLabels: {
      composition: 'Composizione',
      plies: 'Numero di veli',
      finish: 'Lavorazione',
      fold: 'Piegatura',
      sheetSize: 'Formato del foglio',
      sheetsPerRoll: 'Fogli per rotolo',
      sheetsPerPack: 'Fogli per confezione',
      napkinsPerPack: 'Tovaglioli per confezione',
      rollLength: 'Lunghezza del rotolo',
      rollWidth: 'Altezza del rotolo',
      ref: 'Codice commerciale',
      sourceRef: 'Codice tecnico del produttore',
      line: 'Linea del produttore',
      madeIn: 'Produzione',
      packContent: 'Confezione',
      packsPerCase: 'Confezioni per cartone',
      sheetsPerCase: 'Fogli per cartone',
      napkinsPerCase: 'Tovaglioli per cartone',
      rollsPerCase: 'Rotoli per cartone',
      rollsPerPack: 'Rotoli per confezione',
      perCaseLength: 'Metri per cartone',
      pallet: 'Pallet',
      individualWrap: 'Confezionamento',
      minOrder: 'Quantità minima d’ordine',
      minOrderValue: 'Importo minimo',
    },

    contactNum: '02',
    contactTitle: 'Contattaci',
    contactIntro:
      'Per qualsiasi ordine o richiesta di informazioni, il nostro team è a vostra disposizione. Indicateci i codici e le quantità desiderate: confermiamo disponibilità e data di consegna.',
    contactPhone: 'Telefono',
    contactEmail: 'E-mail',
    contactHoursLabel: 'Condizioni',
    contactHours: 'Prezzi in CHF IVA esclusa · Consegna gratuita entro 48 ore in Svizzera',

    vatNotice: 'Tutti i prezzi sono espressi in CHF, IVA dell’8,1 % esclusa.',
    footerCatalogue: 'Catalogo',
    footerContact: 'Contatti',
    footerTerms: 'Condizioni',
    footerCompanyLine: 'Distribuzione professionale di prodotti in carta, igiene e asciugatura in Svizzera.',
    footerRights: 'Tutti i diritti riservati.',
    footerPhotoCredit:
      'Fotografie delle referenze WALL0491, PERE0012 e WALL085: Realcarta S.r.l., produttore.',
    backToTop: 'Torna in cima',
  },
};
