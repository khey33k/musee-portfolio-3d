/**
 * ============================================================================
 *  PORTFOLIO — DESIGN ET INGÉNIERIE PÉDAGOGIQUE EN CONTEXTE ÉDUCATION ET MÉDIATION
 *  Par Najwa Ghorab — Master 1 DIPEA
 * ============================================================================
 *
 *  Toutes les synthèses, déroulés et regards personnels sont intégrés dans
 *  leur intégralité.
 *
 *  Pour ajouter ultérieurement les photos personnelles du palais Ahmed Bey
 *  et du musée Cirta (Hall Central), déposez-les dans `public/images/` puis
 *  renseignez `imageUrl: './images/palais-ahmed-bey.jpg'` et
 *  `imageUrl: './images/musee-cirta.jpg'` dans `ATRIUM_DATA.exhibits`.
 * ============================================================================
 */

export const COURSE_META = {
  title: 'Design et ingénierie pédagogique',
  subtitle: 'en contexte éducation et médiation',
  courseCode: 'PORTFOLIO · ÉDUCATION & MÉDIATION',
  author: 'Par Najwa Ghorab',
  institution: 'Master 1 DIPEA – Design et Ingénierie Pédagogique pour l’Expérience d’Apprentissage',
  welcomeLead:
    'Ce portfolio rassemble les cinq séances du cours, les activités réalisées, les synthèses intégrales et mon regard personnel. Au lieu de faire défiler un document classique, déambulez librement dans ce musée virtuel pour découvrir progressivement chaque séance.',
  visitNote:
    'Par Najwa Ghorab · Master 1 DIPEA · Cinq salles · Synthèses intégrales · Regards personnels',
};

/**
 * Les 5 photographies personnelles du palais Ahmed Bey à Constantine (Hall central).
 */
export const AHMED_BEY_PHOTOS = [
  {
    id: 'ahmed-bey-photo-3',
    number: '00.A1',
    category: 'Palais Ahmed Bey · Constantine',
    title: 'Cour intérieure, fontaine et plafonds peints',
    subtitle: 'Colonnades en marbre, fresques polychromes et dallage hexagonal',
    url: './images/ahmed-bey/ahmed-bey-3-cour-fontaine.jpg',
    caption:
      'Cour principale du palais Ahmed Bey : fontaine en marbre blanc, arcades ornées de fresques peintes, colonnes sculptées et plafonds à solives polychromes.',
  },
  {
    id: 'ahmed-bey-photo-5',
    number: '00.A2',
    category: 'Palais Ahmed Bey · Constantine',
    title: 'Galerie supérieure et jardin d’orangers',
    subtitle: 'Dallage en damier de marbre, balustrades tournées et patio arboré',
    url: './images/ahmed-bey/ahmed-bey-5-galerie-jardin.jpg',
    caption:
      'Galerie de l’étage bordée de colonnades et de garde-corps en bois polychrome, ouverte sur la fraîcheur du jardin intérieur planté d’orangers.',
  },
  {
    id: 'ahmed-bey-photo-4',
    number: '00.A3',
    category: 'Palais Ahmed Bey · Constantine',
    title: 'Salle d’audience d’Ahmed Bey',
    subtitle: 'Reconstitution de la cour ottomane, faïences et étendard historique',
    url: './images/ahmed-bey/ahmed-bey-4-salle-audience.jpg',
    caption:
      'Scénographie historique évoquant Ahmed Bey, dernier bey de Constantine à l’époque ottomane, entouré de décors en faïence, bois sculpté et costumes d’apparat.',
  },
  {
    id: 'ahmed-bey-photo-2',
    number: '00.A4',
    category: 'Palais Ahmed Bey · Constantine',
    title: 'Scène traditionnelle « Qahwat el-Asr »',
    subtitle: 'Arts et expressions culturels traditionnels constantinois',
    url: './images/ahmed-bey/ahmed-bey-2-qahwat-elasr.jpg',
    caption:
      'Reconstitution du moment convivial du café de l’après-midi (Qahwat el-Asr) mettant à l’honneur les tenues traditionnelles constantinoises brodées et les faïences murales.',
  },
  {
    id: 'ahmed-bey-photo-1',
    number: '00.A5',
    category: 'Palais Ahmed Bey · Constantine',
    title: 'Grand escalier en marbre et fenêtres en ogive',
    subtitle: 'Balustrades en bois sombre, faïences et jeux de lumière',
    url: './images/ahmed-bey/ahmed-bey-1-escalier.jpg',
    caption:
      'Perspective plongeante sur l’escalier en marbre du palais, illuminé par les grandes fenêtres en ogive aux motifs géométriques.',
  },
];

/**
 * Les 5 photographies personnelles du musée Cirta à Constantine (Hall central).
 */
export const CIRTA_PHOTOS = [
  {
    id: 'cirta-photo-3',
    number: '00.C1',
    category: 'Musée Cirta · Constantine',
    title: 'Salle des Beaux-Arts et mosaïque romaine',
    subtitle: 'Dialogue entre archéologie antique au sol et peintures encadrées',
    url: './images/cirta/cirta-3-mosaique-beaux-arts.jpg',
    caption:
      'Grande salle du musée Cirta réunissant au sol une vaste mosaïque romaine géométrique et figurée, entourée de peintures encadrées sous verrière.',
  },
  {
    id: 'cirta-photo-4',
    number: '00.C2',
    category: 'Musée Cirta · Constantine',
    title: 'Collection des Beaux-Arts et détails de mosaïque',
    subtitle: 'Peintures classiques, scènes de Constantine et pavement antique',
    url: './images/cirta/cirta-4-peintures-mosaique.jpg',
    caption:
      'Vue de la section des Beaux-Arts du musée Cirta : toiles encadrées surplombant les motifs figurés de la mosaïque antique.',
  },
  {
    id: 'cirta-photo-5',
    number: '00.C3',
    category: 'Musée Cirta · Constantine',
    title: 'Manuscrit ottoman (1864) et astrolabe',
    subtitle: 'Histoire de Constantine (Salah el Antri) et astrolabe planisphérique en cuivre',
    url: './images/cirta/cirta-5-manuscrit-astrolabe.jpg',
    caption:
      'Vitrine présentant le manuscrit « Histoire de Constantine à l’époque ottomane » de Salah el Antri (décembre 1864 / 1281h) aux côtés d’un astrolabe planisphérique en cuivre de 13,6 cm de diamètre (fin du IXe siècle de l’hégire, don de Mahmoud Bachtarzi).',
  },
  {
    id: 'cirta-photo-1',
    number: '00.C4',
    category: 'Musée Cirta · Constantine',
    title: 'Faïences, stucs sculptés et pont de Constantine',
    subtitle: 'Alcôve en céramique polychrome, lanterne ciselée et toile sur chevalet',
    url: './images/cirta/cirta-1-faiences-pont.jpg',
    caption:
      'Alcôve ornée de faïences polychromes et de plâtres finement sculptés, éclairée par une fenêtre en ogive, avec une toile représentant le pont suspendu de Constantine sur chevalet.',
  },
  {
    id: 'cirta-photo-2',
    number: '00.C5',
    category: 'Musée Cirta · Constantine',
    title: 'Galerie à arcades et exposition de calligraphie',
    subtitle: 'Perspective d’arches blanches, sol en marbre et œuvres sur chevalets',
    url: './images/cirta/cirta-2-arcades-chevalets.jpg',
    caption:
      'Galerie lumineuse rythmée par des arcades en fer à cheval accueillant une exposition d’œuvres picturales et calligraphiques sur chevalets.',
  },
];

/**
 * Les 5 photographies réelles de l'exposition présentée au Préau de l'INSPE (Séances 3 & 4).
 */
export const PREAU_PHOTOS = [
  {
    id: 's03-photo-1',
    number: '03.P1',
    category: 'Photographie · Le Préau',
    title: 'Voiles cyanotypes suspendus',
    subtitle: 'Installation textile bleu indigo devant la baie vitrée du Préau',
    url: './images/preau/preau-1-cyanotypes.jpg',
    caption:
      'Voiles textiles en cyanotype suspendus face à la lumière naturelle du Préau de l’INSPE : silhouettes flottantes et motifs végétaux en transparence.',
  },
  {
    id: 's03-photo-2',
    number: '03.P2',
    category: 'Photographie · Le Préau',
    title: 'Sculpture murale en céramique',
    subtitle: 'Figure modelée au mur avec cœur évidé et émaillé blanc',
    url: './images/preau/preau-2-ceramique-murale.jpg',
    caption:
      'Sculpture murale en céramique présentée au Préau : corps en terre claire légèrement incliné, creusé au centre d’une cavité blanche émaillée.',
  },
  {
    id: 's03-photo-3',
    number: '03.P3',
    category: 'Photographie · Le Préau',
    title: 'Quatre silhouettes sur fil',
    subtitle: 'Série de quatre figures en céramique alignées sur une ligne blanche',
    url: './images/preau/preau-3-silhouettes-fil.jpg',
    caption:
      'Quatre figurines féminines en grès suspendues côte à côte sur un fil blanc tendu au mur, jouant avec les ombres portées par les projecteurs de la galerie.',
  },
  {
    id: 's03-photo-4',
    number: '03.P4',
    category: 'Photographie · Le Préau',
    title: 'Scénographie de l’exposition au Préau',
    subtitle: 'Dialogue entre socle bas, cimaises blanches, dessins et sculptures',
    url: './images/preau/preau-4-scenographie-expo.jpg',
    caption:
      'Vue d’ensemble de la scénographie au Préau de l’INSPE : sculpture blanche sur socle bas au premier plan, cimaises espacées, éclairage sur rails et œuvres graphiques encadrées.',
  },
  {
    id: 's03-photo-5',
    number: '03.P5',
    category: 'Photographie · Le Préau',
    title: 'Visages et frise de chevaux',
    subtitle: 'Estampe encadrée et fresque sérielle de chevaux à l’encre',
    url: './images/preau/preau-5-dessins-chevaux.jpg',
    caption:
      'Accrochage associant un portrait en noir et blanc de visages dédoublés et une grande composition modulaire de quatre rangées de chevaux en mouvement.',
  },
];

export const ATRIUM_DATA = {
  id: 'atrium',
  number: '00',
  shortTitle: 'Hall central',
  title: 'Hall central — À propos de moi',
  subtitle: 'Mon parcours, mon rapport à la médiation et mes découvertes à Constantine',
  accentColor: '#9A7B56',
  centerpiece: {
    id: 'atrium-apropos',
    number: '00.0',
    roomId: 'atrium',
    category: 'Hall central · Présentation',
    title: 'À propos de moi',
    subtitle: 'Najwa Ghorab — Master 1 DIPEA · Mon rapport au patrimoine et à la médiation',
    sculptureType: 'atrium-orb',
    summary:
      'Ce portfolio présente mon parcours dans le cours « Design et ingénierie pédagogique en contexte éducation et médiation » sous la forme d’un musée virtuel en 3D articulé autour de cinq salles thématiques.',
    sections: [
      {
        heading: 'Le hall central – À propos de moi',
        paragraphs: [
          'Je n’ai pas encore énormément d’expérience dans le domaine de la médiation : c’est un domaine que je découvre progressivement grâce aux cours et aux activités réalisées en formation. En revanche, j’ai toujours aimé découvrir l’histoire d’un pays à travers son patrimoine, ses monuments, ses musées et les traces qu’il a laissées. Pour moi, visiter un lieu culturel, c’est une façon concrète de mieux comprendre une ville, son passé et les différentes cultures qui l’ont façonnée.',
          'Ces visites ne signifient pas que je maîtrise déjà la médiation culturelle, mais elles montrent mon intérêt pour la découverte et la transmission du patrimoine. Elles m’ont donné envie de mieux comprendre comment un musée ou un lieu historique peut rendre son histoire accessible à des visiteurs différents, comment il peut capter leur attention et leur donner envie d’apprendre. C’est justement ce que je commence à explorer dans ce cours : passer de la simple découverte d’un lieu à la réflexion sur la manière de le faire découvrir aux autres.',
        ],
      },
      {
        heading: 'Concept du musée virtuel',
        paragraphs: [
          'Je souhaite présenter mon portfolio sous la forme d’un musée virtuel en 3D. L’utilisateur arrive à l’entrée du musée et peut se déplacer dans les différentes salles. Chaque salle représente une séance de cours parmi les cinq séances suivies.',
          'L’idée est de rendre le portfolio vivant et immersif : au lieu de faire défiler un document classique, on visite un musée et on découvre progressivement ce que nous avons fait en cours, ce que j’en ai retenu et mon regard personnel.',
        ],
      },
      {
        heading: 'Organisation des cinq salles',
        bullets: [
          'Salle 1 — Le photo-langage : exprimer son ressenti.',
          'Salle 2 — Les pratiques culturelles en France.',
          'Salle 3 — Dans les coulisses de la galerie d’art au Préau (avec les 5 photographies de l’exposition).',
          'Salle 4 — Imaginer une activité de médiation.',
          'Salle 5 — Concevoir et animer une médiation.',
        ],
      },
    ],
    quote: {
      text: '« Passer de la simple découverte d’un lieu à la réflexion sur la manière de le faire découvrir aux autres. »',
      author: 'Najwa Ghorab — Master 1 DIPEA',
    },
    tags: ['À propos de moi', 'Master 1 DIPEA', 'Médiation culturelle', 'Patrimoine'],
  },

  // Deux espaces patrimoniaux encadrés sur le grand mur Ouest du Hall Central (Page 3)
  exhibits: [
    {
      id: 'atrium-ahmed-bey',
      slot: 'west-north',
      number: '00.1',
      category: 'Mes découvertes à Constantine',
      title: 'Le palais Ahmed Bey',
      subtitle: 'Architecture ottomane, cours, jardins, faïences et fresques (1826–1835)',
      artworkPattern: 'arch',
      imageUrl: './images/ahmed-bey/ahmed-bey-3-cour-fontaine.jpg',
      galleryTitle: 'Photographies du palais Ahmed Bey à Constantine',
      gallery: AHMED_BEY_PHOTOS,
      summary:
        'Un témoignage majeur de l’époque ottomane au cœur du centre historique de Constantine, aujourd’hui Musée national public des arts et expressions culturels traditionnels.',
      sections: [
        {
          heading: 'Le palais Ahmed Bey',
          paragraphs: [
            'J’ai eu l’occasion de visiter le palais Ahmed Bey, situé dans le centre historique de Constantine. Construit entre 1826 et 1835 pour Ahmed Bey, dernier bey de Constantine à l’époque ottomane, ce palais est un témoignage important de cette période. Il est notamment remarquable par ses cours et ses jardins, ses galeries, ses colonnes, ses décors en faïence et ses fresques. Aujourd’hui, il accueille le Musée national public des arts et expressions culturels traditionnels. La visite permet ainsi de découvrir l’histoire de Constantine, mais aussi l’architecture et les expressions artistiques de l’époque ottomane.',
          ],
        },
      ],
      tags: ['Constantine', 'Palais Ahmed Bey', 'Époque ottomane', 'Patrimoine'],
    },
    {
      id: 'atrium-cirta',
      slot: 'west-south',
      number: '00.2',
      category: 'Mes découvertes à Constantine',
      title: 'Le musée Cirta',
      subtitle: 'De la Préhistoire au XIe siècle et collections des beaux-arts',
      artworkPattern: 'layers',
      imageUrl: './images/cirta/cirta-3-mosaique-beaux-arts.jpg',
      galleryTitle: 'Photographies du musée Cirta à Constantine',
      gallery: CIRTA_PHOTOS,
      summary:
        'Un musée retraçant les différentes périodes et civilisations qui ont marqué Constantine et ses alentours, de l’archéologie aux beaux-arts.',
      sections: [
        {
          heading: 'Le musée Cirta',
          paragraphs: [
            'J’ai également visité le musée Cirta de Constantine. Ce musée conserve et présente des collections qui permettent de retracer l’histoire de la région sur une très longue période. Sa section archéologique rassemble notamment des objets allant de la Préhistoire jusqu’au XIe siècle. Le musée possède aussi une section consacrée aux beaux-arts, avec des peintures, des aquarelles et des sculptures. Cette visite permet de découvrir les différentes périodes et civilisations qui ont marqué Constantine et ses alentours.',
          ],
        },
      ],
      tags: ['Constantine', 'Musée Cirta', 'Archéologie', 'Beaux-arts', 'Mosaïque'],
    },
  ],
};

export const ROOMS_DATA = [
  // ==========================================================================
  // SALLE 1 — NORD-OUEST
  // ==========================================================================
  {
    id: 'salle-01',
    wing: 'north-west',
    number: '01',
    shortTitle: 'Photo-langage',
    title: 'Le photo-langage : exprimer son ressenti',
    subtitle: 'Découvrir le ressenti de chacun face à la formation à partir d’images.',
    accentColor: '#B86B4B',
    wallTint: '#F3EBE5',
    centerpiece: {
      id: 's01-center',
      number: '01.0',
      category: 'Séance 1 · Repères',
      title: 'Deux images, un vécu partagé',
      subtitle: 'Fatigue, nouveau départ, construction, partage',
      sculptureType: 'astrolabe',
      summary:
        'Cette première salle explore l’activité de photo-langage : choisir une image pour mettre des mots sur son ressenti face à la formation, puis observer les dynamiques entre l’animateur, le professeur et le groupe d’étudiants.',
      sections: [
        {
          heading: 'Les deux images choisies',
          bullets: [
            'Un enfant allongé au sol qui s’endort — évoquant la fatigue et le besoin de souffler.',
            'Un nouveau-né — évoquant un nouveau départ, une étape de construction et quelque chose qui commence.',
          ],
        },
        {
          heading: 'Les trois pôles observés dans la salle',
          bullets: [
            'Mur gauche (01.1) — Déroulé de la séance.',
            'Mur du fond (01.2) — Synthèse complète de la séance (animateur, professeur, étudiants, liens et conclusion).',
            'Mur droit (01.3) — Mon regard / Mon ressenti.',
          ],
        },
      ],
      tags: ['Fatigue', 'Nouveau départ', 'Construction', 'Partage'],
    },
    exhibits: [
      {
        id: 's01-deroule',
        slot: 'left',
        number: '01.1',
        category: 'Déroulé de la séance',
        title: 'Déroulé de la séance',
        subtitle: 'Consigne, images choisies et observation des trois acteurs',
        artworkPattern: 'split',
        imageUrl: null,
        summary:
          'Choisir parmi plusieurs photographies celles qui représentent le mieux notre ressenti actuel dans la formation, puis partager et échanger en groupe.',
        sections: [
          {
            heading: 'Déroulé de la séance',
            paragraphs: [
              'Pour cette activité de photo-langage, nous avions à disposition plusieurs photographies. La consigne était de choisir celle ou celles qui représentaient le mieux notre ressenti actuel dans la formation. J’ai choisi deux images : celle d’un enfant allongé au sol qui s’endort et celle d’un nouveau-né.',
              'La séance a ensuite donné lieu à des prises de parole et à des échanges autour des images choisies. L’observation peut être organisée autour de trois acteurs : l’animateur, le professeur et les étudiants.',
            ],
          },
        ],
        tags: ['Photo-langage', 'Déroulé', 'Images'],
      },
      {
        id: 's01-synthese',
        slot: 'back',
        number: '01.2',
        category: 'Synthèse complète',
        title: 'Synthèse complète de la séance',
        subtitle: 'L’animateur, le professeur, les étudiants et leurs interactions',
        artworkPattern: 'constellation',
        imageUrl: null,
        summary:
          'Observation intégrale de la dynamique collective lors du photo-langage : comment le dispositif a permis de passer d’une ambiance ludique à une parole plus personnelle.',
        sections: [
          {
            heading: 'Introduction',
            paragraphs: [
              'Pour cette séance, l’activité de photo-langage consistait à choisir une image répondant à la question : comment vous sentez-vous dans la formation ? J’ai observé trois pôles : l’animateur, Quentin, le professeur, et le groupe d’étudiants.',
            ],
          },
          {
            heading: '1. L’animateur (Quentin)',
            paragraphs: [
              'Quentin cherche à dynamiser le groupe. Il commence par des consignes physiques : marcher autour des tables, puis imiter la posture de son image. Il assume aimer l’imprévisible. Mais ces propositions sont inégalement suivies : certains jouent le jeu, d’autres non. Il semble aussi hésiter sur l’organisation de l’activité, ce qui laisse le professeur reprendre la main.',
              'Quand il présente sa propre carte, il parle d’un graffiti, symbole de l’ordre dont il a besoin, et d’un chien pour l’amour et le social. Ensuite, il relance les échanges en posant des questions (à Hasna, à Marion sur sa peur de demander les cours). Il partage aussi une expérience personnelle sur l’absence de réponse de proches, ce qui contribue à dédramatiser.',
            ],
          },
          {
            heading: '2. Le professeur',
            paragraphs: [
              'Le professeur joue un rôle de relais et de régulateur. Il intervient quand l’animateur hésite, en demandant au groupe comment s’exprimer, ce qui aboutit à la proposition de se placer dos à dos. Il montre sa carte en premier, ce qui donne l’exemple et crée un cadre d’écoute.',
              'Il relance le débat par des questions de fond : « est-ce que j’ai l’impression d’être tout à fait moi ? », ou en interrogeant le perfectionnisme de Magali. Il apporte aussi de l’humour, notamment sur la quantité de travail à venir, ce qui détend le groupe, et il met des mots sur un vécu collectif, celui de ne pas recevoir de réponses aux mails, perçu comme du mépris.',
            ],
          },
          {
            heading: '3. Les étudiants',
            paragraphs: [
              'Le groupe passe de l’enthousiasme et des rires à des échanges plus profonds. Les images révèlent plusieurs thèmes récurrents :',
            ],
            bullets: [
              'Le manque de temps et la fatigue (l’horloge d’Inès E., la fatigue et l’absence de vie sociale de Magali, confirmée par Eliot).',
              'La construction et la renaissance (le bébé de Najwa, l’échafaudage de Magali, le bâtiment de Mathilde, la jeune pousse d’Eliot).',
              'L’isolement et le soutien (la plante isolée de Marion).',
              'Le flou, l’incertitude et la pression (Maelys, Lola, Inès K., Alice et le mendiant à propos de la recherche de stage).',
              'Le positif (les fleurs de Coraline, Eliot qui s’épanouit grâce au lien humain).',
            ],
          },
          {
            heading: '4. Les liens entre les trois',
            paragraphs: ['Plusieurs interactions me semblent intéressantes :'],
            bullets: [
              'Une dynamique de soutien mutuel. Quand Marion et Magali expriment leur fragilité, le groupe répond immédiatement par la solidarité. Les questions de Quentin et du professeur ouvrent cet espace, et les étudiants s’en saisissent.',
              'Un effet de miroir. Les ressentis se répondent : Quentin se compare à un bébé après Najwa, Eliot confirme Magali, Najwa interprète l’image d’Inès. Le groupe se reconnaît dans des vécus communs.',
              'Une complémentarité animateur / professeur. Quentin met l’ambiance et le mouvement, le professeur apporte la structure et la profondeur. Quand l’un hésite, l’autre prend le relais.',
              'Le rire comme régulateur. Il revient à plusieurs moments, souvent après des propos lourds (le travail à venir, la recherche de stage), et sert à évacuer la tension.',
              'Un contraste de ressentis. À côté de la fatigue, de l’angoisse et du flou, certains se sentent épanouis. Cette diversité, liée aussi à la différence d’âges et de parcours soulignée par Magali, nourrit le débat final sur le lâcher-prise.',
            ],
          },
          {
            heading: 'Conclusion',
            paragraphs: [
              'En résumé, le photo-langage a permis de passer d’une ambiance ludique à une parole plus personnelle. Le dispositif a fonctionné grâce à la complémentarité de l’animateur et du professeur, et surtout grâce à la bienveillance du groupe, qui a transformé des difficultés individuelles (fatigue, isolement, incertitude) en un vécu partagé.',
            ],
          },
        ],
        tags: ['Synthèse intégrale', 'Dynamique de groupe', 'Médiation par l’image'],
      },
      {
        id: 's01-ressenti',
        slot: 'right',
        number: '01.3',
        category: 'Mon regard / Mon ressenti',
        title: 'Mon regard / Mon ressenti',
        subtitle: 'Ce que cette activité de photo-langage m’a apporté',
        artworkPattern: 'circles',
        imageUrl: null,
        summary:
          'Mettre des mots sur son vécu grâce au détour par l’image, découvrir que les inquiétudes sont partagées et apprécier la bienveillance collective.',
        sections: [
          {
            heading: 'Mon regard / Mon ressenti',
            paragraphs: [
              'J’ai trouvé cette activité intéressante parce qu’elle permettait de parler de son ressenti autrement que par une simple question posée à l’oral. Le choix d’une image donne un point de départ et aide à mettre des mots sur ce que l’on ressent. Les deux images que j’ai choisies peuvent représenter deux aspects de mon vécu : l’enfant qui s’endort peut évoquer la fatigue et le besoin de souffler, tandis que le nouveau-né peut faire penser à un nouveau départ, à une étape de construction et à quelque chose qui commence. J’ai aussi apprécié de découvrir les images choisies par les autres étudiants. Même si chacun avait une représentation différente, plusieurs ressentis se rejoignaient. Cela m’a permis de voir que certaines difficultés ou certaines inquiétudes n’étaient pas vécues seule. J’ai trouvé que l’humour et la bienveillance rendaient les échanges plus faciles et créaient une atmosphère dans laquelle chacun pouvait s’exprimer.',
            ],
          },
        ],
        tags: ['Ressenti personnel', 'Fatigue', 'Nouveau départ', 'Bienveillance'],
      },
    ],
  },

  // ==========================================================================
  // SALLE 2 — NORD-EST
  // ==========================================================================
  {
    id: 'salle-02',
    wing: 'north-east',
    number: '02',
    shortTitle: 'Pratiques culturelles',
    title: 'Les pratiques culturelles en France',
    subtitle: 'Comprendre l’évolution des pratiques culturelles et les effets de la crise sanitaire sur les sorties.',
    accentColor: '#4A6B6E',
    wallTint: '#E6EFEF',
    centerpiece: {
      id: 's02-center',
      number: '02.0',
      category: 'Séance 2 · Déroulé & Repères',
      title: 'Déroulé & 6 profils culturels',
      subtitle: 'Travail de groupe sur 50 ans d’enquêtes et l’après Covid-19',
      sculptureType: 'crystal',
      summary:
        'Travail en groupe à partir de deux articles complémentaires : un demi-siècle d’évolution des pratiques culturelles en France (1973–2018) et l’impact durable de la crise sanitaire sur les sorties culturelles.',
      sections: [
        {
          heading: 'Déroulé de la séance',
          paragraphs: [
            'Nous avons travaillé en groupe à partir de deux articles. L’objectif était d’en réaliser une synthèse et de faire ressortir les principales évolutions des pratiques culturelles. Le premier article portait sur l’évolution des pratiques culturelles en France sur près de cinquante ans. Le second s’intéressait aux sorties culturelles après la crise de la Covid-19.',
          ],
        },
        {
          heading: 'Repères — Les six profils culturels (1973–2018)',
          bullets: [
            'Petit écran : 30 %',
            'Bain audiovisuel : 22 %',
            'Tout-numérique : 15 %',
            'Culture patrimoniale : 15 %',
            'Éclectisme classique : 9 %',
            'Éclectisme augmenté : 9 %',
          ],
        },
        {
          heading: 'Repères — Après la Covid-19',
          bullets: [
            '56 % des Français déclarent au moins une sortie culturelle entre septembre et décembre 2021.',
            '71 % souhaitent participer à au moins une manifestation culturelle au premier semestre 2022.',
          ],
        },
      ],
      tags: ['Déroulé', 'Chiffres clés', '6 profils culturels', 'Covid-19'],
    },
    exhibits: [
      {
        id: 's02-art1',
        slot: 'left',
        number: '02.1',
        category: 'Synthèse intégrale · Article 1',
        title: '50 ans de pratiques culturelles en France',
        subtitle: 'Enquête 1973–2018 : médias, sorties, profils culturels et effets de la crise',
        artworkPattern: 'bars',
        imageUrl: null,
        summary:
          'Synthèse intégrale du premier article (Philippe Lombardo et Loup Wolff) : cinquante ans de mutations des loisirs, des sorties culturelles, des profils de publics et des freins post-crise.',
        sections: [
          {
            heading: '1. Présentation de l’enquête',
            paragraphs: [
              'L’enquête sur les pratiques culturelles, réalisée pour la sixième fois depuis 1973, permet d’observer l’évolution des loisirs et des habitudes culturelles des Français sur près de cinquante ans.',
              'Six grandes tendances ressortent de cette étude :',
            ],
            bullets: [
              'Une place croissante de la culture dans le quotidien : les pratiques culturelles se développent et se diversifient dans l’ensemble de la population.',
              'L’essor du numérique : les jeux vidéo, la musique en ligne et les vidéos sont devenus très présents, notamment chez les jeunes.',
              'Une fréquentation plus importante des lieux culturels : davantage de Français fréquentent les équipements culturels, particulièrement après 40 ans.',
              'Une réduction de certaines inégalités : les écarts entre les territoires et certains milieux sociaux diminuent grâce à la démocratisation de plusieurs pratiques.',
              'Des différences entre générations : les jeunes privilégient les réseaux sociaux et les contenus numériques au détriment des médias traditionnels.',
              'Le recul de certaines pratiques du baby-boom : les générations récentes sont moins attachées à la lecture et à certains lieux culturels traditionnels.',
            ],
          },
          {
            heading: 'Évolution générale',
            paragraphs: [
              'Évolution générale : la musique, le cinéma et les jeux vidéo progressent, tandis que la télévision quotidienne, la radio, la lecture et les pratiques artistiques en amateur connaissent un recul.',
            ],
          },
          {
            heading: '2. L’évolution des pratiques médiatiques et de la lecture',
            paragraphs: [
              'Philippe Lombardo et Loup Wolff mettent en évidence une transformation des habitudes culturelles, principalement liée au numérique et aux différences générationnelles.',
            ],
            bullets: [
              'Les médias : les jeunes générations délaissent progressivement la radio et la télévision au profit des vidéos en ligne et des réseaux sociaux.',
              'La lecture : la lecture de livres et de bandes dessinées diminue, notamment chez les jeunes et les hommes. En 2018, 70 % des femmes lisent au moins un livre par an, contre 52 % des hommes.',
              'Les bibliothèques : malgré le recul de la lecture, leur fréquentation progresse chez les jeunes générations.',
              'Les inégalités culturelles : les pratiques varient toujours selon l’âge, le sexe, le niveau de diplôme, la catégorie sociale et le lieu de résidence.',
            ],
          },
          {
            heading: '3. L’évolution des sorties culturelles',
            paragraphs: [
              'Entre 1973 et 2018, les sorties culturelles se sont développées et concernent désormais une population plus large.',
            ],
            bullets: [
              'Les bibliothèques : elles attirent davantage les jeunes générations, mais leur fréquentation reste liée au niveau de diplôme et au milieu social.',
              'Le cinéma : sa fréquentation s’est développée, notamment chez les personnes plus âgées.',
              'Les spectacles vivants : le théâtre, la danse et les festivals attirent davantage de personnes qu’auparavant, même si certaines pratiques intéressent moins les jeunes.',
              'Les concerts : les concerts de musique classique, de rock et de jazz connaissent une baisse de fréquentation chez les jeunes générations, contrairement à certains spectacles de variété.',
              'Les lieux patrimoniaux : les musées, expositions et monuments sont davantage fréquentés, mais attirent principalement les personnes diplômées et les catégories sociales favorisées.',
            ],
          },
          {
            heading: '4. Les pratiques artistiques en amateur',
            paragraphs: [
              'En 2018, près de quatre Français sur dix pratiquent une activité artistique en amateur (musique, chant, dessin, peinture, photographie, danse, théâtre…). Cependant, ces pratiques diminuent depuis 2008, particulièrement chez les jeunes.',
              'Les femmes sont de plus en plus présentes dans ces activités. Le numérique facilite également la création et le partage de productions personnelles grâce aux réseaux sociaux et aux plateformes en ligne.',
            ],
          },
          {
            heading: 'Les six profils de pratiques culturelles',
            paragraphs: [
              'Les auteurs distinguent six grands profils selon les habitudes culturelles des Français :',
            ],
            bullets: [
              'Petit écran (30 %) : personnes qui privilégient la télévision et pratiquent peu d’autres activités culturelles.',
              'Bain audiovisuel (22 %) : personnes qui consomment régulièrement la télévision, la radio et la musique.',
              'Tout-numérique (15 %) : principalement des jeunes qui privilégient les jeux vidéo, les réseaux sociaux et les vidéos en ligne.',
              'Culture patrimoniale (15 %) : personnes qui associent lecture, cinéma et visites de musées.',
              'Éclectisme classique (9 %) : personnes qui pratiquent de nombreuses activités traditionnelles comme la lecture, le théâtre, les concerts et les visites de musées.',
              'Éclectisme augmenté (9 %) : personnes qui associent les pratiques culturelles traditionnelles aux usages numériques.',
            ],
          },
          {
            heading: 'La transformation de la démocratisation culturelle',
            paragraphs: [
              'Autrefois, la démocratisation culturelle consistait principalement à rendre la culture traditionnelle accessible au plus grand nombre (musées, théâtre, concerts).',
              'Aujourd’hui, les pratiques se sont diversifiées et le numérique facilite l’accès aux contenus culturels. Cependant, cette évolution pose de nouveaux enjeux : l’accès aux contenus numériques ne garantit pas forcément la fréquentation des lieux culturels.',
            ],
          },
          {
            heading: '5. Les conséquences de la crise sanitaire — Des freins persistants',
            paragraphs: [
              'L’étude cherche à comprendre comment la crise sanitaire a modifié les habitudes culturelles et si les Français souhaitent retrouver les lieux culturels.',
              'Malgré la réouverture des établissements, plusieurs obstacles limitent les sorties :',
            ],
            bullets: [
              'La préférence pour les activités de plein air.',
              'La peur d’attraper ou de transmettre le virus.',
              'Le port du masque.',
              'Le développement du télétravail.',
              'La prise d’habitudes liées aux contenus culturels numériques.',
              'La baisse du pouvoir d’achat et le coût des déplacements.',
            ],
          },
          {
            heading: 'Une reprise réelle, mais incomplète',
            paragraphs: [
              'Entre septembre et décembre 2021, 56 % des Français déclarent avoir effectué au moins une sortie culturelle. Le cinéma reste l’activité la plus fréquentée, devant les visites de monuments, les musées et les bibliothèques.',
              'La fréquentation reste toutefois inférieure à celle d’avant la pandémie. Certains Français cherchent néanmoins à rattraper les sorties qu’ils n’ont pas pu effectuer pendant les confinements.',
            ],
          },
          {
            heading: 'Un attachement à la culture qui demeure',
            paragraphs: [
              'Malgré les difficultés, 71 % des Français souhaitent participer à au moins une manifestation culturelle au premier semestre 2022. La majorité pense également que la pandémie n’aura pas d’effet durable sur leur fréquentation des lieux culturels.',
            ],
          },
        ],
        tags: ['Article 1', '1973–2018', 'Lombardo & Wolff', 'Démocratisation'],
      },
      {
        id: 's02-art2',
        slot: 'back',
        number: '02.2',
        category: 'Synthèse intégrale · Article 2',
        title: 'Les sorties culturelles après la Covid-19',
        subtitle: 'Impact sanitaire, dynamiques de long terme et sociologie des publics',
        artworkPattern: 'waves',
        imageUrl: null,
        summary:
          'Synthèse intégrale du second article : analyse croisée des bouleversements post-pandémiques, du tournant numérique et de la fragmentation sociologique des pratiques.',
        sections: [
          {
            heading: 'Mise en perspective',
            paragraphs: [
              'L’analyse croisée des évolutions culturelles en France sur près d’un demi-siècle, mise en perspective avec les bouleversements induits par la crise sanitaire, met en lumière une profonde mutation des modes de vie et des pratiques de loisirs. Si l’enquête décennale sur les pratiques culturelles retrace une trajectoire allant des années 1970 à 2018, la période post-pandémique révèle à la fois la résilience du désir de culture et l’ancrage de nouvelles habitudes, notamment numériques. Entre recomposition générationnelle, démocratisation de l’accès aux contenus et persistance de freins structurels, la culture en France se trouve à la croisée des chemins entre tradition et modernité.',
            ],
          },
          {
            heading: 'I. L’impact de la crise sanitaire sur les pratiques culturelles',
            paragraphs: [
              'Malgré la levée progressive des restrictions et la réouverture des établissements, la crise sanitaire a durablement modifié le rapport des Français aux sorties et aux lieux culturels. À la sortie des vagues pandémiques successives, plusieurs facteurs ont continué de freiner la fréquentation physique. Une part importante de la population a ainsi exprimé une préférence marquée pour les activités de plein air, tandis que la crainte de la contamination, le maintien du port du masque et la baisse du pouvoir d’achat ont pesé lourdement sur les budgets et les envies de loisirs. À ces réticences d’ordre sanitaire et économique s’est ajoutée une transformation structurelle des modes de vie : la généralisation du télétravail a réduit les opportunités de sorties, tandis que de nombreux répondants ont pris l’habitude de consommer des contenus culturels par des voies exclusivement numériques.',
              'Cependant, la reprise s’est avérée réelle, bien que incomplète et hétérogène. Entre septembre et décembre 2021, une majorité de Français a renoué avec au moins une sortie culturelle, le cinéma conservant sa place de leader incontesté devant les monuments historiques, les musées, les expositions et les bibliothèques. Les spectacles vivants et les concerts, bien que attirant un public fidèle, ont connu une reprise plus modérée. Un phénomène de rattrapage s’est également manifesté chez une frange de la population désireuse de compenser les occasions manquées. Parallèlement, le désir de culture demeure intact : les intentions de participation à des manifestations culturelles restent élevées, et la grande majorité des citoyens estime que la pandémie n’affectera pas durablement leur fréquentation des lieux de diffusion.',
            ],
          },
          {
            heading: 'II. Les grandes dynamiques de long terme (1973-2018)',
            paragraphs: [
              'L’analyse de longue période, portée par les différentes vagues d’enquêtes statistiques, permet de qualifier près d’un demi-siècle de transformations culturelles en France. On observe tout d’abord une place croissante de la culture dans le quotidien des citoyens, caractérisée par une diversification des pratiques indépendamment de l’âge ou de l’origine sociale. Le moteur le plus puissant de cette évolution reste incontestablement le tournant numérique. La musique, portée par le streaming et l’omniprésence des smartphones, est devenue la pratique en plus forte progression, favorisée par le renouvellement des générations. À l’inverse, les médias traditionnels comme la télévision et la radio perdent de leur centralité, en particulier auprès des jeunes générations (15-24 ans) qui se tournent massivement vers les vidéos en ligne et les réseaux sociaux.',
              'Ces transformations s’accompagnent de reconfigurations générationnelles notables. Les générations issues du baby-boom se distinguent par un attachement historique très fort à la lecture de livres et à la fréquentation des institutions patrimoniales, telles que les musées et les salles de concert classique. En revanche, les jeunes générations adoptent des pratiques plus éclatées, où les nouveaux médias redéfinissent l’accès à l’information et au divertissement. La lecture, notamment de livres et de bandes dessinées, connaît un recul marqué chez les hommes et les jeunes, accentuant la féminisation et le vieillissement du lectorat global, bien que la fréquentation des bibliothèques continue paradoxalement de progresser chez les plus jeunes.',
            ],
          },
          {
            heading: 'III. La sociologie des publics et la fragmentation des pratiques',
            paragraphs: [
              'L’évolution des pratiques culturelles s’accompagne d’une réduction notable de certains écarts territoriaux et sociaux, favorisée par la massification des offres audiovisuelles et numériques. Les habitants des zones rurales et des petites communes ont ainsi vu nombre de leurs usages se rapprocher de ceux des grandes métropoles. Néanmoins, les inégalités d’accès subsistent et se recomposent. Si le cinéma et les bibliothèques touchent un public de plus en plus large, la fréquentation des musées, des monuments et du spectacle vivant reste fortement corrélée au niveau de diplôme et à l’appartenance aux catégories sociales favorisées.',
              'Pour rendre compte de cette complexité, les chercheurs identifient six grands profils ou univers de pratiques culturelles en France. On distingue ainsi les publics centrés sur le « petit écran », ceux évoluant dans un « bain audiovisuel » diversifié, les adeptes du « tout-numérique » (principalement de jeunes utilisateurs de jeux vidéo et de réseaux sociaux), les amateurs de « culture patrimoniale », ainsi que les tenants d’un « éclectisme classique » ou d’un « éclectisme augmenté » combinant traditions lettrées et usages numériques. Enfin, les pratiques artistiques en amateur, bien que pratiquées par près de quatre Français sur dix, subissent un essoufflement depuis 2008, en dépit d’une présence féminine accrue et d’un appui des plateformes en ligne pour la création et le partage.',
              'En somme, la trajectoire culturelle de la France sur les cinquante dernières années traduit une tension permanente entre démocratisation de l’accès et diversification des goûts. La crise sanitaire a agi comme un révélateur et un accélérateur de tendances déjà à l’œuvre, renforçant l’attrait pour les loisirs numériques tout en confirmant l’attachement des Français aux lieux de sociabilité culturelle. Si le défi des prochaines années réside dans la capacité à surmonter les barrières économiques et les nouveaux risques d’enfermement numérique, l’envie de partage et de découverte demeure un pilier incontournable de la vie sociale du pays.',
            ],
          },
        ],
        tags: ['Article 2', 'Post-Covid', 'Sociologie des publics', 'Tournant numérique'],
      },
      {
        id: 's02-ressenti',
        slot: 'right',
        number: '02.3',
        category: 'Mon regard / Mon ressenti',
        title: 'Mon regard / Mon ressenti',
        subtitle: 'Comprendre les pratiques, les freins et les envies des publics',
        artworkPattern: 'editorial',
        imageUrl: null,
        summary:
          'Faire le lien entre l’analyse sociologique des pratiques culturelles et le rôle concret de la médiation pour accueillir des publics variés.',
        sections: [
          {
            heading: 'Mon regard / Mon ressenti',
            paragraphs: [
              'Cette séance m’a permis de comprendre que les pratiques culturelles ne se résument pas au fait d’aller au musée, au cinéma ou au théâtre. Elles regroupent aussi les habitudes liées à la lecture, à la musique, aux médias, aux jeux vidéo et aux activités artistiques. J’ai trouvé intéressant de voir à quel point le numérique a transformé les habitudes, notamment chez les jeunes. Ce qui m’a surtout marquée, c’est que l’accès à la culture reste inégal : le fait qu’une offre existe ne signifie pas que tout le monde peut ou ose en profiter. Le niveau de diplôme, le milieu social, l’âge, le lieu de résidence ou encore le budget peuvent jouer un rôle. J’ai aussi retenu que la crise sanitaire n’a pas seulement interrompu les sorties : elle a changé certaines habitudes et installé de nouvelles façons de consommer la culture. Cette séance m’a fait faire le lien avec la médiation : pour attirer des publics différents, il faut comprendre leurs pratiques, leurs freins et leurs envies, et ne pas imaginer que tout le monde a le même rapport à la culture.',
            ],
          },
        ],
        tags: ['Ressenti personnel', 'Inégalités d’accès', 'Publics', 'Médiation'],
      },
    ],
  },

  // ==========================================================================
  // SALLE 3 — AILE EST (avec les 5 vraies photos de la galerie d'art au Préau !)
  // ==========================================================================
  {
    id: 'salle-03',
    wing: 'east',
    number: '03',
    shortTitle: 'Galerie du Préau',
    title: 'Dans les coulisses de la galerie d’art au Préau',
    subtitle: 'Rencontrer une curatrice et comprendre le fonctionnement d’une galerie, ses missions et ses publics.',
    accentColor: '#5D7A63',
    wallTint: '#E9EFE9',
    centerpiece: {
      id: 's03-center',
      number: '03.0',
      category: 'Séance 3 · Mini-galerie photo',
      title: 'L’exposition au Préau de l’INSPE',
      subtitle: 'Les 5 photographies de l’exposition visitée lors de la séance',
      sculptureType: 'modular',
      summary:
        'Après notre rencontre avec la curatrice, nous sommes allés découvrir l’exposition présentée au Préau de l’INSPE. Les cinq photographies ci-dessous (également encadrées sur les murs de cette salle en 3D) restituent les œuvres et la scénographie observées.',
      gallery: PREAU_PHOTOS,
      sections: [
        {
          heading: 'Découvrir les œuvres en grand',
          paragraphs: [
            'Cliquez sur n’importe quelle photographie de la galerie ci-dessus — ou directement sur les cadres accrochés aux murs de cette salle — pour l’observer en plein écran. Les trois panneaux de la salle rassemblent le déroulé de la séance, la synthèse intégrale sur les coulisses de la galerie et mon regard personnel.',
          ],
        },
      ],
      tags: ['Préau de l’INSPE', 'Galerie photo', 'Art contemporain', 'Scénographie'],
    },
    exhibits: [
      {
        id: 's03-deroule',
        slot: 'left',
        number: '03.1',
        category: 'Déroulé de la séance',
        title: 'Déroulé de la séance',
        subtitle: 'Rencontre avec la curatrice et visite de l’exposition au Préau',
        artworkPattern: 'grid',
        imageUrl: './images/preau/preau-1-cyanotypes.jpg',
        gallery: PREAU_PHOTOS,
        summary:
          'Découverte des coulisses curatoriales, administratives et scénographiques de la galerie du Préau, suivie de la visite de l’exposition en cours à l’INSPE.',
        sections: [
          {
            heading: 'Déroulé de la séance',
            paragraphs: [
              'Nous avons rencontré une curatrice qui travaille avec une galerie destinée notamment aux étudiants et aux publics scolaires. Elle nous a expliqué comment les expositions sont choisies et préparées, comment les artistes sont sélectionnés et rémunérés, comment les œuvres sont installées et assurées, ainsi que les moyens de communication et de financement.',
              'La galerie accueille des publics très variés, du collège aux personnes âgées en EHPAD. Les expositions sont préparées en amont, avec une réflexion sur les artistes, les œuvres, les publics et le budget. Après la rencontre, nous sommes allés découvrir l’exposition présentée au Préau de l’INSPE.',
            ],
          },
        ],
        tags: ['Curatrice', 'Déroulé', 'Préau de l’INSPE', 'Publics'],
      },
      {
        id: 's03-synthese',
        slot: 'back',
        number: '03.2',
        category: 'Synthèse complète',
        title: 'Les coulisses de la galerie d’art au Préau',
        subtitle: 'Missions, préparation, scénographie, publics, financement et communication',
        artworkPattern: 'bauhaus',
        imageUrl: './images/preau/preau-4-scenographie-expo.jpg',
        gallery: PREAU_PHOTOS,
        summary:
          'Synthèse intégrale de la rencontre avec la curatrice : tout ce qui se construit en amont d’une exposition pour ouvrir l’art contemporain à des publics variés.',
        sections: [
          {
            heading: 'Le rôle et les missions de la galerie',
            paragraphs: [
              'La rencontre avec la curatrice nous a permis de comprendre que la galerie d’art au Préau a avant tout une mission de transmission et d’accès à l’art. Son objectif principal n’est pas de vendre les œuvres, mais de permettre à des publics qui ne fréquentent pas nécessairement les lieux culturels de découvrir des artistes et des œuvres. Cette volonté d’ouvrir l’art à des personnes qui en sont parfois éloignées peut être considérée comme une démarche d’inclusion.',
              'La galerie présente principalement de l’art contemporain et travaille avec des artistes vivants, qu’ils soient émergents ou déjà confirmés. Elle s’inscrit dans une ligne artistique et doit choisir des expositions cohérentes avec son projet. L’idée est de montrer que l’art peut être découvert par tous les publics et que chacun peut développer un regard personnel et critique sur une œuvre.',
            ],
          },
          {
            heading: 'La préparation et le choix des expositions',
            paragraphs: [
              'Le choix des expositions se prépare en amont, parfois dès l’année précédente. Il s’agit de réfléchir à ce que l’on souhaite montrer, à la raison de ce choix et aux publics auxquels l’exposition pourra s’adresser. Une commission participe à la sélection des artistes et des projets. Les portfolios des artistes sont étudiés et plusieurs critères sont pris en compte : la cohérence avec le projet, la diversité des artistes et des œuvres, la pertinence de la proposition et le budget disponible. Pour certaines résidences, le choix peut se faire par un vote.',
              'Les expositions peuvent réunir des artistes professionnels, reconnus ou émergents. Les artistes invités sont rémunérés selon les modalités prévues par l’université. Le service culturel peut également prendre en charge certains déplacements et organiser l’intervention de personnes extérieures. La préparation nécessite donc un travail administratif et financier en plus du travail artistique.',
            ],
          },
          {
            heading: 'La scénographie et la présentation des œuvres',
            paragraphs: [
              'La scénographie ne consiste pas seulement à disposer les œuvres dans une salle. Elle permet de questionner l’espace et de réfléchir à la manière dont le public va circuler, regarder et découvrir l’exposition. Il s’agit de créer une mise en forme cohérente avec les œuvres et avec le projet de médiation.',
              'L’objectif est notamment de ne pas reproduire une organisation qui rappellerait uniquement les séquences de classe. L’espace doit donner envie de découvrir, de revenir et de se sentir valorisé pendant ce moment. La préparation des expositions implique aussi des conventions et une assurance pour chaque œuvre. Le recours à un scénographe extérieur et les contraintes budgétaires peuvent représenter des difficultés, notamment dans un contexte où certaines subventions diminuent.',
            ],
          },
          {
            heading: 'L’adaptation aux publics et la médiation',
            paragraphs: [
              'La galerie cherche à accueillir des publics variés : des classes de collège, des groupes scolaires, des étudiants, mais aussi des personnes âgées en EHPAD et des visiteurs individuels. La médiation doit prendre en compte les personnes qui découvrent les œuvres et leurs différentes sensibilités. Certains thèmes, comme la sexualité ou la violence, demandent une attention particulière : il faut veiller à ne pas heurter inutilement le public tout en respectant le sens artistique et culturel des œuvres.',
              'Une des missions de la galerie est de faire venir des personnes qui n’ont pas toujours accès à l’art. Les visites peuvent être organisées pour des groupes ou réalisées librement. La mairie de Maxéville contribue au financement de cette ouverture au public. La galerie accueille environ 40 à 50 classes par an. Les notes prises pendant la séance mentionnent également une part de visiteurs libres d’environ 20 % et une fréquentation estimée à près de 3 000 personnes ; ces chiffres sont à confirmer si une précision exacte est nécessaire dans le portfolio. Des étudiants peuvent être formés pour conduire des visites et participer à la médiation.',
            ],
          },
          {
            heading: 'Le financement et la communication',
            paragraphs: [
              'Le fonctionnement de la galerie repose sur plusieurs sources de financement. La ville de Maxéville participe notamment au financement des artistes et à certains coûts d’installation et de valorisation. L’université dispose également d’un budget et l’INSPE finance une partie du personnel. Les artistes peuvent prendre en charge leur propre matériel. Le budget disponible intervient donc dans le choix des projets et dans les possibilités de mise en œuvre.',
              'La communication est assurée avec l’appui du service de communication de l’université. Elle peut passer par Instagram, Facebook, le site internet, des invitations envoyées aux partenaires et aux galeries, des mails de diffusion ou encore des articles de presse. Cette communication est essentielle pour faire connaître les expositions et attirer des publics qui ne connaissent pas encore la galerie.',
            ],
          },
          {
            heading: 'Conclusion',
            paragraphs: [
              'Cette rencontre montre que la galerie d’art au Préau est un lieu de création, de transmission et de rencontre avec l’art. Derrière une exposition se trouvent de nombreuses étapes : choix des artistes, réflexion sur les publics, financement, conventions, assurance, scénographie et communication. La médiation occupe une place essentielle, car elle permet de rendre les œuvres accessibles à des publics différents, sans effacer leur dimension artistique.',
            ],
          },
        ],
        tags: ['Synthèse intégrale', 'Inclusion', 'Scénographie', 'Maxéville', 'Médiation'],
      },
      {
        id: 's03-ressenti',
        slot: 'right',
        number: '03.3',
        category: 'Mon regard / Mon ressenti',
        title: 'Mon regard / Mon ressenti',
        subtitle: 'Ce que cette rencontre avec la curatrice a transformé dans ma vision',
        artworkPattern: 'editorial',
        imageUrl: './images/preau/preau-5-dessins-chevaux.jpg',
        gallery: PREAU_PHOTOS,
        summary:
          'Découvrir l’envers du décor d’une exposition et comprendre que la médiation consiste à aider chaque public à construire son propre regard.',
        sections: [
          {
            heading: 'Mon regard / Mon ressenti',
            paragraphs: [
              'J’ai trouvé cette rencontre particulièrement enrichissante parce qu’elle m’a permis de découvrir tout ce qui se passe avant même qu’une exposition ouvre ses portes. Je pensais surtout à la présentation des œuvres et à la visite du public, mais j’ai compris qu’il y avait tout un travail de préparation : choisir les artistes, réfléchir au sens de l’exposition, prévoir le budget, organiser l’espace, assurer les œuvres et communiquer. J’ai aussi été intéressée par la diversité des publics accueillis, notamment les scolaires et les personnes âgées. Cela m’a fait comprendre que la médiation ne consiste pas simplement à expliquer une œuvre de la même manière à tout le monde. Il faut réfléchir à la façon dont les personnes vont la découvrir, à leur sensibilité et à leurs références. J’ai particulièrement retenu l’idée que l’objectif de la galerie n’est pas de vendre les œuvres, mais de permettre à des personnes qui n’ont pas toujours accès à l’art de le rencontrer et de construire leur propre regard. Cela rejoint mon intérêt pour la découverte du patrimoine et pour la transmission de la culture.',
            ],
          },
        ],
        tags: ['Ressenti personnel', 'Préparation', 'Publics variés', 'Transmission'],
      },
    ],
    // Les 5 photographies réelles accrochées physiquement en 3D sur les cimaises de la Salle 3 !
    wallPhotos: PREAU_PHOTOS,
  },

  // ==========================================================================
  // SALLE 4 — SUD-EST
  // ==========================================================================
  {
    id: 'salle-04',
    wing: 'south-east',
    number: '04',
    shortTitle: 'Activité de médiation',
    title: 'Imaginer une activité de médiation',
    subtitle: 'Concevoir une activité à partir des œuvres exposées au Préau de l’INSPE.',
    accentColor: '#B68D40',
    wallTint: '#F4EFE4',
    centerpiece: {
      id: 's04-center',
      number: '04.0',
      category: 'Séance 4 · Parcours ludique',
      title: 'Le défi « Retrouver les œuvres »',
      subtitle: 'Observer les détails et partir des titres comme indices dans l’exposition',
      sculptureType: 'torus',
      summary:
        'L’activité proposée par Inès K. et Amel transformait la visite au Préau en enquête active : à partir de trois titres donnés en indices, il fallait parcourir la salle et observer attentivement les œuvres pour les identifier.',
      gallery: PREAU_PHOTOS,
      sections: [
        {
          heading: 'Observer l’exposition comme un jeu de piste',
          paragraphs: [
            'Retrouvez ci-dessus les photographies de l’exposition du Préau sur lesquelles portaient les activités de médiation conçues pendant la séance. Cliquez sur une photographie pour observer de près les matières, les silhouettes et les compositions, comme lors du jeu d’observation en salle.',
          ],
        },
        {
          heading: 'Les trois volets de la salle',
          bullets: [
            'Mur gauche (04.1) — Déroulé de la séance.',
            'Mur du fond (04.2) — Synthèse complète : rendre le visiteur acteur de sa visite.',
            'Mur droit (04.3) — Mon regard / Mon ressenti.',
          ],
        },
      ],
      tags: ['Médiation active', 'Jeu d’observation', 'Titres-indices', 'Le Préau'],
    },
    exhibits: [
      {
        id: 's04-deroule',
        slot: 'left',
        number: '04.1',
        category: 'Déroulé de la séance',
        title: 'Déroulé de la séance',
        subtitle: 'Retour au Préau de l’INSPE et participation aux activités des camarades',
        artworkPattern: 'steps',
        imageUrl: './images/preau/preau-2-ceramique-murale.jpg',
        gallery: PREAU_PHOTOS,
        summary:
          'Nouvelle séance dans l’exposition du Préau consacrée à la conception en binôme et au test concret d’activités de médiation.',
        sections: [
          {
            heading: 'Déroulé de la séance',
            paragraphs: [
              'Pour cette quatrième séance, nous nous sommes de nouveau rendus au Préau de l’INSPE. Cette fois, l’activité consistait à imaginer une médiation à partir des œuvres exposées. Par groupes de deux, nous devions concevoir une activité puis la présenter aux autres. Je n’ai malheureusement pas réalisé l’activité de mon groupe, car j’étais arrivée en retard, mais j’ai eu l’occasion de participer aux activités proposées par mes camarades.',
              'L’activité que j’ai préférée était celle proposée par Inès K. et Amel : elles nous ont donné les titres de trois œuvres présentes dans le Préau et nous devions les retrouver dans l’exposition.',
            ],
          },
        ],
        tags: ['Déroulé', 'Binômes', 'Inès K. & Amel', 'Le Préau'],
      },
      {
        id: 's04-synthese',
        slot: 'back',
        number: '04.2',
        category: 'Synthèse complète',
        title: 'Synthèse complète de la séance',
        subtitle: 'Transformer la visite en expérience active, ludique et porteuse d’apprentissage',
        artworkPattern: 'diagram',
        imageUrl: './images/preau/preau-3-silhouettes-fil.jpg',
        gallery: PREAU_PHOTOS,
        summary:
          'Synthèse intégrale de la séance 4 : comment une consigne claire et un petit défi d’observation rendent le public pleinement acteur de sa rencontre avec les œuvres.',
        sections: [
          {
            heading: 'Synthèse complète de la séance',
            paragraphs: [
              'Cette séance nous a permis de comprendre qu’une médiation peut prendre différentes formes et qu’elle ne se limite pas à une présentation orale des œuvres. À partir d’une exposition, il est possible de proposer des activités qui invitent le public à observer, à chercher, à se déplacer, à échanger et à participer. La médiation peut ainsi transformer la visite en une expérience plus active, dans laquelle les visiteurs ne sont pas uniquement en position d’écoute.',
              'L’activité proposée par Inès K. et Amel en est un exemple : les participantes et participants devaient retrouver dans l’exposition trois œuvres à partir de leurs titres. La consigne donnait un objectif précis à la visite et amenait le groupe à regarder les œuvres avec davantage d’attention. Le titre devenait un indice pour guider la recherche et encourager l’observation. Le déplacement dans l’espace faisait partie de l’activité : il ne s’agissait pas simplement de recevoir une information, mais de construire progressivement la découverte.',
              'Cette expérience montre qu’une activité de médiation peut être à la fois accessible, ludique et porteuse d’apprentissage. Elle permet de créer un premier contact avec les œuvres, de susciter la curiosité et de favoriser les échanges entre les participants. Elle rappelle également l’importance de la consigne : celle-ci doit être suffisamment claire pour orienter le public, tout en laissant une place à l’observation et à l’interprétation personnelle.',
              'La séance met donc en évidence l’intérêt de rendre le public acteur de sa visite. En proposant une recherche ou un petit défi, le médiateur peut aider les visiteurs à entrer dans l’exposition, à prendre le temps de regarder et à développer un rapport plus personnel aux œuvres. La médiation ne consiste pas uniquement à transmettre des connaissances : elle peut aussi créer les conditions d’une rencontre et donner envie d’aller plus loin.',
            ],
          },
        ],
        tags: ['Synthèse intégrale', 'Public acteur', 'Consigne', 'Observation'],
      },
      {
        id: 's04-ressenti',
        slot: 'right',
        number: '04.3',
        category: 'Mon regard / Mon ressenti',
        title: 'Mon regard / Mon ressenti',
        subtitle: 'Une médiation simple, active et ludique pour donner envie de regarder',
        artworkPattern: 'circles',
        imageUrl: null,
        summary:
          'Retour personnel sur le plaisir d’une visite transformée en petite recherche collective et sur l’efficacité d’une médiation simple.',
        sections: [
          {
            heading: 'Mon regard / Mon ressenti',
            paragraphs: [
              'J’ai particulièrement apprécié l’activité proposée par Inès K. et Amel parce qu’elle transformait la visite en une petite recherche. Au lieu de simplement regarder les œuvres les unes après les autres, nous avions un objectif : retrouver celles qui correspondaient aux titres donnés. Cela nous poussait à observer plus attentivement les détails, à nous déplacer dans l’espace et à confronter nos idées. J’ai trouvé le principe simple, mais efficace, car il rendait la découverte plus active et plus ludique. Même si je n’ai pas pu présenter l’activité que mon groupe avait imaginée, le fait de participer à celles des autres m’a permis de découvrir différentes façons d’aborder une exposition. Cette séance m’a montré qu’une médiation n’a pas forcément besoin d’être compliquée pour donner envie au public de s’intéresser aux œuvres.',
            ],
          },
        ],
        tags: ['Ressenti personnel', 'Simplicité', 'Curiosité', 'Découverte active'],
      },
    ],
  },

  // ==========================================================================
  // SALLE 5 — SUD-OUEST
  // ==========================================================================
  {
    id: 'salle-05',
    wing: 'south-west',
    number: '05',
    shortTitle: 'Concevoir & animer',
    title: 'Concevoir et animer une médiation',
    subtitle: 'Imaginer une médiation de 20 minutes à destination d’étudiants de l’INSPE.',
    accentColor: '#7C5C6F',
    wallTint: '#EFE9ED',
    centerpiece: {
      id: 's05-center',
      number: '05.0',
      category: 'Séance 5 · Les 3 piliers EAC',
      title: 'Les trois piliers de l’EAC',
      subtitle: 'Rencontrer l’œuvre · Pratiquer · Acquérir des connaissances',
      sculptureType: 'balance',
      summary:
        'Concevoir une médiation de 20 minutes pour des étudiants de l’INSPE en articulant de façon équilibrée les trois piliers de l’éducation artistique et culturelle.',
      sections: [
        {
          heading: 'Consigne et cadre',
          paragraphs: [
            'La consigne était de réaliser une médiation à destination des étudiants de l’INSPE, sur une durée prévue de 20 minutes. La médiation devait s’appuyer sur les trois piliers de l’éducation artistique et culturelle : la rencontre avec l’œuvre, l’acquisition de connaissances et la pratique.',
          ],
        },
        {
          heading: '1. La rencontre avec l’œuvre',
          paragraphs: [
            'La rencontre avec l’œuvre consiste à permettre au public de découvrir des œuvres ou des acteurs de la culture en présence. La rencontre directe ne produit pas la même expérience qu’une découverte sur Internet : le fait de se trouver physiquement face à une œuvre peut provoquer un sentiment et une expérience différents.',
          ],
        },
        {
          heading: '2. Les connaissances',
          paragraphs: [
            'Les connaissances correspondent aux informations et aux éléments de compréhension apportés au public. Il s’agit de lui permettre d’apprendre quelque chose sur les œuvres, leur contexte, ce qu’elles représentent ou les intentions qui peuvent éclairer leur découverte.',
          ],
        },
        {
          heading: '3. La pratique',
          paragraphs: [
            'La pratique consiste à faire faire quelque chose au public : participer, expérimenter, créer ou mettre en pratique. Les participants ne restent donc pas uniquement dans une posture d’écoute ou d’observation ; ils prennent part à une activité.',
          ],
        },
      ],
      tags: ['EAC', 'Rencontre', 'Connaissances', 'Pratique'],
    },
    exhibits: [
      {
        id: 's05-deroule',
        slot: 'left',
        number: '05.1',
        category: 'Déroulé & Proposition imaginée',
        title: 'Proposition de médiation en 3 étapes',
        subtitle: 'Un scénario de 20 minutes à destination des étudiants de l’INSPE',
        artworkPattern: 'steps',
        imageUrl: null,
        summary:
          'Conception d’un parcours en trois temps qui s’enchaînent : découverte directe, écriture créative en petits groupes puis mise en commun enrichie de repères.',
        sections: [
          {
            heading: 'Consigne et cadre',
            paragraphs: [
              'La consigne était de réaliser une médiation à destination des étudiants de l’INSPE, sur une durée prévue de 20 minutes. La médiation devait s’appuyer sur les trois piliers de l’éducation artistique et culturelle : la rencontre avec l’œuvre, l’acquisition de connaissances et la pratique.',
            ],
          },
          {
            heading: 'Étape 1 – Rencontre avec l’œuvre',
            paragraphs: [
              'Commencer par expliquer les consignes, puis inviter les étudiants à faire le tour de l’exposition. Les mettre directement face aux œuvres et présenter les titres, en donnant quelques pistes pour orienter leur observation.',
            ],
          },
          {
            heading: 'Étape 2 – Pratique',
            paragraphs: [
              'Par groupes de deux ou trois, les étudiants choisissent une œuvre de leur choix. Ils disposent de cinq minutes pour écrire une petite histoire que cette œuvre leur évoque. L’objectif est de partir de leur propre regard et de leur imagination pour créer un récit à partir de ce qu’ils observent.',
            ],
          },
          {
            heading: 'Étape 3 – Connaissances et mise en commun',
            paragraphs: [
              'Chaque groupe raconte ensuite sa petite histoire. Les autres participants doivent essayer de deviner quelle œuvre a été choisie. Une fois l’œuvre retrouvée, des explications sont apportées pour donner des connaissances et enrichir la découverte.',
              'Pour cadrer davantage cette étape, le médiateur peut donner des pistes et apporter des éléments de contexte : pourquoi l’œuvre est présente dans l’exposition, ce qu’elle représente, pourquoi certains éléments sont représentés et quelle place occupe l’élément narratif dans l’œuvre.',
            ],
          },
        ],
        tags: ['20 minutes', 'Écriture créative', 'Mise en commun', 'INSPE'],
      },
      {
        id: 's05-synthese',
        slot: 'back',
        number: '05.2',
        category: 'Synthèse complète',
        title: 'Synthèse complète de la séance',
        subtitle: 'Articuler rencontre, pratique et connaissances dans un même parcours',
        artworkPattern: 'layers',
        imageUrl: null,
        summary:
          'Synthèse intégrale de la séance 5 : comment bâtir une médiation réussie qui crée les conditions d’une rencontre, d’une participation et d’un apprentissage.',
        sections: [
          {
            heading: 'Synthèse complète de la séance',
            paragraphs: [
              'Une médiation en éducation artistique et culturelle peut articuler trois dimensions complémentaires : rencontrer une œuvre, acquérir des connaissances à son sujet et pratiquer une activité. Ces trois piliers ne fonctionnent pas nécessairement de manière isolée : ils peuvent être organisés dans un même parcours afin de proposer au public une expérience complète.',
              'La rencontre avec l’œuvre constitue un premier temps essentiel. Elle permet au public d’être directement confronté à une œuvre ou à un acteur culturel. Cette expérience en présence est différente d’une simple consultation sur Internet, car elle engage le regard, la perception de l’espace et le rapport concret à l’objet artistique.',
              'L’apport de connaissances permet ensuite de donner des repères et d’enrichir la compréhension. Le médiateur peut présenter des informations sur le contexte de création, le sujet représenté, les choix de l’artiste ou la place de l’œuvre dans l’exposition. Ces éléments ne servent pas à imposer une seule interprétation, mais à aider les visiteurs à approfondir leur regard.',
              'La pratique permet enfin de rendre le public actif. En proposant une création, une expérimentation ou une activité, le médiateur invite les participants à faire quelque chose à partir de leur rencontre avec l’œuvre. Cette participation peut favoriser l’engagement, la curiosité et l’appropriation personnelle.',
              'La proposition imaginée pendant la séance illustre cette articulation. Les étudiants commencent par découvrir les œuvres et leurs titres, avec quelques pistes d’observation. Ils choisissent ensuite une œuvre en petits groupes et écrivent une courte histoire inspirée par celle-ci. Lors de la mise en commun, chaque groupe raconte son histoire et les autres essaient de retrouver l’œuvre choisie. Le médiateur apporte alors des explications sur l’œuvre, sa présence dans l’exposition et les éléments qui peuvent aider à la comprendre.',
              'Cette démarche permet de partir de l’expérience et de l’imagination des participants avant d’apporter des connaissances complémentaires. Elle favorise les échanges et montre qu’une œuvre peut susciter plusieurs perceptions ou récits. Le rôle du médiateur consiste à guider cette découverte, à proposer des repères et à maintenir un équilibre entre la liberté d’interprétation et l’apport de connaissances.',
              'L’objectif est donc de rendre le public actif et de lui permettre de construire un rapport personnel à l’œuvre. Une médiation réussie ne se limite pas à transmettre des informations : elle crée les conditions d’une rencontre, d’une participation et d’un apprentissage.',
            ],
          },
        ],
        tags: ['Synthèse intégrale', 'Trois piliers EAC', 'Équilibre', 'Appropriation'],
      },
      {
        id: 's05-ressenti',
        slot: 'right',
        number: '05.3',
        category: 'Mon regard / Mon ressenti',
        title: 'Mon regard / Mon ressenti',
        subtitle: 'Trouver l’équilibre entre liberté d’imagination et apport de repères',
        artworkPattern: 'arch',
        imageUrl: null,
        summary:
          'Réflexion personnelle sur la complémentarité des trois piliers et sur l’accessibilité d’une médiation qui ne demande aucun prérequis en histoire de l’art.',
        sections: [
          {
            heading: 'Mon regard / Mon ressenti',
            paragraphs: [
              'Cette séance m’a permis de mieux comprendre comment les trois piliers de l’éducation artistique et culturelle peuvent se compléter dans une même activité. J’ai trouvé intéressant de partir d’une rencontre directe avec les œuvres, puis de laisser une place à l’imagination des participants grâce à l’écriture d’une histoire. Cette proposition me plaît parce qu’elle ne demande pas aux étudiants de connaître déjà l’histoire de l’art pour participer : chacun peut commencer par ce qu’il voit et par ce que l’œuvre lui évoque. Le moment de mise en commun permet ensuite de confronter les interprétations et d’apporter des connaissances. J’ai aussi compris qu’il faut trouver un équilibre : laisser suffisamment de liberté pour que les participants s’expriment, tout en apportant des repères pour ne pas rester uniquement dans l’interprétation personnelle. Cette séance m’a donc fait réfléchir à la manière de construire une activité qui soit à la fois accessible, participative et enrichissante. La proposition présentée dans mes notes correspond à une conception de médiation ; je ne présente pas ici de bilan d’animation ni de réaction réelle du public.',
            ],
          },
        ],
        tags: ['Ressenti personnel', 'Accessibilité', 'Imagination', 'Conception'],
      },
    ],
  },
];

/**
 * Helper : renvoie l'ensemble de toutes les fiches cliquables du musée
 * (Hall central + 2 panneaux Constantine + 5 salles × 4 fiches + 5 photographies exposées en Salle 3).
 */
export function getAllExhibits() {
  const list = [
    {
      ...ATRIUM_DATA.centerpiece,
      roomId: 'atrium',
      roomNumber: ATRIUM_DATA.number,
      roomTitle: ATRIUM_DATA.title,
      accentColor: ATRIUM_DATA.accentColor,
      kind: 'centerpiece',
    },
    ...ATRIUM_DATA.exhibits.map((ex) => ({
      ...ex,
      roomId: 'atrium',
      roomNumber: ATRIUM_DATA.number,
      roomTitle: ATRIUM_DATA.title,
      accentColor: ATRIUM_DATA.accentColor,
      kind: 'wall',
    })),
  ];

  for (const room of ROOMS_DATA) {
    list.push({
      ...room.centerpiece,
      roomId: room.id,
      roomNumber: room.number,
      roomTitle: room.title,
      accentColor: room.accentColor,
      kind: 'centerpiece',
    });
    for (const ex of room.exhibits) {
      list.push({
        ...ex,
        roomId: room.id,
        roomNumber: room.number,
        roomTitle: room.title,
        accentColor: room.accentColor,
        kind: 'wall',
      });
    }
    if (Array.isArray(room.wallPhotos)) {
      for (const ph of room.wallPhotos) {
        list.push({
          id: ph.id,
          number: ph.number,
          category: ph.category,
          title: ph.title,
          subtitle: ph.subtitle,
          imageUrl: ph.url,
          summary: ph.caption,
          gallery: room.wallPhotos,
          sections: [
            {
              heading: 'Photographie de l’exposition au Préau de l’INSPE',
              paragraphs: [
                ph.caption,
                'Cette œuvre fait partie de l’exposition contemporaine visitée lors de la séance 3 (« Dans les coulisses de la galerie d’art au Préau ») et mobilisée lors de la séance 4 (« Imaginer une activité de médiation »). Cliquez sur l’image ci-dessus pour l’afficher en plein écran.',
              ],
            },
          ],
          tags: ['Le Préau', 'Exposition', 'Séance 3', 'Photographie'],
          roomId: room.id,
          roomNumber: room.number,
          roomTitle: room.title,
          accentColor: room.accentColor,
          kind: 'photo',
        });
      }
    }
  }
  return list;
}
