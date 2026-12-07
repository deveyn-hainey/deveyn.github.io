/* ==========================================================================
   Profile data: the single source of truth for every bio, timeline, resume,
   education, certification, photo, "More about me", "Happy to yap about"
   and archive entry rendered by the Profile drawer, About / Resume /
   Archive / Contact windows, Carousel tabs and full pages.

   Copy is stored HTML-ready (entities such as &amp; are intentional).
   Where a full page shows a richer variant of the same entry, the entry
   carries both: `summary` / `detail` (timeline) or `text` / `pageText`
   (bio paragraphs, resume bullets).
   ========================================================================== */

import { ALL_PROJECTS } from './projects.js';

/** Staggered word-by-word hover note under the brand button. */
export const BRAND_NOTE_WORDS = [
  { t: 'Hi,', hi: true }, { t: "I'm", hi: true }, { t: 'Deveyn.', hi: true },
  { t: 'Based' }, { t: 'in' }, { t: 'Denver,' }, { t: 'CO.' },
  { t: 'I' }, { t: 'build' }, { t: 'AI' }, { t: 'systems,' }, { t: 'data' },
  { t: 'products,' }, { t: 'and' }, { t: 'playful' }, { t: 'tools' },
  { t: 'at' }, { t: 'the' }, { t: 'intersection' }, { t: 'of' },
  { t: 'product' }, { t: 'and' }, { t: 'engineering.' },
  { t: 'Still' }, { t: 'beta-testing' }, { t: 'my' },
  { t: 'chocolate' }, { t: 'chip' }, { t: 'cookie' }, { t: 'recipe.' }
];

/** Identity pills (each view lists them in its own order). */
export const PROFILE_PILLS = {
  role: 'AI Engineer @ bet365',
  previous: 'Previously Quizlet',
  location: 'Denver, CO',
  school: 'CU Denver CS'
};

/** Short intro shown in the photo-filled Profile drawer. */
export const PROFILE_INTRO = 'AI Engineer at bet365 based in Denver, Colorado. I love sitting at the intersection of AI, data, and product, turning ambitious ideas into systems and interfaces that actually feel fun to use.';

/** Hero tagline on the full About page. */
export const ABOUT_TAGLINE = 'AI, data, and product engineer building reliable ML systems and interfaces that feel genuinely fun to use.';

/** "My Story" paragraphs (About window, Carousel tab & full page). */
export const ABOUT_BIO = [
  {
    text: "I'm an AI, data, and product engineer based in Denver, Colorado, currently working as an AI Engineer at bet365 and focused on turning messy data and models into systems that genuinely help people."
  },
  {
    text: 'Previously at <a href="#work/quizlet-ai" data-open-study="quizlet-ai">Quizlet</a>, I grew from a data science research assistant into an AI &amp; ML Engineer working across grading models, inference latency, search relevance, and LLM quality evaluation for 60M+ students.',
    pageText: 'Previously at <a href="#work/quizlet-ai" data-open-study="quizlet-ai">Quizlet</a>, I grew from a data science research assistant into an AI &amp; ML Engineer working across written grading models, inference latency, search relevance, diagram study engines, and LLM quality evaluation for 60M+ students.'
  },
  {
    text: 'Outside of work, I build interactive AI prototypes, computer-vision sports tools, and privacy-first web apps, and spend weekends hiking Colorado trails or iterating on a perpetually in-beta chocolate chip cookie recipe.'
  }
];

/**
 * Work history, newest first. Drives BOTH the About experience timeline
 * (shortOrg / shortTitle / timelineDate / summary / detail / studies) and the
 * Resume blocks (org / location / title / dates / bullets).
 * A bullet's `study` adds a "Case study" jump link on the full Resume page.
 */
export const EXPERIENCE_DATA = [
  {
    org: 'bet365',
    location: 'Denver, Colorado',
    roles: [
      {
        title: 'AI Engineer',
        dates: '2026 – Present',
        timelineDate: '2026 – Now',
        summary: 'Building AI-powered systems, applied ML prototypes, and product intelligence tools across sports and consumer experiences.',
        bullets: [
          { text: 'Designing and building AI-powered features, applied ML prototypes, and interactive product experiences across sports and consumer workflows.' },
          { text: 'Developing evaluation frameworks, data-driven personalization research, and production-minded AI tooling in partnership with product and engineering teams.' }
        ]
      }
    ]
  },
  {
    org: 'Quizlet',
    location: 'Denver, Colorado',
    roles: [
      {
        title: 'Engineer, AI &amp; ML',
        dates: 'July 2025 – June 2026',
        timelineDate: '2025 – 2026',
        summary: 'Owned validation for next-gen AI written grading (κ 0.44 to 0.58), cut study-service tail latency by &gt;50%, and built LLM quality evaluation frameworks.',
        detail: 'Owned validation for next-gen AI written grading (κ 0.44 to 0.58), cut study-service tail latency by &gt;50%, enabled multi-sided diagram flashcards, and built LLM quality evaluation frameworks across 5,200+ distractors.',
        studies: [
          { id: 'quizlet-ai', label: 'AI Grading' },
          { id: 'quizlet-diagrams-latency', label: 'Diagrams &amp; Latency' }
        ],
        bullets: [
          {
            text: 'Prioritized and drove latency improvement initiatives for a high-traffic AI service serving 60M+ users, cutting large-payload inference tail latency by over 50%.',
            pageText: 'Prioritized and drove latency improvement initiatives for a high-traffic AI service serving 60M+ users, cutting large-payload inference tail latency by over 50% and enabling multi-sided diagram flashcards.',
            study: 'quizlet-diagrams-latency'
          },
          { text: 'Defined infrastructure and model evaluation strategy for a next-generation self-hosted AI grading platform, lifting grading accuracy from κ 0.44 to 0.58 at 68ms p95 peak latency.', study: 'quizlet-ai' },
          { text: 'Led delivery of LLM-powered explanation experiences using OpenAI and Gemini models, partnering across product, engineering, and AI teams.' },
          { text: 'Built AI quality metrics and evaluation frameworks across 5,200+ study questions, uncovering quality gaps and expanding eligibility across +228M terms per month.', study: 'quizlet-quality' }
        ]
      },
      {
        title: 'Machine Learning Associate',
        dates: 'September 2024 – July 2025',
        timelineDate: '2024 – 2025',
        summary: 'Built search quality metrics and ranking experiments contributing to a 25% lift in search adoption across study sets.',
        detail: 'Built search quality metrics, Vertex AI Search validation, and ranking experiments contributing to a 25% lift in search adoption across study sets.',
        studies: [
          { id: 'quizlet-search', label: 'Quizlet Search' }
        ],
        bullets: [
          { text: 'Established search quality metrics and evaluation frameworks that identified ranking opportunities, contributing to a 25% increase in search adoption.', study: 'quizlet-search' },
          { text: 'Drove experimentation, algorithm evaluation, and product analytics across search, recommendations, and adaptive learning experiences.' },
          { text: 'Built dashboards and behavioral insights on engagement, search patterns, and retention to guide product strategy.' }
        ]
      },
      {
        title: 'Content Discovery (Data Science) Research Assistant',
        shortTitle: 'Data Science Research Assistant',
        dates: 'June 2023 – September 2024',
        timelineDate: '2023 – 2024',
        summary: 'Analyzed terabytes of learner behavior data, lifting search relevance by 20% and textbook discovery quality by 40%.',
        bullets: [
          { text: 'Analyzed terabytes of learner behavior data to identify friction points and prioritize product improvements, contributing to a 20% lift in key performance metrics.' },
          { text: 'Partnered with engineering and data science teams to improve search relevance and recommendation quality by 20%.' },
          { text: 'Defined ranking requirements and success metrics for textbook content discovery, improving search result quality by 40%.' }
        ]
      }
    ]
  },
  {
    org: 'University of Colorado Denver',
    shortOrg: 'CU Denver',
    location: 'Denver, Colorado',
    roles: [
      {
        title: 'Assistant Researcher',
        dates: 'September 2024 – May 2025',
        timelineDate: '2024 – 2025',
        summary: 'EUReCA Grant recipient. Co-developed PhishSense, an AI phishing detection and explanation Gmail add-on.',
        detail: 'EUReCA Grant recipient. Co-developed PhishSense, an AI phishing detection and plain-English explanation Gmail add-on tested by 30+ faculty and students.',
        studies: [
          { id: 'phishsense', label: 'PhishSense' }
        ],
        bullets: [
          { text: 'Orchestrated proof-of-concept security tools tested by 30+ faculty and students, delivering technical reports and presentations to academic and industry audiences.' },
          { text: 'Awarded the EUReCA Grant for co-developing PhishSense, an AI-powered Gmail add-on that detects phishing threats, explains its reasoning, and surfaces an insights dashboard.', study: 'phishsense' }
        ]
      }
    ]
  },
  {
    org: 'Publicis Sapient',
    location: 'Chicago, Illinois',
    roles: [
      {
        title: 'Product Management Intern',
        dates: 'June 2024 – August 2024',
        timelineDate: 'Summer 2024',
        summary: 'Led delivery of a Fortune 500 GenAI analytics chatbot, designing 40+ concepts and hitting 95% on-time delivery.',
        bullets: [
          { text: 'Led delivery of a Fortune 500 GenAI analytics proof-of-concept that improved business intelligence efficiency by 15%.' },
          { text: 'Owned roadmap execution and stakeholder alignment across design and engineering, achieving 95% on-time milestone delivery and designing 40+ product concepts.' }
        ]
      }
    ]
  },
  {
    org: 'Lockheed Martin',
    location: 'Littleton, Colorado',
    roles: [
      {
        title: 'Space Tech · Software Engineering Intern',
        shortTitle: 'Software Engineering Intern',
        dates: 'April 2020 – November 2020',
        timelineDate: '2020',
        summary: 'Led a 360° VR onboarding training platform for Space Tech and drove +76% usability efficiency gains.',
        bullets: [
          { text: 'Led development and launch of a 360° VR employee onboarding platform, securing buy-in from five leadership stakeholders through live demos.' },
          { text: 'Drove usability improvements across enterprise systems, increasing accessibility and user efficiency by 76%.' }
        ]
      }
    ]
  }
];

export const EDUCATION_DATA = {
  school: 'University of Colorado Denver',
  location: 'Denver, Colorado',
  degree: 'Bachelor of Science in Computer Science',
  degreeShort: 'BS Computer Science',
  minor: 'Minor in Data Science',
  certificate: 'Certificate in Cybersecurity'
};

/** `chip` is the compact label (About education chips); `name` is the full resume name. */
export const CERTIFICATIONS = [
  { chip: 'SAFe 6.0 POPM', name: 'SAFe 6.0 POPM' },
  { chip: 'CompTIA Security+', name: 'CompTIA Security+' },
  { chip: 'GCP GenAI', name: 'GCP GenAI for Developers' },
  { chip: 'SQL', name: 'Udacity SQL' }
];

/** Resume "Skills & Certifications" cards. */
export const SKILLS_SUMMARY = [
  {
    title: 'AI &amp; Engineering',
    text: 'Python, TypeScript, SQL, FastAPI, React, Next.js, Three.js, OpenAI, Claude, Gemini, vLLM, YOLO, ONNX, Cloudflare Workers'
  },
  {
    title: 'Data &amp; Infrastructure',
    text: 'BigQuery, dbt, Airflow, SQLite, D1, Datadog, GrowthBook, Periscope, GCP, A/B Testing, LLM Evaluation'
  },
  {
    title: 'Product &amp; Certifications',
    text: `Product Strategy, Roadmapping, Figma, Jira · ${CERTIFICATIONS.map(c => c.name).join(', ')}`
  }
];

export const PROFILE_PHOTOS = [
  { src: 'assets/photo-coast.jpg', title: 'Oregon Coast', sub: 'Yaquina Head', span: true, pos: 'center 62%' },
  { src: 'assets/photo-grad.jpg', title: 'CU Denver', sub: 'CS Graduation', pos: 'center 18%' },
  { src: 'assets/photo-eureca.jpg', title: 'PhishSense @ EUReCA', sub: 'Research showcase', pos: 'center 22%' },
  { src: 'assets/photo-trail.jpg', title: 'Colorado trails', sub: 'Alpine pine hike', pos: 'center 36%' },
  { src: 'assets/photo-overlook.jpg', title: 'Mountain overlook', sub: 'Green peaks & sun', pos: 'center 25%' },
  { src: 'assets/photo-tetons.jpg', title: 'Grand Tetons', sub: 'Mirror lake views', pos: 'center 52%' },
  { src: 'assets/photo-oahu.jpg', title: 'Turquoise cliffs', sub: 'Island coastline', pos: 'center 55%' },
  { src: 'assets/photo-ocean-rain.jpg', title: 'Pacific overlook', sub: 'Rainy coast day', pos: '70% 65%' },
  { src: 'assets/photo-elk.jpg', title: 'Yellowstone', sub: 'Golden hour wildlife', pos: 'center 58%' },
  { src: 'assets/photo-cenote.jpg', title: 'Underground cenote', sub: 'Glassy reflections', pos: 'center 50%' },
  { src: 'assets/photo-valley.jpg', title: 'River valley', sub: 'Stormy skies', pos: 'center 62%' }
];

/**
 * "More about me" bento cards (Profile drawer & full About page).
 * `icon` keys map to the shared SVG icon set in ui/sections.js.
 */
export const MORE_ABOUT_ME = [
  {
    cls: 'fc-summits',
    icon: 'summit',
    title: 'Chasing summits',
    meta: 'Front Range',
    desc: 'Living in Colorado means weekends belong on alpine trails. The best debugging sessions usually happen miles from Wi-Fi.',
    widget: { type: 'ridge' }
  },
  {
    cls: 'fc-cookie',
    icon: 'cookie',
    title: 'Cookie Beta v1.4',
    meta: 'v1.4 · beta',
    desc: 'Perpetually iterating on the chocolate chip cookie: browned butter, cold dough chill, dark chocolate chunks, and flaky sea salt.',
    widget: { type: 'chips', items: ['Browned butter', '24h chill', 'Flaky salt'] }
  },
  {
    cls: 'fc-art',
    icon: 'art',
    title: 'Painting &amp; travel',
    meta: 'CO · OR · HI · WY',
    desc: 'Always collecting inspiration from new cities, coastal overlooks, local food spots, and late-night canvas experiments.',
    widget: { type: 'palette', colors: ['#38bdf8', '#f472b6', '#fb923c', '#34d399', '#818cf8'], label: 'favorite palette' }
  },
  {
    cls: 'fc-build',
    icon: 'build',
    title: 'Always building',
    meta: `${ALL_PROJECTS.length} shipped`,
    liveDot: true,
    desc: 'From 3D agent offices and computer-vision soccer boards to encrypted finance vaults, I love shipping interactive tools from scratch.',
    widget: { type: 'chips', items: ['3D Web', 'Vision AI', 'Zero-Knowledge'] }
  }
];

/** Contact "Don't want to talk about AI? I would be happy to yap about:" accordions. */
export const YAP_TOPICS = [
  {
    badge: 'summit',
    title: 'Colorado hiking trails',
    preview: 'Always looking for a new Front Range summit or alpine lake to trade recommendations on.',
    intro: 'Best way to debug a tough engineering problem is five miles up a trail with zero cell service.',
    polaroids: [
      { src: 'assets/photo-trail.jpg', alt: 'Hiking in Colorado', pos: 'center 35%' },
      { src: 'assets/photo-tetons.jpg', alt: 'Grand Tetons' },
      { src: 'assets/photo-elk.jpg', alt: 'Yellowstone wildlife' }
    ]
  },
  {
    badge: 'cookieBadge',
    badgeClass: 'cookie',
    title: 'The chocolate chip cookie beta',
    preview: 'Perpetually iterating on ratio, chill time, and browned butter. Still accepting test tasters.',
    intro: 'Current baking changelog:',
    changelog: [
      ['v0.9', 'Browned butter + dark brown sugar'],
      ['v1.2', '24-hour cold dough rest'],
      ['v1.4', 'Chopped dark chocolate + flaky sea salt']
    ]
  },
  {
    badge: 'art',
    title: 'Traveling &amp; painting',
    preview: 'Collecting new cities, local food spots, and the occasional canvas project back home.',
    intro: 'A few snapshots from trips and painting nights:',
    polaroids: [
      { src: 'assets/photo-coast.jpg', alt: 'Oregon Coast', pos: 'center 60%' },
      { src: 'assets/photo-oahu.jpg', alt: 'Island coastline' },
      { src: 'assets/photo-paint.jpg', alt: 'Painting project' }
    ]
  }
];

/** Portfolio evolution archive (Archive window, Carousel tab & full page). */
export const ARCHIVE_ERAS = [
  {
    id: 'v3',
    date: 'December 2026',
    version: 'v3.0 · Current',
    current: true,
    color: '#818cf8',
    title: 'Interactive Playground & Gallery',
    desc: 'Reimagined the entire portfolio as a tactile dual-mode workspace on an architectural graph-paper canvas: a Fidget mode physics playground with smiling halftone spheres, a full-bleed Carousel gallery, custom brand-style project marks, real embedded project screenshots, 3D case studies with scroll-reactive friends, and a photo-filled personal profile.',
    shots: [
      { src: 'assets/archive/archive-v3-fidget.jpg', cap: 'Fidget mode playground with smiling physics spheres' },
      { src: 'assets/archive/archive-v3-carousel.jpg', cap: 'Carousel mode with full-bleed framed gallery tabs' }
    ],
    tags: ['Vanilla JS Physics', 'Inter Typography', 'Dual Modes', '22 Projects', 'Zero Build']
  },
  {
    id: 'v2',
    date: 'June 2026',
    version: 'v2.0 · Digital Forest',
    current: false,
    color: '#10b981',
    title: 'Colorado Digital Forest',
    desc: 'My first full custom HTML, CSS, and JavaScript redesign inspired by Colorado trails. Introduced a warm cream canvas, deep pine green top bar, oversized 860px pine tree and wildlife silhouettes, a dedicated Resume tab, and "The Trails" numbered project cards highlighting Quizlet AI & ML systems.',
    shots: [
      { src: 'assets/archive/archive-v2-home.jpg', cap: 'Digital Forest hero with Colorado pine silhouettes' },
      { src: 'assets/archive/archive-v2-projects.jpg', cap: '"The Trails" numbered project showcase' }
    ],
    tags: ['HTML / CSS / JS', 'Pine Silhouettes', 'Tabbed Nav', 'Resume Tab', 'Commit 8359f02']
  },
  {
    id: 'v1',
    date: 'April 2025',
    version: 'v1.0 · First Site',
    current: false,
    color: '#f472b6',
    title: 'CU Denver Quarto & R Starter',
    desc: 'Where it all started during my senior year at CU Denver. Built using R and Quarto with a bold neon-cyan on deep-purple Bootstrap Vapor theme, clean Intro, Skills, and Education sections, and separate About and Hobbies pages.',
    shots: [
      { src: 'assets/archive/archive-v1-home.jpg', cap: 'Original Quarto Vapor home page' },
      { src: 'assets/archive/archive-v1-about.jpg', cap: 'Original About page with Chicago river photo' }
    ],
    tags: ['Quarto', 'R Markdown', 'Bootstrap Vapor', 'CU Denver', 'Commit 5c8ba94']
  }
];
