export interface SocialLinkItem {
  id: 'linkedin' | 'github' | 'instagram' | 'email';
  label: string;
  href: string;
  displayText: string;
  /** Set to false once you add your direct profile URL */
  isPlaceholder?: boolean;
  placeholderNote?: string;
}

export interface HighlightCard {
  id: string;
  chapter: string;
  eyebrow: string;
  title: string;
  summary: string;
  to: string;
  ctaLabel: string;
  image: string;
  imageAlt: string;
}

export type GalleryCategory = 'community' | 'murals' | 'landscapes';

export interface GalleryItem {
  id: string;
  figure: string;
  category: GalleryCategory;
  type: 'image' | 'video';
  src: string;
  poster?: string;
  alt: string;
  caption: string;
  location: string;
  date: string;
  orientation: 'landscape' | 'portrait';
  /** Credit muralists, artists, or photographers where applicable */
  artistCredit?: string;
}

export interface CourseItem {
  code: string;
  title: string;
  term: string;
  focus: string;
  icon: 'compass' | 'cpu' | 'globe' | 'book';
}

export interface ProjectCapability {
  id: 'community-reporting' | 'accessibility' | 'whatsapp-bot' | 'community-reports';
  index: string;
  label: string;
  headline: string;
  description: string;
  impactNote: string;
}

export interface ProjectSpotlight {
  name: string;
  tagline: string;
  badge: string;
  summary: string;
  liveUrl: string;
  repoUrl: string;
  capabilities: ProjectCapability[];
}

export interface ExperienceItem {
  id: string;
  /** Flip to true when you are ready to display an optional experience slot */
  visible: boolean;
  eyebrow: string;
  programTitle: string;
  location: string;
  coordinates: string;
  dates: string;
  heroImage: string;
  heroAlt: string;
  heroCaption: string;
  secondaryImage?: string;
  secondaryAlt?: string;
  secondaryCaption?: string;
  teamImage?: string;
  teamAlt?: string;
  teamCaption?: string;
  partnersAndMentors: {
    label: string;
    names: string[];
  }[];
  specialMoment?: {
    eyebrow: string;
    title: string;
    intro: string;
    quotes: {
      topic: string;
      textPt: string;
      textEn: string;
      speaker: string;
    }[];
  };
  narrative: string[];
  projectSpotlight?: ProjectSpotlight;
  courses: CourseItem[];
}

export interface SkillItem {
  number: string;
  id: string;
  title: string;
  contextTag: string;
  reflection: string;
  pullQuote: string;
}

export interface AftermathSection {
  numeral: string;
  heading: string;
  paragraphs: string[];
}

export const SITE_META = {
  programLabel: 'International Scholars Program',
  university: 'University of Florida',
  scholarName: 'Ryan Juergens',
  major: 'Computer Science',
  graduation: 'May 2028',
  hometown: 'Sarasota, Florida',
  githubHandle: 'ryannew02',
  copyrightYear: 2026,
  // Drop your resume PDF at public/resume.pdf. The About page checks /resume.pdf automatically.
  resumePath: '/resume.pdf',
  // TODO: Update with your preferred contact email if it ever changes.
  contactEmail: 'Ryanjuergens@mail.com',
} as const;

export const SOCIAL_LINKS: SocialLinkItem[] = [
  {
    id: 'linkedin',
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/ryan-juergens-020118187',
    displayText: 'linkedin.com/in/ryan-juergens-020118187',
  },
  {
    id: 'github',
    label: 'GitHub',
    href: 'https://github.com/ryannew02',
    displayText: 'github.com/ryannew02',
  },
  {
    id: 'instagram',
    label: 'Instagram',
    // TODO: Add your Instagram profile URL (e.g., https://www.instagram.com/yourhandle) and remove isPlaceholder
    href: '',
    displayText: 'Instagram',
    isPlaceholder: true,
    placeholderNote: 'Instagram handle coming soon.',
  },
  {
    id: 'email',
    label: 'Email',
    href: 'mailto:Ryanjuergens@mail.com',
    displayText: 'Ryanjuergens@mail.com',
  },
];

export const NAV_ITEMS = [
  { index: '01', label: 'Home', to: '/' },
  { index: '02', label: 'About Me', to: '/about' },
  { index: '03', label: 'Global Experiences', to: '/experiences' },
  { index: '04', label: 'Skills Learned', to: '/skills' },
  { index: '05', label: 'The Aftermath', to: '/aftermath' },
] as const;

export const HOME_CONTENT = {
  mastheadLeft: 'University of Florida · Gainesville',
  mastheadCenter: 'International Scholars Program',
  mastheadRight: 'Computer Science · Class of 2028',
  greeting: 'Hello.',
  greetingItalic: "I'm Ryan Juergens.",
  lead:
    'A Computer Science student from Sarasota, Florida learning what happens when software engineering begins with real community listening.',
  bioParagraphs: [
    "I joined the University of Florida's International Scholars Program because I wanted my technical education to stretch beyond algorithms and lecture halls into the real communities software touches.",
    "Traveling to São Paulo and Rio de Janeiro December 2026 changed how I build applications. If you're a fellow Gator wondering whether study abroad belongs in a STEM degree, take the leap, stepping into an unfamiliar world is the surest way to grow as both an engineer and a Gator.",
  ],
  heroPhoto: {
    // TODO: You may swap this for any photo placed in public/media/
    src: '/media/uf-brazil-cohort.jpg',
    alt: 'University of Florida in Brazil cohort holding the UF banner on a sunlit terrace overlooking hillside neighborhoods',
    plate: 'PLATE 01',
    caption: 'UF in Brazil cohort with Dr. Sanethia Thomas',
    location: 'Brazil · December 2026',
  },
  featuredBrazilSpread: {
    eyebrow: 'Featured Fieldwork · São Paulo & Recanto dos Humildes',
    title: 'UF in Brazil & OndaClara',
    tagline: '“Sua voz, Sua comunidade.”',
    summary:
      'Alongside residents of Recanto dos Humildes, Agência Queixadas, Dr. Sanethia Thomas, and Team Crocodilo Hous, I helped design and build OndaClara, an independent, multilingual water reporting and advocacy platform crafted for universal accessibility and with a focus on community driven change.',
    image: '/media/recanto-dos-humildes-panorama.jpg',
    imageAlt: 'View over the brick rooftops and blue rooftop water tanks of Recanto dos Humildes in São Paulo',
    photoLocation: 'Recanto dos Humildes · São Paulo',
    pillars: [
      {
        label: 'Community-Driven Reporting',
        detail: 'Empowering residents to document water issues and fuel collective neighborhood advocacy',
      },
      {
        label: 'Built With Accessibility in Mind',
        detail: 'Multilingual, mobile-first design built so neighbors of every age can use it comfortably',
      },
      {
        label: 'WhatsApp Bot',
        detail: 'Meeting neighbors inside the everyday messaging app they already use daily',
      },
    ],
    liveUrl: 'https://ondaclara-water.cloud.run',
  },
  favoriteQuote: {
    eyebrow: 'Favorite Quote · Original Portuguese & Translation',
    // TODO: Verify exact wording against the original Portuguese audio recording if desired.
    quotePt:
      'Quando os vizinhos precisaram de água, a gente foi lá e ofereceu, o apoio que precisassem. Mesmo assim, se precisar da gente, estamos aqui e sempre ajudamos.',
    quoteEn:
      "When neighbors needed water, we went and offered it, whatever support they need. Still, if you need us, we're here and we always help.",
    attribution: 'Recanto dos Humildes Resident',
    role: 'Community Interview Host · São Paulo, Dec 2026',
    context:
      'Shared during our 55-minute home interview in Recanto dos Humildes, where a longtime neighborhood resident spoke openly about unannounced nightly water shutoffs and how neighbors look out for one another.',
  },
  highlights: [
    {
      id: 'about-me',
      chapter: '01',
      eyebrow: 'Background & Field Notes',
      title: 'About Me & Through a Camera Lens',
      summary:
        'From Sarasota to Gainesville and Brazil. Read my personal story and explore my travel gallery.',
      to: '/about',
      ctaLabel: 'Read my story',
      image: '/media/agencia-queixadas-cohort.jpg',
      imageAlt: 'UF in Brazil cohort with Agência Queixadas residents in Recanto dos Humildes',
    },
    {
      id: 'brazil-ondaclara',
      chapter: '02',
      eyebrow: 'Study Abroad & AI Engineering',
      title: 'Global Experiences & OndaClara',
      summary:
        'Fieldwork in São Paulo and Recanto dos Humildes alongside my work building OndaClara.',
      to: '/experiences',
      ctaLabel: 'Explore Brazil fieldwork',
      image: '/media/team-crocodilo-hous.jpg',
      imageAlt: 'Team Crocodilo Hous with our community interview host against a yellow wall in Recanto dos Humildes',
    },
    {
      id: 'skills-learned',
      chapter: '03',
      eyebrow: 'Five Global Competencies',
      title: 'What I Learned Abroad',
      summary:
        'Five personal reflections on the habits and engineering lessons I brought home from Brazil.',
      to: '/skills',
      ctaLabel: 'See skills learned',
      image: '/media/mural-crowned-child-gravetos.jpg',
      imageAlt: 'Community mural by @gravetos in Recanto dos Humildes depicting a crowned child arranging colorful homes',
    },
    {
      id: 'the-aftermath',
      chapter: '04',
      eyebrow: 'Reflective Synthesis',
      title: 'The Aftermath: Now What?',
      summary:
        'A closing essay connecting community fieldwork in Brazil to campus life at UF and my plans beyond May 2028.',
      to: '/aftermath',
      ctaLabel: 'Read final thoughts',
      image: '/media/ocean-sunrise-horizon.jpg',
      imageAlt: 'Sunrise glow over Atlantic ocean waves',
    },
  ] as HighlightCard[],
};

export const ABOUT_CONTENT = {
  eyebrow: 'Scholar Profile',
  headline: 'Global Gator',
  subtitle: `${SITE_META.major} · Class of ${SITE_META.graduation} · ${SITE_META.hometown}`,
  ledger: [
    { label: 'Major', value: SITE_META.major },
    { label: 'Graduation', value: SITE_META.graduation },
    { label: 'Hometown', value: SITE_META.hometown },
    { label: 'Program', value: 'UF International Scholars Program' },
  ],
  portrait: {
    // TODO: Drop a solo portrait in public/media/ryan-portrait.jpg and update src below whenever you are ready.
    src: '/media/christ-the-redeemer.jpg',
    alt: 'Christ the Redeemer rising against a vivid blue Brazilian sky during the UF in Brazil program',
    plate: 'PLATE 02',
    caption: 'Looking up at Corcovado during UF in Brazil, Dec 2026.',
  },
  storyParagraphs: [
    "Growing up in Sarasota, Florida, I was drawn early to how devices work systems with my dad at a young age. Arriving at the University of Florida to study Computer Science surrounded me with ambitious builders, yet I quickly realized that technical skills alone never tell you which problems truly matter.",
    "The International Scholars Program offered the bridge I was searching for. This program paired engineering rigor with intercultural dialogue, real fieldwork, and honest culture engagement. Rather than treating study abroad as a detour from Computer Science, UF in Brazil showed me how international immersion sharpens it and drives dedication towards UX.",
    "Traveling to Brazil in December 2026 reshaped many assumptions I carried about innovation. Listening to residents, local organizers, and Brazilian teammates taught me that meaningful technology doesn't arrive with all the answers, it begins with humility and designing alongside the communities who know their needs best.",
  ],
  firstGlobalExperience: {
    eyebrow: 'Turning Point',
    title: 'My First Global Experience',
    location: 'Agência Queixadas · Recanto dos Humildes, São Paulo · Dec 2026',
    image: '/media/agencia-queixadas-cohort.jpg',
    alt: 'UF in Brazil cohort gathered together with Agência Queixadas community members in Recanto dos Humildes, São Paulo',
    caption: 'Our UF cohort with community members outside Agência Queixadas in Recanto dos Humildes.',
    pullQuote:
      "The goal stopped being building an impressive AI demo and became building something a neighbor can actually use in their own language.",
    paragraphs: [
      "Boarding the flight to Brazil for UF in Brazil: Developing Innovative Housing Solutions with AI marked my first time applying computer science in an international community setting. Almost immediately, experiencing São Paulo and its surrounding neighborhoods turned abstract classroom topics about housing into real human stories.",
      "What stayed with me most was not any landmark. It was sitting with residents of Recanto dos Humildes and local leaders at Agência Queixadas, hearing firsthand how daily water interruptions affect local families. Listening closely revealed why formal reporting portals fail, because dense forms and unfamiliar platforms quietly shut out the people they claim to serve.",
      "That shift from building for a class rubric to building alongside a real community is where my global perspective truly started.",
    ],
  },
  gallery: {
    eyebrow: 'Visual Field Notes',
    title: 'My Life Through a Camera Lens...',
    intro:
      'Snapshots from my global learning journey across São Paulo and Rio de Janeiro, featuring community moments and local street murals. Select any frame to inspect it full-screen.',
    // TODO: Add more personal photos or short .mp4 clips to public/media/ and append entries here.
    items: [
      {
        id: 'agencia-queixadas',
        figure: 'FIG. 01',
        category: 'community',
        type: 'image',
        src: '/media/agencia-queixadas-cohort.jpg',
        alt: 'UF in Brazil cohort standing together with Agência Queixadas residents in front of the colorful neighborhood mural',
        caption:
          'Gathered outside Agência Queixadas in Recanto dos Humildes with local residents and our UF cohort.',
        location: 'Recanto dos Humildes · São Paulo',
        date: 'December 2026',
        orientation: 'landscape',
      },
      {
        id: 'mural-smartphone',
        figure: 'FIG. 02',
        category: 'murals',
        type: 'image',
        src: '/media/mural-smartphone-joks.jpg',
        alt: 'Vibrant street mural of a smiling boy in a backwards green cap looking at a smartphone',
        caption:
          'Playful corner mural in Recanto dos Humildes depicting a young neighbor looking down at a smartphone.',
        location: 'Recanto dos Humildes · São Paulo',
        date: 'December 2026',
        orientation: 'portrait',
        // TODO: Double-check tag spelling if the artist goes by a different handle.
        artistCredit: 'Mural by Joks',
      },
      {
        id: 'team-crocodilo-hous',
        figure: 'FIG. 03',
        category: 'community',
        type: 'image',
        src: '/media/team-crocodilo-hous.jpg',
        alt: 'Team Crocodilo Hous smiling together with our community interview host against a bright yellow wall in Recanto dos Humildes',
        caption:
          'Team Crocodilo Hous with our community interview host outside her home in Recanto dos Humildes after our 55-minute conversation.',
        location: 'Recanto dos Humildes · São Paulo',
        date: 'December 2026',
        orientation: 'landscape',
      },
      {
        id: 'recanto-panorama',
        figure: 'FIG. 04',
        category: 'landscapes',
        type: 'image',
        src: '/media/recanto-dos-humildes-panorama.jpg',
        alt: 'Wide panoramic view of Recanto dos Humildes rooftops with blue water tanks and the Perus hillside beyond',
        caption:
          'Looking out across Recanto dos Humildes in São Paulo, where rooftop blue water tanks tell the daily story of neighborhood water storage.',
        location: 'Recanto dos Humildes · São Paulo',
        date: 'December 2026',
        orientation: 'landscape',
      },
      {
        id: 'mural-crowned-child',
        figure: 'FIG. 05',
        category: 'murals',
        type: 'image',
        src: '/media/mural-crowned-child-gravetos.jpg',
        alt: 'Mural of a monochrome barefoot child wearing a golden crown while arranging brightly colored miniature houses beneath a kite',
        caption:
          'A striking neighborhood mural in Recanto dos Humildes showing a crowned child carefully placing colorful homes beneath a kite.',
        location: 'Recanto dos Humildes · São Paulo',
        date: 'December 2026',
        orientation: 'landscape',
        artistCredit: 'Mural by @gravetos',
      },
      {
        id: 'mural-elder',
        figure: 'FIG. 06',
        category: 'murals',
        type: 'image',
        src: '/media/mural-elder-ectoplasma-lari.jpg',
        alt: 'Colorful mural of a golden Indigenous elder wearing an ornate headdress facing a glowing blue earth and yellow love plane',
        caption:
          'Vivid wall mural honoring ancestral wisdom and environmental harmony along a residential street in Recanto dos Humildes.',
        location: 'Recanto dos Humildes · São Paulo',
        date: 'December 2026',
        orientation: 'landscape',
        artistCredit: 'Mural by Ectoplasma & Lari',
      },
      {
        id: 'mural-wheelchair',
        figure: 'FIG. 07',
        category: 'murals',
        type: 'image',
        src: '/media/mural-wheelchair-gravetos-silvio.jpg',
        alt: 'Street mural featuring a smiling girl in a colorful wheelchair holding a bird beside a boy in a traditional Northeastern hat',
        caption:
          'Collaborative street mural in Recanto dos Humildes celebrating joy, inclusion, and Northeastern Brazilian heritage.',
        location: 'Recanto dos Humildes · São Paulo',
        date: 'December 2026',
        orientation: 'landscape',
        artistCredit: 'Mural by @gravetos & @silvio_grafite',
      },
      {
        id: 'uf-cohort',
        figure: 'FIG. 08',
        category: 'community',
        type: 'image',
        src: '/media/uf-brazil-cohort.jpg',
        alt: 'UF in Brazil cohort holding the University of Florida flag on a sunny terrace',
        caption:
          'Gators abroad: our UF in Brazil cohort alongside Dr. Sanethia Thomas, holding the University of Florida banner high above the hills.',
        location: 'Rio de Janeiro · UF in Brazil Cohort',
        date: 'December 2026',
        orientation: 'landscape',
      },
      {
        id: 'cristo-redentor',
        figure: 'FIG. 09',
        category: 'landscapes',
        type: 'image',
        src: '/media/christ-the-redeemer.jpg',
        alt: 'Christ the Redeemer statue photographed under a clear deep blue sky',
        caption:
          'Standing beneath Cristo Redentor under a cloudless sky, taking a quiet pause to appreciate the journey and the mentors who made it possible.',
        location: 'Corcovado · Rio de Janeiro',
        date: 'December 2026',
        orientation: 'portrait',
      },
      {
        id: 'copacabana-fort',
        figure: 'FIG. 10',
        category: 'landscapes',
        type: 'image',
        src: '/media/copacabana-fort-rio.jpg',
        alt: 'Brazilian flag flying over Forte de Copacabana with rocky coastline, gentle ocean waves, and distant Rio mountains',
        caption:
          'The Brazilian flag flying over Forte de Copacabana along the bright blue shoreline of Rio de Janeiro.',
        location: 'Forte de Copacabana · Rio de Janeiro',
        date: 'December 2026',
        orientation: 'landscape',
      },
      {
        id: 'atlantic-sunrise',
        figure: 'FIG. 11',
        category: 'landscapes',
        type: 'image',
        src: '/media/ocean-sunrise-horizon.jpg',
        alt: 'Warm orange sun rising over gentle ocean waves reflecting amber light onto wet sand',
        caption:
          'First light over the Atlantic horizon. Quiet mornings gave me space to journal and reflect on our fieldwork.',
        location: 'Atlantic Coast · Brazil',
        date: 'December 2026',
        orientation: 'portrait',
      },
      {
        id: 'hillside-golden-hour',
        figure: 'FIG. 12',
        category: 'landscapes',
        type: 'image',
        src: '/media/rio-hillside-golden-hour.jpg',
        alt: 'Golden hour panoramic view of hillside neighborhoods in Rio de Janeiro with Corcovado silhouetted in the distance',
        caption:
          'Golden hour across hillside communities in Rio de Janeiro, capturing the resilience and neighborhood pride visible across the city.',
        location: 'Rio de Janeiro · Brazil',
        date: 'December 2026',
        orientation: 'landscape',
      },
    ] as GalleryItem[],
  },
};

export const EXPERIENCES_CONTENT = {
  eyebrow: 'Global Engagement',
  headline: 'These are my global experiences',
  intro:
    'International learning comes alive where academic inquiry meets real community partnership. Here is the fieldwork and coursework shaping my path as a UF International Scholar.',
  experiences: [
    {
      id: 'uf-in-brazil-2026',
      visible: true,
      eyebrow: 'Experience 01 · Study Abroad & Community Engineering',
      programTitle: 'UF in Brazil: Developing Innovative Housing Solutions with AI',
      location: 'São Paulo & Recanto dos Humildes, Brazil',
      coordinates: '23.4335° S, 46.7628° W',
      dates: 'December 2026',
      heroImage: '/media/uf-brazil-cohort.jpg',
      heroAlt: 'UF in Brazil cohort smiling together with the University of Florida banner',
      heroCaption:
        'Our University of Florida cohort during UF in Brazil: Developing Innovative Housing Solutions with AI (Dec 2026).',
      secondaryImage: '/media/recanto-dos-humildes-panorama.jpg',
      secondaryAlt: 'Rooftops and blue water storage tanks across Recanto dos Humildes in São Paulo',
      secondaryCaption:
        'Recanto dos Humildes in São Paulo, where rooftop water tanks reflect the daily realities of water access that inspired OndaClara.',
      teamImage: '/media/team-crocodilo-hous.jpg',
      teamAlt: 'Team Crocodilo Hous smiling together with our community interview host against a yellow wall in Recanto dos Humildes',
      teamCaption:
        'Team Crocodilo Hous with our community interview host outside her home in Recanto dos Humildes after our 55-minute interview.',
      partnersAndMentors: [
        {
          label: 'Community Partners',
          names: ['Recanto dos Humildes Residents', 'Agência Queixadas'],
        },
        {
          label: 'Academic & Program Leadership',
          names: ['Dr. Sanethia Thomas', 'UF International Center', 'campus b'],
        },
        {
          label: 'Team Crocodilo Hous',
          names: ['Zion', 'Bia', 'Lucas', 'Isabella', 'Ryan'],
        },
      ],
      specialMoment: {
        eyebrow: 'Special Moment · Community Interview',
        title: 'Listening Inside a Neighborhood Home',
        intro:
          'One of the most defining hours of the trip was sitting down in Recanto dos Humildes with a local mother of two who has lived in the neighborhood for over 20 years. Her candor turned abstract housing research into the lived realities behind OndaClara. Names are omitted to respect resident privacy.',
        quotes: [
          {
            topic: 'On Unannounced Nightly Water Shutoffs',
            // TODO: Verify exact wording against the original Portuguese audio recording if desired.
            textPt:
              'Olha, a água acaba sim. Graças a Deus a gente tem caixa d’água, então não sente tanto a falta. Mas para quem não tem caixa d’água, como a minha vizinha, ela não tinha e vinha pedir água para a gente à noite por causa do bebê dela, e a gente dava baldes de água.',
            textEn:
              "Look, the water does go out. Thank God we have a water tank, so we don't really feel the shortage. But for people who don't have a water tank, like my neighbor, she didn't have one and used to come ask us for water at night because she had her baby, so we'd give her buckets of water.",
            speaker: 'Community Resident · Recanto dos Humildes',
          },
          {
            topic: 'On Real Inclusion for Her Young Son',
            // TODO: Verify exact wording against the original Portuguese audio recording if desired.
            textPt:
              'Ir pelo caminho mais fácil não ajuda ele a crescer. Ele precisa fazer as coisas como as outras crianças, porque ele é capaz.',
            textEn:
              'Taking the easy way doesn’t help him grow. He needs to do things like the other kids, because he is capable.',
            speaker: 'Community Resident · Recanto dos Humildes',
          },
        ],
      },
      narrative: [
        "In December 2026, I traveled to São Paulo and the periphery community of Recanto dos Humildes with the University of Florida's 'Developing Innovative Housing Solutions with AI' program, led by Dr. Sanethia Thomas in partnership with the UF International Center and campus b. Rather than arriving with a pre-packaged software pitch, our cohort started by walking the neighborhood and listening to residents and grassroots leaders at Agência Queixadas.",
        "Through those conversations, one reality stood out clearly: reliable water access and transparent reporting channels directly affect housing dignity and community health. Formal reporting systems are often buried behind complicated portals and dense forms that leave out older residents or neighbors with uneven connectivity.",
        "Working alongside my teammates on Team Crocodilo Hous (Zion, Bia, Lucas, and Isabella), we channeled those insights into OndaClara ('Sua voz, Sua comunidade.'). Every engineering decision focused on community-driven reporting and universal accessibility, pairing straightforward multilingual reporting on everyday phones with a WhatsApp Bot and structured Community Reports that help residents advocate with shared evidence.",
      ],
      projectSpotlight: {
        name: 'OndaClara',
        tagline: '“Sua voz, Sua comunidade.”',
        badge: 'Featured Project Spotlight',
        summary:
          'An independent, multilingual water reporting and advocacy platform crafted for universal accessibility and with a focus on community driven change. OndaClara pairs accessible web reporting with a WhatsApp Bot and neighborhood-level reports.',
        liveUrl: 'https://ondaclara-water.cloud.run',
        repoUrl: 'https://github.com/ryannew02/voicebox-complaints',
        capabilities: [
          {
            id: 'community-reporting',
            index: '01',
            label: 'Community-Driven Reporting',
            headline: 'Turning Resident Voices Into Collective Action',
            description:
              'Residents can quickly document water outages or pressure issues in their own language, building a shared record that serves the neighborhood.',
            impactNote: 'Built from direct conversations with Recanto dos Humildes residents and Agência Queixadas.',
          },
          {
            id: 'accessibility',
            index: '02',
            label: 'Built With Accessibility in Mind',
            headline: 'Inclusive Multilingual Design',
            description:
              'Clear visual hierarchy and plain-language multilingual layouts help neighbors of every age participate comfortably, even on basic mobile connections.',
            impactNote: 'Centers universal usability and human dignity over complicated bureaucratic portals.',
          },
          {
            id: 'whatsapp-bot',
            index: '03',
            label: 'WhatsApp Bot',
            headline: 'Reporting Inside Everyday Chat',
            description:
              'A dedicated WhatsApp Bot lets neighbors submit water issues directly inside everyday chat, with no extra app install needed.',
            impactNote: 'Meets residents inside Brazil’s most trusted daily communication channel.',
          },
          {
            id: 'community-reports',
            index: '04',
            label: 'Community Reports',
            headline: 'Collective Evidence for Advocacy',
            description:
              'Aggregates individual reports into clear neighborhood-level summaries so residents and partners like Agência Queixadas can surface patterns and advocate effectively.',
            impactNote: 'Transforms isolated frustrations into visible, actionable community evidence.',
          },
        ],
      },
      // TODO: Replace the course codes below with your exact UF transcript course codes when available (e.g., CIS 4930, IDS 2935).
      courses: [
        {
          code: 'UF in Brazil',
          title: 'Developing Innovative Housing Solutions with AI',
          term: 'December 2026',
          focus:
            'Human-centered AI engineering paired with community-engaged fieldwork in São Paulo.',
          icon: 'cpu',
        },
        {
          code: 'UF ISP Pathway',
          title: 'Global Learning & Intercultural Reflection',
          term: '2026 – 2028',
          focus:
            'Connecting international immersion with ethical computing across the UF International Scholars Program.',
          icon: 'globe',
        },
      ],
    },
    {
      // TODO: Optional Experience #2 template slot!
      // When you complete another study abroad program, international research project,
      // or UF on-campus global engagement experience, fill in the fields below and set `visible: true`.
      id: 'experience-template-02',
      visible: false,
      eyebrow: 'Experience 02 · Upcoming Global Engagement',
      programTitle: 'Future Study Abroad, Global Research, or Campus Engagement',
      location: 'Location · Country',
      coordinates: '0.0000° N, 0.0000° W',
      dates: 'Month Year',
      heroImage: '/media/ocean-sunrise-horizon.jpg',
      heroAlt: 'Horizon placeholder for future global experience',
      heroCaption: 'Replace with a photograph from your next global experience.',
      partnersAndMentors: [
        {
          label: 'Partners & Mentors',
          names: ['Faculty Mentor', 'Partner Organization'],
        },
      ],
      narrative: [
        'Add your first reflection paragraph here describing the context and intercultural discoveries of this experience.',
        'Add a second paragraph connecting what you contributed and how it expanded your global perspective.',
      ],
      courses: [
        {
          code: 'COURSE 0000',
          title: 'International Course Title',
          term: 'Term Year',
          focus: 'Brief summary of global themes and coursework.',
          icon: 'book',
        },
      ],
    },
  ] as ExperienceItem[],
};

export const SKILLS_CONTENT = {
  eyebrow: 'Global Competencies',
  heroImage: '/media/rio-hillside-golden-hour.jpg',
  heroAlt: 'Golden sunlight over hillside Brazilian neighborhoods with Corcovado on the horizon',
  heroHeadline: 'Fieldwork changes how you listen and how you build.',
  heroSubline: 'Five enduring habits forged through international immersion and community-centered engineering.',
  sectionTitle: 'What I Learned',
  sectionSubtitle: 'Skills that global experiences give you',
  skills: [
    {
      number: '01',
      id: 'adaptability',
      title: 'Adaptability',
      contextTag: 'São Paulo · Design Pivot',
      reflection:
        'Working across languages and evolving fieldwork schedules in São Paulo taught me to stay composed when plans change. When community feedback in Recanto dos Humildes showed that a standard web form would leave neighbors behind, our team pivoted toward community-driven reporting and a WhatsApp Bot built for everyday accessibility.',
      pullQuote:
        'Adaptability is not compromising your standards. It is listening closely enough to let reality improve your design.',
    },
    {
      number: '02',
      id: 'independence',
      title: 'Independence',
      contextTag: 'International Fieldwork · Ownership',
      reflection:
        'Stepping away from familiar routines in Gainesville and Sarasota pushed me to take full ownership of my travel logistics and technical decisions abroad. Navigating a new country while shipping working software under tight timelines built quiet confidence in my ability to show up prepared anywhere.',
      pullQuote:
        'Confidence grows fastest in the moments where no one hands you a roadmap and you figure out the next step anyway.',
    },
    {
      number: '03',
      id: 'resilience',
      title: 'Resilience',
      contextTag: 'Recanto dos Humildes · Persistence',
      reflection:
        'Building useful tools under real-world conditions brings inevitable friction, from late-night debugging on uneven connections to sobering conversations about infrastructure gaps that software alone cannot fix. Watching the persistence of Recanto dos Humildes residents reframed resilience as steady collective care rather than pushing through alone.',
      pullQuote:
        'True resilience means staying grounded in purpose even when the problem is larger than a single sprint.',
    },
    {
      number: '04',
      id: 'cultural-awareness',
      title: 'Cultural Awareness',
      contextTag: 'Agência Queixadas · Shared Respect',
      reflection:
        'Collaborating with Brazilian teammates and Agência Queixadas organizers reminded me that real communication goes far beyond translating words. Respecting local hospitality and neighborhood history changed how I ask questions and recognize expertise outside traditional academic credentials.',
      pullQuote:
        'Before asking how technology can help a community, first learn the strength and wisdom already living there.',
    },
    {
      number: '05',
      id: 'ethical-ai',
      title: 'Human-Centered & Ethical AI Engineering',
      contextTag: 'Team Crocodilo Hous · OndaClara',
      reflection:
        'Developing OndaClara alongside Dr. Sanethia Thomas and Team Crocodilo Hous grounded my Computer Science education in ethics and inclusion. Responsible engineering starts by asking who a complicated interface might leave out and how thoughtful accessibility turns good intentions into genuinely useful tools.',
      pullQuote:
        'The hardest engineering questions are not about what a model can generate. They are about who the system serves and who it protects.',
    },
  ] as SkillItem[],
};

export const AFTERMATH_CONTENT = {
  eyebrow: 'Looking Ahead',
  heroImage: '/media/ocean-sunrise-horizon.jpg',
  heroAlt: 'Sunrise glow over calm ocean waves meeting the shoreline',
  heroHeadline: 'Now what?',
  heroSubline: 'Carrying global fieldwork forward into my UF coursework and future software engineering career.',
  sectionTitle: 'Final Thoughts',
  byline: 'Ryan Juergens · Computer Science, Class of 2028 · UF International Scholar',
  readingTime: '4 min read',
  pullQuoteBreak:
    'Behind every dataset is a neighborhood with a voice of its own, and the best engineering begins by listening.',
  signatureRoute: 'Sarasota  →  Gainesville  →  São Paulo',
  sections: [
    {
      numeral: '§ I',
      heading: 'Returning home with a wider lens',
      paragraphs: [
        'Returning from Brazil to Gainesville felt less like closing a chapter and more like adjusting the focus on a camera lens. My coursework and software projects at the University of Florida looked identical on paper, yet the way I read every problem statement had fundamentally shifted. Once you have sat across from residents in Recanto dos Humildes and listened to them describe what a reliable water report means for their street, it becomes impossible to treat users as abstract personas on a whiteboard.',
        'That perspective is the lasting gift of the UF International Scholars Program. Travel can easily stay a collection of photographs, but structured reflection alongside mentors like Dr. Sanethia Thomas, campus b, and the organizers at Agência Queixadas turned a December fieldwork program into an enduring compass for how I want to practice Computer Science.',
      ],
    },
    {
      numeral: '§ II',
      heading: 'From listening to responsible engineering',
      paragraphs: [
        'Building OndaClara with Zion, Bia, Lucas, and Isabella on Team Crocodilo Hous taught me that the highest compliment software can receive is that someone feels respected when using it. Focusing on community-driven reporting and meeting neighbors inside WhatsApp were not secondary polish items. They were the core engineering work.',
        'Moving forward in my technical coursework and internships, I want to keep testing AI and web systems against two simple questions: Does this lower barriers for everyday users, and were the people most affected brought into the design process early enough to shape it?',
      ],
    },
    {
      numeral: '§ III',
      heading: 'Campus mentorship and what comes next',
      paragraphs: [
        'On campus at UF, my next step is paying forward the encouragement that got me on the plane in the first place. Many Computer Science and engineering students assume study abroad does not fit cleanly into a rigorous technical schedule. By sharing my ePortfolio and mentoring younger students exploring ISP, I hope to make global engagement feel within reach for more Gators.',
        'As I work toward graduating in May 2028, I am looking toward roles in software engineering and human-centered AI where technical rigor supports real human outcomes, especially in civic technology and accessible digital infrastructure. Wherever my career takes me after Florida, the lessons from Brazil will travel with me: build with humility, and never forget the people on the other side of the screen.',
      ],
    },
  ] as AftermathSection[],
};
