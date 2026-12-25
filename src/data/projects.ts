import type { L } from './i18n';

/** Filter tags of the Projects section. A tag with no project is not displayed. */
export const filterTags = [
  { id: 'llm', label: { en: 'LLM / Agents', fr: 'LLM / Agents' } },
  { id: 'dl', label: { en: 'Deep Learning', fr: 'Deep learning' } },
  { id: 'kg', label: { en: 'Knowledge Graphs', fr: 'Graphes de connaissances' } },
  { id: 'data', label: { en: 'Data / ML', fr: 'Data / ML' } },
  { id: 'mas', label: { en: 'Multi-agent', fr: 'Multi-agents' } },
] as const;

export type FilterTag = (typeof filterTags)[number]['id'];

export interface Project {
  id: string;
  title: L;
  /** Short name used in the hero graph. */
  short: string;
  context: L;
  tags: FilterTag[];
  summary: L;
  points?: L[];
  /** Headline result. Only figures written in the repository or the CV. */
  result?: { value: L; label: L };
  note?: L;
  stack: string[];
  repo: string;
  /** Links of this project in the hero graph. */
  graph: string[];
  featured?: boolean;
}

const gh = (name: string) => `https://github.com/Specktreon/${name}`;

/** AI, machine learning and data projects, strongest first. */
export const projects: Project[] = [
  {
    id: 'deepresearch',
    title: { en: 'DeepResearch Studio', fr: 'DeepResearch Studio' },
    short: 'DeepResearch',
    context: { en: 'Personal project · Dec 2026', fr: 'Projet personnel · déc. 2026' },
    tags: ['llm'],
    summary: {
      en: 'Ask a question, and a local LLM (Qwen3 through Ollama) plans the research, searches the web, arXiv, OpenAlex, Crossref and GitHub, then writes a cited report.',
      fr: "Posez une question : un LLM local (Qwen3 via Ollama) planifie la recherche, interroge le web, arXiv, OpenAlex, Crossref et GitHub, puis rédige un rapport cité.",
    },
    points: [
      {
        en: 'A claim is kept only if its quote is found in the retrieved text.',
        fr: "Une affirmation n'est gardée que si sa citation est retrouvée dans le texte récupéré.",
      },
      {
        en: 'Citations are validated, so every reference links to a source that was really retrieved.',
        fr: 'Les citations sont validées : chaque référence renvoie à une source réellement récupérée.',
      },
      {
        en: 'No paid API. Runs can be resumed, progress streams live, and the tests fake every external service.',
        fr: 'Aucune API payante. Exécutions reprenables, progression en direct, tests avec services externes simulés.',
      },
    ],
    stack: ['Python', 'FastAPI', 'Ollama', 'Pydantic', 'SQLAlchemy', 'Next.js', 'TypeScript'],
    repo: gh('deepresearch-studio'),
    graph: ['Python', 'FastAPI', 'Ollama', 'Pydantic', 'Next.js', 'SSE'],
    featured: true,
  },
  {
    id: 'protomed',
    title: { en: 'ProtoMed', fr: 'ProtoMed' },
    short: 'ProtoMed',
    context: { en: 'Personal project · Dec 2026', fr: 'Projet personnel · déc. 2026' },
    tags: ['dl'],
    summary: {
      en: 'Blood-cell classifiers that justify their answer by pointing at known cases, compared with a CNN explained by Grad-CAM. The project also tests whether those explanations can be trusted.',
      fr: "Des classifieurs de cellules sanguines qui justifient leur réponse en montrant des cas connus, comparés à un CNN expliqué par Grad-CAM. Le projet teste aussi si ces explications sont fiables.",
    },
    points: [
      {
        en: 'With the reference settings, the closest prototype had the right class for only 27–44% of test images. A stronger separation loss raised that to 99%.',
        fr: 'Avec les réglages de référence, le prototype le plus proche était de la bonne classe pour 27 à 44 % des images seulement. Une perte de séparation plus forte porte ce taux à 99 %.',
      },
      {
        en: 'The usual way of drawing prototypes did worse than simply highlighting the centre of the image.',
        fr: "La façon habituelle d'afficher les prototypes fait moins bien que surligner simplement le centre de l'image.",
      },
    ],
    result: {
      value: { en: '98.99%', fr: '98,99 %' },
      label: {
        en: 'accuracy for the explainable model, against 99.15% for the CNN (BloodMNIST, means over 3 seeds)',
        fr: "d'exactitude pour le modèle explicable, contre 99,15 % pour le CNN (BloodMNIST, moyennes sur 3 graines)",
      },
    },
    stack: ['Python', 'PyTorch', 'CaBRNet', 'ProtoPNet', 'ProtoTree', 'Grad-CAM', 'Gradio'],
    repo: gh('protomed'),
    graph: ['Python', 'PyTorch', 'CaBRNet', 'Grad-CAM', 'CNN'],
    featured: true,
  },
  {
    id: 'lecture',
    title: { en: 'Lecture Assistant', fr: 'Lecture Assistant' },
    short: 'Lecture Assistant',
    context: { en: 'Personal project · Dec 2026 to today', fr: "Projet personnel · déc. 2026 à aujourd'hui" },
    tags: ['llm'],
    summary: {
      en: "Live captions for international students. The teacher's phone streams the audio, a local Whisper model transcribes it, and students follow the transcript live in the language they choose.",
      fr: "Des sous-titres en direct pour les étudiants internationaux. Le téléphone de l'enseignant envoie l'audio, un modèle Whisper local le transcrit, et les étudiants suivent le cours en direct dans la langue de leur choix.",
    },
    points: [
      {
        en: 'After the lecture: notes, a summary and flashcards that cite the transcript, reviewed by the teacher before publishing.',
        fr: "Après le cours : notes, résumé et fiches de révision qui citent la transcription, relus par l'enseignant avant publication.",
      },
      {
        en: 'If the network drops, the phone keeps the audio and sends it again later.',
        fr: "Si le réseau coupe, le téléphone garde l'audio et le renvoie ensuite.",
      },
      {
        en: 'In a short local load test, 300 viewers received every line, in about 39 ms at the 95th percentile (speech recognition time excluded).',
        fr: "Lors d'un court test de charge local, 300 spectateurs ont reçu chaque ligne, en 39 ms environ au 95e centile (hors temps de reconnaissance vocale).",
      },
    ],
    stack: ['Python', 'FastAPI', 'Whisper', 'Ollama', 'Redis', 'Supabase', 'Next.js', 'Playwright'],
    repo: gh('lecture-assistant'),
    graph: ['Python', 'FastAPI', 'Whisper', 'Ollama', 'Redis', 'Supabase', 'Next.js', 'SSE'],
    featured: true,
  },
  {
    id: 'gene',
    title: { en: 'Bacterial gene expression', fr: 'Expression génique bactérienne' },
    short: 'Gene expression',
    context: {
      en: 'DataCamp challenge, Institut Pasteur data · Nov 2026',
      fr: "Challenge DataCamp, données de l'Institut Pasteur · nov. 2026",
    },
    tags: ['data'],
    summary: {
      en: 'Predicts RNA-seq counts for unseen genes and new experiments, over about 78 million gene–experiment pairs and 88 bacterial species. Each kind of unknown gets its own predictor, feeding a calibrated Negative Binomial model.',
      fr: "Prédit les comptages RNA-seq pour des gènes et des expériences jamais vus, sur environ 78 millions de paires gène–expérience et 88 espèces bactériennes. Chaque type d'inconnu a son propre prédicteur, qui alimente un modèle binomial négatif calibré.",
    },
    result: {
      value: { en: '8.58 → 7.16', fr: '8,58 → 7,16' },
      label: {
        en: 'error against the baseline (NB-NLL, lower is better, local evaluation); 6.80 on the public leaderboard',
        fr: "d'erreur par rapport à la baseline (NB-NLL, plus bas = mieux, évaluation locale) ; 6,80 au classement public",
      },
    },
    stack: ['Python', 'PyTorch', 'scikit-learn', 'pandas', 'SciPy'],
    repo: gh('bacterial-gene-expression'),
    graph: ['Python', 'PyTorch', 'scikit-learn', 'pandas', 'SciPy'],
  },
  {
    id: 'alzheimer',
    title: { en: "Alzheimer's classification from PET scans", fr: "Classification d'Alzheimer sur images TEP" },
    short: 'Alzheimer PET',
    context: { en: "Master's thesis · 2024", fr: 'Mémoire de master · 2024' },
    tags: ['dl', 'data'],
    summary: {
      en: "Sorts brain PET scans from ADNI into Alzheimer's disease, mild cognitive impairment or cognitively normal. A GAN generates synthetic scans to balance the classes, then a custom CNN learns from the augmented data.",
      fr: "Classe des images TEP cérébrales d'ADNI : maladie d'Alzheimer, trouble cognitif léger ou sujet sain. Un GAN génère des images synthétiques pour équilibrer les classes, puis un CNN conçu sur mesure apprend sur les données augmentées.",
    },
    result: {
      value: { en: '98.39%', fr: '98,39 %' },
      label: {
        en: 'accuracy on the three classes, as reported in the thesis',
        fr: "d'exactitude sur les trois classes, telle que rapportée dans le mémoire",
      },
    },
    note: {
      en: 'The repository holds the augmentation pipeline and an earlier two-class baseline.',
      fr: "Le dépôt contient le pipeline d'augmentation et un premier modèle à deux classes.",
    },
    stack: ['Python', 'TensorFlow / Keras', 'pydicom', 'scikit-image', 'scikit-learn'],
    repo: gh('Enhancing-Alzheimers-Disease-PET-Scans-Classification-using-Data-Augmentation'),
    graph: ['Python', 'TensorFlow', 'GAN', 'CNN', 'scikit-learn'],
  },
  {
    id: 'taxi',
    title: { en: 'Taxi-sharing simulation', fr: 'Simulation de taxis partagés' },
    short: 'Taxi sharing',
    context: { en: 'Pair project · Oct 2026', fr: 'Projet en binôme · oct. 2026' },
    tags: ['mas'],
    summary: {
      en: 'Taxis and passengers negotiate every ride through a Contract Net auction, with no central dispatcher. Taxis can share rides as long as nobody loses more than 10 minutes. Buses, walking, congestion and patience can be switched on.',
      fr: 'Taxis et passagers négocient chaque course par enchères Contract Net, sans répartiteur central. Le partage est accepté si personne ne perd plus de 10 minutes. Bus, marche, embouteillages et patience sont activables.',
    },
    result: {
      value: { en: '58.3% → 86.3%', fr: '58,3 % → 86,3 %' },
      label: {
        en: 'of passengers served once rides are shared (10 seeds). Same service with 12 taxis instead of 20, and 41% less driving',
        fr: 'de passagers servis grâce au partage (10 graines). Même service avec 12 taxis au lieu de 20 et 41 % de kilomètres en moins',
      },
    },
    stack: ['Python', 'Mesa', 'Solara', 'pytest'],
    repo: gh('taxi-sharing-mesa'),
    graph: ['Python', 'Mesa', 'Contract Net', 'Multi-agent'],
  },
  {
    id: 'dining',
    title: { en: 'Dining philosophers in JADE', fr: 'Dîner des philosophes en JADE' },
    short: 'Philosophers',
    context: { en: 'Coursework, agent-based systems · Oct 2026', fr: 'Cours de systèmes multi-agents · oct. 2026' },
    tags: ['mas'],
    summary: {
      en: 'Philosopher agents ask an environment agent for one fork at a time through FIPA-ACL messages. Ordering the forks makes deadlock impossible, and waiting raises priority so nobody starves. A live window shows the table.',
      fr: "Des agents philosophes demandent une fourchette à la fois à un agent environnement, par messages FIPA-ACL. L'ordre des fourchettes rend l'interblocage impossible, et l'attente augmente la priorité pour éviter la famine. Une fenêtre montre la table en direct.",
    },
    stack: ['Java', 'JADE', 'FIPA-ACL', 'Swing'],
    repo: gh('DiningPhilosophers-JADE'),
    graph: ['Java', 'JADE', 'FIPA-ACL', 'Multi-agent'],
  },
];

export interface SideProject {
  title: L;
  desc: L;
  stack: string;
  repo: string;
}

/** Games, web apps and learning projects. */
export const sideProjects: SideProject[] = [
  {
    title: { en: 'TileVania', fr: 'TileVania' },
    desc: {
      en: '2D platformer that began as a GameDev.tv course, then grew new levels, enemies, checkpoints and sound.',
      fr: "Jeu de plateforme 2D parti d'un cours GameDev.tv, puis enrichi de niveaux, d'ennemis, de points de contrôle et de sons.",
    },
    stack: 'Unity, C#',
    repo: gh('TileVania'),
  },
  {
    title: { en: 'Laser Defender', fr: 'Laser Defender' },
    desc: {
      en: 'Space shooter with data-driven enemy waves, built along a GameDev.tv course.',
      fr: "Jeu de tir spatial avec vagues d'ennemis configurables, réalisé en suivant un cours GameDev.tv.",
    },
    stack: 'Unity, C#',
    repo: gh('Laser-Defender'),
  },
  {
    title: { en: 'Quiz Master', fr: 'Quiz Master' },
    desc: {
      en: 'Timed quiz game with editable question files, built along a GameDev.tv course.',
      fr: 'Quiz chronométré avec questions modifiables, réalisé en suivant un cours GameDev.tv.',
    },
    stack: 'Unity, C#',
    repo: gh('Quiz-Master'),
  },
  {
    title: { en: 'PhD Registration System', fr: 'PhD Registration System' },
    desc: {
      en: 'University project: candidate import, exams, grades and messaging for a PhD entrance process.',
      fr: "Projet universitaire : import des candidats, examens, notes et messagerie pour un concours de doctorat.",
    },
    stack: 'Vue 3, Node.js, MongoDB',
    repo: gh('PhD-Registration-System'),
  },
  {
    title: { en: 'Dishly', fr: 'Dishly' },
    desc: {
      en: 'Recipe search by name, letter or ingredient, on the free TheMealDB API.',
      fr: "Recherche de recettes par nom, lettre ou ingrédient, avec l'API gratuite TheMealDB.",
    },
    stack: 'Vue 3, Tailwind CSS',
    repo: gh('vuejs-search-meals'),
  },
  {
    title: { en: 'MERN Product Store', fr: 'MERN Product Store' },
    desc: {
      en: 'Product catalogue with user accounts and full product editing.',
      fr: 'Catalogue de produits avec comptes utilisateurs et gestion complète des produits.',
    },
    stack: 'React, Express, MongoDB',
    repo: gh('MERN'),
  },
  {
    title: { en: 'Netflix clone', fr: 'Clone de Netflix' },
    desc: {
      en: 'Learning project: Google and GitHub sign-in, profiles and a random featured film.',
      fr: "Projet d'apprentissage : connexion Google et GitHub, profils et film mis en avant au hasard.",
    },
    stack: 'Next.js, Prisma, MongoDB',
    repo: gh('Netflix-Clone'),
  },
  {
    title: { en: 'iPhone page clone', fr: 'Clone de la page iPhone' },
    desc: {
      en: 'Learning project: a 3D phone you can rotate, and scroll animations.',
      fr: "Projet d'apprentissage : un téléphone 3D à faire tourner et des animations au défilement.",
    },
    stack: 'React, Three.js, GSAP',
    repo: gh('Apple_Website'),
  },
];
