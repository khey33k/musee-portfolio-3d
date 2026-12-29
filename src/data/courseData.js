/**
 * ============================================================================
 *  PORTFOLIO — DESIGN ET INGÉNIERIE PÉDAGOGIQUE EN CONTEXTE ÉDUCATION ET MÉDIATION
 *  SI 2.7 – MEEF DIPEA, S7 (bloc de compétences BC2) · Évaluation individuelle
 *  Référents : Laurence Verdeau et Marc Dal Corso · Rendu le 11 janvier 2027
 *  Étudiante : Najwa Ghorab
 * ============================================================================
 *
 *  Structure :
 *   - Hall central (00) : À propos de moi, fil conducteur, Palais Ahmed Bey (5 photos) & Musée Cirta (5 photos)
 *   - 5 Salles de séances (01 à 05) : 5 rubriques clairement identifiables dans chaque salle :
 *       1. Déroulé de la séance
 *       2. Mon regard / Mon ressenti
 *       3. Ce que je retiens (Synthèse)
 *       4. Lien avec l'ingénierie pédagogique
 *       5. Mon auto-évaluation
 *   - Salle finale (06) : Mes projets et médiations à venir & Bilan du semestre
 * ============================================================================
 */

export const COURSE_META = {
  title: 'Design et ingénierie pédagogique',
  subtitle: 'en contexte éducation et médiation',
  courseCode: 'SI 2.7 · MEEF DIPEA · S7 (BC2)',
  author: 'Najwa Ghorab',
  institution: 'MEEF DIPEA – SI 2.7 · Évaluation individuelle · Référents : Laurence Verdeau & Marc Dal Corso',
  dueDate: 'Rendu le 11 janvier 2027',
  filConducteur:
    'De visiteuse à conceptrice : passer de la simple découverte d’un lieu à la réflexion sur la manière de le faire découvrir aux autres. Le musée 3D suit cette progression : mon point de départ (hall), cinq séances (salles), puis mes pistes de projets (salle finale).',
  pourquoiFormat:
    'Le format étant libre, je choisis un musée virtuel : il fait de mon portfolio un objet de médiation, avec un parcours, une scénographie et un public visiteur. La forme prolonge ainsi le sujet du cours.',
  welcomeLead:
    'De visiteuse à conceptrice : passer de la simple découverte d’un lieu à la réflexion sur la manière de le faire découvrir aux autres. Parcourez ce musée virtuel en 3D : mon point de départ dans le hall, les cinq séances du semestre, puis mes pistes de projets dans la salle finale.',
  visitNote:
    'Najwa Ghorab · MEEF DIPEA – SI 2.7 (S7 · BC2) · Référents : Laurence Verdeau & Marc Dal Corso · Rendu le 11 janvier 2027',
};

/**
 * Les 5 photographies personnelles du palais Ahmed Bey à Constantine (Hall central & Salle finale).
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
  subtitle: 'De visiteuse à conceptrice · Mon point de départ et mes découvertes à Constantine',
  accentColor: '#9A7B56',
  centerpiece: {
    id: 'atrium-apropos',
    number: '00.0',
    roomId: 'atrium',
    category: 'Hall central · À propos de moi',
    title: 'De visiteuse à conceptrice',
    subtitle: 'Najwa Ghorab — SI 2.7 · MEEF DIPEA (S7 · BC2)',
    sculptureType: 'atrium-orb',
    summary:
      'De visiteuse à conceptrice : passer de la simple découverte d’un lieu à la réflexion sur la manière de le faire découvrir aux autres. Le musée 3D suit cette progression : mon point de départ (hall), cinq séances (salles), puis mes pistes de projets (salle finale).',
    sections: [
      {
        heading: 'Pourquoi ce format de musée virtuel ?',
        paragraphs: [
          'Le format étant libre, je choisis un musée virtuel : il fait de mon portfolio un objet de médiation, avec un parcours, une scénographie et un public visiteur. La forme prolonge ainsi le sujet du cours.',
          'L’idée est de rendre le portfolio vivant et immersif : au lieu de faire défiler un document classique, on visite un musée et on découvre progressivement ce que nous avons fait en cours, ce que j’en ai retenu et mon regard personnel.',
        ],
      },
      {
        heading: 'Mes découvertes à Constantine — Mon point de départ',
        paragraphs: [
          'Je n’ai pas encore énormément d’expérience dans le domaine de la médiation : c’est un domaine que je découvre progressivement grâce aux cours et aux activités réalisées en formation. En revanche, j’ai toujours aimé découvrir l’histoire d’un pays à travers son patrimoine, ses monuments, ses musées et les traces qu’il a laissées. Pour moi, visiter un lieu culturel, c’est une façon concrète de mieux comprendre une ville, son passé et les différentes cultures qui l’ont façonnée.',
        ],
      },
      {
        heading: 'Le lien avec la médiation',
        paragraphs: [
          'Ces visites ne signifient pas que je maîtrise déjà la médiation culturelle, mais elles montrent mon intérêt pour la découverte et la transmission du patrimoine. Elles m’ont donné envie de mieux comprendre comment un musée ou un lieu historique peut rendre son histoire accessible à des visiteurs différents, comment il peut capter leur attention et leur donner envie d’apprendre. C’est justement ce que je commence à explorer dans ce cours : passer de la simple découverte d’un lieu à la réflexion sur la manière de le faire découvrir aux autres.',
        ],
      },
      {
        heading: 'Parcours du musée (5 séances + salle finale)',
        bullets: [
          'Hall central — À propos de moi & Mes découvertes à Constantine (Palais Ahmed Bey et Musée Cirta).',
          'Salle 1 — Le photo-langage : exprimer son ressenti.',
          'Salle 2 — Les pratiques culturelles en France.',
          'Salle 3 — Dans les coulisses d’une galerie d’art (avec les 5 photos de l’exposition au Préau).',
          'Salle 4 — Imaginer une activité de médiation.',
          'Salle 5 — Concevoir et animer une médiation.',
          'Salle finale (06) — Mes projets et médiations à venir & Bilan du semestre.',
        ],
      },
    ],
    quote: {
      text: '« Passer de la simple découverte d’un lieu à la réflexion sur la manière de le faire découvrir aux autres. »',
      author: 'Fil conducteur — Najwa Ghorab (MEEF DIPEA · SI 2.7)',
    },
    tags: ['SI 2.7 · BC2', 'De visiteuse à conceptrice', 'Médiation culturelle', 'Constantine'],
  },

  // Deux espaces photos encadrés dans le Hall central (de part et d'autre du portail Ouest)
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
        {
          heading: 'Lien avec la médiation',
          paragraphs: [
            'Cette visite nourrit directement mes pistes de projection dans la salle finale : imaginer un parcours-enquête autour du palais Ahmed Bey à partir de photographies et d’indices.',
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
  // SALLE 1 — NORD-OUEST : Le photo-langage : exprimer son ressenti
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
      category: 'Séance 1 · Les 5 rubriques',
      title: 'Vue complète — Séance 1',
      subtitle: 'Fatigue · Nouveau départ · Construction · Partage',
      sculptureType: 'astrolabe',
      summary:
        'Thème de la séance : découvrir le ressenti de chacun face à la formation à partir d’images. Cette vue centrale rassemble les cinq rubriques communes de la salle.',
      sections: [
        {
          rubric: '1. Déroulé de la séance',
          heading: 'Déroulé de la séance',
          paragraphs: [
            'Nous avions à disposition plusieurs photographies. La consigne était de choisir celle ou celles qui représentaient le mieux notre ressenti actuel dans la formation. J’ai choisi deux images : celle d’un enfant allongé au sol qui s’endort et celle d’un nouveau-né.',
            'La séance a ensuite donné lieu à des prises de parole et à des échanges autour des images choisies. L’observation peut être organisée autour de trois acteurs : l’animateur, le professeur et les étudiants.',
          ],
        },
        {
          rubric: '2. Mon regard / Mon ressenti',
          heading: 'Mon regard / ce que j’en ai pensé',
          paragraphs: [
            'Le photo-langage a permis de commencer par une activité ludique, puis d’aller vers des échanges plus personnels. J’ai trouvé intéressant de voir que des images différentes pouvaient faire ressortir des ressentis communs : fatigue, manque de temps, incertitude, besoin de soutien, mais aussi enthousiasme et épanouissement.',
            'Les échanges ont montré que le groupe pouvait transformer des difficultés individuelles en un vécu partagé. L’humour et la bienveillance ont aidé à libérer la parole.',
          ],
        },
        {
          rubric: '3. Ce que je retiens',
          heading: 'Synthèse de la séance',
          bullets: [
            'L’animateur, Quentin, a cherché à dynamiser le groupe avec des consignes corporelles, des questions et le partage de son expérience.',
            'Le professeur a joué un rôle de relais et de régulateur : il a aidé à structurer l’activité, donné l’exemple et approfondi les échanges.',
            'Les étudiants ont exprimé des ressentis variés : fatigue et manque de temps ; construction et renaissance ; isolement et besoin de soutien ; flou et pression ; expériences positives.',
            'Les interactions ont fait apparaître une dynamique de soutien mutuel, un effet miroir entre les vécus, une complémentarité entre animateur et professeur et un rôle régulateur du rire.',
          ],
        },
      ],
      pedagogyLink:
        'Le photo-langage sert à faire émerger les représentations et les besoins d’un public avant de concevoir. Rôle de l’image comme support, posture de l’animateur, régulation du groupe.',
      selfEvaluation:
        'Le photo-langage m’a montré qu’une image peut aider à dire ce qu’on formulerait difficilement de manière directe. Ses limites : le choix dépend des photos proposées, et chacun n’est pas forcément à l’aise pour se livrer devant le groupe. Je le réutiliserais en début de formation, pour identifier les besoins d’un public, avec la possibilité de ne pas tout partager.',
      tags: ['Fatigue', 'Nouveau départ', 'Construction', 'Partage'],
    },
    exhibits: [
      {
        id: 's01-deroule',
        slot: 'left',
        number: '01.1',
        category: '1 · Déroulé de la séance',
        title: 'Déroulé de la séance',
        subtitle: 'Les deux images choisies et les trois acteurs observés',
        artworkPattern: 'split',
        imageUrl: null,
        summary:
          'Choisir une ou plusieurs photographies pour exprimer son ressenti actuel dans la formation : un enfant allongé au sol qui s’endort et un nouveau-né.',
        sections: [
          {
            rubric: '1. Déroulé de la séance',
            heading: 'Déroulé de la séance',
            paragraphs: [
              'Nous avions à disposition plusieurs photographies. La consigne était de choisir celle ou celles qui représentaient le mieux notre ressenti actuel dans la formation. J’ai choisi deux images : celle d’un enfant allongé au sol qui s’endort et celle d’un nouveau-né.',
              'La séance a ensuite donné lieu à des prises de parole et à des échanges autour des images choisies. L’observation peut être organisée autour de trois acteurs : l’animateur, le professeur et les étudiants.',
            ],
          },
          {
            heading: 'Mots-clés associés aux deux images',
            bullets: [
              'L’enfant allongé au sol qui s’endort : fatigue, besoin de souffler.',
              'Le nouveau-né : nouveau départ, construction, partage.',
            ],
          },
        ],
        tags: ['Déroulé', 'Photo-langage', 'Fatigue', 'Nouveau départ'],
      },
      {
        id: 's01-synthese',
        slot: 'back',
        number: '01.2',
        category: '3 & 4 · Synthèse & Ingénierie',
        title: 'Ce que je retiens & Ingénierie',
        subtitle: 'Synthèse de la séance et lien avec l’ingénierie pédagogique',
        artworkPattern: 'constellation',
        imageUrl: null,
        summary:
          'Dynamique du groupe, complémentarité entre animateur et professeur, et rôle du photo-langage dans l’analyse des besoins avant de concevoir.',
        sections: [
          {
            rubric: '3. Ce que je retiens',
            heading: 'Synthèse de la séance',
            bullets: [
              'L’animateur, Quentin, a cherché à dynamiser le groupe avec des consignes corporelles, des questions et le partage de son expérience.',
              'Le professeur a joué un rôle de relais et de régulateur : il a aidé à structurer l’activité, donné l’exemple et approfondi les échanges.',
              'Les étudiants ont exprimé des ressentis variés : fatigue et manque de temps ; construction et renaissance ; isolement et besoin de soutien ; flou et pression ; expériences positives.',
              'Les interactions ont fait apparaître une dynamique de soutien mutuel, un effet miroir entre les vécus, une complémentarité entre animateur et professeur et un rôle régulateur du rire.',
            ],
          },
        ],
        pedagogyLink:
          'Le photo-langage sert à faire émerger les représentations et les besoins d’un public avant de concevoir. Rôle de l’image comme support, posture de l’animateur, régulation du groupe.',
        tags: ['Ce que je retiens', 'Ingénierie pédagogique', 'Régulation du groupe'],
      },
      {
        id: 's01-regard',
        slot: 'right',
        number: '01.3',
        category: '2 & 5 · Regard & Auto-évaluation',
        title: 'Mon regard & Auto-évaluation',
        subtitle: 'Ce que j’en ai pensé, limites perçues et pistes de réutilisation',
        artworkPattern: 'circles',
        imageUrl: null,
        summary:
          'Passer d’une activité ludique à un vécu partagé, tout en mesurant les limites du dispositif et les conditions pour le réutiliser en début de formation.',
        sections: [
          {
            rubric: '2. Mon regard / Mon ressenti',
            heading: 'Mon regard / ce que j’en ai pensé',
            paragraphs: [
              'Le photo-langage a permis de commencer par une activité ludique, puis d’aller vers des échanges plus personnels. J’ai trouvé intéressant de voir que des images différentes pouvaient faire ressortir des ressentis communs : fatigue, manque de temps, incertitude, besoin de soutien, mais aussi enthousiasme et épanouissement.',
              'Les échanges ont montré que le groupe pouvait transformer des difficultés individuelles en un vécu partagé. L’humour et la bienveillance ont aidé à libérer la parole.',
            ],
          },
        ],
        selfEvaluation:
          'Le photo-langage m’a montré qu’une image peut aider à dire ce qu’on formulerait difficilement de manière directe. Ses limites : le choix dépend des photos proposées, et chacun n’est pas forcément à l’aise pour se livrer devant le groupe. Je le réutiliserais en début de formation, pour identifier les besoins d’un public, avec la possibilité de ne pas tout partager.',
        tags: ['Mon regard', 'Auto-évaluation', 'Limites', 'Réutilisation'],
      },
    ],
  },

  // ==========================================================================
  // SALLE 2 — NORD-EST : Les pratiques culturelles en France
  // ==========================================================================
  {
    id: 'salle-02',
    wing: 'north-east',
    number: '02',
    shortTitle: 'Pratiques culturelles',
    title: 'Les pratiques culturelles en France',
    subtitle: 'Analyser 50 ans d’évolution des pratiques culturelles et les sorties après la Covid-19.',
    accentColor: '#4A6B6E',
    wallTint: '#E6EFEF',
    centerpiece: {
      id: 's02-center',
      number: '02.0',
      category: 'Séance 2 · Les 5 rubriques',
      title: 'Vue complète — Séance 2',
      subtitle: '50 ans de pratiques culturelles · Après la Covid-19 · 6 profils',
      sculptureType: 'crystal',
      summary:
        'Thème de la séance : analyser et mettre en commun deux articles portant sur les pratiques culturelles en France, notamment leur évolution sur cinquante ans et les sorties culturelles après la Covid-19.',
      sections: [
        {
          rubric: '1. Déroulé de la séance',
          heading: 'Déroulé de la séance',
          paragraphs: [
            'Nous avons travaillé en groupe à partir de deux articles. L’objectif était d’en réaliser une synthèse et de faire ressortir les principales évolutions des pratiques culturelles.',
          ],
        },
        {
          rubric: '2. Mon regard / Mon ressenti',
          heading: 'Mon regard / ce que j’en ai pensé',
          paragraphs: [
            'Cette séance m’a fait prendre conscience que l’accès à la culture ne dépend pas seulement de l’offre : le diplôme, le milieu social, l’âge ou le lieu de résidence jouent aussi. Je retiens que le numérique transforme les pratiques sans que cela signifie un désintérêt pour la culture. Pour moi, cela pose une question de médiation : comment donner envie à des publics qui ne se sentent pas concernés ?',
          ],
        },
        {
          rubric: '3. Ce que je retiens',
          heading: 'Synthèse de la séance',
          paragraphs: [
            'Les pratiques culturelles ont fortement évolué depuis les années 1970. Le numérique a pris une place importante, en particulier chez les jeunes, tandis que certaines pratiques traditionnelles, comme la lecture ou l’usage quotidien de la télévision et de la radio, ont reculé.',
          ],
          bullets: [
            'La culture occupe une place diversifiée dans le quotidien et les pratiques numériques se développent.',
            'Les sorties culturelles se sont élargies, mais la fréquentation des musées, monuments et spectacles reste liée au niveau de diplôme et au milieu social.',
            'Les pratiques diffèrent selon l’âge, le sexe, le niveau de diplôme, la catégorie sociale et le lieu de résidence.',
            'Six profils de pratiques culturelles sont distingués : petit écran, bain audiovisuel, tout-numérique, culture patrimoniale, éclectisme classique et éclectisme augmenté.',
            'La crise sanitaire a freiné les sorties, notamment en raison des habitudes numériques, des préoccupations sanitaires, du coût et des changements de mode de vie. La reprise a été réelle, mais incomplète.',
          ],
        },
      ],
      pedagogyLink:
        'Connaître les publics et les freins à la fréquentation est la base de l’analyse des besoins : on ne conçoit pas la même médiation pour tous les profils.',
      selfEvaluation:
        'Notre synthèse repose sur deux articles seulement : elle donne des tendances, mais ne dit pas tout du vécu des publics. J’aimerais approfondir les freins à la visite d’un musée en les confrontant à des témoignages de visiteurs.',
      tags: ['50 ans de pratiques', 'Après la Covid-19', '6 profils culturels', 'Publics'],
    },
    exhibits: [
      {
        id: 's02-deroule',
        slot: 'left',
        number: '02.1',
        category: '1 · Déroulé & Repères',
        title: 'Déroulé & 50 ans de pratiques',
        subtitle: 'Travail de groupe sur deux articles et six profils culturels',
        artworkPattern: 'bars',
        imageUrl: null,
        summary:
          'Mise en commun en groupe de deux articles de référence : cinquante ans d’évolution des pratiques culturelles en France (depuis les années 1970) et sorties après la Covid-19.',
        sections: [
          {
            rubric: '1. Déroulé de la séance',
            heading: 'Déroulé de la séance',
            paragraphs: [
              'Nous avons travaillé en groupe à partir de deux articles. L’objectif était d’en réaliser une synthèse et de faire ressortir les principales évolutions des pratiques culturelles.',
            ],
          },
          {
            heading: 'Les six profils de pratiques culturelles',
            bullets: [
              'Petit écran',
              'Bain audiovisuel',
              'Tout-numérique',
              'Culture patrimoniale',
              'Éclectisme classique',
              'Éclectisme augmenté',
            ],
          },
        ],
        tags: ['Déroulé', 'Travail de groupe', '6 profils culturels'],
      },
      {
        id: 's02-synthese',
        slot: 'back',
        number: '02.2',
        category: '3 & 4 · Synthèse & Ingénierie',
        title: 'Ce que je retiens & Ingénierie',
        subtitle: 'Évolutions depuis 1970, effets de la Covid-19 et analyse des besoins',
        artworkPattern: 'waves',
        imageUrl: null,
        summary:
          'Synthèse des grandes tendances sur cinquante ans, des freins post-Covid et de ce qu’elles impliquent pour concevoir des médiations adaptées aux profils de publics.',
        sections: [
          {
            rubric: '3. Ce que je retiens',
            heading: 'Synthèse de la séance',
            paragraphs: [
              'Les pratiques culturelles ont fortement évolué depuis les années 1970. Le numérique a pris une place importante, en particulier chez les jeunes, tandis que certaines pratiques traditionnelles, comme la lecture ou l’usage quotidien de la télévision et de la radio, ont reculé.',
            ],
            bullets: [
              'La culture occupe une place diversifiée dans le quotidien et les pratiques numériques se développent.',
              'Les sorties culturelles se sont élargies, mais la fréquentation des musées, monuments et spectacles reste liée au niveau de diplôme et au milieu social.',
              'Les pratiques diffèrent selon l’âge, le sexe, le niveau de diplôme, la catégorie sociale et le lieu de résidence.',
              'Six profils de pratiques culturelles sont distingués : petit écran, bain audiovisuel, tout-numérique, culture patrimoniale, éclectisme classique et éclectisme augmenté.',
              'La crise sanitaire a freiné les sorties, notamment en raison des habitudes numériques, des préoccupations sanitaires, du coût et des changements de mode de vie. La reprise a été réelle, mais incomplète.',
            ],
          },
        ],
        pedagogyLink:
          'Connaître les publics et les freins à la fréquentation est la base de l’analyse des besoins : on ne conçoit pas la même médiation pour tous les profils.',
        tags: ['Ce que je retiens', 'Ingénierie pédagogique', 'Analyse des besoins'],
      },
      {
        id: 's02-regard',
        slot: 'right',
        number: '02.3',
        category: '2 & 5 · Regard & Auto-évaluation',
        title: 'Mon regard & Auto-évaluation',
        subtitle: 'Inégalités d’accès, numérique et limites d’une approche uniquement chiffrée',
        artworkPattern: 'editorial',
        imageUrl: null,
        summary:
          'Comment donner envie à des publics qui ne se sentent pas concernés, et pourquoi compléter les enquêtes statistiques par des témoignages de visiteurs.',
        sections: [
          {
            rubric: '2. Mon regard / Mon ressenti',
            heading: 'Mon regard / ce que j’en ai pensé',
            paragraphs: [
              'Cette séance m’a fait prendre conscience que l’accès à la culture ne dépend pas seulement de l’offre : le diplôme, le milieu social, l’âge ou le lieu de résidence jouent aussi. Je retiens que le numérique transforme les pratiques sans que cela signifie un désintérêt pour la culture. Pour moi, cela pose une question de médiation : comment donner envie à des publics qui ne se sentent pas concernés ?',
            ],
          },
        ],
        selfEvaluation:
          'Notre synthèse repose sur deux articles seulement : elle donne des tendances, mais ne dit pas tout du vécu des publics. J’aimerais approfondir les freins à la visite d’un musée en les confrontant à des témoignages de visiteurs.',
        tags: ['Mon regard', 'Auto-évaluation', 'Freins à la visite'],
      },
    ],
  },

  // ==========================================================================
  // SALLE 3 — AILE EST : Dans les coulisses d’une galerie d’art (+ 5 photos réelles du Préau !)
  // ==========================================================================
  {
    id: 'salle-03',
    wing: 'east',
    number: '03',
    shortTitle: 'Galerie d’art',
    title: 'Dans les coulisses d’une galerie d’art',
    subtitle: 'Rencontrer une curatrice et découvrir le fonctionnement d’une galerie, ses missions et ses publics.',
    accentColor: '#5D7A63',
    wallTint: '#E9EFE9',
    centerpiece: {
      id: 's03-center',
      number: '03.0',
      category: 'Séance 3 · Les 5 rubriques & Photos',
      title: 'Vue complète & Galerie du Préau',
      subtitle: 'Les 5 rubriques de la séance et les 5 photos de l’exposition',
      sculptureType: 'modular',
      summary:
        'Thème de la séance : rencontrer une curatrice et découvrir le fonctionnement d’une galerie d’art, ses missions et la médiation auprès de publics variés. Les 5 photographies de l’exposition visitée au Préau de l’INSPE sont accrochées sur les murs de cette salle.',
      galleryTitle: 'Photographies de l’exposition au Préau de l’INSPE',
      gallery: PREAU_PHOTOS,
      sections: [
        {
          rubric: '1. Déroulé de la séance',
          heading: 'Déroulé de la séance',
          paragraphs: [
            'Nous avons rencontré une curatrice qui travaille avec une galerie destinée notamment aux étudiants et aux publics scolaires. Elle nous a expliqué comment les expositions sont choisies et préparées, comment les artistes sont sélectionnés et rémunérés, comment les œuvres sont installées et assurées, ainsi que les moyens de communication et de financement.',
            'La galerie accueille des publics très variés, du collège aux personnes âgées en EHPAD. Les expositions sont préparées en amont, avec une réflexion sur les artistes, les œuvres, les publics et le budget. Après la rencontre, nous sommes allés découvrir l’exposition présentée au Préau de l’INSPE.',
          ],
        },
        {
          rubric: '2. Mon regard / Mon ressenti',
          heading: 'Mon regard / ce que j’en ai pensé',
          paragraphs: [
            'J’ai trouvé intéressant de découvrir tout le travail invisible derrière une exposition : choisir les artistes, assurer les œuvres, penser la scénographie, tenir un budget. La diversité des publics, du collège à l’EHPAD, montre que la médiation demande de s’adapter sans simplifier à l’excès.',
          ],
        },
        {
          rubric: '3. Ce que je retiens',
          heading: 'Synthèse de la séance',
          bullets: [
            'La galerie a une mission de transmission et d’accès à l’art ; son objectif n’est pas principalement de vendre les œuvres.',
            'Les expositions sont choisies collectivement, en tenant compte du projet, de la diversité des artistes, de la pertinence des œuvres et du budget.',
            'La préparation comprend notamment la sélection des artistes, la scénographie, les conventions et l’assurance des œuvres.',
            'La médiation doit prendre en compte la diversité des publics et adapter la manière de présenter les œuvres, sans renoncer à leur dimension artistique.',
            'La galerie accueille des visites de groupes et des visiteurs libres ; des étudiants peuvent être formés pour conduire des visites.',
            'La communication s’appuie sur les réseaux sociaux, le site internet, les invitations, les partenaires et la presse.',
          ],
          paragraphs: [
            'Notion à mettre en valeur : la scénographie ne consiste pas seulement à disposer des œuvres. Elle organise l’espace et construit les conditions de la rencontre avec l’art.',
          ],
        },
      ],
      pedagogyLink:
        'La scénographie est un geste de design : elle organise l’espace, le parcours et les conditions de la rencontre avec l’œuvre, en fonction des publics.',
      selfEvaluation:
        'Une question reste ouverte pour moi : comment savoir si le public a réellement été touché ou a appris quelque chose ? J’aimerais aussi mieux comprendre comment la galerie attire les personnes qui ne viennent pas spontanément.',
      tags: ['Galerie du Préau', 'Curatrice', 'Scénographie', '5 photographies'],
    },
    exhibits: [
      {
        id: 's03-deroule',
        slot: 'left',
        number: '03.1',
        category: '1 · Déroulé de la séance',
        title: 'Déroulé de la séance',
        subtitle: 'Rencontre avec la curatrice et visite de l’exposition au Préau',
        artworkPattern: 'grid',
        imageUrl: './images/preau/preau-1-cyanotypes.jpg',
        galleryTitle: 'Photographies de l’exposition au Préau de l’INSPE',
        gallery: PREAU_PHOTOS,
        summary:
          'Découverte des coulisses d’une galerie accueillant du collège à l’EHPAD, suivie de la visite de l’exposition présentée au Préau de l’INSPE.',
        sections: [
          {
            rubric: '1. Déroulé de la séance',
            heading: 'Déroulé de la séance',
            paragraphs: [
              'Nous avons rencontré une curatrice qui travaille avec une galerie destinée notamment aux étudiants et aux publics scolaires. Elle nous a expliqué comment les expositions sont choisies et préparées, comment les artistes sont sélectionnés et rémunérés, comment les œuvres sont installées et assurées, ainsi que les moyens de communication et de financement.',
              'La galerie accueille des publics très variés, du collège aux personnes âgées en EHPAD. Les expositions sont préparées en amont, avec une réflexion sur les artistes, les œuvres, les publics et le budget. Après la rencontre, nous sommes allés découvrir l’exposition présentée au Préau de l’INSPE.',
            ],
          },
        ],
        tags: ['Déroulé', 'Curatrice', 'Préau de l’INSPE'],
      },
      {
        id: 's03-synthese',
        slot: 'back',
        number: '03.2',
        category: '3 & 4 · Synthèse & Ingénierie',
        title: 'Ce que je retiens & Ingénierie',
        subtitle: 'Missions de la galerie, scénographie et design de l’espace',
        artworkPattern: 'bauhaus',
        imageUrl: './images/preau/preau-4-scenographie-expo.jpg',
        galleryTitle: 'Photographies de l’exposition au Préau de l’INSPE',
        gallery: PREAU_PHOTOS,
        summary:
          'La scénographie ne consiste pas seulement à disposer des œuvres : elle organise l’espace et construit les conditions de la rencontre avec l’art.',
        sections: [
          {
            rubric: '3. Ce que je retiens',
            heading: 'Synthèse de la séance',
            bullets: [
              'La galerie a une mission de transmission et d’accès à l’art ; son objectif n’est pas principalement de vendre les œuvres.',
              'Les expositions sont choisies collectivement, en tenant compte du projet, de la diversité des artistes, de la pertinence des œuvres et du budget.',
              'La préparation comprend notamment la sélection des artistes, la scénographie, les conventions et l’assurance des œuvres.',
              'La médiation doit prendre en compte la diversité des publics et adapter la manière de présenter les œuvres, sans renoncer à leur dimension artistique.',
              'La galerie accueille des visites de groupes et des visiteurs libres ; des étudiants peuvent être formés pour conduire des visites.',
              'La communication s’appuie sur les réseaux sociaux, le site internet, les invitations, les partenaires et la presse.',
            ],
            paragraphs: [
              'Notion à mettre en valeur : la scénographie ne consiste pas seulement à disposer des œuvres. Elle organise l’espace et construit les conditions de la rencontre avec l’art.',
            ],
          },
        ],
        pedagogyLink:
          'La scénographie est un geste de design : elle organise l’espace, le parcours et les conditions de la rencontre avec l’œuvre, en fonction des publics.',
        tags: ['Ce que je retiens', 'Scénographie', 'Design d’espace'],
      },
      {
        id: 's03-regard',
        slot: 'right',
        number: '03.3',
        category: '2 & 5 · Regard & Auto-évaluation',
        title: 'Mon regard & Auto-évaluation',
        subtitle: 'Le travail invisible, s’adapter sans simplifier et évaluer l’impact',
        artworkPattern: 'editorial',
        imageUrl: './images/preau/preau-5-dessins-chevaux.jpg',
        galleryTitle: 'Photographies de l’exposition au Préau de l’INSPE',
        gallery: PREAU_PHOTOS,
        summary:
          'Prendre conscience du travail invisible derrière une exposition et questionner l’évaluation des effets d’une médiation sur les publics.',
        sections: [
          {
            rubric: '2. Mon regard / Mon ressenti',
            heading: 'Mon regard / ce que j’en ai pensé',
            paragraphs: [
              'J’ai trouvé intéressant de découvrir tout le travail invisible derrière une exposition : choisir les artistes, assurer les œuvres, penser la scénographie, tenir un budget. La diversité des publics, du collège à l’EHPAD, montre que la médiation demande de s’adapter sans simplifier à l’excès.',
            ],
          },
        ],
        selfEvaluation:
          'Une question reste ouverte pour moi : comment savoir si le public a réellement été touché ou a appris quelque chose ? J’aimerais aussi mieux comprendre comment la galerie attire les personnes qui ne viennent pas spontanément.',
        tags: ['Mon regard', 'Auto-évaluation', 'Évaluation de la médiation'],
      },
    ],
    // Les 5 photographies réelles du Préau accrochées physiquement en 3D sur les cimaises de la Salle 3
    wallPhotos: PREAU_PHOTOS,
  },

  // ==========================================================================
  // SALLE 4 — SUD-EST : Imaginer une activité de médiation
  // ==========================================================================
  {
    id: 'salle-04',
    wing: 'south-east',
    number: '04',
    shortTitle: 'Activité de médiation',
    title: 'Imaginer une activité de médiation',
    subtitle: 'Concevoir une activité de médiation à partir des œuvres exposées au Préau de l’INSPE.',
    accentColor: '#B68D40',
    wallTint: '#F4EFE4',
    centerpiece: {
      id: 's04-center',
      number: '04.0',
      category: 'Séance 4 · Les 5 rubriques & Jeu d’indices',
      title: 'Vue complète — Séance 4',
      subtitle: 'L’activité « Retrouver les œuvres » et les 5 photos du Préau',
      sculptureType: 'torus',
      summary:
        'Thème de la séance : concevoir une activité de médiation à partir des œuvres exposées au Préau de l’INSPE. Retrouvez les photographies de l’exposition et les cinq rubriques de la séance.',
      galleryTitle: 'Photographies de l’exposition — Supports de l’activité « Retrouver les œuvres »',
      gallery: PREAU_PHOTOS,
      sections: [
        {
          rubric: '1. Déroulé de la séance',
          heading: 'Déroulé de la séance',
          paragraphs: [
            'Par groupes de deux, nous devions imaginer une activité de médiation à partir des œuvres exposées, puis la présenter au reste du groupe. Je n’ai malheureusement pas pu réaliser l’activité de mon groupe car j’étais arrivée en retard. En revanche, j’ai participé aux activités proposées par mes camarades.',
            'L’activité que j’ai préférée était celle proposée par Inès K. et Amel : elles nous ont donné les titres de trois œuvres présentes dans le Préau et nous devions les retrouver dans l’exposition.',
          ],
        },
        {
          rubric: '2. Mon regard / Mon ressenti',
          heading: 'Mon regard / ce que j’en ai pensé',
          paragraphs: [
            'J’ai particulièrement apprécié l’activité de recherche des œuvres, car elle nous invitait à observer attentivement l’exposition et à nous déplacer pour retrouver les œuvres à partir d’indices. Cette activité rendait la visite plus active et ludique.',
          ],
        },
        {
          rubric: '3. Ce que je retiens',
          heading: 'Synthèse de la séance',
          paragraphs: [
            'Cette séance nous a permis de comprendre qu’une médiation peut prendre différentes formes. Elle peut inviter le public à observer, chercher, échanger et participer, plutôt que de rester dans une simple transmission descendante d’informations.',
          ],
        },
      ],
      pedagogyLink:
        'La médiation participative rompt avec la transmission descendante : le public observe, cherche, se déplace et échange.',
      selfEvaluation:
        'Mon retard m’a privée de la phase de conception et de présentation avec mon groupe ; je dois encore m’exercer sur ce point. Le jeu « retrouver les œuvres » favorise l’observation, mais à partir des seuls titres, il apporte peu de connaissances. J’ajouterais un temps d’échange devant chaque œuvre trouvée.',
      tags: ['Médiation participative', 'Retrouver les œuvres', 'Inès K. & Amel'],
    },
    exhibits: [
      {
        id: 's04-deroule',
        slot: 'left',
        number: '04.1',
        category: '1 · Déroulé de la séance',
        title: 'Déroulé de la séance',
        subtitle: 'Concevoir en binôme au Préau et tester le jeu d’indices d’Inès K. et Amel',
        artworkPattern: 'steps',
        imageUrl: './images/preau/preau-2-ceramique-murale.jpg',
        galleryTitle: 'Photographies de l’exposition au Préau de l’INSPE',
        gallery: PREAU_PHOTOS,
        summary:
          'Participation aux activités de médiation conçues par les camarades au Préau, notamment la recherche de trois œuvres à partir de leurs titres.',
        sections: [
          {
            rubric: '1. Déroulé de la séance',
            heading: 'Déroulé de la séance',
            paragraphs: [
              'Par groupes de deux, nous devions imaginer une activité de médiation à partir des œuvres exposées, puis la présenter au reste du groupe. Je n’ai malheureusement pas pu réaliser l’activité de mon groupe car j’étais arrivée en retard. En revanche, j’ai participé aux activités proposées par mes camarades.',
              'L’activité que j’ai préférée était celle proposée par Inès K. et Amel : elles nous ont donné les titres de trois œuvres présentes dans le Préau et nous devions les retrouver dans l’exposition.',
            ],
          },
        ],
        tags: ['Déroulé', 'Binômes', 'Retrouver les œuvres'],
      },
      {
        id: 's04-synthese',
        slot: 'back',
        number: '04.2',
        category: '3 & 4 · Synthèse & Ingénierie',
        title: 'Ce que je retiens & Ingénierie',
        subtitle: 'Rompre avec la transmission descendante par la médiation participative',
        artworkPattern: 'diagram',
        imageUrl: './images/preau/preau-3-silhouettes-fil.jpg',
        galleryTitle: 'Photographies de l’exposition au Préau de l’INSPE',
        gallery: PREAU_PHOTOS,
        summary:
          'Inviter le public à observer, chercher, se déplacer et échanger plutôt que de rester dans une simple réception descendante.',
        sections: [
          {
            rubric: '3. Ce que je retiens',
            heading: 'Synthèse de la séance',
            paragraphs: [
              'Cette séance nous a permis de comprendre qu’une médiation peut prendre différentes formes. Elle peut inviter le public à observer, chercher, échanger et participer, plutôt que de rester dans une simple transmission descendante d’informations.',
            ],
          },
        ],
        pedagogyLink:
          'La médiation participative rompt avec la transmission descendante : le public observe, cherche, se déplace et échange.',
        tags: ['Ce que je retiens', 'Médiation participative', 'Observation'],
      },
      {
        id: 's04-regard',
        slot: 'right',
        number: '04.3',
        category: '2 & 5 · Regard & Auto-évaluation',
        title: 'Mon regard & Auto-évaluation',
        subtitle: 'Visite active et ludique, et piste d’amélioration par un temps d’échange',
        artworkPattern: 'circles',
        imageUrl: null,
        summary:
          'Une visite plus active et ludique grâce aux indices, mais à enrichir par un temps d’échange devant chaque œuvre pour apporter davantage de connaissances.',
        sections: [
          {
            rubric: '2. Mon regard / Mon ressenti',
            heading: 'Mon regard / ce que j’en ai pensé',
            paragraphs: [
              'J’ai particulièrement apprécié l’activité de recherche des œuvres, car elle nous invitait à observer attentivement l’exposition et à nous déplacer pour retrouver les œuvres à partir d’indices. Cette activité rendait la visite plus active et ludique.',
            ],
          },
        ],
        selfEvaluation:
          'Mon retard m’a privée de la phase de conception et de présentation avec mon groupe ; je dois encore m’exercer sur ce point. Le jeu « retrouver les œuvres » favorise l’observation, mais à partir des seuls titres, il apporte peu de connaissances. J’ajouterais un temps d’échange devant chaque œuvre trouvée.',
        tags: ['Mon regard', 'Auto-évaluation', 'Conception'],
      },
    ],
  },

  // ==========================================================================
  // SALLE 5 — SUD-OUEST : Concevoir et animer une médiation
  // ==========================================================================
  {
    id: 'salle-05',
    wing: 'south-west',
    number: '05',
    shortTitle: 'Concevoir & animer',
    title: 'Concevoir et animer une médiation',
    subtitle: 'Réaliser une médiation de 20 minutes à destination d’étudiants de l’INSPE.',
    accentColor: '#7C5C6F',
    wallTint: '#EFE9ED',
    centerpiece: {
      id: 's05-center',
      number: '05.0',
      category: 'Séance 5 · Les 5 rubriques & 3 piliers EAC',
      title: 'Vue complète — Séance 5',
      subtitle: 'Rencontre avec l’œuvre · Pratique · Connaissances (20 min)',
      sculptureType: 'balance',
      summary:
        'Thème de la séance : réaliser une médiation de 20 minutes à destination d’étudiants de l’INSPE en articulant les trois piliers de l’éducation artistique et culturelle.',
      sections: [
        {
          rubric: '1. Déroulé & Proposition',
          heading: 'Consigne et cadre',
          bullets: [
            'Réaliser une médiation à destination des étudiants de l’INSPE.',
            'Durée prévue : 20 minutes.',
            'La médiation doit s’appuyer sur les trois piliers de l’éducation artistique et culturelle.',
          ],
        },
        {
          heading: 'Les trois piliers à présenter',
          bullets: [
            'La rencontre avec l’œuvre : permettre au public de découvrir les œuvres ou les acteurs culturels en présence. La rencontre directe ne produit pas la même expérience qu’une découverte sur Internet.',
            'Les connaissances : apporter des informations et des éléments de compréhension pour apprendre quelque chose sur les œuvres.',
            'La pratique : faire participer le public à une activité, une création ou une expérimentation.',
          ],
        },
        {
          heading: 'Proposition de médiation imaginée (en 3 étapes)',
          bullets: [
            '1. Rencontre avec l’œuvre : expliquer les consignes, inviter les étudiants à faire le tour de l’exposition et leur présenter les titres des œuvres avec quelques pistes d’observation.',
            '2. Pratique : par groupes de deux ou trois, les étudiants choisissent une œuvre et disposent de cinq minutes pour écrire une courte histoire qu’elle leur évoque.',
            '3. Connaissances et mise en commun : chaque groupe raconte son histoire ; les autres essaient de deviner l’œuvre choisie. Des explications sont ensuite apportées sur l’œuvre.',
          ],
          paragraphs: [
            'Pistes pour enrichir l’explication : donner quelques repères sur la présence de l’œuvre dans l’exposition, sur ce qu’elle représente et sur les choix de l’artiste.',
          ],
        },
        {
          rubric: '2. Mon regard / bilan personnel',
          heading: 'Mon regard / bilan personnel',
          paragraphs: [
            'Cette proposition me paraît intéressante parce qu’elle part du regard des étudiants avant d’apporter des explications. L’écriture d’une courte histoire permet de s’approprier l’œuvre sans avoir de connaissances en art. Son point fragile est la gestion du temps et le risque que certains n’osent pas partager.',
          ],
        },
        {
          rubric: '3. Ce que je retiens',
          heading: 'Synthèse de la séance',
          paragraphs: [
            'Une médiation en éducation artistique et culturelle peut articuler trois dimensions complémentaires : rencontrer une œuvre, acquérir des connaissances à son sujet et pratiquer une activité. L’objectif est de rendre le public actif et de lui permettre de construire un rapport personnel à l’œuvre.',
          ],
        },
      ],
      pedagogyLink:
        'Les trois piliers de l’EAC (rencontre, connaissances, pratique) structurent le scénario : objectif, public, durée et activité.',
      selfEvaluation:
        'Les 20 minutes sont serrées : je prévoirais environ 3 minutes de consignes, 5 de découverte, 5 d’écriture et 7 de mise en commun. Pour vérifier les apprentissages, je demanderais à chacun une chose apprise sur une œuvre. Je limiterais aussi le nombre d’œuvres commentées.',
      tags: ['3 piliers EAC', '20 minutes', 'Écriture créative', 'Scénario'],
    },
    exhibits: [
      {
        id: 's05-deroule',
        slot: 'left',
        number: '05.1',
        category: '1 · Consigne, 3 piliers & Scénario',
        title: 'Les 3 piliers & Proposition imaginée',
        subtitle: 'Un scénario de médiation de 20 minutes en trois temps',
        artworkPattern: 'steps',
        imageUrl: null,
        summary:
          'Articuler rencontre directe avec l’œuvre, écriture d’une courte histoire en petits groupes et mise en commun enrichie de repères.',
        sections: [
          {
            rubric: '1. Déroulé & Cadre',
            heading: 'Consigne et cadre',
            bullets: [
              'Réaliser une médiation à destination des étudiants de l’INSPE.',
              'Durée prévue : 20 minutes.',
              'La médiation doit s’appuyer sur les trois piliers de l’éducation artistique et culturelle.',
            ],
          },
          {
            heading: 'Les trois piliers à présenter',
            bullets: [
              'La rencontre avec l’œuvre : permettre au public de découvrir les œuvres ou les acteurs culturels en présence. La rencontre directe ne produit pas la même expérience qu’une découverte sur Internet.',
              'Les connaissances : apporter des informations et des éléments de compréhension pour apprendre quelque chose sur les œuvres.',
              'La pratique : faire participer le public à une activité, une création ou une expérimentation.',
            ],
          },
          {
            heading: 'Proposition de médiation imaginée',
            bullets: [
              'Étape 1 — Rencontre avec l’œuvre : expliquer les consignes, inviter les étudiants à faire le tour de l’exposition et leur présenter les titres des œuvres avec quelques pistes d’observation.',
              'Étape 2 — Pratique : par groupes de deux ou trois, les étudiants choisissent une œuvre et disposent de cinq minutes pour écrire une courte histoire qu’elle leur évoque.',
              'Étape 3 — Connaissances et mise en commun : chaque groupe raconte son histoire ; les autres essaient de deviner l’œuvre choisie. Des explications sont ensuite apportées sur l’œuvre.',
            ],
            paragraphs: [
              'Pistes pour enrichir l’explication : donner quelques repères sur la présence de l’œuvre dans l’exposition, sur ce qu’elle représente et sur les choix de l’artiste.',
            ],
          },
        ],
        tags: ['Consigne', '3 piliers EAC', 'Scénario 20 min'],
      },
      {
        id: 's05-synthese',
        slot: 'back',
        number: '05.2',
        category: '3 & 4 · Synthèse & Ingénierie',
        title: 'Ce que je retiens & Ingénierie',
        subtitle: 'Articuler rencontre, connaissances et pratique pour structurer un scénario',
        artworkPattern: 'layers',
        imageUrl: null,
        summary:
          'Rendre le public actif et lui permettre de construire un rapport personnel à l’œuvre grâce à un scénario structuré par les trois piliers de l’EAC.',
        sections: [
          {
            rubric: '3. Ce que je retiens',
            heading: 'Synthèse de la séance',
            paragraphs: [
              'Une médiation en éducation artistique et culturelle peut articuler trois dimensions complémentaires : rencontrer une œuvre, acquérir des connaissances à son sujet et pratiquer une activité. L’objectif est de rendre le public actif et de lui permettre de construire un rapport personnel à l’œuvre.',
            ],
          },
        ],
        pedagogyLink:
          'Les trois piliers de l’EAC (rencontre, connaissances, pratique) structurent le scénario : objectif, public, durée et activité.',
        tags: ['Ce que je retiens', 'Ingénierie pédagogique', 'Scénarisation'],
      },
      {
        id: 's05-regard',
        slot: 'right',
        number: '05.3',
        category: '2 & 5 · Regard & Auto-évaluation',
        title: 'Mon regard & Auto-évaluation',
        subtitle: 'Points forts, gestion minutée des 20 minutes et vérification des apprentissages',
        artworkPattern: 'arch',
        imageUrl: null,
        summary:
          'Partir du regard des étudiants sans prérequis artistique, tout en calibrant finement le minutage (3 + 5 + 5 + 7 min) et l’évaluation des acquis.',
        sections: [
          {
            rubric: '2. Mon regard / bilan personnel',
            heading: 'Mon regard / bilan personnel',
            paragraphs: [
              'Cette proposition me paraît intéressante parce qu’elle part du regard des étudiants avant d’apporter des explications. L’écriture d’une courte histoire permet de s’approprier l’œuvre sans avoir de connaissances en art. Son point fragile est la gestion du temps et le risque que certains n’osent pas partager.',
            ],
          },
        ],
        selfEvaluation:
          'Les 20 minutes sont serrées : je prévoirais environ 3 minutes de consignes, 5 de découverte, 5 d’écriture et 7 de mise en commun. Pour vérifier les apprentissages, je demanderais à chacun une chose apprise sur une œuvre. Je limiterais aussi le nombre d’œuvres commentées.',
        tags: ['Mon regard', 'Auto-évaluation', 'Gestion du temps', 'Évaluation'],
      },
    ],
  },

  // ==========================================================================
  // SALLE FINALE (06) — AILE OUEST : Mes projets et médiations à venir
  // ==========================================================================
  {
    id: 'salle-06',
    wing: 'west',
    number: '06',
    shortTitle: 'Salle finale',
    title: 'Mes projets et médiations à venir',
    subtitle: 'Projection professionnelle, pistes de médiation et bilan du semestre.',
    accentColor: '#4C5F7A',
    wallTint: '#E7ECF3',
    centerpiece: {
      id: 's06-center',
      number: '06.0',
      category: 'Salle finale · Projection & Bilan',
      title: 'Mes projets et médiations à venir',
      subtitle: 'De visiteuse à conceptrice — Bilan du semestre et horizons',
      sculptureType: 'monolith',
      summary:
        'Cette salle finale répond à l’objectif de projection : relier mon goût initial pour le patrimoine aux méthodes d’ingénierie pédagogique et de médiation découvertes pendant le semestre.',
      sections: [
        {
          heading: 'Ce qui m’inspire',
          paragraphs: [
            'La découverte de l’histoire à travers le patrimoine, les monuments et les musées, et l’envie de la rendre accessible à des visiteurs différents.',
          ],
        },
        {
          heading: 'Pistes à explorer',
          bullets: [
            'Secteur : musées et patrimoine. Projet possible : un parcours-enquête sur le palais Ahmed Bey à partir de photos et d’indices.',
            'Public : des jeunes ou des familles peu familiers des musées, avec une activité qui les rend acteurs.',
            'Collaboration possible : une galerie comme celle rencontrée en séance 3, ou le Préau de l’INSPE, pour co-construire une visite.',
          ],
        },
      ],
      pedagogyLink:
        'Je souhaite apprendre à évaluer une médiation et à adapter mon discours à des publics différents.',
      selfEvaluation:
        'Je découvre progressivement la médiation. Ce semestre, je retiens qu’elle ne consiste pas seulement à transmettre des informations, mais à créer les conditions d’une rencontre où le public participe. Il me reste à comprendre comment mesurer ce que les visiteurs en retiennent.',
      quote: {
        text: '« La médiation ne consiste pas seulement à transmettre des informations, mais à créer les conditions d’une rencontre où le public participe. »',
        author: 'Bilan du semestre — Najwa Ghorab',
      },
      tags: ['Salle finale', 'Projection', 'Palais Ahmed Bey', 'Bilan du semestre'],
    },
    exhibits: [
      {
        id: 's06-pistes',
        slot: 'left',
        number: '06.1',
        category: 'Projection · Pistes de projets',
        title: 'Ce qui m’inspire & Pistes à explorer',
        subtitle: 'Un parcours-enquête au palais Ahmed Bey, familles et co-construction',
        artworkPattern: 'constellation',
        imageUrl: './images/ahmed-bey/ahmed-bey-5-galerie-jardin.jpg',
        galleryTitle: 'Inspiration patrimoine — Photographies du palais Ahmed Bey',
        gallery: AHMED_BEY_PHOTOS,
        summary:
          'Imaginer des médiations participatives autour du patrimoine et des musées pour des jeunes ou des familles peu familiers des lieux culturels.',
        sections: [
          {
            heading: 'Ce qui m’inspire',
            paragraphs: [
              'La découverte de l’histoire à travers le patrimoine, les monuments et les musées, et l’envie de la rendre accessible à des visiteurs différents.',
            ],
          },
          {
            heading: 'Pistes à explorer',
            bullets: [
              'Secteur : musées et patrimoine. Projet possible : un parcours-enquête sur le palais Ahmed Bey à partir de photos et d’indices.',
              'Public : des jeunes ou des familles peu familiers des musées, avec une activité qui les rend acteurs.',
              'Collaboration possible : une galerie comme celle rencontrée en séance 3, ou le Préau de l’INSPE, pour co-construire une visite.',
            ],
          },
        ],
        tags: ['Patrimoine', 'Parcours-enquête', 'Familles', 'Co-construction'],
      },
      {
        id: 's06-bilan',
        slot: 'back',
        number: '06.2',
        category: 'Synthèse · Bilan du semestre',
        title: 'Bilan du semestre',
        subtitle: 'De visiteuse à conceptrice : créer les conditions d’une rencontre',
        artworkPattern: 'waves',
        imageUrl: null,
        summary:
          'Ce que je retiens de ce semestre SI 2.7 et comment ce portfolio 3D prolonge concrètement le travail de scénographie et de médiation.',
        sections: [
          {
            heading: 'Bilan du semestre',
            paragraphs: [
              'Je découvre progressivement la médiation. Ce semestre, je retiens qu’elle ne consiste pas seulement à transmettre des informations, mais à créer les conditions d’une rencontre où le public participe. Il me reste à comprendre comment mesurer ce que les visiteurs en retiennent.',
            ],
          },
          {
            heading: 'Fil conducteur du portfolio',
            paragraphs: [
              'De visiteuse à conceptrice : passer de la simple découverte d’un lieu à la réflexion sur la manière de le faire découvrir aux autres. Le format étant libre, ce musée virtuel fait du portfolio un objet de médiation, avec un parcours, une scénographie et un public visiteur.',
            ],
          },
        ],
        quote: {
          text: '« Le format étant libre, je choisis un musée virtuel : il fait de mon portfolio un objet de médiation, avec un parcours, une scénographie et un public visiteur. »',
          author: 'Najwa Ghorab — SI 2.7 · MEEF DIPEA',
        },
        tags: ['Bilan du semestre', 'Médiation', 'Rencontre', 'Participation'],
      },
      {
        id: 's06-apprendre',
        slot: 'right',
        number: '06.3',
        category: 'Auto-évaluation · Axes de progrès',
        title: 'Ce que je dois encore apprendre',
        subtitle: 'Évaluer une médiation et adapter son discours aux publics',
        artworkPattern: 'editorial',
        imageUrl: null,
        summary:
          'Identifier clairement les compétences à développer dans la suite de la formation MEEF DIPEA.',
        sections: [
          {
            heading: 'Ce que je dois encore apprendre',
            paragraphs: [
              'Je souhaite apprendre à évaluer une médiation et à adapter mon discours à des publics différents.',
            ],
          },
          {
            heading: 'Pistes de progression',
            bullets: [
              'Concevoir des indicateurs simples pour mesurer ce que les visiteurs retiennent ou ressentent.',
              'S’exercer à la phase de conception, de gestion du temps et d’animation face à des publics variés.',
              'Croiser les enquêtes sur les pratiques culturelles avec des témoignages réels de visiteurs.',
            ],
          },
        ],
        selfEvaluation:
          'Il me reste à comprendre comment mesurer ce que les visiteurs retiennent d’une médiation et à m’exercer à adapter mon discours selon l’âge, les références et la familiarité culturelle du public.',
        tags: ['Axes de progrès', 'Évaluation', 'Adaptation aux publics'],
      },
    ],
  },
];

/**
 * Helper : renvoie l'ensemble de toutes les fiches cliquables du musée.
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
          galleryTitle: 'Photographies de l’exposition au Préau de l’INSPE',
          gallery: room.wallPhotos,
          sections: [
            {
              heading: 'Photographie de l’exposition au Préau de l’INSPE',
              paragraphs: [
                ph.caption,
                'Cette œuvre fait partie de l’exposition contemporaine visitée lors de la séance 3 (« Dans les coulisses d’une galerie d’art ») et mobilisée lors de la séance 4 (« Imaginer une activité de médiation »). Cliquez sur l’image ci-dessus pour l’afficher en plein écran.',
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
