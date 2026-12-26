export interface MetricComparison {
  metric: string;
  proposed: string;
  baseline: string;
  proposedVal: number;
  baselineVal: number;
  delta: string;
  direction: 'better' | 'tradeoff';
  note: string;
}

export interface ExperienceItem {
  id: string;
  index: string;
  role: string;
  org: string;
  dates: string;
  type: string;
  problem: string;
  contributions: readonly string[];
  technologies: readonly string[];
  note?: string;
  links: ReadonlyArray<{ label: string; href: string; external?: boolean }>;
}

export const exlFrameworkMetrics = [
  { label: 'Enhanced-branch VAD F1', value: '80.68%' },
  { label: 'Speaker attribution accuracy', value: '90.27%' },
  { label: 'Timeline accuracy', value: '70.53%' },
  { label: 'Diarization confusion', value: '7.71%' },
  { label: 'Diarization DER', value: '44.71%' },
  { label: 'JER', value: '84.24%' },
  { label: 'ASR WER', value: '32.44%' },
] as const;

export const exlBaselineComparison: readonly MetricComparison[] = [
  {
    metric: 'Speaker confusion',
    proposed: '7.71%',
    baseline: '9.49%',
    proposedVal: 7.71,
    baselineVal: 9.49,
    delta: '−18.8% rel.',
    direction: 'better',
    note: 'Lower is better',
  },
  {
    metric: 'Speaker attribution accuracy',
    proposed: '90.27%',
    baseline: '89.81%',
    proposedVal: 90.27,
    baselineVal: 89.81,
    delta: '+0.46 pp',
    direction: 'better',
    note: 'Higher is better',
  },
  {
    metric: 'Timeline accuracy',
    proposed: '70.53%',
    baseline: '66.46%',
    proposedVal: 70.53,
    baselineVal: 66.46,
    delta: '+4.07 pp',
    direction: 'better',
    note: 'Higher is better',
  },
  {
    metric: 'ASR WER (trade-off)',
    proposed: '32.44%',
    baseline: '29.68%',
    proposedVal: 32.44,
    baselineVal: 29.68,
    delta: '+2.76 pp worse',
    direction: 'tradeoff',
    note: 'Lower is better — trade-off preserved openly',
  },
];

export const experiences: readonly ExperienceItem[] = [
  {
    id: 'exl',
    index: '01',
    role: 'AI Engineer',
    org: 'EXL',
    dates: 'May 2026 – July 2026',
    type: 'Internship · Speech Intelligence & Research Engineering',
    problem:
      'Noisy body-worn camera recordings exhibit high ambient noise, variable acoustics, overlapping speakers, and long unstructured speech segments—making reliable word-level speaker attribution and transcription difficult for single-path pipelines.',
    contributions: [
      'Designed a dual-path speech-intelligence architecture for noisy body-worn camera recordings, integrating DeepFilterNet, NVIDIA NeMo MSDD/TitaNet, and WhisperX Large-v3 for task-specific diarization and ASR.',
      'Developed probability-guided VAD post-processing and word-level temporal-overlap fusion, contributing to a collaborative framework achieving 90.27% speaker attribution accuracy and 70.53% timeline accuracy across eight manually annotated public recordings (~31.5 minutes).',
      'Evaluated speaker attribution and transcription trade-offs, reducing speaker confusion from 9.49% to 7.71% (~18.8% relative) while documenting the associated WER trade-off of 32.44% versus 29.68%.',
    ],
    technologies: [
      'Python',
      'DeepFilterNet',
      'NVIDIA NeMo MSDD',
      'TitaNet',
      'WhisperX Large-v3',
      'Silero VAD',
      'PyTorch',
    ],
    note: 'Framework metrics are collaborative evaluation outcomes on eight manually annotated public recordings (~31.5 minutes). Audio enhancement helped diarization but could degrade ASR, motivating task-specific conditioning.',
    links: [
      { label: 'EXL Speech Case Study', href: '/projects/exl-speech-intelligence/' },
      { label: 'arXiv:2607.24958', href: '/research/' },
      { label: 'Early Exploratory Demo', href: '/projects/bodycam-escalation-demo/' },
    ],
  },
  {
    id: 'cyber-chakra',
    index: '02',
    role: 'Software Development Intern',
    org: 'Cyber Chakra Technology',
    dates: 'July 2025 – August 2025',
    type: 'Internship · Backend & Full-Stack Prototyping',
    problem:
      'Exploring end-to-end scheduling, video-meeting creation, authentication, and real-time update workflows intended for potential integration into a larger SaaS product.',
    contributions: [
      'Independently designed and developed a meeting-scheduling platform prototype integrating Google Calendar and Google Meet through OAuth/JWT authentication.',
      'Engineered PostgreSQL-backed scheduling workflows and Socket.IO communication for real-time application updates.',
    ],
    technologies: ['React', 'Node.js', 'Express', 'PostgreSQL', 'Socket.IO', 'OAuth 2.0', 'JWT'],
    note: 'The public Meetings repository is a separate prototype created alongside this work. It is not claimed as a final company deliverable, officially deployed product, or adopted system.',
    links: [
      { label: 'Meetings prototype (GitHub)', href: 'https://github.com/chaitanyav23/Meetings', external: true },
    ],
  },
  {
    id: 'pinnacle',
    index: '03',
    role: 'Data Science Intern',
    org: 'Pinnacle',
    dates: 'June 2024 – July 2024',
    type: 'Internship · Applied Machine Learning',
    problem:
      'Completed foundational applied machine learning assignments spanning unsupervised clustering and supervised text classification.',
    contributions: [
      'Implemented K-Means customer segmentation, email spam classification, and movie genre classification using TF-IDF features.',
      'Compared classical classifiers including Naive Bayes, Logistic Regression, SVM, and Random Forest.',
    ],
    technologies: ['Python', 'scikit-learn', 'TF-IDF', 'K-Means', 'SVM', 'Random Forest'],
    note: 'No verified quantitative benchmark metrics are published for these internship tasks.',
    links: [
      { label: 'pfsinterns (GitHub)', href: 'https://github.com/chaitanyav23/pfsinterns', external: true },
    ],
  },
];
