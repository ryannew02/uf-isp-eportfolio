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

export interface GalleryItem {
  id: string;
  figure: string;
  type: 'image' | 'video';
  src: string;
  poster?: string;
  alt: string;
  caption: string;
  location: string;
  date: string;
  orientation: 'landscape' | 'portrait';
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
  partnersAndMentors: {
    label: string;
    names: string[];
  }[];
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
  // Drop your resume PDF at public/resume.pdf — the About page checks /resume.pdf automatically.
  resumePath: '/resume.pdf',
  // TODO: Update with your preferred contact email if it ever changes.
  contactEmail: 'Ryanjuergens@mail.com',
} as const;

export const SOCIAL_LINKS: SocialLinkItem[] = [
  {
    id: 'linkedin',
    label: 'LinkedIn',
    // TODO: Replace with your direct LinkedIn profile URL (e.g., https://www.linkedin.com/in/ryan-juergens)
    href: 'https://www.linkedin.com/search/results/all/?keywords=Ryan%20Juergens%20University%20of%20Florida',
    displayText: 'Ryan Juergens on LinkedIn',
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
    'A Computer Science student from Sarasota, Florida discovering what happens when engineering starts with humility, cross-cultural listening, and community trust.',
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
    image: '/media/rio-hillside-golden-hour.jpg',
    imageAlt: 'Golden hour sunlight across hillside neighborhoods in Rio de Janeiro with Corcovado in the distance',
    photoLocation: 'Rio de Janeiro · Brazil',
    pillars: [
      {
        label: 'Community-Driven Reporting',
        detail: 'Empowering residents to document water issues and fuel collective neighborhood advocacy',
      },
      {
        label: 'Built With Accessibility in Mind',
        detail: 'Clear, multilingual, mobile-first design usable by neighbors of every age and background',
      },
      {
        label: 'WhatsApp Bot',
        detail: 'Meeting neighbors inside the everyday messaging app they already use daily',
      },
    ],
    liveUrl: 'https://ondaclara-water.cloud.run',
  },
  highlights: [
    {
      id: 'about-me',
      chapter: '01',
      eyebrow: 'Background & Field Notes',
      title: 'About Me & Through a Camera Lens',
      summary:
        'From Sarasota, Florida to Gainesville and Brazil—my personal story, resume folio, first global turning point, and visual gallery.',
      to: '/about',
      ctaLabel: 'Read my story',
      image: '/media/christ-the-redeemer.jpg',
      imageAlt: 'Christ the Redeemer under a vivid blue Brazilian sky',
    },
    {
      id: 'brazil-ondaclara',
      chapter: '02',
      eyebrow: 'Study Abroad & AI Engineering',
      title: 'Global Experiences & OndaClara',
      summary:
        'Fieldwork in São Paulo and Recanto dos Humildes, community partners, UF coursework, and an interactive look inside OndaClara.',
      to: '/experiences',
      ctaLabel: 'Explore Brazil fieldwork',
      image: '/media/uf-brazil-cohort.jpg',
      imageAlt: 'UF in Brazil cohort holding the University of Florida flag',
    },
    {
      id: 'skills-learned',
      chapter: '03',
      eyebrow: 'Five Global Competencies',
      title: 'What I Learned Abroad',
      summary:
        'Adaptability, independence, resilience, cultural awareness, and human-centered, ethical AI engineering forged outside my comfort zone.',
      to: '/skills',
      ctaLabel: 'See skills learned',
      image: '/media/rio-hillside-golden-hour.jpg',
      imageAlt: 'Golden sunlight overlooking Brazilian hillside neighborhoods',
    },
    {
      id: 'the-aftermath',
      chapter: '04',
      eyebrow: 'Reflective Synthesis',
      title: 'The Aftermath: Now What?',
      summary:
        'A long-form essay connecting community listening in Brazil to UF mentorship, campus leadership, and my path beyond May 2028.',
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
    caption: 'Looking up at Corcovado — perspective gained during UF in Brazil, Dec 2026',
  },
  storyParagraphs: [
    "Growing up in Sarasota, Florida, I was drawn early to how systems work—taking apart ideas, writing code, and figuring out how digital tools can remove friction from people's daily lives. Arriving at the University of Florida to study Computer Science surrounded me with ambitious builders, yet I quickly realized that technical skill alone never tells you which problems truly matter.",
    "The International Scholars Program offered the bridge I was searching for: pairing engineering rigor with intercultural dialogue, global fieldwork, and honest self-reflection. Rather than treating study abroad as a detour from Computer Science, ISP showed me how international immersion sharpens it.",
    "Traveling to Brazil in December 2026 reshaped every assumption I carried about innovation. Listening to residents, local organizers, and Brazilian teammates taught me that meaningful technology doesn't arrive with all the answers—it begins with humility, trust, and designing alongside the communities who know their needs best.",
  ],
  firstGlobalExperience: {
    eyebrow: 'Turning Point',
    title: 'My First Global Experience',
    location: 'Rio de Janeiro, Brazil · Dec 2026',
    image: '/media/rio-hillside-golden-hour.jpg',
    alt: 'Warm golden light across hillside neighborhoods in Rio de Janeiro with Corcovado in the distance',
    caption: 'Late-afternoon light over Rio de Janeiro—part of our UF in Brazil journey.',
    pullQuote:
      "The goal stopped being 'build an impressive AI demo' and became 'build something a neighbor can actually use in thirty seconds, in their own language, without barriers.'",
    paragraphs: [
      "Boarding the flight to Brazil for UF in Brazil: Developing Innovative Housing Solutions with AI marked my first time applying computer science in an international community setting. Almost immediately, the scale, warmth, and complexity of São Paulo and its periphery neighborhoods turned abstract conversations about housing and infrastructure into vivid human stories.",
      "What stayed with me most wasn't any landmark—it was sitting with residents of Recanto dos Humildes and local leaders at Agência Queixadas, hearing firsthand how everyday water interruptions affect families, elders, and small businesses. Listening closely revealed why formal reporting portals fail: account walls, text-dense forms, and unfamiliar platforms quietly shut out the very people they claim to serve.",
      "That shift—from building for a syllabus rubric to building alongside a living community—is the moment my global identity truly began.",
    ],
  },
  gallery: {
    eyebrow: 'Visual Field Notes',
    title: 'My Life Through a Camera Lens...',
    intro:
      'Frames from my global learning journey—moments of Gator fellowship, hillside golden hours, and quiet coastal mornings. Select any frame to enter the full-screen gallery.',
    // TODO: Add more personal photos or short .mp4 clips to public/media/ and append entries here.
    items: [
      {
        id: 'uf-cohort',
        figure: 'FIG. 01',
        type: 'image',
        src: '/media/uf-brazil-cohort.jpg',
        alt: 'UF in Brazil cohort holding the University of Florida flag on a sunny terrace',
        caption:
          'Gators abroad: our UF in Brazil cohort alongside Dr. Sanethia Thomas, holding the University of Florida banner high above the hills.',
        location: 'Brazil · UF in Brazil Cohort',
        date: 'December 2026',
        orientation: 'landscape',
      },
      {
        id: 'cristo-redentor',
        figure: 'FIG. 02',
        type: 'image',
        src: '/media/christ-the-redeemer.jpg',
        alt: 'Christ the Redeemer statue photographed under a clear deep blue sky',
        caption:
          'Standing beneath Cristo Redentor under a cloudless sky—a pause to take in the scale of the journey and the mentors who made it possible.',
        location: 'Corcovado · Rio de Janeiro',
        date: 'December 2026',
        orientation: 'portrait',
      },
      {
        id: 'atlantic-sunrise',
        figure: 'FIG. 03',
        type: 'image',
        src: '/media/ocean-sunrise-horizon.jpg',
        alt: 'Warm orange sun rising over gentle ocean waves reflecting amber light onto wet sand',
        caption:
          'First light over the Atlantic horizon—quiet mornings that gave space to journal, process fieldwork, and ask what comes next.',
        location: 'Atlantic Coast · Brazil',
        date: 'December 2026',
        orientation: 'portrait',
      },
      {
        id: 'hillside-golden-hour',
        figure: 'FIG. 04',
        type: 'image',
        src: '/media/rio-hillside-golden-hour.jpg',
        alt: 'Golden hour panoramic view of hillside neighborhoods in Rio de Janeiro with Corcovado silhouetted in the distance',
        caption:
          'Golden hour across hillside communities in Rio de Janeiro—a vivid reminder of architectural ingenuity, resilience, and neighborhood pride.',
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
    'International learning comes alive where academic inquiry meets community partnership. Here is the fieldwork, collaboration, and coursework shaping my journey as a UF International Scholar.',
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
      secondaryImage: '/media/rio-hillside-golden-hour.jpg',
      secondaryAlt: 'Hillside neighborhoods in Rio de Janeiro glowing in warm golden hour sunlight',
      secondaryCaption:
        'Golden hour over hillside neighborhoods in Rio de Janeiro, Brazil—part of our broader UF in Brazil reflections on housing equity and community-led infrastructure.',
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
      narrative: [
        "In December 2026, I traveled to São Paulo and the periphery community of Recanto dos Humildes with the University of Florida's 'Developing Innovative Housing Solutions with AI' program, led by Dr. Sanethia Thomas in partnership with the UF International Center and campus b. Rather than arriving with a pre-packaged software pitch, our cohort began by listening—walking the neighborhood, meeting residents, and learning from grassroots leaders at Agência Queixadas.",
        "Through those conversations, one recurring reality stood out clearly: reliable water access and transparent reporting channels directly shape housing dignity and everyday community health. Yet formal reporting systems are frequently buried behind complicated portals, account walls, or dense bureaucratic forms that exclude older residents or neighbors with limited literacy or uneven connectivity.",
        "Working alongside my teammates on Team Crocodilo Hous—Zion, Bia, Lucas, and Isabella—we channeled those insights into OndaClara ('Sua voz, Sua comunidade.'). Every engineering decision was shaped around community-driven reporting and universal accessibility: straightforward multilingual reporting built for everyday phones, inclusive design choices that welcome residents of every age and background, a WhatsApp Bot meeting neighbors in the messaging app they already open daily, and structured Community Reports that help the neighborhood advocate with collective evidence.",
      ],
      projectSpotlight: {
        name: 'OndaClara',
        tagline: '“Sua voz, Sua comunidade.”',
        badge: 'Featured Project Spotlight',
        summary:
          'An independent, multilingual water reporting and advocacy platform crafted for universal accessibility and with a focus on community driven change—combining community-driven web reporting, inclusive design, a WhatsApp Bot, and neighborhood-level insights.',
        liveUrl: 'https://ondaclara-water.cloud.run',
        repoUrl: 'https://github.com/ryannew02/voicebox-complaints',
        capabilities: [
          {
            id: 'community-reporting',
            index: '01',
            label: 'Community-Driven Reporting',
            headline: 'Turning Resident Voices Into Collective Action',
            description:
              'Residents can quickly document water outages, pressure drops, or quality concerns in their own language, building a shared record owned by and serving the neighborhood.',
            impactNote: 'Built from direct conversations with Recanto dos Humildes residents and Agência Queixadas.',
          },
          {
            id: 'accessibility',
            index: '02',
            label: 'Built With Accessibility in Mind',
            headline: 'Inclusive, Multilingual, Low-Friction Design',
            description:
              'Clear visual hierarchy, plain-language prompts, multilingual support, and lightweight mobile layouts ensure neighbors of every age, ability, and connectivity level can participate.',
            impactNote: 'Centers universal usability and human dignity over complicated bureaucratic portals.',
          },
          {
            id: 'whatsapp-bot',
            index: '03',
            label: 'WhatsApp Bot',
            headline: 'Reporting Inside Everyday Chat',
            description:
              'A dedicated WhatsApp Bot lets neighbors submit water issues directly inside everyday chat—no extra app install or complicated onboarding required.',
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
            'Human-centered AI engineering, community-engaged fieldwork, and cross-cultural team design in São Paulo.',
          icon: 'cpu',
        },
        {
          code: 'UF ISP Pathway',
          title: 'Global Learning & Intercultural Reflection',
          term: '2026 – 2028',
          focus:
            'Connecting international immersion, global citizenship, and ethical computing across the UF International Scholars Program.',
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
        'Add your first reflection paragraph here describing the context, goals, and intercultural discoveries of this experience.',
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
  heroHeadline: 'Fieldwork changes how you think, listen, and build.',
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
        'Working across languages, unfamiliar transit systems, and evolving fieldwork schedules in São Paulo taught me to stay composed when plans shift. When community feedback in Recanto dos Humildes revealed that a standard web form would leave neighbors behind, our team pivoted cleanly toward community-driven reporting, accessibility-first design, and a WhatsApp Bot.',
      pullQuote:
        'Adaptability isn’t compromising your standards—it’s listening closely enough to let reality improve your design.',
    },
    {
      number: '02',
      id: 'independence',
      title: 'Independence',
      contextTag: 'International Fieldwork · Ownership',
      reflection:
        'Stepping away from familiar routines in Gainesville and Sarasota pushed me to take full ownership of my learning, logistics, and technical decisions abroad. Navigating a new country while shipping working software under tight timelines built quiet confidence in my ability to show up prepared wherever I land.',
      pullQuote:
        'Confidence grows fastest in the moments where no one hands you a roadmap and you figure out the next step anyway.',
    },
    {
      number: '03',
      id: 'resilience',
      title: 'Resilience',
      contextTag: 'Recanto dos Humildes · Persistence',
      reflection:
        'Building meaningful tools under real-world conditions brings inevitable friction—uneven connections, late-night debugging, and sobering conversations about systemic inequities that software alone cannot solve. Witnessing the persistence of Recanto dos Humildes residents reframed resilience as steady, collective care rather than pushing through alone.',
      pullQuote:
        'True resilience means staying grounded in purpose even when the problem is larger than a single sprint.',
    },
    {
      number: '04',
      id: 'cultural-awareness',
      title: 'Cultural Awareness',
      contextTag: 'Agência Queixadas · Shared Respect',
      reflection:
        'Collaborating with Brazilian teammates, Agência Queixadas organizers, and local families reminded me that communication reaches far beyond translating words. Respecting local norms, hospitality, and neighborhood history transformed how I ask questions, share credit, and recognize expertise outside academic credentials.',
      pullQuote:
        'Before asking how technology can help a community, first learn the strength and wisdom already living there.',
    },
    {
      number: '05',
      id: 'ethical-ai',
      title: 'Human-Centered & Ethical AI Engineering',
      contextTag: 'Team Crocodilo Hous · OndaClara',
      reflection:
        'Developing OndaClara alongside Dr. Sanethia Thomas and Team Crocodilo Hous grounded my Computer Science education in ethics and inclusion. Responsible AI and software engineering demand asking who might be excluded by complicated interfaces, how community-driven reporting empowers neighborhood voices, and how accessibility features turn good intentions into dignified tools.',
      pullQuote:
        'The hardest engineering questions aren’t about what a model can generate—they’re about who the system serves and who it protects.',
    },
  ] as SkillItem[],
};

export const AFTERMATH_CONTENT = {
  eyebrow: 'Looking Ahead',
  heroImage: '/media/ocean-sunrise-horizon.jpg',
  heroAlt: 'Sunrise glow over calm ocean waves meeting the shoreline',
  heroHeadline: 'Now what?',
  heroSubline: 'Carrying global fieldwork forward—at UF, in software engineering, and as a citizen of the world.',
  sectionTitle: 'Final Thoughts',
  byline: 'Ryan Juergens · Computer Science, Class of 2028 · UF International Scholar',
  readingTime: '4 min read',
  pullQuoteBreak:
    'Behind every dataset is a neighborhood with a voice of its own—and the best engineering begins by listening.',
  signatureRoute: 'Sarasota  →  Gainesville  →  São Paulo',
  sections: [
    {
      numeral: '§ I',
      heading: 'Returning home with a wider lens',
      paragraphs: [
        'Returning from Brazil to Gainesville felt less like closing a chapter and more like adjusting the focus on a camera lens. The lectures, data structures, and software projects at the University of Florida looked identical on paper, yet the way I read every prompt and problem statement had fundamentally shifted. Once you have sat across from residents in Recanto dos Humildes and listened to them describe what a reliable water report means for their street, it becomes impossible to treat users as abstract personas on a whiteboard.',
        'That perspective is the lasting gift of the UF International Scholars Program. Travel can easily remain a collection of photographs, but structured reflection—paired with community-engaged mentors like Dr. Sanethia Thomas, campus b, and the organizers at Agência Queixadas—turned a December fieldwork program into an enduring compass for how I want to practice Computer Science.',
      ],
    },
    {
      numeral: '§ II',
      heading: 'From listening to responsible engineering',
      paragraphs: [
        'Building OndaClara with Zion, Bia, Lucas, and Isabella on Team Crocodilo Hous taught me that the highest compliment a piece of software can receive is that someone feels respected when they use it. Designing for community-driven reporting, building with universal accessibility in mind, and meeting neighbors inside WhatsApp were not secondary polish items—they were the core engineering work.',
        'Moving forward in my technical coursework and internships, I want to keep testing AI and web systems against those same ethical questions: Does this lower barriers or raise them? Does it respect every resident by default? Were the people most affected invited into the design process early enough to change its direction?',
      ],
    },
    {
      numeral: '§ III',
      heading: 'Mentorship, campus leadership, and what comes next',
      paragraphs: [
        'On campus at UF, my next step is paying forward the encouragement that got me on the plane in the first place. Many Computer Science and engineering students assume study abroad doesn’t fit cleanly into a rigorous technical schedule. By sharing my ePortfolio, mentoring younger students exploring ISP, and continuing to collaborate across disciplines, I hope to make global engagement feel within reach for more Gators.',
        'As I work toward graduating in May 2028, I am looking toward roles in software engineering and human-centered AI where technical rigor serves tangible human outcomes—whether in civic technology, accessible digital infrastructure, or globally collaborative product teams. Wherever my career takes me after Florida, the lessons from Brazil will travel with me: stay curious, build with humility, and never forget the people on the other side of the screen.',
      ],
    },
  ] as AftermathSection[],
};
