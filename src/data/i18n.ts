export const langs = ['en', 'fr'] as const;
export type Lang = (typeof langs)[number];
/** A text in both languages. */
export type L = Record<Lang, string>;

export const links = {
  github: 'https://github.com/Specktreon',
  linkedin: 'https://linkedin.com/in/ridha-lezzar-8322222b5',
  email: 'ridha.lezzar1@gmail.com',
  emailUni: 'ridha.lezzar@universite-paris-saclay.fr',
};

/** Files in public/cv/. */
export const cv: Record<Lang, string> = {
  en: 'cv/CV_Ridha_Lezzar_internship.pdf',
  fr: 'cv/CV_Ridha_Lezzar_internship_FR.pdf',
};

const en = {
  meta: {
    title: 'Ridha Lezzar | AI & Machine Learning student',
    description:
      'Ridha Lezzar, M1 student in Data, Knowledge and Hybrid AI at Université Paris-Saclay. LLM agents, explainable deep learning and data projects. Looking for a 3–4 month AI / ML / data internship from May 2027.',
    ogAlt: 'Ridha Lezzar, AI & Machine Learning student, next to a graph of projects and tools',
  },
  skip: 'Skip to content',
  nav: { label: 'Main', about: 'About', projects: 'Projects', skills: 'Skills', education: 'Education', contact: 'Contact', menu: 'Menu' },
  theme: 'Light theme',
  otherLang: { label: 'Français', short: 'FR' },
  hero: {
    role: 'AI & Machine Learning student',
    working: 'working on',
    topics: ['LLM agents', 'hybrid AI', 'explainable AI', 'deep learning', 'multi-agent systems'],
    intro:
      "M1 in Data, Knowledge and Hybrid AI at Université Paris-Saclay, after a Master's in Software Engineering. I build AI applications from the model to the API and the interface.",
    availability: 'Looking for a 3–4 month AI / ML / data internship from May 2027',
    ctaProjects: 'View projects',
    ctaCv: 'Download CV',
    ctaContact: 'Contact',
    graphCaption: 'My projects and their tools, seen as',
    neural: 'a neural net',
    symbolic: 'a knowledge graph',
    pause: 'Pause animation',
    play: 'Play animation',
  },
  about: {
    title: 'About',
    photoAlt: 'Portrait of Ridha Lezzar outdoors, with autumn trees behind',
    paragraphs: [
      "I came to AI from software engineering. My master's thesis in Constantine used deep learning on brain PET scans, and I am now studying Data, Knowledge and Hybrid AI (DKAI) at Paris-Saclay.",
      'I like systems that can show their evidence: a research agent that drops any claim it cannot quote, a classifier that points to the cases it learned from, lecture notes that cite the transcript.',
      'I also vibe-code: I use Claude and prompting in my projects to go from an idea to a working app faster.',
      'Away from the models, I make small Unity games, edit video, create content with generative AI tools and go running.',
    ],
    facts: [
      { k: 'Based in', v: 'Paris area (Gif-sur-Yvette)' },
      { k: 'Looking for', v: 'AI / ML / data internship, 3–4 months from May 2027' },
      { k: 'Interests', v: 'Machine learning, deep learning, LLM agents, knowledge graphs, hybrid (neuro-symbolic) AI, explainable AI' },
      { k: 'Languages', v: 'Arabic (native), English (B2, IELTS 6.5), French (B2, TCF)' },
    ],
  },
  projects: {
    title: 'Projects',
    filterLabel: 'Filter projects by topic',
    all: 'All',
    shown: '{n} projects shown',
    shownOne: '1 project shown',
    code: 'Code on GitHub',
    stack: 'Built with',
    sideTitle: 'Side projects, for fun',
    sideIntro: 'Games, web apps and things I built to learn.',
  },
  skills: {
    title: 'Skills',
    groups: [
      { name: 'AI & machine learning', items: ['Python', 'PyTorch', 'TensorFlow / Keras', 'scikit-learn', 'NumPy', 'pandas', 'Matplotlib', 'Jupyter', 'Model evaluation'] },
      { name: 'LLM & agents', items: ['Ollama', 'RAG', 'Tool calling', 'Structured outputs', 'Whisper'] },
      { name: 'AI-assisted development', items: ['Vibe coding', 'Claude', 'Claude Code', 'Prompt engineering'] },
      { name: 'Deep learning', items: ['CNNs', 'GANs', 'Data augmentation', 'Medical imaging'] },
      { name: 'Knowledge & reasoning', items: ['Knowledge graphs', 'RDF', 'OWL', 'SPARQL', 'Constraint programming'] },
      { name: 'Multi-agent systems', items: ['Mesa', 'JADE', 'FIPA-ACL', 'Contract Net Protocol'] },
      { name: 'Data & statistics', items: ['Large tabular data', 'Feature engineering', 'Statistical modelling', 'SQL'] },
      { name: 'Backend', items: ['FastAPI', 'Pydantic', 'SQLAlchemy', 'Node.js', 'PostgreSQL', 'Redis', 'SSE', 'WebSocket'] },
      { name: 'Frontend', items: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS'] },
      { name: 'DevOps & testing', items: ['Docker', 'Git', 'GitHub Actions', 'Supabase', 'Linux', 'pytest', 'Playwright'] },
    ],
  },
  education: {
    title: 'Education',
    items: [
      {
        years: '2026 – 2027',
        degree: 'M1 Data, Knowledge and Hybrid AI (DKAI)',
        school: 'Université Paris-Saclay, France',
        detail:
          'Master Informatique, taught in English. Machine learning, knowledge graphs, multi-agent systems, constraint programming, large-scale data management, mathematics for data science.',
        current: true,
      },
      {
        years: '2022 – 2024',
        degree: "Master's in Software Engineering",
        school: 'Abdelhamid Mehri – Constantine 2 University, Algeria',
        detail: "Thesis on Alzheimer's disease classification from PET scans with deep learning.",
      },
      {
        years: '2019 – 2022',
        degree: "Bachelor's in Software Engineering",
        school: 'Abdelhamid Mehri – Constantine 2 University, Algeria',
        detail: '',
      },
    ],
  },
  contact: {
    title: 'Contact',
    lead: 'I am looking for a 3–4 month internship in AI, machine learning or data, starting May 2027. If you have one in mind, or a question about a project, write to me.',
    copy: 'Copy address',
    copied: 'Copied',
    university: 'University email:',
    cvEn: 'CV in English (PDF)',
    cvFr: 'CV in French (PDF)',
    newTab: '(opens in a new tab)',
  },
  footer: 'Built with Astro. No tracking.',
  top: 'Back to top',
};

export type Dict = typeof en;

const fr: Dict = {
  meta: {
    title: 'Ridha Lezzar | Étudiant en IA et machine learning',
    description:
      "Ridha Lezzar, étudiant en M1 Data, Knowledge and Hybrid AI à l'Université Paris-Saclay. Agents LLM, deep learning explicable et projets data. Recherche un stage de 3 à 4 mois en IA / ML / data à partir de mai 2027.",
    ogAlt: "Ridha Lezzar, étudiant en IA et machine learning, à côté d'un graphe de projets et d'outils",
  },
  skip: 'Aller au contenu',
  nav: { label: 'Principale', about: 'À propos', projects: 'Projets', skills: 'Compétences', education: 'Formation', contact: 'Contact', menu: 'Menu' },
  theme: 'Thème clair',
  otherLang: { label: 'English', short: 'EN' },
  hero: {
    role: 'Étudiant en IA et machine learning',
    working: 'je travaille sur',
    topics: ['les agents LLM', "l'IA hybride", "l'IA explicable", 'le deep learning', 'les systèmes multi-agents'],
    intro:
      "En M1 Data, Knowledge and Hybrid AI à l'Université Paris-Saclay, après un master en génie logiciel. Je construis des applications d'IA, du modèle à l'API et à l'interface.",
    availability: 'Je recherche un stage de 3 à 4 mois en IA / ML / data à partir de mai 2027',
    ctaProjects: 'Voir les projets',
    ctaCv: 'Télécharger le CV',
    ctaContact: 'Contact',
    graphCaption: 'Mes projets, vus comme',
    neural: 'un réseau de neurones',
    symbolic: 'un graphe',
    pause: "Mettre l'animation en pause",
    play: "Lancer l'animation",
  },
  about: {
    title: 'À propos',
    photoAlt: "Portrait de Ridha Lezzar en extérieur, devant des arbres d'automne",
    paragraphs: [
      "Je suis venu à l'IA par le génie logiciel. Mon mémoire de master à Constantine appliquait le deep learning à des images TEP du cerveau, et j'étudie maintenant en Data, Knowledge and Hybrid AI (DKAI) à Paris-Saclay.",
      "J'aime les systèmes qui montrent leurs preuves : un agent de recherche qui écarte toute affirmation qu'il ne peut pas citer, un classifieur qui montre les cas dont il s'inspire, des notes de cours qui citent la transcription.",
      "Je pratique aussi le vibe coding : j'utilise Claude et le prompting dans mes projets pour passer plus vite de l'idée à l'application.",
      "En dehors des modèles, je crée de petits jeux Unity, je fais du montage vidéo, je crée du contenu avec des outils d'IA générative et je cours.",
    ],
    facts: [
      { k: 'Lieu', v: 'Région parisienne (Gif-sur-Yvette)' },
      { k: 'Recherche', v: 'Stage IA / ML / data, 3 à 4 mois à partir de mai 2027' },
      { k: 'Intérêts', v: "Machine learning, deep learning, agents LLM, graphes de connaissances, IA hybride (neuro-symbolique), IA explicable" },
      { k: 'Langues', v: 'Arabe (langue maternelle), anglais (B2, IELTS 6.5), français (B2, TCF)' },
    ],
  },
  projects: {
    title: 'Projets',
    filterLabel: 'Filtrer les projets par thème',
    all: 'Tous',
    shown: '{n} projets affichés',
    shownOne: '1 projet affiché',
    code: 'Code sur GitHub',
    stack: 'Réalisé avec',
    sideTitle: 'Projets annexes, pour le plaisir',
    sideIntro: 'Des jeux, des applications web et des projets pour apprendre.',
  },
  skills: {
    title: 'Compétences',
    groups: [
      { name: 'IA et machine learning', items: ['Python', 'PyTorch', 'TensorFlow / Keras', 'scikit-learn', 'NumPy', 'pandas', 'Matplotlib', 'Jupyter', 'Évaluation de modèles'] },
      { name: 'LLM et agents', items: ['Ollama', 'RAG', "Appels d'outils", 'Sorties structurées', 'Whisper'] },
      { name: 'Développement assisté par IA', items: ['Vibe coding', 'Claude', 'Claude Code', 'Prompt engineering'] },
      { name: 'Deep learning', items: ['CNN', 'GAN', 'Augmentation de données', 'Imagerie médicale'] },
      { name: 'Connaissances et raisonnement', items: ['Graphes de connaissances', 'RDF', 'OWL', 'SPARQL', 'Programmation par contraintes'] },
      { name: 'Systèmes multi-agents', items: ['Mesa', 'JADE', 'FIPA-ACL', 'Contract Net Protocol'] },
      { name: 'Données et statistiques', items: ['Grandes données tabulaires', 'Feature engineering', 'Modélisation statistique', 'SQL'] },
      { name: 'Back-end', items: ['FastAPI', 'Pydantic', 'SQLAlchemy', 'Node.js', 'PostgreSQL', 'Redis', 'SSE', 'WebSocket'] },
      { name: 'Front-end', items: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS'] },
      { name: 'DevOps et tests', items: ['Docker', 'Git', 'GitHub Actions', 'Supabase', 'Linux', 'pytest', 'Playwright'] },
    ],
  },
  education: {
    title: 'Formation',
    items: [
      {
        years: '2026 – 2027',
        degree: 'M1 Data, Knowledge and Hybrid AI (DKAI)',
        school: 'Université Paris-Saclay, France',
        detail:
          'Master Informatique, enseigné en anglais. Machine learning, graphes de connaissances, systèmes multi-agents, programmation par contraintes, gestion de données à grande échelle, mathématiques pour la data science.',
        current: true,
      },
      {
        years: '2022 – 2024',
        degree: 'Master en génie logiciel',
        school: 'Université Abdelhamid Mehri – Constantine 2, Algérie',
        detail: "Mémoire sur la classification de la maladie d'Alzheimer à partir d'images TEP par deep learning.",
      },
      {
        years: '2019 – 2022',
        degree: 'Licence en génie logiciel',
        school: 'Université Abdelhamid Mehri – Constantine 2, Algérie',
        detail: '',
      },
    ],
  },
  contact: {
    title: 'Contact',
    lead: "Je recherche un stage de 3 à 4 mois en IA, machine learning ou data à partir de mai 2027. Si vous en avez un en tête, ou une question sur un projet, écrivez-moi.",
    copy: "Copier l'adresse",
    copied: 'Copié',
    university: 'E-mail universitaire :',
    cvEn: 'CV en anglais (PDF)',
    cvFr: 'CV en français (PDF)',
    newTab: '(nouvel onglet)',
  },
  footer: 'Réalisé avec Astro. Aucun traceur.',
  top: 'Haut de page',
};

export const dict: Record<Lang, Dict> = { en, fr };
