import type { ProjectItem } from '../utils/portfolioFilters';

export const HERO_ILLUSTRATION = '/src/assets/images/hero_karthik_comic_1798723569487.jpg';
export const HOBBY_DESK_ILLUSTRATION = '/src/assets/images/hobby_comic_desk_1798723571598.jpg';

export const PROFILE = {
  fullName: 'J Karthik Raj',
  shortName: 'J Karthik Raj',
  githubUsername: 'jkarthikraj2007',
  email: 'rajkarthik622@gmail.com',
  phone: '+91-9380867769',
  location: 'Bengaluru, Karnataka, India',
  timezone: 'IST (UTC +5:30)',
  university: 'REVA University, Bengaluru',
  degree: 'B.Tech — Computer Science and Information Technology',
  semester: '3rd Semester · Ongoing',
  availability: 'Open to internships',
  responseTime: 'Usually within 24 hrs',
  githubUrl: 'https://github.com/jkarthikraj2007',
  linkedinUrl: 'https://www.linkedin.com/in/j-karthik-raj-0a6110385',
  techIgUrl: 'https://instagram.com/jkr.missing.semicolon',
  techIgHandle: '@jkr.missing.semicolon',
  hobbyIgUrl: 'https://instagram.com/firstdraft.scripts',
  hobbyIgHandle: '@firstdraft.scripts',
  bioLead:
    'Building practical systems across full-stack web, applied AI/ML, Web3, and mobile — while writing serialized comic stories late at night.',
  academicNote:
    'Building a rigorous foundation in programming, dynamic memory allocation, data structures, system architecture, database management, and discrete mathematics while extending classroom learning through real hackathon products.',
};

export const PROJECTS: ProjectItem[] = [
  {
    id: 'bloodsync',
    index: '01',
    title: 'BloodSync',
    year: '2026',
    category: 'Web',
    featured: true,
    role: 'Full-Stack Developer',
    captionBox: 'CASE #01 // FULL-STACK',
    speechBubble: 'Atomic FIFO blood dispatch built on Node.js + SQLite!',
    badgeLabel: 'LIVE!',
    badgeAccent: 'crimson',
    sfx: 'DEPLOYED!',
    summary:
      'Clinical blood bank management system with atomic FIFO dispatch, ABO/Rh compatibility checks, and donor cooldown enforcement.',
    problem:
      'Hospital blood banks juggle expiring units, emergency triage requests, and donor eligibility rules manually — risking waste or mismatched dispatch.',
    highlights: [
      'Implemented atomic FIFO blood bag allocation ordered by expiry date with automatic expired-unit flagging.',
      'Built role-based workflows for Staff/Admin, Hospitals, and Donors including 90-day donor cooldown validation and printable donor passes.',
      'Engineered with Node.js (native node:sqlite), Express.js, and modular ES JavaScript backed by normalized ACID transactions and audit logs.',
    ],
    stack: ['Node.js', 'Express.js', 'SQLite', 'JavaScript', 'HTML / CSS', 'Vercel'],
    sourceUrl: 'https://github.com/jkarthikraj2007/BloodSync',
    liveUrl: 'https://bloodsync-wad.vercel.app',
    imageSrc: '/src/assets/images/project_bloodsync_panel_1798723568247.jpg',
  },
  {
    id: 'pixelproof',
    index: '02',
    title: 'PixelProof',
    year: '2026',
    category: 'AI / ML',
    featured: true,
    role: 'ML & Full-Stack Developer',
    captionBox: 'CASE #02 // FORENSICS',
    speechBubble: 'Five forensic signal checks + PyTorch ELA-CNN!',
    badgeLabel: 'LIVE!',
    badgeAccent: 'cyan',
    sfx: 'SCAN!',
    summary:
      'Multi-modal digital image forensics platform combining five signal-processing modules and an optional PyTorch CNN to detect tampering.',
    problem:
      'Single-heuristic photo checks miss subtle splices or recompression edits. Users need explainable visual evidence alongside a risk assessment.',
    highlights: [
      'Combined Error Level Analysis (ELA), EXIF metadata fingerprinting, sensor noise inconsistency, SIFT/ORB + DBSCAN copy-move detection, and JPEG ghost curves.',
      'Built a FastAPI REST backend with 17 automated pytest tests, adaptive score fusion, spatial heatmap overlays, and an optional PyTorch ELA-CNN classifier.',
      'Created an interactive React 19 + TailwindCSS dashboard alongside a Streamlit app featuring split comparison sliders and JSON/PDF audit reports.',
    ],
    stack: ['Python', 'FastAPI', 'React', 'OpenCV', 'PyTorch', 'Streamlit'],
    sourceUrl: 'https://github.com/jkarthikraj2007/PixelProof-WebApp',
    liveUrl: 'https://pixelproof-webapp.streamlit.app/',
    imageSrc: '/src/assets/images/project_pixelproof_panel_1798723568369.jpg',
  },
  {
    id: 'flight-price-predictor',
    index: '03',
    title: 'Flight Price Predictor',
    year: '2026',
    category: 'AI / ML',
    featured: true,
    role: 'ML Engineer',
    captionBox: 'CASE #03 // ML MODEL',
    speechBubble: 'Predicts Indian domestic flight fares in real time!',
    badgeLabel: 'ML MODEL',
    badgeAccent: 'yellow',
    sfx: 'ZOOM!',
    summary:
      'End-to-end machine learning web app forecasting Indian domestic flight fares using Gradient Boosting regression and Streamlit.',
    problem:
      'Domestic airfares shift rapidly by route, carrier, stops, and booking window. Travelers benefit from fast fare estimates trained on historical data.',
    highlights: [
      'Cleaned and engineered features from a Kaggle Indian domestic flights dataset using pandas and scikit-learn.',
      'Switched from Random Forest to GradientBoostingRegressor to maintain strong accuracy within tight cloud memory limits.',
      'Shipped an approachable Streamlit prediction UI covering the full workflow from raw CSV exploration to live inference.',
    ],
    stack: ['Python', 'pandas', 'scikit-learn', 'Streamlit'],
    sourceUrl: 'https://github.com/jkarthikraj2007/flight-price-predictor',
    liveUrl: 'https://flight-price-predictor-kig.streamlit.app',
    imageSrc: '/src/assets/images/project_flight_panel_1798723568466.jpg',
  },
  {
    id: 'confidential-vault',
    index: '04',
    title: 'ConfidentialVault',
    year: '2026',
    category: 'Web3',
    role: 'Smart Contract Developer',
    captionBox: 'CASE #04 // WEB3 FHE',
    speechBubble: 'Encrypted on-chain state computed via CoFHE!',
    badgeLabel: 'OPEN SOURCE',
    badgeAccent: 'indigo',
    sfx: 'SEALED!',
    summary:
      'Hardhat-based Solidity project exploring Fhenix / CoFHE fully homomorphic encryption so contract state stays encrypted during computation.',
    problem:
      'Public blockchains expose balances and sensitive contract inputs transparently by default, limiting privacy-sensitive applications.',
    highlights: [
      'Experimented with Fhenix CoFHE encrypted state primitives inside Solidity contracts.',
      'Debugged Hardhat compilation, network artifacts, and deployment configuration across testnet environments.',
      'Focused on practical smart-contract privacy engineering beyond standard ERC-20 tutorials.',
    ],
    stack: ['Solidity', 'Hardhat', 'Fhenix / CoFHE', 'Blockchain'],
    sourceUrl: 'https://github.com/jkarthikraj2007',
    illustrationKey: 'vault',
  },
  {
    id: 'kabadiwala-app',
    index: '05',
    title: 'Kabadiwala App',
    year: '2026',
    category: 'Mobile',
    role: 'Flutter Frontend Lead (Team)',
    captionBox: 'CASE #05 // FLUTTER',
    speechBubble: 'Offline-first scrap app with Hindi & Marathi UI!',
    badgeLabel: 'OPEN SOURCE',
    badgeAccent: 'cyan',
    sfx: 'SHIPPED!',
    summary:
      'Offline-first Flutter app connecting scrap collectors and households with material pricing, scanning, nearby recyclers, and earnings logs.',
    problem:
      'Informal scrap collection relies on inconsistent pricing and low-connectivity environments where text-heavy apps fail low-literacy users.',
    highlights: [
      'Built frontend screens for scrap selling, current category rates, scanning, nearby recyclers, transactions, and earnings.',
      'Designed offline-first storage with local sync points, geolocation, image picking, and REST API service layers.',
      'Shaped accessibility direction with Hindi/Marathi support and audio/pictorial interface patterns.',
    ],
    stack: ['Flutter', 'Dart', 'Hive / SQLite', 'REST APIs', 'Geolocation'],
    sourceUrl: 'https://github.com/jkarthikraj2007/kabadiwala_app',
    illustrationKey: 'kabadiwala',
  },
  {
    id: 'safarsmart',
    index: '06',
    title: 'SafarSmart',
    year: '2026',
    category: 'Concept',
    role: 'Team Lead · Buildathon',
    captionBox: 'CASE #06 // BUILDATHON',
    speechBubble: 'Built for Google Startup Buildathon India 2026!',
    badgeLabel: 'NEW!',
    badgeAccent: 'yellow',
    sfx: 'ROUTE!',
    summary:
      'AI-powered travel planning startup concept turning destination, duration, budget, and group size into practical day-by-day itineraries.',
    problem:
      'Group trips fragment across maps, packing lists, budgets, and scattered recommendations before travelers even depart.',
    highlights: [
      'Led concept framing for the Hack2skill Google Startup Buildathon India 2026.',
      'Designed around route planning, nearby places, packing checklists, travel updates, and destination-aware tips.',
      'Prototyped clean HTML, CSS, and JavaScript user flows before layering heavier AI integrations.',
    ],
    stack: ['HTML / CSS', 'JavaScript', 'AI Concept', 'Product Design'],
    sourceUrl: 'https://github.com/jkarthikraj2007',
    illustrationKey: 'safarsmart',
  },
  {
    id: 'earthworm-ai',
    index: '07',
    title: 'Earthworm AI',
    year: '2026',
    category: 'Concept',
    role: 'Concept & Systems Designer',
    captionBox: 'CASE #07 // AGRITECH',
    speechBubble: 'Soil, weather & schemes in one farmer assistant!',
    badgeLabel: 'CONCEPT',
    badgeAccent: 'yellow',
    sfx: 'GROW!',
    summary:
      'AgriTech hackathon concept uniting crop planning, soil health guidance, weather risk, selling advice, and government schemes.',
    problem:
      'Smallholder farmers navigate fragmented agricultural advisories, climate shifts, and scheme eligibility without one plain-language guide.',
    highlights: [
      'Mapped crop rotation suggestions, soil/plant health explanations, harvest timing, and market-price forecasting.',
      'Incorporated weather, pest alerts, crop insurance, and scheme awareness into one workflow.',
      'Focused on turning technical agronomy data into clear, everyday decisions.',
    ],
    stack: ['AI', 'AgriTech', 'Risk Planning', 'Hackathon'],
    sourceUrl: 'https://github.com/jkarthikraj2007',
    illustrationKey: 'earthworm',
  },
  {
    id: 'wildshield-ai',
    index: '08',
    title: 'WildShield AI',
    year: '2026',
    category: 'Concept',
    role: 'Dashboard Architect',
    captionBox: 'CASE #08 // OSINT',
    speechBubble: 'Unified satellite & news risk radar view!',
    badgeLabel: 'CONCEPT',
    badgeAccent: 'crimson',
    sfx: 'PING!',
    summary:
      'AI-assisted border threat intelligence concept blending open-source news, social signals, and satellite summaries into one risk view.',
    problem:
      'Analysts reviewing rapid open-source alerts face noise and fragmented context instead of structured anomaly summaries.',
    highlights: [
      'Conceptualized unified summaries from OSINT feeds, news streams, and satellite context.',
      'Focused on clear anomaly flagging and explainable risk indicators rather than generic chat interfaces.',
      'Designed as an information-dense analytical workspace for fast situational scanning.',
    ],
    stack: ['AI', 'OSINT', 'Risk Analysis', 'Dashboard UX'],
    sourceUrl: 'https://github.com/jkarthikraj2007',
    illustrationKey: 'wildshield',
  },
  {
    id: 'shardeum-launchpad',
    index: '09',
    title: 'Shardeum Token Launchpad',
    year: '2025',
    category: 'Web3',
    role: 'Hackathon Developer',
    captionBox: 'CASE #09 // ERC-20',
    speechBubble: 'MetaMask + Hardhat + Solidity end to end!',
    badgeLabel: 'OPEN SOURCE',
    badgeAccent: 'indigo',
    sfx: 'MINT!',
    summary:
      'ERC-20 token deployment and wallet-interaction dApp built with Hardhat, Solidity, MetaMask, and Node.js on an EVM network.',
    problem:
      'Understanding full-stack Web3 means bridging compiled Solidity artifacts, RPC configs, and browser wallets into one working flow.',
    highlights: [
      'Practiced ERC-20 deployment and live contract interaction on an EVM-compatible testnet.',
      'Integrated MetaMask wallet connection with frontend transaction feedback.',
      'Learned how deployment artifacts, ABIs, networks, and UI state connect end to end.',
    ],
    stack: ['Solidity', 'Hardhat', 'MetaMask', 'ERC-20', 'Node.js'],
    sourceUrl: 'https://github.com/jkarthikraj2007',
    illustrationKey: 'shardeum',
  },
  {
    id: 'smart-water-monitor',
    index: '10',
    title: 'Smart Water Level Monitor',
    year: '2025',
    category: 'IoT',
    role: 'Embedded Systems Student',
    captionBox: 'CASE #10 // HARDWARE',
    speechBubble: 'Ultrasonic tank monitor stopping overflows!',
    badgeLabel: 'IOT BUILD',
    badgeAccent: 'cyan',
    sfx: 'ALERT!',
    summary:
      'Arduino-based IoT hardware monitor measuring water tank levels with sensor thresholds and real-time alert logic.',
    problem:
      'Unmonitored overhead tanks overflow and waste water without low-cost threshold alerts.',
    highlights: [
      'Built sensor-driven distance/level measurement paired with clean threshold alert rules.',
      'Bridged hardware prototyping with embedded C programming for everyday utility monitoring.',
    ],
    stack: ['Arduino', 'IoT', 'Sensors', 'Embedded C'],
    sourceUrl: 'https://github.com/jkarthikraj2007',
    illustrationKey: 'water',
  },
];

export const HOBBIES = [
  {
    id: 'left-behind',
    chapter: 'Side Quest 01',
    title: 'Comics & Screenwriting',
    subtitle: 'Left Behind · 10-Episode Series',
    description:
      'Writing and structuring Left Behind, a 10-episode illustrated slice-of-life and romance comic series — complete with script, cover art, panel pacing, and an instrumental theme track drafted in KIT Scenarist and Better Fountain.',
    handleLabel: '@firstdraft.scripts',
    handleUrl: 'https://instagram.com/firstdraft.scripts',
    details: ['KIT Scenarist', 'Better Fountain', 'Panel Storyboarding', 'Theme Composition'],
    accent: 'crimson' as const,
  },
  {
    id: 'dev-content',
    chapter: 'Side Quest 02',
    title: 'Tech Notes & Dev Humor',
    subtitle: 'Missing Semicolons & Build Logs',
    description:
      'Sharing bite-sized coding notes, debugging wins, student engineering sketches, and honest build logs documenting the road from classroom theory to shipped web apps.',
    handleLabel: '@jkr.missing.semicolon',
    handleUrl: 'https://instagram.com/jkr.missing.semicolon',
    details: ['Build Logs', 'Dev Sketches', 'Debugging Stories', 'Student Life'],
    accent: 'cyan' as const,
  },
  {
    id: 'cinema-music',
    chapter: 'Side Quest 03',
    title: 'Cinema, Anime & Scores',
    subtitle: 'Visual Pacing & Soundtracks',
    description:
      'Fuelled by atmospheric thrillers, animated slice-of-life and romance films, and high-energy Tamil cinema scores alongside contemporary Indian soundtracks that shape my sense of rhythm and visual storytelling.',
    handleLabel: undefined,
    handleUrl: undefined,
    details: ['Atmospheric Thrillers', 'Slice-of-Life Anime', 'Tamil Cinema Scores', 'Indian Soundtracks'],
    accent: 'indigo' as const,
  },
];

export const SPOKEN_LANGUAGES = [
  { name: 'Tamil', level: 'Native' },
  { name: 'English', level: 'Fluent' },
  { name: 'Kannada', level: 'Conversational' },
  { name: 'Hindi', level: 'Conversational' },
  { name: 'Telugu', level: 'Basic' },
  { name: 'Malayalam', level: 'Basic' },
];

export const SKILL_GROUPS = [
  {
    category: 'Languages',
    items: ['C', 'C++', 'Python', 'SQL', 'JavaScript', 'Dart', 'Solidity', 'HTML / CSS'],
  },
  {
    category: 'Web & Backend',
    items: ['Node.js', 'Express.js', 'React', 'FastAPI', 'TailwindCSS', 'SQLite', 'MySQL', 'Vercel'],
  },
  {
    category: 'AI / ML & Data',
    items: ['pandas', 'NumPy', 'scikit-learn', 'OpenCV', 'PyTorch', 'Streamlit'],
  },
  {
    category: 'Mobile, Web3 & Tools',
    items: ['Flutter', 'Hardhat', 'MetaMask', 'Git / GitHub', 'VS Code'],
  },
  {
    category: 'Currently Learning',
    items: [
      'Data Structures & Algorithms',
      'Computer Organization & Architecture',
      'Deep Learning',
      'System Design & Cloud Deployment',
    ],
  },
];

export const CERTIFICATIONS = [
  { title: 'Python for Data Science', org: 'IBM — Completion Certificate' },
  { title: 'Google Cloud Arcade', org: 'Hands-on Cloud Labs & Badges' },
  { title: 'AI Foundation for Engineers', org: 'Practical 5-project AI curriculum' },
  { title: 'Competitive Programming', org: 'HackerRank & LeetCode practice' },
];

export const HACKATHONS = [
  {
    title: 'Hack2skill Google Startup Buildathon India 2026',
    detail: 'Team Lead — SafarSmart AI travel planning concept',
  },
  {
    title: 'Shardeum Blockchain Hackathon',
    detail: 'ERC-20 token launchpad & dApp workflow experience',
  },
  {
    title: 'AI & AgriTech Hackathon',
    detail: 'Earthworm AI — crop rotation & farm intelligence concept',
  },
  {
    title: 'AI Security & Intelligence Concept',
    detail: 'WildShield AI — OSINT risk summary workspace',
  },
];

export const BOOK_SPREADS = [
  { id: 'cover', num: '01', label: 'Cover', navLabel: 'Cover' },
  { id: 'projects-1', num: '02', label: 'Selected Works I', navLabel: 'Projects' },
  { id: 'projects-2', num: '03', label: 'Selected Works II', navLabel: 'Archive' },
  { id: 'hobbies', num: '04', label: 'Hobbies & Side Quests', navLabel: 'Hobbies' },
  { id: 'github', num: '05', label: 'GitHub & Craft Stack', navLabel: 'GitHub' },
  { id: 'colophon', num: '06', label: 'Education & Contact', navLabel: 'About' },
] as const;

export const INITIAL_STICKERS = [
  { id: 'issue', label: "CSIT '29", accent: 'indigo' as const, x: 0, y: 185, rotate: -7 },
  { id: 'comic', label: 'Left Behind', accent: 'crimson' as const, x: 0, y: 410, rotate: 6 },
  { id: 'city', label: 'Bengaluru', accent: 'yellow' as const, x: 0, y: 505, rotate: -4 },
];
