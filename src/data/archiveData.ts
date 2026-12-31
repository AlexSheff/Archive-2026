export type TrackId =
  | 'ai-systems'
  | 'neuromicon'
  | 'cinema-culture'
  | 'essays-papers'
  | 'rd-hardware'
  | 'business-focus';

export type MaturityStage =
  | 'shipped'
  | 'active'
  | 'research'
  | 'paused'
  | 'closed';

export interface ArchiveLink {
  label: string;
  url: string;
}

export interface ArchiveEntry {
  accession: string;
  title: string;
  track: TrackId;
  stage: MaturityStage;
  period: string;
  /** 1-indexed month (1 = Jan, 12 = Dec). Omitted when source document gives no exact month. */
  monthStart?: number;
  monthEnd?: number;
  summary: string;
  details: string[];
  honestNote?: string;
  links?: ArchiveLink[];
  repoName?: string;
  featured?: boolean;
  /** True if item represents an ecosystem / catalog entry with verifiable public URL */
  publicArtifact?: boolean;
}

export interface TrackMeta {
  id: TrackId;
  index: string;
  label: string;
  shortLabel: string;
  description: string;
}

export interface StageMeta {
  id: MaturityStage;
  label: string;
  shortLabel: string;
  description: string;
  cssVar: string;
}

export interface NamedEssay {
  title: string;
  platform: string;
  period: string;
}

export interface StaticRepoRecord {
  name: string;
  url: string;
  languageHint: string;
  summary: string;
  source: '2026 Review' | 'Public GitHub Index';
  stage: MaturityStage;
}

export interface Priority2027 {
  number: string;
  title: string;
  detail: string;
  criterion: string;
}

export const AUTHOR = {
  fullName: 'Alexander Chukashev',
  shortName: 'Alex / FDR Alex',
  pseudonym: 'Alexander Tokarev',
  artistName: 'Neuromicon',
  role: 'Principal Systems Architect',
  location: 'Dumaguete City, Negros Oriental, Philippines',
  compiledDate: 'December 25, 2026',
  compiledTime: '3:23 PM PST',
  githubUrl: 'https://github.com/AlexSheff',
  githubUser: 'AlexSheff',
  siteUrl: 'https://alexsheff.github.io/Archive-2026/',
  repoUrl: 'https://github.com/AlexSheff/Archive-2026',
  mediumHandle: '@alex42ff',
  challengeUrl: 'https://dev.to/challenges/new-year-2026-12-30',
  thesis: 'From Exploring Possibilities to Building My Own Systems',
  coreLesson:
    'Architecture and concepts are necessary, but on their own they do not replace a working product, a verified experiment, or revenue.',
};

export const TRACKS: TrackMeta[] = [
  {
    id: 'ai-systems',
    index: '01',
    label: 'AI, Quantization & Knowledge Architecture',
    shortLabel: 'AI & Systems',
    description:
      'Local autonomous agents, evolutionary neural search, KV-cache quantization, and semantic compression hypotheses.',
  },
  {
    id: 'neuromicon',
    index: '02',
    label: 'Neuromicon — Philosophy, Media & World-Building',
    shortLabel: 'Neuromicon',
    description:
      'A multi-layered transmedia system spanning philosophy, music releases, WebXR spatial gallery, and audiovisual tools.',
  },
  {
    id: 'cinema-culture',
    index: '03',
    label: 'Cinema, Culture & International Ties',
    shortLabel: 'Cinema & Culture',
    description:
      'UUCP Film Fest Seasons 2 & 3, TGBI-TO 42nd International Summit, Rotary service, and Dumaguete civic tools.',
  },
  {
    id: 'essays-papers',
    index: '04',
    label: 'Essays, Concepts & Whitepapers',
    shortLabel: 'Essays & Papers',
    description:
      'Philosophical essays on Medium (@alex42ff) alongside protocol, civic flood-defense, and repair-network whitepapers.',
  },
  {
    id: 'rd-hardware',
    index: '05',
    label: 'Management Systems, R&D & Hardware',
    shortLabel: 'R&D & Hardware',
    description:
      'ProjectOS architecture, Gabor wave-packet geometry lab, ESP32 LoRa mesh networks, and everyday craft.',
  },
  {
    id: 'business-focus',
    index: '06',
    label: 'Economics, Positioning & Focus',
    shortLabel: 'Business & Focus',
    description:
      'Positioning as Principal Systems Architect, designing the MIDDLE intermediation platform, and global client outreach.',
  },
];

export const STAGES: StageMeta[] = [
  {
    id: 'shipped',
    label: 'Shipped & Deployed',
    shortLabel: 'Shipped',
    description:
      'Published packages, deployed web apps, hosted events, issued certificates, released albums, and published writing.',
    cssVar: 'var(--stage-shipped)',
  },
  {
    id: 'active',
    label: 'Active & Ongoing',
    shortLabel: 'Active',
    description:
      'Maintained repositories, multi-season festival operations, ongoing civic roles, and active positioning.',
    cssVar: 'var(--stage-active)',
  },
  {
    id: 'research',
    label: 'Research & Architecture',
    shortLabel: 'Architecture',
    description:
      'Formulated hypotheses, technical designs, whitepapers, and concepts not yet empirically validated or fully deployed.',
    cssVar: 'var(--stage-research)',
  },
  {
    id: 'paused',
    label: 'Paused, Merged or Background',
    shortLabel: 'Paused',
    description:
      'Initiatives intentionally deferred, merged into Neuromicon, moved to background, or separated from active ops.',
    cssVar: 'var(--stage-paused)',
  },
  {
    id: 'closed',
    label: 'Closed & Archived',
    shortLabel: 'Closed',
    description:
      'Projects formally concluded and archived during 2026.',
    cssVar: 'var(--stage-closed)',
  },
];

export const ARCHIVE_ENTRIES: ArchiveEntry[] = [
  // 01. AI, Quantization & Knowledge Architecture
  {
    accession: 'ARC-01',
    title: 'icw-kv-quant (PyPI Package)',
    track: 'ai-systems',
    stage: 'shipped',
    period: '2026',
    summary:
      'Published a lightweight Python package to PyPI enabling on-the-fly INT8 KV cache quantization for Hugging Face transformer models.',
    details: [
      'Reduces KV-cache memory overhead during transformer inference.',
      'Published publicly to PyPI alongside companion GitHub repository.',
    ],
    links: [{ label: 'GitHub', url: 'https://github.com/AlexSheff' }],
    repoName: 'icw-kv-quant',
    featured: true,
    publicArtifact: true,
  },
  {
    accession: 'ARC-02',
    title: 'Local Autonomous AI Stack (Exocortex)',
    track: 'ai-systems',
    stage: 'active',
    period: 'May – September 2026',
    monthStart: 5,
    monthEnd: 9,
    summary:
      'Configured and customized a local autonomous AI setup powered by Nous Research Hermes Agent, WSL2, Docker, and local GGUF models.',
    details: [
      'Built to index personal knowledge bases and automate local workflows.',
      'Prioritizes privacy-first offline context preservation across tasks.',
    ],
  },
  {
    accession: 'ARC-03',
    title: 'EvoFusion, EvoActiv & EvoLoss',
    track: 'ai-systems',
    stage: 'active',
    period: '2026',
    summary:
      'Active open-source evolutionary computation suite discovering novel neural activation functions and symbolic loss functions via genetic programming.',
    details: [
      'EvoFusion co-evolves activation and loss functions via genetic algorithms.',
      'EvoActiv searches expression trees for activation formulas.',
      'EvoLoss evolves symbolic loss expressions in Python.',
    ],
    links: [
      { label: 'AlexSheff GitHub', url: 'https://github.com/AlexSheff' },
    ],
    repoName: 'EvoFusion',
    featured: true,
    publicArtifact: true,
  },
  {
    accession: 'ARC-04',
    title: 'NeurOS (Rust) & MirrorNet (Python)',
    track: 'ai-systems',
    stage: 'research',
    period: '2026',
    summary:
      'Research and infrastructure repositories alongside Product Quantization with Residuals (PQ-R), exploring systems-level AI primitives.',
    details: [
      'NeurOS — experimental systems/infrastructure work in Rust.',
      'MirrorNet — neural architecture exploration in Python.',
      'Product Quantization with Residuals (PQ-R) — compression research.',
    ],
    repoName: 'NeurOS',
  },
  {
    accession: 'ARC-05',
    title: 'Theoretical Math & Cryptography Study',
    track: 'ai-systems',
    stage: 'research',
    period: '2026',
    summary:
      'Independent study spanning experimental neural architectures, semantic hypergraphs, elliptic curves, discrete logarithm problems, and Mersenne primes.',
    details: [
      'Explores links between information compression and structured representations.',
      'Theoretical focus without a finalized public benchmark release in 2026.',
    ],
  },
  {
    accession: 'ARC-06',
    title: 'Obsidian Local LLM Pipeline',
    track: 'ai-systems',
    stage: 'research',
    period: 'September 2026',
    monthStart: 9,
    monthEnd: 9,
    summary:
      'Formulated two hypotheses — multi-level semantic compression and direct transitions between semantic structures — with a preliminary literature review.',
    details: [
      'Designed as an offline, local-first knowledge-base indexing pipeline.',
      'Prepared research report summarizing prior work and approach.',
    ],
    honestNote:
      'Empirical testing on a real Obsidian vault remained incomplete in 2026; listed honestly as a research direction, not a proven method.',
    links: [{ label: 'AlexSheff GitHub', url: 'https://github.com/AlexSheff' }],
  },

  // 02. Neuromicon
  {
    accession: 'ARC-07',
    title: 'Neuromicon ArtMaze (25-Room WebXR Gallery / 1,149 Concept)',
    track: 'neuromicon',
    stage: 'shipped',
    period: '2026',
    summary:
      'Deployed a WebXR and desktop virtual gallery on GitHub Pages with 25 built rooms inside a broader 1,149-room spatial gallery concept.',
    details: [
      '25 rooms built and navigable in WebXR (Meta Quest 2) and desktop browsers as a static site.',
      'Broader architectural concept organizes interconnected spaces around 1,149 rooms.',
    ],
    honestNote:
      'Expanding beyond the initial 25 built rooms into a fully realized environment remains ongoing.',
    links: [
      {
        label: 'Visit ArtMaze',
        url: 'https://alexsheff.github.io/Neuromicon-ArtMaze/',
      },
      {
        label: 'Repository',
        url: 'https://github.com/AlexSheff/Neuromicon-ArtMaze',
      },
    ],
    repoName: 'Neuromicon-ArtMaze',
    featured: true,
    publicArtifact: true,
  },
  {
    accession: 'ARC-08',
    title: 'Neuromicon Music Releases (2026)',
    track: 'neuromicon',
    stage: 'shipped',
    period: '2026',
    summary:
      'Continued releasing albums under the artist name Neuromicon across Apple Music, Spotify, and YouTube (distributed via RouteNote).',
    details: [
      'Named catalog titles referenced in the 2026 review: Neuromicon, Academia Shadows, Созидатели мира, and Human Dreams.',
      'Styles span electronic, phonk, dark blues, R&B, ambient, shamanic throat-singing, and spoken word.',
      'Languages: Russian, English, and Visayan (produced with Suno AI, Meta AudioCraft/MusicGen, and Udio).',
    ],
    honestNote:
      'This archive covers 2026 releases only; individual album release dates were not itemized in the source review. Sustainable audience income remains an open goal.',
    featured: true,
    publicArtifact: true,
  },
  {
    accession: 'ARC-09',
    title: 'Neuromicon-Studio & 24+1 Archive',
    track: 'neuromicon',
    stage: 'active',
    period: '2026',
    summary:
      'Browser-based audio-visual synchronization tool (WebGL2, WebCodecs, React, TypeScript) paired with the Neuromicon 24+1 audiovisual archive.',
    details: [
      'Local-first multi-track timeline editor with audio/BPM analysis.',
      'Real-time WebGL visuals built as a lightweight alternative to heavy desktop suites.',
    ],
    links: [{ label: 'AlexSheff GitHub', url: 'https://github.com/AlexSheff' }],
    repoName: 'Neuromicon-Studio',
    publicArtifact: true,
  },
  {
    accession: 'ARC-10',
    title: 'Neuromicon OPUS (Book Manuscript)',
    track: 'neuromicon',
    stage: 'research',
    period: '2026',
    summary:
      'Planned book synthesis of the Neuromicon philosophy ("neuro-grimoire of modernity") and algorithmic quest structure.',
    details: [
      'Connects written essays, music albums, audio-essays, and YouTube clues.',
    ],
    honestNote: 'Final version of the book remains incomplete.',
  },

  // 03. Cinema, Culture & International Ties
  {
    accession: 'ARC-11',
    title: 'UUCP Film Fest — Season 2 Cinema Week',
    track: 'cinema-culture',
    stage: 'shipped',
    period: 'February 23 – March 1, 2026',
    monthStart: 2,
    monthEnd: 3,
    summary:
      'Hosted Cinema Week in Dumaguete City featuring 114 independent films totaling 17 hours and 10 minutes across seven thematic nights.',
    details: [
      '114 independent films screened over 7 thematic nights (17h 10m runtime).',
      'All participant certificates issued by March 2026.',
    ],
    links: [
      { label: 'FilmFreeway', url: 'https://filmfreeway.com/UUCPFilmFest' },
      { label: 'Facebook', url: 'https://web.facebook.com/UUCPFF' },
    ],
    featured: true,
    publicArtifact: true,
  },
  {
    accession: 'ARC-12',
    title: 'UUCP Film Fest — Season 3 (Preparing for 2027)',
    track: 'cinema-culture',
    stage: 'active',
    period: 'March – December 2026',
    monthStart: 3,
    monthEnd: 12,
    summary:
      'Launched organization of Season 3: 175 films from 38 countries totaling nearly 30 hours of independent cinema.',
    details: [
      'Preparing materials, invitations, filmmaker communications, and visual presentation.',
      'Collaborating with Festival Director Calvin T. Yost and juror Dr. Raymond McKnight.',
      'Official Instagram: @uucpfilmfest.',
    ],
    links: [
      { label: 'FilmFreeway', url: 'https://filmfreeway.com/UUCPFilmFest' },
    ],
    featured: true,
  },
  {
    accession: 'ARC-13',
    title: 'dumarescue (Emergency Contacts PWA)',
    track: 'cinema-culture',
    stage: 'shipped',
    period: 'February 2026',
    monthStart: 2,
    monthEnd: 2,
    summary:
      'Deployed the Dumaguete Emergency Contacts Progressive Web App as a static public civic utility on GitHub Pages.',
    details: [
      'Fast offline-accessible reference of local emergency contacts for Dumaguete City.',
      'Built and shipped publicly in February 2026.',
    ],
    links: [
      { label: 'Open dumarescue', url: 'https://alexsheff.github.io/dumarescue/' },
    ],
    repoName: 'dumarescue',
    featured: true,
    publicArtifact: true,
  },
  {
    accession: 'ARC-14',
    title: 'TGBI-TO 42nd Anniversary & International Summit',
    track: 'cinema-culture',
    stage: 'shipped',
    period: 'November – December 2026',
    monthStart: 11,
    monthEnd: 12,
    summary:
      'Coordinated summit activities as Head of the International Group alongside Oscar Ozoa and Cris Sardane; received new rank National Founder (NF Alex).',
    details: [
      'Prepared event programs, promotional materials, and T-shirt production designs.',
      'Conferred rank: National Founder — NF Alex.',
    ],
  },
  {
    accession: 'ARC-15',
    title: 'TGBI-TO International Office System',
    track: 'cinema-culture',
    stage: 'research',
    period: 'Late 2026',
    monthStart: 11,
    monthEnd: 12,
    summary:
      'Architectural design for managing chapter leaders, contacts, roles, and restricted organizational information.',
    details: [
      'Addresses role-based access and multi-chapter coordination.',
    ],
    honestNote: 'Currently at the architecture stage; not yet deployed.',
  },
  {
    accession: 'ARC-16',
    title: 'Unity Point Dumaguete & Local Design Work',
    track: 'cinema-culture',
    stage: 'shipped',
    period: 'August 2026',
    monthStart: 8,
    monthEnd: 8,
    summary:
      'Coordinated the Unity Point Dumaguete meetup hub at Press Club Boulevard alongside print identity work for local film festival partners.',
    details: [
      'Unity Point Dumaguete meetup hub at Press Club Boulevard (August 2026).',
      'Designed personal business cards for Calvin T. Yost (June 2026) and Dr. Raymond McKnight (August 2026).',
    ],
  },
  {
    accession: 'ARC-17',
    title: 'Rotary Club of Dumaguete North & Acting Audition',
    track: 'cinema-culture',
    stage: 'active',
    period: 'May – December 2026',
    monthStart: 5,
    monthEnd: 12,
    summary:
      'Ongoing service as an officer and Sergeant-at-Arms of the Rotary Club of Dumaguete North, plus participation in ABS-CBN Star Creatives casting call (May 2026).',
    details: [
      'Auditioned at the Negros Oriental Convention Center casting call (May 2026).',
      'Active civic officer role maintained throughout the year.',
    ],
  },

  // 04. Essays & Whitepapers
  {
    accession: 'ARC-18',
    title: 'Medium Philosophical & Technical Essays (@alex42ff)',
    track: 'essays-papers',
    stage: 'shipped',
    period: '2026 (through July)',
    monthStart: 1,
    monthEnd: 7,
    summary:
      'Published philosophical and technical essays in 2026 examining human-code fusion, cosmology, agency, and evolving systems.',
    details: [
      'Topics span synthetic humanity, digital proxies, equilibrium, and cosmological self-assembly.',
      'Titles referenced in the 2026 review are listed in the Essays index.',
    ],
    honestNote:
      'Individual publication dates were not itemized in the source review; the archive covers the 2026 portion of the series through July 2026 only.',
    publicArtifact: true,
  },
  {
    accession: 'ARC-19',
    title: 'PROVION Autonomous Meritocracy Protocol v3.0',
    track: 'essays-papers',
    stage: 'research',
    period: 'January 2026',
    monthStart: 1,
    monthEnd: 1,
    summary:
      'Whitepaper specifying a meritocratic governance and coordination protocol.',
    details: ['Published internally as conceptual specification v3.0.'],
  },
  {
    accession: 'ARC-20',
    title: 'Living Reservoirs Network (Whitepaper)',
    track: 'essays-papers',
    stage: 'research',
    period: 'January 2026',
    monthStart: 1,
    monthEnd: 1,
    summary:
      'Flood-defense and micro-hydro infrastructure concept proposed specifically for Dumaguete City.',
    details: [
      'Combines distributed stormwater retention with small-scale hydroelectric generation.',
    ],
  },
  {
    accession: 'ARC-21',
    title: 'Restore Project (Whitepaper)',
    track: 'essays-papers',
    stage: 'research',
    period: 'August 2026',
    monthStart: 8,
    monthEnd: 8,
    summary:
      'Concept paper outlining a zero-inventory asset-circulation and repair logistics network.',
    details: [
      'Focuses on matching idle goods with local repair capacity without central warehousing.',
    ],
  },

  // 05. Management Systems Architecture, R&D & Hardware
  {
    accession: 'ARC-22',
    title: 'ProjectOS & Content Factory',
    track: 'rd-hardware',
    stage: 'research',
    period: '2026',
    summary:
      'Unified architecture for managing projects, tasks, deadlines, contacts, partner networks, financial wallets, access control, and automated content pipelines.',
    details: [
      'Core system architecture established to consolidate parallel tracks.',
    ],
    honestNote:
      'Full deployment of all modules and integrations remains a separate task.',
  },
  {
    accession: 'ARC-23',
    title: 'Wave Geometry Lab (WIE-2)',
    track: 'rd-hardware',
    stage: 'research',
    period: 'December 2026',
    monthStart: 12,
    monthEnd: 12,
    summary:
      'Explores representing 3D objects through wave superposition instead of polygonal meshes; transitioned to localized Gabor wave packets in December 2026.',
    details: [
      'Earlier representation variants did not yield the required results.',
      'Shifted in December to Gabor wave-packet localization tests.',
    ],
    honestNote:
      'A universal compact representation for arbitrary shapes remains unconfirmed and requires reproducible experiments.',
  },
  {
    accession: 'ARC-24',
    title: 'Silicon Printer',
    track: 'rd-hardware',
    stage: 'research',
    period: '2026',
    summary:
      'Conceptual exploration into producing high-purity silicon from accessible raw materials and forming it into target geometries.',
    details: [
      'Documented purely as a theoretical engineering concept.',
    ],
    honestNote: 'Strictly conceptual; no physical prototype exists.',
  },
  {
    accession: 'ARC-25',
    title: 'ESP32 LoRa Meshtastic Mesh & Everyday Craft',
    track: 'rd-hardware',
    stage: 'active',
    period: 'May 2026',
    monthStart: 5,
    monthEnd: 5,
    summary:
      'Designed decentralized mesh communication setups using Heltec WiFi LoRa 32 V3 boards, balanced with cooking, coastal walks, travel, and Cebuano study.',
    details: [
      'LoRa mesh network design with ESP32 Heltec V3 boards (May 2026).',
      'DIY experiments, sous-vide cooking, fermentation, and meat smoking.',
      'Walks along Silliman Beach and Rizal Boulevard, motorbike/car travel, learning Cebuano.',
    ],
  },

  // 06. Economics, Business & Professional Focus
  {
    accession: 'ARC-26',
    title: 'Principal Systems Architect Positioning',
    track: 'business-focus',
    stage: 'active',
    period: '2026',
    summary:
      'Clarified professional focus around complex systems analysis, architectural design, strategy, and feasibility assessment for global clients.',
    details: [
      'Target scope: clients regardless of country or language.',
    ],
    honestNote:
      'Main open question of 2026: converting competencies and projects into stable, repeatable cash flow.',
  },
  {
    accession: 'ARC-27',
    title: 'MIDDLE Intermediation Platform',
    track: 'business-focus',
    stage: 'research',
    period: 'December 2026',
    monthStart: 12,
    monthEnd: 12,
    summary:
      'Started designing a universal intermediation platform covering listings, counterparty matching, verification, transactions, and commissions.',
    details: [
      'Early design phase begun in December 2026.',
    ],
  },

  // 07. Closed, Paused, Merged & Separated Initiatives (Honest Ledger)
  {
    accession: 'ARC-29',
    title: 'Good Project',
    track: 'business-focus',
    stage: 'closed',
    period: '2026',
    summary: 'Closed during 2026 portfolio pruning.',
    details: ['No longer actively pursued.'],
  },
  {
    accession: 'ARC-30',
    title: 'TrustNet',
    track: 'ai-systems',
    stage: 'paused',
    period: '2026',
    summary: 'No longer an active priority.',
    details: ['Retained in the archive for historical continuity.'],
  },
  {
    accession: 'ARC-31',
    title: 'World United',
    track: 'neuromicon',
    stage: 'paused',
    period: '2026',
    summary: 'Largely gave way to Neuromicon as the primary umbrella project.',
    details: ['Concepts folded into the broader transmedia architecture.'],
  },
  {
    accession: 'ARC-32',
    title: 'Data-wallet & 4Boon',
    track: 'business-focus',
    stage: 'paused',
    period: '2026',
    summary: 'Moved to background status.',
    details: ['Not scheduled for near-term active shipping.'],
  },
  {
    accession: 'ARC-33',
    title: 'Re-quest',
    track: 'neuromicon',
    stage: 'paused',
    period: '2026',
    summary: 'Paused as a standalone initiative and conceptually merged into Neuromicon.',
    details: ['Interactive quest structure carried forward within Neuromicon.'],
  },
  {
    accession: 'ARC-34',
    title: 'Protocol 1149',
    track: 'cinema-culture',
    stage: 'research',
    period: '2026',
    summary:
      'Separated from UUCP Film Fest operations as an independent ethical verification mechanism distinguishing human and machine creativity.',
    details: [
      'Related public ideas hub exists on GitHub under AlexSheff/1149.',
    ],
    repoName: '1149',
    publicArtifact: true,
  },
  {
    accession: 'ARC-35',
    title: 'Early Concepts (P2PAIR, Proof of Information, City Quest, TOTEM, RELAY Network)',
    track: 'rd-hardware',
    stage: 'paused',
    period: '2026',
    summary:
      'Named initiatives spanning idea-to-design stages. Explicitly noted: having a name or description does not imply product readiness.',
    details: [
      'P2PAIR',
      'Proof of Information',
      'City Quest',
      'TOTEM',
      'RELAY Network',
    ],
    honestNote:
      'Kept in the ledger strictly so the gap between named ideas and shipped work stays visible.',
  },
];

export const NAMED_ESSAYS: NamedEssay[] = [
  {
    title: 'HOMO SYNTHETICUS: AN ESSAY ON THE FUSION OF FLESH AND CODE',
    platform: 'Medium (@alex42ff)',
    period: '2026 series (thru Jul)',
  },
  {
    title: "The Eternal Architect: A Meta-Physical Interpretation of Neo's Choice",
    platform: 'Medium (@alex42ff)',
    period: '2026 series (thru Jul)',
  },
  {
    title: 'The Age of the Digital Proxy',
    platform: 'Medium (@alex42ff)',
    period: '2026 series (thru Jul)',
  },
  {
    title: 'The Universe as a Chemical Laboratory',
    platform: 'Medium (@alex42ff)',
    period: '2026 series (thru Jul)',
  },
  {
    title: 'Escape2Reality',
    platform: 'Medium (@alex42ff)',
    period: '2026 series (thru Jul)',
  },
  {
    title: 'The Synthesized Equilibrium',
    platform: 'Medium (@alex42ff)',
    period: '2026 series (thru Jul)',
  },
  {
    title: 'The Universe That Builds Itself',
    platform: 'Medium (@alex42ff)',
    period: '2026 series (thru Jul)',
  },
  {
    title: 'Dark Matter, Matter, and Black Holes as Different States of a Single Cosmological Process',
    platform: 'Medium (@alex42ff)',
    period: '2026 series (thru Jul)',
  },
  {
    title: 'The Neural Braid',
    platform: 'Medium (@alex42ff)',
    period: '2026 series (thru Jul)',
  },
];

export const NAMED_ALBUMS = [
  {
    title: 'Neuromicon',
    artist: 'Neuromicon',
    distribution: 'Apple Music · Spotify · YouTube (RouteNote)',
  },
  {
    title: 'Academia Shadows',
    artist: 'Neuromicon',
    distribution: 'Apple Music · Spotify · YouTube (RouteNote)',
  },
  {
    title: 'Созидатели мира',
    artist: 'Neuromicon',
    distribution: 'Apple Music · Spotify · YouTube (RouteNote)',
  },
  {
    title: 'Human Dreams',
    artist: 'Neuromicon',
    distribution: 'Apple Music · Spotify · YouTube (RouteNote)',
  },
];

export const WHITEPAPERS_2026 = [
  {
    title: 'PROVION Autonomous Meritocracy Protocol v3.0',
    date: 'January 2026',
    scope: 'Meritocratic governance & coordination protocol specification',
  },
  {
    title: 'Living Reservoirs Network',
    date: 'January 2026',
    scope: 'Flood-defense and micro-hydro concept for Dumaguete City',
  },
  {
    title: 'Restore Project',
    date: 'August 2026',
    scope: 'Zero-inventory asset-circulation and repair logistics network',
  },
];

export const UUCP_COMPARISON = {
  season2: {
    label: 'Season 2 (Feb 23 – Mar 1, 2026)',
    films: 114,
    runtimeHours: 17.17,
    runtimeDisplay: '17h 10m',
    extra: '7 thematic nights · all certificates issued March 2026',
  },
  season3: {
    label: 'Season 3 (In prep for 2027)',
    films: 175,
    runtimeHours: 30,
    runtimeDisplay: '~30h',
    extra: '38 countries represented · launched March 2026',
  },
};

export const PRIORITIES_2027: Priority2027[] = [
  {
    number: '01',
    title: 'Stable Income Through Systems Architecture',
    detail:
      'Convert Principal Systems Architect competencies into repeatable cash flow via global client outreach across countries and languages.',
    criterion: 'Repeatable client revenue',
  },
  {
    number: '02',
    title: 'Finish Promising Digital Products',
    detail:
      'Stop spreading effort across dozens of parallel architectures; take the strongest products all the way to durable release.',
    criterion: 'Shipped, usable products',
  },
  {
    number: '03',
    title: 'Empirically Validate Research Hypotheses',
    detail:
      'Run measurable, reproducible experiments on the Obsidian Local LLM Pipeline and WIE-2 Gabor wave-packet representation.',
    criterion: 'Reproducible benchmark data',
  },
  {
    number: '04',
    title: 'Develop Neuromicon & Run UUCP Film Fest Season 3',
    detail:
      'Continue building the Neuromicon transmedia ecosystem and execute Season 3 (175 films, 38 countries).',
    criterion: 'Audience continuity & festival delivery',
  },
];

export const STATIC_VERIFIED_REPOS: StaticRepoRecord[] = [
  {
    name: 'Neuromicon-ArtMaze',
    url: 'https://github.com/AlexSheff/Neuromicon-ArtMaze',
    languageHint: 'TypeScript / WebXR',
    summary:
      '1,149-room WebXR (Meta Quest 2) and desktop static virtual gallery.',
    source: '2026 Review',
    stage: 'shipped',
  },
  {
    name: 'dumarescue',
    url: 'https://github.com/AlexSheff/dumarescue',
    languageHint: 'Web / PWA',
    summary: 'Dumaguete Emergency Contacts Progressive Web App.',
    source: '2026 Review',
    stage: 'shipped',
  },
  {
    name: 'EvoFusion',
    url: 'https://github.com/AlexSheff/EvoFusion',
    languageHint: 'Python / Evolutionary ML',
    summary:
      'Co-evolution of neural network activation and loss functions via genetic algorithms.',
    source: '2026 Review',
    stage: 'active',
  },
  {
    name: 'EvoActiv',
    url: 'https://github.com/AlexSheff/EvoActiv',
    languageHint: 'Python',
    summary:
      'Evolutionary search and expression trees for discovering neural activation functions.',
    source: 'Public GitHub Index',
    stage: 'active',
  },
  {
    name: 'EvoLoss',
    url: 'https://github.com/AlexSheff/EvoLoss',
    languageHint: 'Python',
    summary:
      'Open-source framework using genetic programming to evolve symbolic loss functions.',
    source: '2026 Review',
    stage: 'active',
  },
  {
    name: 'icw-kv-quant',
    url: 'https://github.com/AlexSheff/icw-kv-quant',
    languageHint: 'Python / PyPI',
    summary:
      'Lightweight utility enabling on-the-fly INT8 KV cache quantization for Hugging Face models.',
    source: '2026 Review',
    stage: 'shipped',
  },
  {
    name: 'NeurOS',
    url: 'https://github.com/AlexSheff/NeurOS',
    languageHint: 'Rust',
    summary: 'Research and systems infrastructure repository in Rust.',
    source: '2026 Review',
    stage: 'research',
  },
  {
    name: 'MirrorNet',
    url: 'https://github.com/AlexSheff/MirrorNet',
    languageHint: 'Python',
    summary: 'Experimental neural architecture research repository.',
    source: '2026 Review',
    stage: 'research',
  },
  {
    name: 'Neuromicon-Studio',
    url: 'https://github.com/AlexSheff/Neuromicon-Studio',
    languageHint: 'TypeScript / WebGL2',
    summary:
      'Local-first browser video editor and audio-visual sync visualizer.',
    source: '2026 Review',
    stage: 'active',
  },
  {
    name: '1149',
    url: 'https://github.com/AlexSheff/1149',
    languageHint: 'Docs / Research',
    summary:
      'Ideas and research hub covering ethical OS, social protocols, and meta-ecosystems.',
    source: 'Public GitHub Index',
    stage: 'research',
  },
  {
    name: 'Obsidian-Local-LLM-Pipeline',
    url: 'https://github.com/AlexSheff/Obsidian-Local-LLM-Pipeline',
    languageHint: 'Python / Local LLM',
    summary:
      'Offline, privacy-first Obsidian knowledge base organizer using local LLMs.',
    source: 'Public GitHub Index',
    stage: 'research',
  },
];

export const MONTHS_2026 = [
  { num: 1, label: 'Jan' },
  { num: 2, label: 'Feb' },
  { num: 3, label: 'Mar' },
  { num: 4, label: 'Apr' },
  { num: 5, label: 'May' },
  { num: 6, label: 'Jun' },
  { num: 7, label: 'Jul' },
  { num: 8, label: 'Aug' },
  { num: 9, label: 'Sep' },
  { num: 10, label: 'Oct' },
  { num: 11, label: 'Nov' },
  { num: 12, label: 'Dec' },
];
