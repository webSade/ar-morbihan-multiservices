/**
 * FICHIER DE CONFIGURATION UNIQUE — AR MOR BIHAN MULTISERVICES
 * -----------------------------------------------------------------------------
 * Modifiez uniquement ce fichier pour mettre à jour vos coordonnées, horaires,
 * prestations, communes desservies, avis Google vérifiés et mentions légales.
 * Consultez le README.md pour la checklist complète des éléments à personnaliser.
 */

export interface ServiceItem {
  id: string;
  slug: string;
  number: string;
  title: string;
  shortTitle: string;
  tagline: string;
  description: string;
  tasks: string[];
  urgencyNote: string;
  taxCreditEligible: boolean;
  taxCreditNote: string;
  taxCreditCategory?: 'jardin' | 'bricolage' | 'menage';
  indicativeRate: string;
  featured?: boolean;
  image?: string;
  imageAlt?: string;
  /** Contenu unique pour la page locale SEO dédiée (#/service/...) */
  seoPage: {
    metaTitle: string;
    metaDescription: string;
    h1: string;
    localIntro: string;
    localContext: string;
    processSteps: { title: string; detail: string }[];
    guaranteeNote: string;
  };
}

export interface GalleryPair {
  id: string;
  title: string;
  commune: string;
  serviceId: string;
  serviceLabel: string;
  dateLabel: string;
  summary: string;
  beforeImage: string;
  beforeAlt: string;
  afterImage: string;
  afterAlt: string;
}

export interface VerifiedReview {
  id: string;
  author: string;
  commune: string;
  serviceId: string;
  serviceLabel: string;
  rating: 1 | 2 | 3 | 4 | 5;
  dateFr: string; // Format jj/mm/aaaa
  comment: string;
  sourceUrl?: string;
}

export interface CommuneEntry {
  name: string;
  postcode: string;
  zone: 'standard' | 'etendue';
  travelMinutes: number;
  note: string;
}

export interface FaqEntry {
  id: string;
  question: string;
  answer: string;
}

export const siteConfig = {
  business: {
    name: 'Ar Mor Bihan Multiservices',
    shortName: 'Ar Mor Bihan',
    ownerName: 'Yannick Le Gall', // [À COMPLÉTER] Nom du gérant
    legalStatus: 'Entreprise Individuelle — Micro-entrepreneur', // [À COMPLÉTER] Micro-entrepreneur / EI / SASU
    siret: '000 000 000 00000', // [À COMPLÉTER] Numéro SIRET à 14 chiffres
    siretPlaceholder: true, // Passez à false dès que votre vrai SIRET est renseigné
    vatMention: 'TVA non applicable, art. 293 B du CGI',
    insurance: 'RC Pro artisan assurée', // [À COMPLÉTER] Ajoutez le nom de votre assureur + n° de police dans legal
    experienceYears: '8 ans d’expérience locale',
    sapRegistration: 'Déclaration Services à la Personne (crédit d’impôt 50 %)', // [À COMPLÉTER] n° SAP
    address: {
      street: '14 Rue du Port (adresse à compléter)', // [À COMPLÉTER]
      postcode: '56000',
      city: 'Vannes',
      department: 'Morbihan',
      region: 'Bretagne',
      country: 'France',
    },
    /**
     * Coordonnées découpées contre le moissonnage automatique (robots spammeurs).
     * Modifiez simplement ces fragments : l’adresse complète et le numéro ne sont
     * assemblés côté navigateur qu’au clic d’un visiteur humain.
     */
    contactProtected: {
      emailUser: 'contact', // [À COMPLÉTER] Partie avant @
      emailDomain: 'armorbihan-multiservices', // [À COMPLÉTER] Nom de domaine sans extension
      emailTld: 'fr', // [À COMPLÉTER] Extension (.fr, .bzh, .com…)
      phoneCountryCode: '33', // Indicatif France
      phoneLocalParts: ['06', '12', '34', '56', '78'] as readonly string[], // [À COMPLÉTER] 5 paires de chiffres
    },
    websiteUrl: 'https://armorbihan-multiservices.fr',
    serviceRadiusKm: 30,
    areaLabel: 'Vannes, Auray & Golfe du Morbihan (rayon 30 km)',
  },

  hours: {
    timezone: 'Europe/Paris',
    openHour: 8, // 08h00
    closeHour: 22, // 22h00
    daysOpen: [0, 1, 2, 3, 4, 5, 6], // 0 = Dimanche, 1 = Lundi ... 6 = Samedi (7j/7)
    displaySummary: '7j/7 · 08h00 – 22h00',
    displayDetail: 'Du lundi au dimanche, de 08h00 à 22h00 (urgences incluses)',
  },

  hero: {
    kicker: 'Artisan multiservices · Golfe du Morbihan (56)',
    headline: 'Votre artisan de proximité autour du Golfe du Morbihan.',
    subheadline:
      'Plomberie d’urgence, petits travaux, entretien de jardin, nettoyage et intendance de résidences secondaires. Un interlocuteur unique, des devis clairs et une intervention soignée de 08h00 à 22h00.',
    primaryCta: 'Appeler maintenant',
    secondaryCta: 'Demander un devis gratuit',
    image: '/src/assets/images/hero_morbihan_cottage_1796455503871.jpg',
    imageAlt:
      'Maison bretonne en pierre avec toit en ardoise et jardin côtier entretenu surplombant le Golfe du Morbihan au matin',
    imageCaption: 'Intervention sur Vannes, Auray, Baden, Arradon, Séné, Sarzeau et Carnac',
  },

  trustStrip: [
    {
      label: 'Statut déclaré',
      value: 'SIRET 000 000 000 00000',
      detail: 'Micro-entreprise · TVA non applicable',
    },
    {
      label: 'Disponibilité',
      value: '08h00 – 22h00 · 7j/7',
      detail: 'Dépannages rapides dans la journée',
    },
    {
      label: 'Transparence',
      value: 'Devis gratuit',
      detail: 'Tarif clair annoncé avant intervention',
    },
    {
      label: 'Garanties',
      value: 'Assurance RC Pro',
      detail: '8 ans d’expérience · Devis gratuit',
    },
  ],

  services: [
    {
      id: 'plomberie',
      slug: 'plomberie-urgence-vannes',
      number: '01',
      title: 'Plomberie d’urgence & dépannage',
      shortTitle: 'Plomberie',
      tagline: 'Intervention rapide sur fuite, débouchage et robinetterie autour de Vannes et Auray.',
      description:
        'Un robinet qui fuit, un évier bouché ou une chasse d’eau qui coule sans arrêt ? Nous intervenons rapidement avec un tarif annoncé avant déplacement, sans mauvaise surprise.',
      tasks: [
        'Recherche et réparation de fuites (joints, flexibles, raccords, siphons)',
        'Débouchage évier, lavabo, douche, baignoire et WC',
        'Remplacement de robinetterie, mitigeurs et mécanismes de chasse d’eau',
        'Raccordement lave-linge, lave-vaisselle et purge de radiateurs',
      ],
      urgencyNote: 'Intervention possible dans la journée (08h00 – 22h00, 7j/7)',
      taxCreditEligible: false,
      taxCreditNote: 'Prestation artisanale · Non éligible crédit d’impôt SAP',
      indicativeRate: 'Devis annoncé par téléphone avant déplacement',
      featured: true,
      image: '/src/assets/images/craft_plumbing_brass_1796455508860.jpg',
      imageAlt: 'Nourrice de plomberie en cuivre et laiton posée proprement sur un mur en pierre bretonne',
      seoPage: {
        metaTitle: 'Plombier dépannage urgence à Vannes & Auray (56) — Ar Mor Bihan Multiservices',
        metaDescription:
          'Dépannage plomberie rapide 7j/7 de 08h00 à 22h00 à Vannes, Auray, Arradon, Séné et Carnac : fuite d’eau, débouchage, chasse d’eau, robinetterie. Devis clair avant intervention.',
        h1: 'Dépannage plomberie & urgences à Vannes, Auray et dans le Morbihan',
        localIntro:
          'Face à une fuite sous évier ou une canalisation bouchée, vous avez besoin d’un artisan joignable directement, capable d’intervenir vite autour du Golfe du Morbihan sans frais cachés.',
        localContext:
          'L’eau calcaire et l’air marin du littoral morbihannais mettent à rude épreuve les joints, groupes de sécurité et robinetteries, particulièrement dans les résidences secondaires restées fermées l’hiver. Nous assurons la remise en eau, la réparation de fuites et le remplacement de petits équipements sanitaires sur tout le secteur Vannes – Auray.',
        processSteps: [
          {
            title: 'Diagnostic par téléphone ou photo',
            detail: 'Envoyez une photo de la fuite ou décrivez la panne : vous connaissez le tarif estimatif avant notre départ.',
          },
          {
            title: 'Mise en sécurité & réparation durable',
            detail: 'Nous venons équipés des joints, flexibles et mécanismes courants pour régler le problème en un seul passage.',
          },
          {
            title: 'Contrôle d’étanchéité & propreté',
            detail: 'Essai sous pression devant vous et remise au propre complète de la zone d’intervention.',
          },
        ],
        guaranteeNote: 'Couvert par notre assurance Responsabilité Civile Professionnelle. Facture détaillée remise dès la fin de l’intervention.',
      },
    },
    {
      id: 'bricolage',
      slug: 'petits-travaux-bricolage-vannes',
      number: '02',
      title: 'Petits travaux & bricolage',
      shortTitle: 'Petits travaux',
      tagline: 'Tous les petits chantiers du quotidien réalisés avec soin et précision.',
      description:
        'Montage de meubles, fixation murale dans le granit ou le placo, petits ajustements de menuiserie : confiez votre liste de travaux en attente à un artisan équipé.',
      tasks: [
        'Montage de meubles en kit, pose d’étagères, tringles à rideaux et cadres',
        'Réfection des joints silicone de salle de bain et de cuisine',
        'Remplacement de poignées, serrures simples, abattants WC et luminaires',
        'Petites retouches peinture, rebouchage d’enduit et réglage de portes',
      ],
      urgencyNote: 'Intervention planifiée sous 48h à 72h',
      taxCreditEligible: true,
      taxCreditNote: 'Éligible crédit d’impôt 50 % (petit bricolage ≤ 2h, plafond 500 €/an)',
      taxCreditCategory: 'bricolage',
      indicativeRate: 'À l’heure ou au forfait · Devis gratuit',
      featured: false,
      seoPage: {
        metaTitle: 'Petits travaux & bricolage à Vannes et Morbihan (56) — Ar Mor Bihan',
        metaDescription:
          'Homme toutes mains à Vannes, Auray et Golfe du Morbihan : montage de meubles, pose d’étagères, joints silicone, petite menuiserie. Devis gratuit.',
        h1: 'Petits travaux & bricolage à domicile autour de Vannes et d’Auray',
        localIntro:
          'Vous cumulez plusieurs petits travaux dans votre maison ou appartement ? Regroupez-les en une seule intervention soignée avec un devis clair avant démarrage.',
        localContext:
          'Dans les maisons anciennes en pierre de pays comme dans les logements récents du Pays de Vannes, chaque support demande la bonne cheville et le bon outillage. Nous apportons le matériel adapté et travaillons proprement, avec protection des sols.',
        processSteps: [
          {
            title: 'Liste de vos besoins',
            detail: 'Transmettez votre liste de tâches (avec photos si besoin) pour estimer la durée exacte.',
          },
          {
            title: 'Intervention soignée & outillée',
            detail: 'Réalisation méthodique de chaque fixation, pose ou réglage avec fournitures de qualité.',
          },
          {
            title: 'Contrôle & facture détaillée',
            detail: 'Vérification des finitions avec vous et remise d’une facture claire sans TVA ajoutée.',
          },
        ],
        guaranteeNote: 'Prestation couverte par notre assurance Responsabilité Civile Professionnelle. Devis gratuit avant toute intervention.',
      },
    },
    {
      id: 'jardin',
      slug: 'entretien-jardin-morbihan',
      number: '03',
      title: 'Entretien de jardin & espaces verts',
      shortTitle: 'Jardin',
      tagline: 'Tonte, taille de haies et débroussaillage adaptés au climat breton.',
      description:
        'Un jardin propre toute l’année, que vous habitiez sur place ou à distance. Nous entretenons vos pelouses, haies et massifs et évacuons vos déchets verts.',
      tasks: [
        'Tonte de pelouse, coupe-bordures et entretien régulier ou ponctuel',
        'Taille de haies (laurier, thuya, griselinia, escalonia) et d’arbustes',
        'Débroussaillage de terrains, désherbage manuel des allées et massifs',
        'Ramassage de feuilles mortes et évacuation en déchèterie végétale',
      ],
      urgencyNote: 'Passage ponctuel ou contrat d’entretien saisonnier',
      taxCreditEligible: true,
      taxCreditNote: 'Éligible crédit d’impôt 50 % (jardinage SAP, plafond 5 000 €/an)',
      taxCreditCategory: 'jardin',
      indicativeRate: 'Devis gratuit sur place ou sur photos',
      featured: true,
      seoPage: {
        metaTitle: 'Entretien de jardin à Vannes, Arradon & Morbihan (56) — Ar Mor Bihan',
        metaDescription:
          'Tonte de pelouse, taille de haies, débroussaillage et évacuation de déchets verts autour de Vannes, Auray et du Golfe du Morbihan. Devis gratuit.',
        h1: 'Entretien de jardin & espaces verts dans le Golfe du Morbihan',
        localIntro:
          'Entre la douceur océanique et les pluies bretonnes, les pelouses et les haies poussent vite de mars à novembre. Nous gardons vos extérieurs nets sans que vous ayez à vous en soucier.',
        localContext:
          'Nous connaissons les végétaux côtiers du Morbihan (hortensias, tamaris, griselinias, lauriers, ajoncs) et respectons les périodes de taille adaptées ainsi que la réglementation locale sur les horaires de tonte.',
        processSteps: [
          {
            title: 'Évaluation de votre terrain',
            detail: 'Visite rapide ou estimation sur photos pour chiffrer précisément surface, linéaires de haies et volume de déchets verts.',
          },
          {
            title: 'Entretien complet & finitions',
            detail: 'Tonte, bordures propres, taille au cordeau et soufflage complet des allées et terrasses.',
          },
          {
            title: 'Évacuation & compte-rendu',
            detail: 'Évacuation des végétaux en filière verte et envoi de photos après passage pour les propriétaires à distance.',
          },
        ],
        guaranteeNote: 'Prestation réalisée avec matériel thermique et électrique entretenu. Photos avant/après envoyées par e-mail pour les propriétaires à distance.',
      },
    },
    {
      id: 'nettoyage',
      slug: 'nettoyage-chantier-morbihan',
      number: '04',
      title: 'Nettoyage, haute pression & fin de chantier',
      shortTitle: 'Nettoyage',
      tagline: 'Remise en état après travaux, démoussage de terrasses en granit et débarras.',
      description:
        'Redonnez de l’éclat à vos terrasses en pierre, murets, allées ou locaux après chantier. Nettoyage en profondeur, respectueux des matériaux bretons.',
      tasks: [
        'Nettoyage haute pression de terrasses granit, dallages, murets et cours',
        'Nettoyage complet de fin de chantier et remise en état avant état des lieux',
        'Lavage de vitres, baies vitrées, vérandas et volets extérieurs',
        'Débarras soigné de cave, garage, grenier ou dépendance',
      ],
      urgencyNote: 'Intervention rapide avant mise en location ou emménagement',
      taxCreditEligible: true,
      taxCreditNote: 'Entretien courant éligible SAP 50 % (fin de chantier hors SAP)',
      taxCreditCategory: 'menage',
      indicativeRate: 'Au m² ou au forfait selon surface et encrassement',
      featured: false,
      seoPage: {
        metaTitle: 'Nettoyage terrasse haute pression & fin de chantier Morbihan (56)',
        metaDescription:
          'Démoussage et lavage haute pression de terrasses en granit, nettoyage après travaux et lavage de vitres autour de Vannes, Séné, Auray et Sarzeau.',
        h1: 'Nettoyage haute pression, fin de chantier & remise en état dans le Morbihan',
        localIntro:
          'L’humidité côtière favorise vite mousses, lichens et traces noires sur les terrasses en granit et les murets. Nous remettons vos surfaces extérieures et intérieures à neuf.',
        localContext:
          'Nous adaptons la pression et les buses à la nature de chaque pierre (granit breton, ardoise, bois composite) pour nettoyer sans abîmer les joints ni la surface.',
        processSteps: [
          {
            title: 'Relevé des surfaces',
            detail: 'Estimation claire en m² à partir de vos mesures ou photos.',
          },
          {
            title: 'Nettoyage adapté au support',
            detail: 'Travail méthodique à pression maîtrisée et produits biodégradables si nécessaire.',
          },
          {
            title: 'Rinçage & contrôle visuel',
            detail: 'Abords rincés, évacuations dégagées et rendu impeccable.',
          },
        ],
        guaranteeNote: 'Note fiscale : l’entretien courant du domicile (vitres, ménage) ouvre droit au crédit d’impôt 50 % ; les nettoyages de fin de chantier ou débarras relèvent du forfait classique.',
      },
    },
    {
      id: 'conciergerie',
      slug: 'conciergerie-golfe-morbihan',
      number: '05',
      title: 'Conciergerie & intendance résidences secondaires',
      shortTitle: 'Conciergerie',
      tagline: 'Un œil fiable sur votre maison du Golfe du Morbihan quand vous n’y êtes pas.',
      description:
        'Propriétaire d’une résidence secondaire autour de Vannes, Baden, Sarzeau ou Carnac ? Nous veillons sur votre bien toute l’année et préparons votre arrivée.',
      tasks: [
        'Visites de contrôle périodiques et vérifications après tempête ou coup de vent',
        'Ouverture et fermeture saisonnière (eau, chauffage, volets, aération)',
        'Accueil d’artisans, réception de livraisons et relevés de compteurs',
        'Préparation de la maison et du jardin avant votre venue (compte-rendu photo)',
      ],
      urgencyNote: 'Compte-rendu illustré par e-mail après chaque passage',
      taxCreditEligible: false,
      taxCreditNote: 'Forfait au passage ou abonnement trimestriel · Hors SAP',
      indicativeRate: 'À la carte ou forfait mensuel sans engagement',
      featured: false,
      seoPage: {
        metaTitle: 'Conciergerie & intendance résidence secondaire Golfe du Morbihan (56)',
        metaDescription:
          'Surveillance de résidence secondaire, visites après tempête, ouverture saisonnière et entretien autour de Vannes, Baden, Arradon, Sarzeau et Carnac.',
        h1: 'Conciergerie & intendance de résidences secondaires dans le Golfe du Morbihan',
        localIntro:
          'Profitez de vos séjours en Bretagne dès la porte franchie. Nous assurons le suivi technique, la vigilance météo et la coordination des petits entretiens toute l’année.',
        localContext:
          'Les tempêtes hivernales, coupures de courant ou petites infiltrations ne préviennent pas. Un passage régulier avec compte-rendu photo vous évite de mauvaises surprises et préserve la valeur de votre maison.',
        processSteps: [
          {
            title: 'Prise de contact & remise des clés',
            detail: 'Inventaire des points à vérifier (compteurs, vannes d’arrêt, toiture visible, jardin, alarme).',
          },
          {
            title: 'Visites programmées ou sur alerte météo',
            detail: 'Contrôle intérieur/extérieur, aération et vérification des équipements.',
          },
          {
            title: 'Compte-rendu photo sous 24h',
            detail: 'Vous recevez un bilan clair avec photos et proposition d’action immédiate si un petit entretien est nécessaire.',
          },
        ],
        guaranteeNote: 'Clés conservées de manière anonyme et sécurisée. Interlocuteur unique, aucune sous-traitance cachée.',
      },
    },
  ] as ServiceItem[],

  taxCredit: {
    rate: 0.5,
    categories: [
      {
        id: 'jardin' as const,
        label: 'Entretien de jardin & espaces verts',
        eligible: true,
        annualCapExpenses: 5000,
        defaultAmount: 360,
        maxSlider: 2500,
        note: 'Plafond spécifique jardinage : 5 000 € de dépenses TTC/an par foyer fiscal (soit 2 500 € de crédit d’impôt max).',
      },
      {
        id: 'bricolage' as const,
        label: 'Petit bricolage (« homme toutes mains » ≤ 2h)',
        eligible: true,
        annualCapExpenses: 500,
        defaultAmount: 160,
        maxSlider: 600,
        note: 'Plafond spécifique petit bricolage : 500 € de dépenses TTC/an par foyer fiscal (interventions ponctuelles de 2h maximum).',
      },
      {
        id: 'menage' as const,
        label: 'Entretien courant du logement / vitres',
        eligible: true,
        annualCapExpenses: 12000,
        defaultAmount: 240,
        maxSlider: 3000,
        note: 'Plafond général Services à la Personne : 12 000 € de dépenses TTC/an par foyer fiscal (majorable selon la situation familiale).',
      },
      {
        id: 'hors_sap' as const,
        label: 'Plomberie d’urgence, chantier ou conciergerie',
        eligible: false,
        annualCapExpenses: 0,
        defaultAmount: 220,
        maxSlider: 1500,
        note: 'Ces prestations artisanales ou d’intendance n’entrent pas dans le cadre légal des Services à la Personne.',
      },
    ],
    legalReminder:
      'Estimation indicative conforme à l’article 199 sexdecies du Code général des impôts. Des plafonds annuels par foyer fiscal s’appliquent (500 €/an pour le petit bricolage, 5 000 €/an pour le jardinage, 12 000 €/an tous services confondus, hors majorations). Le crédit d’impôt est ouvert aux contribuables imposables comme non imposables.',
  },

  gallery: [
    {
      id: 'jardin-arradon',
      title: 'Remise en état complète d’un jardin clos',
      commune: 'Arradon (56610)',
      serviceId: 'jardin',
      serviceLabel: 'Entretien de jardin',
      dateLabel: 'Intervention de printemps',
      summary:
        'Débroussaillage, tonte de reprise, taille au cordeau de la haie de lauriers, désherbage manuel de l’allée en granit et évacuation des déchets verts.',
      beforeImage: '/src/assets/images/before_garden_overgrown_1796455505279.jpg',
      beforeAlt:
        'Avant intervention : jardin envahi par les herbes hautes, haie de lauriers non taillée et allée en pierre couverte de feuilles mortes à Arradon',
      afterImage: '/src/assets/images/after_garden_manicured_1796455504905.jpg',
      afterAlt:
        'Après intervention : pelouse fraîchement tondue, haie de lauriers taillée droit et allée en granit proprement dégagée le long du mur en pierre',
    },
    {
      id: 'terrasse-sene',
      title: 'Nettoyage haute pression d’une terrasse en granit',
      commune: 'Séné (56860)',
      serviceId: 'nettoyage',
      serviceLabel: 'Nettoyage haute pression',
      dateLabel: 'Remise au propre avant saison',
      summary:
        'Élimination en profondeur des mousses, lichens et salissures hivernales sur dalles de granit breton, à pression adaptée pour préserver les joints.',
      beforeImage: '/src/assets/images/before_terrace_mossy_1796455506003.jpg',
      beforeAlt:
        'Avant nettoyage : terrasse en granit gris foncé recouverte de mousse verte et de lichens face à la côte morbihannaise',
      afterImage: '/src/assets/images/after_terrace_clean_1796455506783.jpg',
      afterAlt:
        'Après nettoyage haute pression : dalles de granit breton éclaircies et impeccables, prêtes pour la belle saison',
    },
  ] as GalleryPair[],

  reviews: {
    /**
     * IMPORTANT — AUCUN FAUX AVIS :
     * Remplacez googleProfileUrl et googleReviewUrl par les liens réels de votre
     * fiche Google Business Profile, puis ajoutez dans `items` uniquement de vrais
     * avis clients publiés sur votre fiche (avec leur texte exact et date).
     */
    googleProfileUrl: 'https://www.google.com/maps/search/?api=1&query=Ar+Mor+Bihan+Multiservices+Vannes+Morbihan',
    googleReviewUrl: 'https://www.google.com/maps/search/?api=1&query=Ar+Mor+Bihan+Multiservices+Vannes+Morbihan',
    aggregateRating: null as number | null, // Ex: 4.9 une fois vos vrais avis Google synchronisés
    totalGoogleReviews: 0, // Ex: 24 une fois votre fiche Google renseignée
    items: [] as VerifiedReview[],
  },

  communes: [
    { name: 'Vannes', postcode: '56000', zone: 'standard', travelMinutes: 5, note: 'Zone prioritaire · Déplacement inclus' },
    { name: 'Séné', postcode: '56860', zone: 'standard', travelMinutes: 10, note: 'Zone standard · Déplacement inclus' },
    { name: 'Arradon', postcode: '56610', zone: 'standard', travelMinutes: 10, note: 'Zone standard · Déplacement inclus' },
    { name: 'Saint-Avé', postcode: '56890', zone: 'standard', travelMinutes: 10, note: 'Zone standard · Déplacement inclus' },
    { name: 'Ploeren', postcode: '56880', zone: 'standard', travelMinutes: 12, note: 'Zone standard · Déplacement inclus' },
    { name: 'Theix-Noyalo', postcode: '56450', zone: 'standard', travelMinutes: 12, note: 'Zone standard · Déplacement inclus' },
    { name: 'Plescop', postcode: '56890', zone: 'standard', travelMinutes: 12, note: 'Zone standard · Déplacement inclus' },
    { name: 'Baden', postcode: '56870', zone: 'standard', travelMinutes: 15, note: 'Zone standard · Déplacement inclus' },
    { name: 'Larmor-Baden', postcode: '56870', zone: 'standard', travelMinutes: 18, note: 'Zone standard · Déplacement inclus' },
    { name: 'Auray', postcode: '56400', zone: 'standard', travelMinutes: 18, note: 'Zone standard · Déplacement inclus' },
    { name: 'Pluneret', postcode: '56400', zone: 'standard', travelMinutes: 17, note: 'Zone standard · Déplacement inclus' },
    { name: 'Le Bono', postcode: '56400', zone: 'standard', travelMinutes: 18, note: 'Zone standard · Déplacement inclus' },
    { name: 'Plougoumelen', postcode: '56400', zone: 'standard', travelMinutes: 15, note: 'Zone standard · Déplacement inclus' },
    { name: 'Saint-Nolff', postcode: '56250', zone: 'standard', travelMinutes: 15, note: 'Zone standard · Déplacement inclus' },
    { name: 'Monterblanc', postcode: '56250', zone: 'standard', travelMinutes: 16, note: 'Zone standard · Déplacement inclus' },
    { name: 'Surzur', postcode: '56450', zone: 'standard', travelMinutes: 18, note: 'Zone standard · Déplacement inclus' },
    { name: 'Sarzeau', postcode: '56370', zone: 'standard', travelMinutes: 25, note: 'Presqu’île de Rhuys · Zone standard' },
    { name: 'Saint-Gildas-de-Rhuys', postcode: '56730', zone: 'etendue', travelMinutes: 32, note: 'Zone étendue · Petit forfait kilométrique sur devis' },
    { name: 'Arzon', postcode: '56640', zone: 'etendue', travelMinutes: 35, note: 'Zone étendue · Petit forfait kilométrique sur devis' },
    { name: 'Crac’h', postcode: '56950', zone: 'standard', travelMinutes: 24, note: 'Zone standard · Déplacement inclus' },
    { name: 'Locmariaquer', postcode: '56740', zone: 'etendue', travelMinutes: 30, note: 'Zone étendue · Petit forfait kilométrique sur devis' },
    { name: 'Saint-Philibert', postcode: '56470', zone: 'etendue', travelMinutes: 28, note: 'Zone étendue · Petit forfait kilométrique sur devis' },
    { name: 'La Trinité-sur-Mer', postcode: '56470', zone: 'etendue', travelMinutes: 28, note: 'Zone étendue · Petit forfait kilométrique sur devis' },
    { name: 'Carnac', postcode: '56340', zone: 'etendue', travelMinutes: 30, note: 'Zone étendue · Petit forfait kilométrique sur devis' },
    { name: 'Plouharnel', postcode: '56340', zone: 'etendue', travelMinutes: 32, note: 'Zone étendue · Petit forfait kilométrique sur devis' },
    { name: 'Elven', postcode: '56250', zone: 'standard', travelMinutes: 20, note: 'Zone standard · Déplacement inclus' },
    { name: 'Muzillac', postcode: '56190', zone: 'etendue', travelMinutes: 26, note: 'Zone étendue · Petit forfait kilométrique sur devis' },
    { name: 'Questembert', postcode: '56230', zone: 'etendue', travelMinutes: 28, note: 'Zone étendue · Petit forfait kilométrique sur devis' },
  ] as CommuneEntry[],

  map: {
    // OpenStreetMap centré sur le Golfe du Morbihan (Vannes / Auray) — chargé uniquement après consentement explicite
    osmEmbedUrl:
      'https://www.openstreetmap.org/export/embed.html?bbox=-3.0950%2C47.5050%2C-2.5500%2C47.7400&layer=mapnik&marker=47.6582%2C-2.7608',
    osmOpenUrl: 'https://www.openstreetmap.org/?mlat=47.6582&mlon=-2.7608#map=11/47.6582/-2.7608',
  },

  faqs: [
    {
      id: 'faq-urgence',
      question: 'Intervenez-vous en urgence pour une fuite d’eau le week-end ?',
      answer:
        'Oui. Nous sommes joignables 7 jours sur 7 de 08h00 à 22h00 pour les urgences courantes de plomberie (fuite sur tuyauterie ou raccord, robinet bloqué, chasse d’eau, débouchage). Appelez directement via le bouton d’appel : nous vous indiquons immédiatement notre délai d’arrivée et le tarif estimatif.',
    },
    {
      id: 'faq-devis',
      question: 'Le devis est-il gratuit ? Comment connaître le prix avant intervention ?',
      answer:
        'Oui, tout devis est gratuit et sans engagement. Appelez directement ou envoyez-nous un e-mail avec quelques photos : nous vous répondons rapidement avec un chiffrage précis. Pour les chantiers de jardin ou de remise en état, un passage gratuit sur place est proposé.',
    },
    {
      id: 'faq-tva',
      question: 'Pourquoi n’y a-t-il pas de TVA sur vos factures ?',
      answer:
        'Ar Mor Bihan Multiservices est une entreprise individuelle (micro-entrepreneur) bénéficiant de la franchise en base de TVA (« TVA non applicable, art. 293 B du CGI »). Le tarif indiqué sur votre devis correspond donc au montant total net à régler, sans majoration de 10 % ou 20 %.',
    },
    {
      id: 'faq-paiement',
      question: 'Quels moyens de paiement acceptez-vous ?',
      answer:
        'Nous acceptons les paiements par virement bancaire, chèque et carte bancaire. Une facture détaillée vous est remise dès la fin de l’intervention.',
    },
    {
      id: 'faq-residence-secondaire',
      question: 'Pouvez-vous intervenir dans ma résidence secondaire en mon absence ?',
      answer:
        'Tout à fait. De nombreux propriétaires de résidences secondaires autour d’Arradon, Baden, Sarzeau ou Carnac nous confient un double des clés ou un accès boîte à clés. Nous vous envoyons systématiquement des photos avant/après par e-mail dès la fin de notre passage.',
    },
  ] as FaqEntry[],

  legal: {
    publicationDirector: 'Yannick Le Gall', // [À COMPLÉTER]
    hostingProvider: {
      name: '[Nom de votre hébergeur — ex. OVHcloud / Scaleway / Infomaniak]', // [À COMPLÉTER]
      address: '[Adresse postale de l’hébergeur]', // [À COMPLÉTER]
      phone: '[Téléphone de l’hébergeur]', // [À COMPLÉTER]
      website: '[Site web de l’hébergeur]', // [À COMPLÉTER]
    },
    insuranceProvider: '[Nom de votre assureur RC Pro + numéro de contrat + couverture géographique France]', // [À COMPLÉTER]
    consumerMediator: {
      name: '[Médiateur de la consommation obligatoire — ex. CM2C / Médiation Solution]', // [À COMPLÉTER]
      address: '[Adresse du médiateur]', // [À COMPLÉTER]
      website: '[Site web du médiateur]', // [À COMPLÉTER]
    },
    dataRetentionYears: 3,
    lastUpdatedFr: '04/12/2026',
  },
} as const;
