export type Group = 'ai' | 'web' | 'games';

export type Visual = 'alzheimer' | 'gene' | 'taxi' | 'phd' | 'voyageo' | 'dishly' | 'image';

export interface Project {
  group: Group;
  name: string;
  meta: string;
  desc: string;
  tags: string[];
  metric?: string;
  url?: string;
  visual: Visual;
  /** For visual: 'image' — path under /public. Missing file shows a placeholder. */
  image?: string;
}

export const groupLabels: Record<Group, string> = {
  ai: 'AI & Data',
  web: 'Full-stack',
  games: 'Game dev',
};

export const tabs: { id: 'all' | Group; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'ai', label: 'AI & Data' },
  { id: 'web', label: 'Full-stack' },
  { id: 'games', label: 'Game dev' },
];

export const projects: Project[] = [
  {
    group: 'ai',
    name: "Alzheimer's disease classification from PET scans",
    meta: "Master's thesis · 2024",
    desc: 'Three-class AD / MCI / CN classification on ADNI PET imaging. GAN-generated data to fix class imbalance and a custom CNN benchmarked against reference models.',
    tags: ['Python', 'TensorFlow', 'GANs'],
    metric: '98.39% accuracy',
    visual: 'alzheimer',
  },
  {
    group: 'ai',
    name: 'Bacterial gene expression prediction',
    meta: 'Institut Pasteur DataCamp · 2026',
    desc: 'Negative Binomial model over 78M gene–experiment pairs and 88 species. Low-rank interactions and operon features — trains and infers in under 15 minutes.',
    tags: ['PyTorch', 'pandas', 'scikit-learn'],
    metric: 'NLL 8.58 → 7.16',
    visual: 'gene',
  },
  {
    group: 'ai',
    name: 'Taxi-sharing multi-agent simulation',
    meta: 'Paris-Saclay · 2026',
    desc: 'Taxis and passengers negotiate rides via Contract Net Protocol, no central dispatcher. Same service with 12 taxis instead of 20, and 41% less driving.',
    tags: ['Python', 'Mesa', 'Solara'],
    metric: '86.3% served',
    visual: 'taxi',
  },
  {
    group: 'web',
    name: 'PhD Platform',
    meta: 'Web app',
    desc: 'Registration and management system for doctoral candidates.',
    tags: ['Node.js', 'Vue', 'MongoDB'],
    url: 'https://github.com/Specktreon/phd-back-end',
    visual: 'phd',
  },
  {
    group: 'web',
    name: 'Voyageo',
    meta: 'Web app',
    desc: 'Travel-sharing app with interactive maps.',
    tags: ['MERN', 'Mapbox'],
    // TODO: real repo URL
    url: 'https://github.com/Specktreon',
    visual: 'voyageo',
  },
  {
    group: 'web',
    name: 'Dishly',
    meta: 'Front-end',
    desc: 'Recipe search on a public meals API.',
    tags: ['Vue.js'],
    url: 'https://github.com/Specktreon/vuejs-search-meals',
    visual: 'dishly',
  },
  {
    group: 'games',
    name: 'Tilevania',
    meta: 'Unity',
    desc: '2D tile-based platformer.',
    tags: ['C#', 'Unity'],
    // TODO: real repo URL
    url: 'https://github.com/Specktreon',
    visual: 'image',
    image: 'images/tilevania.png',
  },
  {
    group: 'games',
    name: 'Laser Defender',
    meta: 'Unity',
    desc: '2D space shooter.',
    tags: ['C#', 'Unity'],
    url: 'https://github.com/Specktreon/Laser-Defender',
    visual: 'image',
    image: 'images/laser-defender.png',
  },
  {
    group: 'games',
    name: 'Car Delivery',
    meta: 'Unity',
    desc: 'Top-down driving and delivery game.',
    tags: ['C#', 'Unity'],
    url: 'https://github.com/Specktreon/Car-Delivery-Game',
    visual: 'image',
    image: 'images/car-delivery.png',
  },
];

export const education = [
  { years: '2026 – Now', text: 'M1 Data, Knowledge & Hybrid AI at', school: 'Paris-Saclay', highlight: true },
  { years: '2022 – 2024', text: "Master's, Software Engineering at", school: 'Constantine 2', highlight: false },
  { years: '2019 – 2022', text: "Bachelor's, Software Engineering at", school: 'Constantine 2', highlight: false },
];

export const toolkit = [
  'Python', 'PyTorch', 'TensorFlow / Keras', 'scikit-learn', 'pandas', 'NumPy', 'Mesa', 'Java', 'C#',
  'Unity', 'SQL', 'TypeScript', 'Vue', 'React', 'Node.js', 'Docker', 'Git', 'AI-assisted coding', 'Generative AI',
];

export const passions = [
  { label: 'Play', title: 'Video games', teaser: 'Competitive, a bit obsessive.', text: 'Mostly League of Legends — peak Elo: Master. Read the game, adapt fast, review the replays.' },
  { label: 'Cut', title: 'Video editing', teaser: 'Timelines, pacing, the right cut.', text: 'Trimming, syncing to music, colour and pacing until it feels right. Same patience as debugging.' },
  { label: 'Move', title: 'Gym + running', teaser: 'Lifting and kilometres.', text: 'Progressive overload and long runs — where the best ideas show up uninvited.' },
  { label: 'Listen', title: 'Music', teaser: 'Always something playing.', text: 'The soundtrack to deep work, workouts and late runs.' },
  { label: 'Build', title: 'Vibecoding', teaser: 'From idea to working app in an evening.', text: 'Prototyping apps with AI coding assistants: describe, generate, review, ship. This site was built that way.' },
  { label: 'Create', title: 'AI content', teaser: 'Images and videos made with AI.', text: 'Generating visuals and clips with generative AI tools, then editing them into short videos worth watching.' },
];

export const links = {
  github: 'https://github.com/Specktreon',
  linkedin: 'https://linkedin.com/in/ridha-lezzar-8322222b5',
  email: 'ridha.lezzar1@gmail.com',
};

/** Optional photos under /public/images. Missing files render a placeholder. */
export const photos = {
  avatar: 'images/avatar.jpg',
  polaroid1: 'images/polaroid-1.jpg',
  polaroid2: 'images/polaroid-2.jpg',
};
