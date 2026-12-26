export const profile = {
  name: 'Chaitanya Vishnoi',
  firstName: 'Chaitanya',
  lastName: 'Vishnoi',
  monogram: 'CV',
  role: 'Applied AI Engineer',
  positioning: 'Applied AI Engineer building intelligent, evidence-grounded systems.',
  tagline: 'Applied AI · Multimodal ML · Agentic Systems · Research Engineering',
  institution: 'Indian Institute of Technology Kanpur',
  shortInstitution: 'IIT Kanpur',
  degree: 'B.Tech. Computer Science and Engineering',
  graduationYear: '2027',
  email: 'chaitanyav23@iitk.ac.in',
  github: 'https://github.com/chaitanyav23',
  linkedin: 'https://www.linkedin.com/in/chaitanya-vishnoi-0939b3164',
  arxiv: 'https://arxiv.org/abs/2607.24958',
  arxivPdf: 'https://arxiv.org/pdf/2607.24958v1',
  primaryUrl: 'https://home.iitk.ac.in/~chaitanyav23/',
  altUrl: 'https://chaitanyav23.github.io',
} as const;

export const navLinks = [
  { label: 'Home', href: '/' },
  { label: 'Projects', href: '/projects/' },
  { label: 'Research', href: '/research/' },
  { label: 'Experience', href: '/experience/' },
  { label: 'About', href: '/about/' },
  { label: 'Contact', href: '/contact/' },
] as const;

export const heroTerminalLines = [
  { cmd: 'whoami', out: 'chaitanya-vishnoi · B.Tech. CSE, IIT Kanpur ’27' },
  { cmd: 'focus --pillars', out: 'applied-ai | multimodal-ml | agentic-systems | research-eng' },
  { cmd: 'paper --latest', out: 'arXiv:2607.24958 [eess.AS] · First Author (Jul 2026)' },
  { cmd: 'principles', out: 'evidence-grounded · deterministic-checks · honest-tradeoffs' },
] as const;

export const aboutPillars = [
  {
    index: '01',
    title: 'Applied AI Engineering',
    description:
      'Building complete, usable software systems around models—interfaces, APIs, persistence layers, and failure handling—rather than isolated notebook experiments.',
  },
  {
    index: '02',
    title: 'Research Engineering',
    description:
      'Designing controlled experiments, ablating component choices, evaluating against manually annotated references, and documenting negative results and trade-offs.',
  },
  {
    index: '03',
    title: 'Evidence-Grounded Intelligence',
    description:
      'Connecting every generated or derived output back to traceable primary sources, page-level provenance, and deterministic verification gates.',
  },
  {
    index: '04',
    title: 'Multimodal & Speech ML',
    description:
      'Working across noisy body-worn camera audio, multi-view speaker representations, RGB video rPPG waveforms, and OCR-assisted document retrieval.',
  },
  {
    index: '05',
    title: 'Systems & Data Pipelines',
    description:
      'Engineering FastAPI and Express backends, SQLite/FTS5 and PostgreSQL schemas, SHA-256 manifests, and reproducible ingestion workflows.',
  },
  {
    index: '06',
    title: 'Scientific Computing',
    description:
      'Implementing high-order numerical differentiation, periodic-boundary halo stitching, convergence verification, and resumable HDF5 storage.',
  },
] as const;

export const aboutParagraphs = [
  'I am a Computer Science and Engineering undergraduate at the Indian Institute of Technology Kanpur, expected to graduate in 2027. My work sits at the intersection of applied machine learning, research engineering, and full-stack software systems.',
  'Across financial filings, noisy multi-speaker audio, multimodal documentation, and turbulent-flow simulations, I focus on systems that stay inspectable under real-world messiness. That means keeping deterministic arithmetic out of language models, verifying generated claims against source evidence, isolating evaluation stages so errors are traceable, and reporting regressions alongside gains.',
  'Alongside research and engineering projects, I co-founded the BIS Student Chapter at IIT Kanpur and serve as Overall Coordinator, coordinating student-led activities around technical standardisation.',
] as const;

export const leadership = {
  title: 'Co-Founder & Overall Coordinator',
  organisation: 'BIS Student Chapter, IIT Kanpur',
  collaborationNote: 'Co-founded alongside Pushpender · Shared leadership responsibility',
  summary:
    'Co-founded the Bureau of Indian Standards (BIS) Student Chapter at IIT Kanpur and serve as Overall Coordinator alongside the other co-founder.',
  responsibilities: [
    'Co-founded the BIS Student Chapter at IIT Kanpur to establish a student-led forum focused on technical standardisation.',
    'Serve as Overall Coordinator alongside the co-founder, sharing responsibility for chapter coordination and continuity.',
    'Coordinate chapter activities and student initiatives promoting awareness of engineering standards and practical engagement.',
  ],
} as const;

export const writingNotes = {
  heading: 'Technical Notes & Commentary',
  status: 'No articles published yet',
  description:
    'This space is reserved for future engineering notes, experimental post-mortems, and commentary on evidence-grounded AI systems, speech diarization, and evaluation methodology.',
  plannedTopics: [
    'Why audio enhancement can help diarization while degrading ASR in dual-path pipelines',
    'Separating deterministic accounting arithmetic from bounded LLM synthesis in financial document intelligence',
    'Designing verification gates and abstention criteria when benchmarks are small or noisy',
  ],
} as const;

export const galleryPlaceholders = [
  {
    id: 'slot-01',
    label: 'Portrait / Workspace',
    ratio: 'aspect-[4/3]',
    caption: 'Placeholder — awaiting verified personal photograph.',
  },
  {
    id: 'slot-02',
    label: 'IIT Kanpur Campus',
    ratio: 'aspect-[4/3]',
    caption: 'Placeholder — awaiting approved campus or chapter photograph.',
  },
  {
    id: 'slot-03',
    label: 'Research & Talks',
    ratio: 'aspect-[4/3]',
    caption: 'Placeholder — awaiting verified presentation or event photograph.',
  },
] as const;
