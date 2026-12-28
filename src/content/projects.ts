export type DomainFilter =
  | 'Applied AI'
  | 'Research'
  | 'Multimodal ML'
  | 'Speech AI'
  | 'Financial Intelligence'
  | 'Backend and Systems'
  | 'Scientific Computing';

export const DOMAIN_FILTERS: readonly DomainFilter[] = [
  'Applied AI',
  'Research',
  'Multimodal ML',
  'Speech AI',
  'Financial Intelligence',
  'Backend and Systems',
  'Scientific Computing',
];

export type ProjectTier = 'flagship' | 'featured' | 'supporting';

export type InteractiveDiagramKey =
  | 'exl-dual-path'
  | 'tbl-pipeline'
  | 'padfoot-rag'
  | 'bodycam-escalation';

export interface ProjectMetric {
  label: string;
  value: string;
  numeric?: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  context?: string;
}

export interface ProjectTable {
  caption: string;
  headers: readonly string[];
  rows: readonly (readonly string[])[];
}

export interface ProjectRecord {
  slug: string;
  order: number;
  tier: ProjectTier;
  title: string;
  shortTitle: string;
  oneLiner: string;
  projectType: string;
  status: string;
  statusTone: 'live' | 'verified' | 'research' | 'prototype' | 'collab' | 'discontinued';
  domains: readonly DomainFilter[];
  technologies: readonly string[];
  contribution: string;
  repoUrl?: string;
  demoUrl?: string;
  demoLabel?: string;
  paperUrl?: string;
  secondaryUrl?: { label: string; href: string };
  cardDiagram?: string;
  interactiveDiagram?: InteractiveDiagramKey;
  screenshots?: ReadonlyArray<{ src: string; alt: string; caption: string }>;
  diagramCaption?: string;
  cardMetrics: readonly ProjectMetric[];
  caseStudy: {
    problem: string;
    motivation: string;
    designDecisions: readonly string[];
    architecture: readonly string[];
    implementation: readonly string[];
    myContribution: readonly string[];
    evaluationMethodology: string;
    resultsSummary: readonly string[];
    resultsTable?: ProjectTable;
    limitations: readonly string[];
    currentStatus: string;
    links: ReadonlyArray<{ label: string; href: string }>;
  };
}

export const projects: readonly ProjectRecord[] = [
  {
    slug: 'bazaarlens',
    order: 1,
    tier: 'flagship',
    title: 'BazaarLens',
    shortTitle: 'BazaarLens',
    oneLiner: 'Evidence-first equity research platform converting primary corporate filings into verifiable facts and source-linked briefs.',
    projectType: 'Applied AI System · Sole Author',
    status: 'Prototype · Infosys Slice Verified',
    statusTone: 'verified',
    domains: ['Applied AI', 'Financial Intelligence', 'Backend and Systems'],
    technologies: [
      'Next.js 15',
      'TypeScript',
      'FastAPI',
      'Python',
      'SQLite',
      'FTS5',
      'PyMuPDF',
      'pdfplumber',
      'Gemini API',
    ],
    contribution: 'Sole author — architecture, ingestion, deterministic metrics engine, post-LLM verifier, API, and Next.js evidence workspace.',
    repoUrl: 'https://github.com/chaitanyav23/BazaarLens',
    cardDiagram: '/diagrams/bazaarlens-architecture.svg',
    diagramCaption: 'BazaarLens pipeline: SHA-256 manifest verification, dual-strategy PDF extraction, Decimal metrics engine, SQLite Schema v5, bounded Gemini synthesis, and V-01..V-07 post-verifier.',
    cardMetrics: [
      { label: 'Manual sample exact match', value: '26/26', numeric: 26, suffix: '/26', context: 'Infosys Q2 FY27 sample' },
      { label: 'Dual-extractor agreement', value: '128/128', numeric: 128, suffix: '/128', context: 'Agreement ≠ accuracy' },
      { label: 'Evidence spans indexed', value: '571', numeric: 571, context: 'Infosys slice' },
      { label: 'Passing tests', value: '29/29', numeric: 29, suffix: '/29', context: 'Verified Infosys slice' },
    ],
    caseStudy: {
      problem:
        'Equity analysts and retail investors must manually reconcile annual reports, quarterly results, investor presentations, and regulatory filings. Generic AI summaries frequently hallucinate figures, mix reporting bases, or detach claims from their original document pages.',
      motivation:
        'Replace opaque chat-style summaries with an evidence-first workflow where every financial figure is computed deterministically, every generated claim references an exact primary document page, and unverified outputs are explicitly quarantined or downgraded.',
      designDecisions: [
        'Keep all monetary normalisation and ratio arithmetic in deterministic Decimal code—never delegated to an LLM.',
        'Enforce SHA-256 manifest verification and quarantine scanned/signed PDFs rather than silently ingesting noisy OCR.',
        'Use dual-strategy extraction (PyMuPDF + pdfplumber) so disagreements between parsers surface immediately.',
        'Bound LLM synthesis to a sequential, schema-constrained step followed by deterministic verification checks (V-01..V-07).',
        'Persist evidence spans, derived inputs, and research runs in SQLite Schema v5 with immutability triggers.',
      ],
      architecture: [
        'Ingestion & Triage: verifies the 13-PDF manifest via SHA-256 and routes pages through native-vector vs. scanned-page quarantine.',
        'Extraction & Metrics Engine: PyMuPDF and pdfplumber extract financial facts and commentary, normalised to Decimal units with formula lineage.',
        'Storage & Retrieval: SQLite WAL + STRICT + FTS5 schema linking facts, spans, calculated metrics, and generated claims.',
        'Bounded Synthesis & Verifier: Gemini API generates structured JSON strictly from retrieved evidence packets, checked by V-01..V-07.',
        'Authenticated Workspace: Next.js 15 frontend with session auth, CSRF protection, RBAC, and page-level PNG bounding-box evidence viewer.',
      ],
      implementation: [
        'Provisional digital corpus contains 13 primary PDFs across two companies: Infosys Ltd (5 PDFs) and Larsen & Toubro Ltd (8 PDFs).',
        'Completed Infosys extraction slice: 5 PDFs spanning 1,176 total pages—4 documents extracted successfully and 1 scanned auditor/UDIN document quarantined.',
        'Indexed 571 evidence spans into FTS5 and persisted 128 financial facts with 128/128 dual-extractor agreement.',
        'Built an authenticated FastAPI API and Next.js 15 evidence workspace for inspecting claims directly alongside highlighted source pages.',
      ],
      myContribution: [
        'Designed and implemented the full repository independently: schema migrations, ingestion and triage, dual extraction, deterministic financial engine, retrieval layer, Gemini gateway, post-verifier, FastAPI endpoints, and Next.js workspace.',
      ],
      evaluationMethodology:
        'Automated test verification on the Infosys slice (29/29 passing tests) paired with a bounded manual verification pass over 26 Infosys Q2 FY27 financial facts. Exact matching required simultaneous agreement on value, unit, period, reporting basis, and source page.',
      resultsSummary: [
        '26/26 exact matches on the manually verified Infosys Q2 FY27 sample (100% precision and 100% scoped coverage on that bounded sample).',
        '128/128 dual-extractor agreements across the 128 persisted Infosys financial facts.',
        '571 evidence spans persisted across 4 extracted Infosys PDFs (1 scanned UDIN document cleanly quarantined).',
        '29/29 passing tests reported for the verified Infosys extraction slice.',
      ],
      resultsTable: {
        caption: 'Verified Infosys vertical slice vs. pending corpus scope',
        headers: ['Scope Item', 'Measured / Recorded Value', 'Verification Note'],
        rows: [
          ['Provisional digital corpus', '13 PDFs (5 Infosys, 8 L&T)', 'L&T extraction incomplete'],
          ['Infosys slice pages', '1,176 pages (4 extracted, 1 quarantined)', 'Scanned auditor/UDIN quarantined'],
          ['Evidence spans & facts', '571 spans · 128 persisted facts', '128/128 dual-extractor agreement'],
          ['Manual Q2 FY27 sample', '26/26 exact matches (100% precision & scoped coverage)', 'Remaining 102 facts not manually verified'],
          ['Automated slice tests', '29/29 passing', 'Full BL-Gold-v0.1 eval pending'],
        ],
      },
      limitations: [
        'The remaining 102 of 128 Infosys facts have not been manually verified—dual-extractor agreement is not equivalent to ground-truth accuracy.',
        'Do not interpret the 26/26 sample result as 100% extraction accuracy across the entire product.',
        'Larsen & Toubro (8 PDFs) extraction and the full two-company BL-Gold-v0.1 evaluation remain pending.',
        'Not production-ready or investment-advisory software; designed as an evidence-grounded research prototype.',
      ],
      currentStatus: 'Active prototype with verified Infosys vertical slice; L&T onboarding and gold-set evaluation planned.',
      links: [{ label: 'GitHub Repository', href: 'https://github.com/chaitanyav23/BazaarLens' }],
    },
  },
  {
    slug: 'finn',
    order: 2,
    tier: 'flagship',
    title: 'FINN',
    shortTitle: 'FINN',
    oneLiner: 'Mobile-first financial intelligence platform linking Regulation 30 disclosures, primary facts, market anomalies, and entity graphs.',
    projectType: 'Applied AI & Full-Stack · Sole Author',
    status: 'Live Demo · Single-User Prototype',
    statusTone: 'live',
    domains: ['Applied AI', 'Financial Intelligence', 'Backend and Systems'],
    technologies: [
      'Next.js 15',
      'TypeScript',
      'FastAPI',
      'Python 3.12',
      'SQLite',
      'FTS5',
      'RapidFuzz',
      'NetworkX',
      'Vercel',
    ],
    contribution: 'Sole author — Push/Pull/Network architecture, deterministic classifiers, SQLite FTS5 snapshot, entity resolver, UI, and Vercel deployment.',
    repoUrl: 'https://github.com/chaitanyav23/FINN',
    demoUrl: 'https://finn-three-rho.vercel.app',
    demoLabel: 'Live Demo (Vercel)',
    cardDiagram: '/diagrams/finn-architecture.svg',
    diagramCaption: 'FINN deterministic runtime architecture (no LLM at runtime): Push triage, Pull primary-source research, and Network entity resolution backed by SQLite + FTS5.',
    screenshots: [
      {
        src: '/images/finn-desktop-pull.png',
        alt: 'FINN desktop research workspace showing primary-source company facts',
        caption: 'FINN desktop Pull view displaying structured financial facts grounded in primary PDF filings.',
      },
      {
        src: '/images/finn-mobile-evidence.png',
        alt: 'FINN mobile evidence drawer linking a financial figure to its PDF page',
        caption: 'FINN mobile Evidence Drawer linking reported numbers directly to page-level primary source references.',
      },
    ],
    cardMetrics: [
      { label: 'Reg 30 disclosure PDFs', value: '110', numeric: 110, context: '10 deterministic categories' },
      { label: 'EOD market bars', value: '1,364', numeric: 1364, context: '20D volume anomaly baseline' },
      { label: 'Financial facts', value: '139', numeric: 139, context: '130 verified · 9 derived' },
      { label: 'Transcript chunks', value: '186', numeric: 186, context: '30 primary PDFs in FTS5' },
    ],
    caseStudy: {
      problem:
        'Tracking Indian listed companies requires scanning high-volume exchange disclosures, opening multi-page investor PDFs to verify numbers, monitoring price/volume anomalies, and discovering warm relationship paths—often fragmented across separate desktop tools.',
      motivation:
        'Build a fast, mobile-first intelligence interface that connects disclosures, facts, market moves, and entity resolution without putting an LLM in the arithmetic or classification path.',
      designDecisions: [
        'Zero LLM at runtime: all disclosure categorisation, anomaly math, and entity resolution run deterministically in Python.',
        'Label every financial fact clearly as manually verified (130) or derived calculation (9) with page-level proof links.',
        'Preserve strict Consolidated vs. Standalone isolation and avoid misleading EBITDA figures on banking templates.',
        'Surface ambiguity and reject false matches explicitly during RapidFuzz-based entity resolution.',
        'Flag all 42 demo network profiles explicitly as synthetic data (is_synthetic = 1).',
      ],
      architecture: [
        'Push workflow: windowed Regulation 30 filing triage across 10 deterministic categories with materiality ranking and daily return / 20-session volume anomaly checks.',
        'Pull workflow: primary-source company research grounded in PDF filings with #page=N evidence drawers and SQLite FTS5 transcript search (186 chunks across 30 primary PDFs).',
        'Network workflow: RapidFuzz multi-attribute entity resolution feeding a NetworkX graph over 42 synthetic demo profiles.',
        'Unified Next.js 15 + FastAPI serverless monolith deployed on Vercel with read-only SQLite snapshot storage.',
      ],
      implementation: [
        'Indexed 110 primary Regulation 30 disclosure PDFs classified into 10 deterministic categories.',
        'Stored 1,364 end-of-day market observations powering daily return and trailing 20-session volume-anomaly checks.',
        'Curated 139 financial facts (130 manually verified, 9 derived calculations) and 186 transcript chunks linked to 30 primary PDFs.',
        'Built responsive mobile and desktop views with real page-level evidence drawers deployed publicly at finn-three-rho.vercel.app.',
      ],
      myContribution: [
        'Solo-authored the entire repository, ETL pipeline, deterministic classifiers, entity-resolution logic, FastAPI serverless API, Next.js 15 frontend, and Vercel deployment.',
      ],
      evaluationMethodology:
        'Verified dataset counts, deterministic isolation rules (day-t excluded from trailing baselines, reporting-basis separation), and end-to-end live API responsiveness. No formal classification accuracy or entity-resolution benchmark score has been run.',
      resultsSummary: [
        '110 primary Regulation 30 disclosure PDFs categorised across 10 deterministic categories.',
        '1,364 end-of-day market observations with trailing 20-session volume-anomaly analysis.',
        '139 financial facts (130 manually verified + 9 derived calculations) linked to primary source pages.',
        '30 primary PDFs associated with transcript content, indexed into 186 FTS5 chunks.',
        '42 synthetic demo profiles explicitly marked synthetic for relationship discovery.',
      ],
      limitations: [
        'All 42 network contact profiles are synthetic demo data—not real user contacts.',
        'Single-user demo with no authentication layer currently enabled.',
        'The announcement feed relies on seeded historical data rather than an enterprise live feed.',
        'Not an institutional-grade investment recommendation system; no formal classifier or entity-resolution benchmark accuracy is claimed.',
      ],
      currentStatus: 'Live single-user prototype deployed on Vercel.',
      links: [
        { label: 'Live Demo (Vercel)', href: 'https://finn-three-rho.vercel.app' },
        { label: 'GitHub Repository', href: 'https://github.com/chaitanyav23/FINN' },
      ],
    },
  },
  {
    slug: 'exl-speech-intelligence',
    order: 3,
    tier: 'flagship',
    title: 'EXL Speech Intelligence Framework',
    shortTitle: 'Dual-Path Speech AI',
    oneLiner: 'Dual-path diarization and ASR framework for noisy body-worn camera audio, published as first-author paper arXiv:2607.24958.',
    projectType: 'First-Author Research · EXL Internship',
    status: 'Published Preprint (arXiv)',
    statusTone: 'research',
    domains: ['Research', 'Speech AI', 'Applied AI'],
    technologies: [
      'Python',
      'DeepFilterNet',
      'NVIDIA NeMo MSDD',
      'TitaNet',
      'WhisperX Large-v3',
      'Silero VAD',
      'PyTorch',
    ],
    contribution: 'First author of arXiv:2607.24958; designed dual-path conditioning, probability-guided VAD post-processing, temporal-overlap fusion, and stage-wise evaluation.',
    paperUrl: 'https://arxiv.org/abs/2607.24958',
    secondaryUrl: { label: 'arXiv PDF', href: 'https://arxiv.org/pdf/2607.24958v1' },
    interactiveDiagram: 'exl-dual-path',
    diagramCaption: 'Interactive dual-path framework from arXiv:2607.24958. Click any stage to inspect its role and the "Enhancement Trap" split.',
    cardMetrics: [
      { label: 'Speaker attribution acc.', value: '90.27%', numeric: 90.27, decimals: 2, suffix: '%', context: 'vs. 89.81% baseline' },
      { label: 'Timeline accuracy', value: '70.53%', numeric: 70.53, decimals: 2, suffix: '%', context: '+4.07 pp vs. baseline' },
      { label: 'Speaker confusion', value: '7.71%', numeric: 7.71, decimals: 2, suffix: '%', context: '−18.8% rel. (vs. 9.49%)' },
      { label: 'ASR WER (trade-off)', value: '32.44%', numeric: 32.44, decimals: 2, suffix: '%', context: '+2.76 pp vs. 29.68%' },
    ],
    caseStudy: {
      problem:
        'Noisy body-worn camera (BWC) recordings combine high ambient noise, wind, traffic, moving microphones, variable recording conditions, and overlapping speakers. Standard single-path pipelines struggle to segment long speech regions and attribute recognised words reliably.',
      motivation:
        'Investigate why aggressive speech enhancement helps speaker diarization yet introduces artifacts that degrade ASR transcription—and design a modular architecture that decouples acoustic conditioning by task.',
      designDecisions: [
        'Split raw audio into separate diarization and ASR branches operating on a shared canonical timeline.',
        'Apply DeepFilterNet enhancement solely to the diarization branch, keeping the ASR branch on loudness-normalised audio.',
        'Use probability-guided VAD post-processing to split long speech regions without mid-utterance truncation.',
        'Fuse recognised words and diarization segments deterministically using maximum temporal overlap.',
        'Evaluate every stage independently so errors are attributable to VAD, diarization, ASR, or fusion.',
      ],
      architecture: [
        'Diarization branch: DeepFilterNet enhancement -> Voice Activity Detection -> NVIDIA NeMo MSDD with TitaNet speaker embeddings.',
        'ASR branch: loudness normalisation -> WhisperX Large-v3 -> forced alignment -> probability-guided speech segmentation.',
        'Fusion stage: deterministic word-level temporal-overlap assignment linking aligned words to speaker segments.',
      ],
      implementation: [
        'Built during the May–July 2026 AI Engineer internship at EXL and published as arXiv:2607.24958 [eess.AS] in July 2026.',
        'Kept distinct from the earlier, discontinued HuBERT+BiLSTM escalation classification demo built at the start of the internship.',
        'Evaluated across eight manually annotated public body-worn camera recordings totalling approximately 31.5 minutes.',
      ],
      myContribution: [
        'First author of the paper Towards Operational Conversational Intelligence: A Speech Intelligence Framework.',
        'Designed the dual-path speech-intelligence architecture, probability-guided VAD post-processing, word-level temporal-overlap fusion, and stage-wise error analysis.',
        'Note: headline metrics are collaborative framework-level evaluation results across the EXL research team.',
      ],
      evaluationMethodology:
        'Stage-by-stage evaluation against manually annotated references on eight public recordings (~31.5 minutes total), measuring VAD F1, speaker attribution accuracy, timeline accuracy, diarization confusion, DER, JER, and ASR WER alongside a single-path baseline.',
      resultsSummary: [
        'Enhanced-branch VAD F1: 80.68%.',
        'Speaker attribution accuracy: 90.27% (vs. 89.81% baseline).',
        'Timeline accuracy: 70.53% (vs. 66.46% baseline, +4.07 percentage points).',
        'Diarization speaker confusion: 7.71% (vs. 9.49% baseline, ~18.8% relative reduction).',
        'Diarization DER: 44.71% · JER: 84.24% · ASR WER: 32.44% (vs. 29.68% baseline, +2.76 pp worse).',
      ],
      resultsTable: {
        caption: 'Proposed dual-path framework vs. reported single-path baseline (8 recordings, ~31.5 min)',
        headers: ['Metric', 'Proposed Framework', 'Single-Path Baseline', 'Assessment'],
        rows: [
          ['Speaker confusion', '7.71%', '9.49%', 'Improved (−18.8% rel.)'],
          ['Speaker attribution accuracy', '90.27%', '89.81%', 'Improved (+0.46 pp)'],
          ['Timeline accuracy', '70.53%', '66.46%', 'Improved (+4.07 pp)'],
          ['ASR WER', '32.44%', '29.68%', 'Trade-off (+2.76 pp worse)'],
          ['Enhanced-branch VAD F1', '80.68%', '—', 'Stage-level result'],
          ['Diarization DER / JER', '44.71% / 84.24%', '—', 'Noisy real-world overlap conditions'],
        ],
      },
      limitations: [
        'WER degraded by 2.76 percentage points compared with the single-path baseline (32.44% vs. 29.68%)—not every metric improved.',
        'DER (44.71%) and JER (84.24%) reflect challenging real-world audio conditions and should not be claimed as universal wins over alternative configurations.',
        'Eight public recordings (~31.5 min) constitute a modest evaluation benchmark.',
      ],
      currentStatus: 'Published preprint on arXiv (July 2026).',
      links: [
        { label: 'arXiv Abstract', href: 'https://arxiv.org/abs/2607.24958' },
        { label: 'arXiv PDF (v1)', href: 'https://arxiv.org/pdf/2607.24958v1' },
      ],
    },
  },
  {
    slug: 'convofuse',
    order: 4,
    tier: 'flagship',
    title: 'ConvoFuse',
    shortTitle: 'ConvoFuse',
    oneLiner: 'Dual-path, multi-view speaker representation, diarization, word attribution, and safeguarded generative refinement framework.',
    projectType: 'Independent Research Project',
    status: 'Research · Independent',
    statusTone: 'research',
    domains: ['Research', 'Speech AI', 'Multimodal ML'],
    technologies: [
      'PyTorch',
      'NVIDIA NeMo',
      'TitaNet-Large',
      'WeSpeaker ResNet293-LM',
      'DeepFilterNet3',
      'Faster-Whisper',
      'Wav2Vec2',
      'Ollama',
    ],
    contribution: 'Independent author — conceived, designed, implemented, evaluated, and documented the complete dual-path multi-view diarization, attribution, and LG-TPST refinement framework.',
    repoUrl: 'https://github.com/chaitanyav23/Multi-View-Speaker-Representation-Learning',
    cardDiagram: '/diagrams/convofuse-pipeline.svg',
    diagramCaption: 'ConvoFuse dual-path multi-view pipeline: task-specific conditioning, TitaNet-Large (DFN3) + WeSpeaker ResNet293-LM (raw mono) calibrated affinity fusion, spectral clustering, word attribution, and safeguarded LG-TPST refinement.',
    cardMetrics: [
      { label: 'Equal-fusion ROC-AUC', value: '0.8450', numeric: 0.845, decimals: 4, context: 'vs. 0.8238 TitaNet' },
      { label: 'Complementary errors', value: '58.03%', numeric: 58.03, decimals: 2, suffix: '%', context: '9,489 verification pairs' },
      { label: 'Speaker-count MAE', value: '1.25', numeric: 1.25, decimals: 2, context: 'vs. 1.50 legacy' },
      { label: 'Macro-SACC', value: '50.25%', numeric: 50.25, decimals: 2, suffix: '%', context: 'vs. 49.27% legacy' },
    ],
    caseStudy: {
      problem:
        'Single-encoder speaker diarization pipelines commit to one audio view and one embedding geometry. On noisy multi-speaker body-worn camera audio, different encoders exhibit asymmetric preprocessing sensitivity and make distinct errors.',
      motivation:
        'Measure whether speaker representations extracted from enhanced and raw audio exhibit genuinely complementary errors, test whether calibrated affinity fusion improves verification and clustering without oracle speaker counts, and evaluate safeguarded local generative boundary refinement.',
      designDecisions: [
        'Route task-specific acoustic views: NVIDIA NeMo TitaNet-Large (192-D) on DeepFilterNet3-enhanced audio, WeSpeaker ResNet293-LM (256-D) on raw 16 kHz mono audio, and Faster-Whisper Large-v3 + Wav2Vec2 CTC alignment on EBU R128 loudness-normalised audio.',
        'Apply per-view off-diagonal Z-score normalization and sigmoid calibration prior to affinity fusion (Condition J equal fusion and Condition K LORO reliability gating) and calibrated NME-SC spectral clustering without oracle speaker counts.',
        'Govern local DiarizationLM-Gemma-4-E4B-v1 (Ollama Q4_K_M) boundary refinement with Locality-Gated Transcript-Preserving Speaker Transfer (LG-TPST), enforcing 100% word, timestamp, and UNK invariance, overlap protection, and strict post-inference ground-truth isolation.',
        'Report modest gains, regressions, and raw-vs-enhanced branch trade-offs transparently alongside headline metrics.',
      ],
      architecture: [
        'Task-specific conditioning: DeepFilterNet3-enhanced view (TitaNet-Large 192-D), unprocessed raw 16 kHz mono view (WeSpeaker ResNet293-LM 256-D + 100 Hz Pyannote overlap posteriors), and EBU R128 loudness-normalised view (Faster-Whisper Large-v3 + Wav2Vec2 CTC alignment).',
        'Off-diagonal Z-score + sigmoid calibrated affinity fusion feeding NME-SC spectral clustering without oracle speaker counts.',
        'Word-level temporal-overlap speaker attribution preserving unassigned words as UNK and surfacing explicit overlap metadata without fabricating a second lexical stream.',
        'Safeguarded local generative refinement (DiarizationLM-Gemma-4-E4B-v1 + LG-TPST) and CLI-first chronological transcript export with SHA-256 provenance manifests.',
      ],
      implementation: [
        'Evaluated across an 8-recording multi-speaker BWC and conversational benchmark (R01–R08, ~31.56 minutes, 4,940 aligned ASR words) comprising 15,994 multiscale embeddings and 9,489 speaker verification pairs.',
        'Packaged as a standalone, CLI-first Python research framework (python -m convofuse.cli) separating inference from post-run evaluation, with SHA-256 input/output provenance manifests, chronological transcript exports, and automated pytest verification.',
      ],
      myContribution: [
        'Independently conceived, designed, implemented, evaluated, and documented ConvoFuse, a dual-path, multi-view speaker representation and diarization framework.',
        'Developed the complete research and CLI pipeline: task-specific audio conditioning, dual-encoder multiscale embedding extraction, off-diagonal Z-score calibrated affinity fusion, NME-SC spectral clustering, word-level speaker attribution with overlap metadata, safeguarded LG-TPST generative refinement, post-inference evaluation infrastructure, and SHA-256 reproducibility tooling.',
        'Curated and annotated the 8-recording evaluation benchmark (R01–R08), executed all stage-wise audits and ablations, and authored the complete architecture, experimental results, and reproducibility documentation.',
      ],
      evaluationMethodology:
        'Multi-view speaker verification (ROC-AUC, HTER, complementary error rate) across 9,489 clean turn pairs, acoustic diarization and clustering metrics (DER, speaker-count MAE, Macro-SACC, macro cpWER), plus post-inference LG-TPST refinement audits (cpWER, Lex-WDER, TS-WDER, and 100% word/timestamp/UNK invariance) on the eight-recording benchmark.',
      resultsSummary: [
        'Normalised equal-fusion ROC-AUC: 0.8450 (Condition J) and 0.8458 (Condition K LORO gate) vs. 0.8238 TitaNet-DFN baseline.',
        'Equal-fusion HTER: 32.69% (Condition J) and 31.90% (Condition K) vs. 33.80% TitaNet-DFN baseline.',
        'Complementary verification errors across views: 58.03% (2,077 / 3,579 unique error pairs across 9,489 pairs).',
        'Speaker-count MAE: 1.25 (vs. 1.50 legacy baseline) · Macro-SACC: 50.25% (vs. 49.27% legacy baseline).',
        'Safeguarded LG-TPST refinement: 100% word, timestamp, and UNK invariance across 4,940 words, improving macro cpWER by −0.25 pp (37.23% → 36.98%) while TS-WDER regressed by +0.25 pp (16.11% → 16.36%).',
      ],
      resultsTable: {
        caption: 'Documented ConvoFuse evaluation results (8 recordings, ~31.56 min, 15,994 embeddings, 9,489 pairs)',
        headers: ['Metric', 'Multi-View / ConvoFuse', 'Baseline / Comparison'],
        rows: [
          ['Normalised equal-fusion ROC-AUC', '0.8450', '0.8238 (TitaNet baseline)'],
          ['Equal-fusion HTER', '32.69%', '33.80% (TitaNet baseline)'],
          ['Complementary verification errors', '58.03%', 'Cross-view disjoint errors'],
          ['Speaker-count MAE', '1.25', '1.50 (legacy baseline)'],
          ['Macro-SACC', '50.25%', '49.27% (legacy baseline)'],
          ['Macro cpWER refinement gain (LG-TPST)', '−0.25 pp (37.23% → 36.98%)', 'Modest gain (5 improved, 2 unchanged, 1 degraded)'],
          ['Timestamp WDER change (LG-TPST)', '+0.25 pp worse (16.11% → 16.36%)', 'Explicit regression'],
          ['Branch cpWER (raw vs. DFN3 WeSpeaker)', '36.44% (raw WeSpeaker)', '39.96% (DFN3-enhanced WeSpeaker)'],
        ],
      },
      limitations: [
        'Safeguarded LG-TPST refinement improved macro cpWER by only 0.25 percentage points (37.23% to 36.98%; 5 improved, 2 unchanged, 1 degraded on R03).',
        'Timestamp WDER worsened by 0.25 percentage points (16.11% to 16.36%) under LG-TPST refinement.',
        'Raw-audio WeSpeaker macro cpWER (36.44%) outperformed DeepFilterNet3-enhanced WeSpeaker (39.96%) and equal-fusion Condition J (37.05%), confirming that fusion gains are modest and metric-dependent rather than universal.',
        'Single-stream ASR cannot transcribe simultaneous overlapping talkers separately (overlap is surfaced as metadata), and extreme siren/crowd noise on R07 still causes unsupervised NME-SC clustering collapse.',
      ],
      currentStatus: 'Completed independent research and engineering project.',
      links: [
        { label: 'GitHub Repository', href: 'https://github.com/chaitanyav23/Multi-View-Speaker-Representation-Learning' },
      ],
    },
  },
  {
    slug: 'vitaleye',
    order: 5,
    tier: 'featured',
    title: 'VitalEye',
    shortTitle: 'VitalEye',
    oneLiner: 'Contactless heart-rate and respiratory-rate estimation from ordinary RGB facial video using PhysFormerX and YOLOv8.',
    projectType: 'Collaborative CS776 Project · Equal Contribution',
    status: 'Research Prototype · HF Space',
    statusTone: 'collab',
    domains: ['Multimodal ML', 'Research', 'Applied AI'],
    technologies: [
      'PyTorch',
      'PhysFormerX',
      '3D Residual CNN',
      'SE Attention',
      'YOLOv8',
      'OpenVINO',
      'Gradio',
      'Docker',
    ],
    contribution: 'Equal contribution in a collaborative CS776 project; specifically implemented the PhysFormerX model and its training code.',
    repoUrl: 'https://huggingface.co/spaces/pushpender-23/cs776_vital/tree/main',
    demoUrl: 'https://huggingface.co/spaces/pushpender-23/cs776_vital',
    demoLabel: 'HF Space Demo',
    cardDiagram: '/diagrams/vitaleye-pipeline.svg',
    diagramCaption: 'VitalEye rPPG pipeline: YOLOv8 ROI detection + OneEuro/EMA smoothing, YCbCr skin preprocessing, PhysFormerX 3D CNN with SE attention, and HR/RR estimation.',
    cardMetrics: [
      { label: 'Heart-rate MAE', value: '6.28 BPM', numeric: 6.28, decimals: 2, suffix: ' BPM', context: 'Reported on benchmark videos' },
      { label: 'CPU speedup', value: '5–10×', context: 'Reported via OpenVINO' },
      { label: 'Sliding window', value: '10s / 1s', context: 'Window / stride' },
      { label: 'Input tensor', value: '300×64×64×6', context: 'RGB + ΔRGB frames' },
    ],
    caseStudy: {
      problem:
        'Conventional physiological monitoring requires physical contact sensors. Remote photoplethysmography (rPPG) aims to estimate pulse and breathing rates solely from subtle facial color variations in standard RGB video.',
      motivation:
        'Build an end-to-end, CPU-deployable research prototype combining stable face ROI tracking, skin-region preprocessing, and spatiotemporal deep learning.',
      designDecisions: [
        'Use a 6-channel representation (RGB + temporal frame difference) to emphasise pulse variations over static lighting.',
        'Model spatiotemporal pulse cues with a 3D residual backbone and squeeze-and-excitation (SE) channel attention (PhysFormerX).',
        'Export YOLOv8 face detection to OpenVINO on CPU environments for practical inference inside a free-tier Docker Space.',
        'Stabilise bounding boxes with OneEuroFilter and EMA smoothing to reduce motion-induced signal jitter.',
      ],
      architecture: [
        'Video upload via Gradio web interface.',
        'YOLOv8 face ROI detection with OpenVINO CPU execution and OneEuro/EMA smoothing.',
        'YCbCr skin-region masking and 6-channel (RGB + ΔRGB) tensor construction.',
        'PhysFormerX 3D residual CNN with SE attention extracting a temporal rPPG waveform over causal sliding windows (10 s window, 1 s stride).',
        'Frequency-domain spectral estimation producing heart rate (BPM) and respiratory rate (BRPM).',
      ],
      implementation: [
        'Deployed collaboratively on Hugging Face Spaces using Docker and Gradio.',
        'Supports ordinary RGB video uploads and displays annotated tracking feedback alongside estimated rPPG waveforms.',
      ],
      myContribution: [
        'Equal contribution within the collaborative CS776 project team.',
        'Specifically contributed the PhysFormerX model architecture and its training code.',
        'Not a sole-authored project.',
      ],
      evaluationMethodology:
        'Project evaluation results are reported directly below without extrapolating unrecorded dataset sizes, hardware specs, or baseline configurations.',
      resultsSummary: [
        'Reported heart-rate estimation MAE: 6.28 BPM on benchmark videos.',
        'Reported CPU inference speedup: approximately 5–10× using OpenVINO.',
      ],
      limitations: [
        'Research prototype only—strictly not a medical device and unsuitable for clinical diagnosis or patient monitoring.',
        'Benchmark hardware specifications, dataset size, and baseline configuration details are not claimed beyond the reported summary figures.',
        'Collaborative CS776 project; authored equally with teammates.',
      ],
      currentStatus: 'Deployed research prototype on Hugging Face Spaces (CPU Docker tier).',
      links: [
        { label: 'Hugging Face Space', href: 'https://huggingface.co/spaces/pushpender-23/cs776_vital' },
        { label: 'Source Files', href: 'https://huggingface.co/spaces/pushpender-23/cs776_vital/tree/main' },
      ],
    },
  },
  {
    slug: 'tbl-jhtdb',
    order: 6,
    tier: 'featured',
    title: 'TBL_JHTDB',
    shortTitle: 'TBL_JHTDB',
    oneLiner: 'Validated scientific-computing pipeline for native-grid JHTDB turbulent-flow acquisition and 4th-order Fornberg differentiation.',
    projectType: 'Scientific Computing Pipeline',
    status: 'Smoke-Validated · Full Run Pending',
    statusTone: 'verified',
    domains: ['Scientific Computing', 'Backend and Systems'],
    technologies: ['Python', 'NumPy', 'HDF5', 'h5py', 'xarray', 'givernylocal'],
    contribution: 'V2 pipeline architecture, periodic-z halo splitting, Fornberg stencils, numerical validation suite, and resumable HDF5 storage.',
    repoUrl: 'https://github.com/chaitanyav23/TBL_JHTDB',
    interactiveDiagram: 'tbl-pipeline',
    diagramCaption: 'Interactive TBL_JHTDB pipeline: native cutout fetch, periodic z-halo stitching, 5-point 4th-order Fornberg differentiation, validation, and resumable HDF5.',
    cardMetrics: [
      { label: 'Online smoke checks', value: '116/116', numeric: 116, suffix: '/116', context: '0 fail · 2 info' },
      { label: 'Convergence order', value: '4.00 / 3.99', context: 'Uniform / stretched grids' },
      { label: 'Analytic error', value: '1.6×10⁻¹²', context: '4th-order verification' },
      { label: '10-snapshot speedup', value: '~2.2×', context: '12.3 ms vs. 26.7 ms' },
    ],
    caseStudy: {
      problem:
        'Extracting transitional boundary-layer data from the Johns Hopkins Turbulence Database (JHTDB) requires exact periodic-boundary handling and aligned time indices; naive cutout requests silently zero-pad past domain bounds and misalign frames.',
      motivation:
        'Replace an error-prone legacy download script with a numerically validated, crash-safe, resumable scientific pipeline that computes high-order derivatives locally in float64.',
      designDecisions: [
        'Fetch native-grid velocity and pressure cutouts without server-side spatial interpolation.',
        'Split periodic z-axis halo ranges cleanly into contiguous in-domain segments before stitching.',
        'Compute five-point fourth-order Fornberg finite-difference stencils locally for uniform and stretched coordinates.',
        'Write raw halo blocks and derived products into chunked, SHA-256 signature-checked, resumable HDF5 files.',
        'Keep the unexecuted 400-snapshot production run explicitly labelled pending rather than implying full extraction.',
      ],
      architecture: [
        'Acquisition layer: native-grid JHTDB cutout planner with pacing, retries, and exponential backoff.',
        'Numerics layer: 5-point 4th-order Fornberg weights, velocity/pressure gradients, Laplacian, vorticity, strain/rotation tensors, divergence, and Q-criterion.',
        'Storage layer: atomic temp-write + rename HDF5 stores with completion bitmaps and embedded metadata.',
        'Verification layer: inline validation suite emitting machine-readable JSON and Markdown reports.',
      ],
      implementation: [
        'Verified online smoke test across 4 snapshots (exceeding public token limits prevents full 400-snapshot run without a personal token).',
        'Executed offline validation against the full production configuration (90 passed, 0 failed, 8 skipped).',
        'Audited and documented legacy script defects (periodic-z zero padding and 2-frame time-label shift).',
      ],
      myContribution: [
        'Engineered the v2 pipeline, periodic-z halo plan, Fornberg differentiation, validation harness, HDF5 checkpointing, and audit/validation reports.',
      ],
      evaluationMethodology:
        'Grid-refinement convergence tests on uniform and stretched grids, analytic derivative checks, live comparison against JHTDB server fd4noint reference derivatives, retry/checkpoint fault simulation, and 10-snapshot processing benchmarks.',
      resultsSummary: [
        'Online smoke validation: 116 passed, 0 failed, 0 skipped, 2 informational.',
        'Offline full production configuration: 90 passed, 0 failed, 8 skipped.',
        'First-derivative convergence order: 4.00 on uniform grids and 3.99 on stretched grids.',
        'Analytic derivative error: approximately 1.6 × 10⁻¹².',
        'Selected JHTDB reference derivatives matched to 10⁻⁷ of scale or better.',
        'Ten-snapshot processing: 12.3 ms for the original four quantities vs. 26.7 ms for the transcribed original (~2.2× faster); all 12 outputs took 26.6 ms in the reported test.',
      ],
      limitations: [
        'The full 400-snapshot production extraction has NOT been executed (requires a personal JHTDB token).',
        'Some second-derivative comparisons showed small discrepancies against server reference stencils; caveats are retained explicitly rather than claiming universal exact agreement.',
      ],
      currentStatus: 'Smoke-validated pipeline; full 400-snapshot extraction pending.',
      links: [{ label: 'GitHub Repository', href: 'https://github.com/chaitanyav23/TBL_JHTDB' }],
    },
  },
  {
    slug: 'padfoot',
    order: 7,
    tier: 'featured',
    title: 'Padfoot',
    shortTitle: 'Padfoot',
    oneLiner: 'Multimodal RAG extension integrating text retrieval, SigLIP image embeddings, OCR reranking, and local Qwen2.5-VL for 100+ legacy docs.',
    projectType: 'Multimodal AI Prototype · Sole Author',
    status: 'Working Prototype · No Retrieval Benchmark',
    statusTone: 'prototype',
    domains: ['Multimodal ML', 'Applied AI', 'Backend and Systems'],
    technologies: [
      'MiniLM',
      'ChromaDB',
      'SigLIP',
      'EasyOCR',
      'Qwen2.5-VL',
      'Ollama',
      'Gemini API',
      'FastAPI',
      'JavaScript',
    ],
    contribution: 'Sole author — ingestion, text/image ChromaDB collections, OCR reranking, FastAPI service, local VLM + fallback wiring, and JS widget.',
    repoUrl: 'https://github.com/chaitanyav23/Padfoot',
    interactiveDiagram: 'padfoot-rag',
    diagramCaption: 'Interactive Padfoot multimodal RAG pipeline across 100+ legacy IITK Linux documentation pages.',
    cardMetrics: [
      { label: 'Legacy docs integrated', value: '100+', numeric: 100, suffix: '+', context: 'IITK Linux documentation' },
      { label: 'Text encoder', value: 'MiniLM', context: 'ChromaDB dense retrieval' },
      { label: 'Vision encoder', value: 'SigLIP', context: '+ EasyOCR reranking' },
      { label: 'Local VLM', value: 'Qwen2.5-VL', context: 'Ollama + Gemini fallback' },
    ],
    caseStudy: {
      problem:
        'Legacy static Linux documentation pages at IIT Kanpur rely heavily on annotated screenshots alongside sparse text, making standard text-only search or naive RAG miss crucial visual steps.',
      motivation:
        'Extend existing documentation pages with a contextual, multimodal retrieval-augmented generation widget capable of pulling both relevant text passages and matching screenshots locally.',
      designDecisions: [
        'Index text chunks (MiniLM) and screenshot embeddings (SigLIP) separately in ChromaDB for flexible retrieval.',
        'Rerank candidate screenshots using EasyOCR text overlap and page-context proximity.',
        'Run multimodal generation locally via Ollama (Qwen2.5-VL) with Gemini API fallback for resilience.',
        'Integrate non-destructively via a lightweight vanilla JavaScript overlay widget.',
      ],
      architecture: [
        'Ingestion: HTML parsing + chunking with MiniLM embeddings, paired with image scanning via EasyOCR and SigLIP embeddings.',
        'Retrieval: ChromaDB dense text lookup + SigLIP image lookup + OCR-based screenshot reranking.',
        'Generation: FastAPI backend orchestrating local Qwen2.5-VL via Ollama with text-only Gemini fallback.',
        'Interface: embeddable JavaScript widget querying the local FastAPI endpoint.',
      ],
      implementation: [
        'Integrates more than 100 legacy IIT Kanpur Linux documentation pages.',
        'Separates local retrieval and VLM inference behind a clean FastAPI service.',
        'Keeps internal documentation screenshots and corpus files excluded from public portfolio outputs.',
      ],
      myContribution: [
        'Sole author of the ingestion scripts, ChromaDB retrieval logic, OCR reranking, FastAPI server, Ollama/Gemini integration, and widget prototype.',
      ],
      evaluationMethodology:
        'Qualitative prototype testing on local documentation pages. No validated quantitative retrieval benchmark (Recall@K, Precision@K, MRR, nDCG, or faithfulness score) is currently available.',
      resultsSummary: [
        'Working end-to-end multimodal RAG prototype spanning 100+ legacy documentation pages.',
        'No validated retrieval or generation benchmark metrics are published—omitted deliberately rather than invented.',
      ],
      limitations: [
        'No validated retrieval benchmark (Recall@K, MRR, nDCG, faithfulness, or latency) currently exists.',
        'Working local prototype requiring local ChromaDB and Ollama runtime.',
        'Private corpus documents and screenshots are intentionally excluded from public display.',
      ],
      currentStatus: 'Working multimodal RAG prototype.',
      links: [{ label: 'GitHub Repository', href: 'https://github.com/chaitanyav23/Padfoot' }],
    },
  },
  {
    slug: 'bodycam-escalation-demo',
    order: 8,
    tier: 'supporting',
    title: 'Early Bodycam Escalation Demo',
    shortTitle: 'Escalation Demo',
    oneLiner: 'Exploratory audio classification prototype (frozen HuBERT + BiLSTM + attention) built at the start of the EXL internship; later discontinued.',
    projectType: 'Exploratory Prototype · Discontinued',
    status: 'Exploratory · Discontinued',
    statusTone: 'discontinued',
    domains: ['Speech AI', 'Research'],
    technologies: ['PyTorch', 'HuBERT', 'BiLSTM', 'Attention Pooling', 'torchaudio', 'Gradio'],
    contribution: 'Built as an initial exploratory prototype at the start of the EXL internship, distinct from the later dual-path diarization/ASR framework.',
    repoUrl: 'https://huggingface.co/spaces/vishnoic23/bodycam-escalation-demo/tree/main',
    demoUrl: 'https://huggingface.co/spaces/vishnoic23/bodycam-escalation-demo',
    demoLabel: 'HF Space',
    interactiveDiagram: 'bodycam-escalation',
    diagramCaption: 'Exploratory prototype pipeline: 3 s 16 kHz mono audio -> frozen HuBERT-base -> BiLSTM (256) -> Attention Pooling -> 3-class Gradio output.',
    cardMetrics: [
      { label: 'Encoder', value: 'HuBERT-base', context: 'Frozen ls960 weights' },
      { label: 'Sequence head', value: 'BiLSTM 256', context: '+ attention pooling' },
      { label: 'Classes', value: '3 levels', context: 'Low / Medium / High' },
      { label: 'Input window', value: '3 s · 16 kHz', context: 'Mono resampled' },
    ],
    caseStudy: {
      problem:
        'At the beginning of the EXL internship, explore whether acoustic representations alone could classify conversational escalation risk into low, medium, and high tiers.',
      motivation:
        'Rapidly prototype an audio-only baseline in Gradio before committing research effort toward full speaker-attributed transcription.',
      designDecisions: [
        'Freeze pretrained facebook/hubert-base-ls960 features to keep prototype training lightweight.',
        'Aggregate frame-level embeddings with a 256-unit BiLSTM and learned attention pooling.',
        'Standardise inputs to mono 16 kHz clips capped at three seconds.',
        'Keep this discontinued direction clearly separated from the later arXiv:2607.24958 dual-path architecture.',
      ],
      architecture: [
        'Audio resampling, mono conversion, and fixed 3-second input windowing (16 kHz).',
        'Frozen facebook/hubert-base-ls960 encoder.',
        'Bidirectional LSTM (256 hidden units) followed by attention-based temporal pooling.',
        'Three-class escalation classifier (low, medium, high) wrapped in a Gradio interface displaying predicted label and confidence scores.',
      ],
      implementation: [
        'Published as a standalone Hugging Face Gradio Space referencing MELD as a weak-supervision dataset in the interface.',
        'Subsequently discontinued as the internship research direction pivoted to modular dual-path diarization and ASR.',
      ],
      myContribution: [
        'Built the exploratory audio classification prototype and Gradio demo interface.',
      ],
      evaluationMethodology:
        'No formal bodycam escalation benchmark or operational reliability evaluation exists. MELD is referenced only as a weak-supervision dataset in the demo interface.',
      resultsSummary: [
        'Delivered an interactive Gradio inference prototype demonstrating the audio -> HuBERT -> BiLSTM -> attention pipeline.',
        'Zero validated accuracy or operational metrics are claimed.',
      ],
      limitations: [
        'Exploratory prototype only—discontinued after the research direction evolved.',
        'No validated bodycam escalation performance, real-world deployment, or operational reliability claim.',
        'Must not be conflated with the later EXL dual-path diarization and ASR framework (arXiv:2607.24958).',
      ],
      currentStatus: 'Discontinued exploratory prototype.',
      links: [
        { label: 'Hugging Face Space', href: 'https://huggingface.co/spaces/vishnoic23/bodycam-escalation-demo' },
        { label: 'Source Files', href: 'https://huggingface.co/spaces/vishnoic23/bodycam-escalation-demo/tree/main' },
      ],
    },
  },
  {
    slug: 'campus-duo',
    order: 9,
    tier: 'supporting',
    title: 'Campus Duo',
    shortTitle: 'Campus Duo',
    oneLiner: 'Collaborative CS455 IIT Kanpur study-partner and table-booking platform with Express/TS backend, auth, scoring, and AI recommendations.',
    projectType: 'Collaborative 3-Person Project · CS455',
    status: 'Course Project · Team',
    statusTone: 'collab',
    domains: ['Backend and Systems', 'Applied AI'],
    technologies: ['TypeScript', 'Node.js', 'Express', 'PostgreSQL', 'React', 'Vite', 'Docker'],
    contribution: 'Team project (3 members) — my modules: Express/TS backend, booking, auth, admin, user profiles, scoring, and AI recommendation modules.',
    repoUrl: 'https://github.com/Manyruumpus/CS455-IITK-Campus-Duo-',
    cardDiagram: '/diagrams/campus-duo-architecture.svg',
    diagramCaption: 'Campus Duo system architecture separating teammate modules (base schema & React frontend) from my backend and AI modules.',
    cardMetrics: [
      { label: 'Team size', value: '3 members', context: 'CS455 software eng.' },
      { label: 'Backend modules', value: '6 core areas', context: 'Booking · Auth · AI · Admin' },
      { label: 'Database', value: 'PostgreSQL', context: 'Atomic booking guards' },
      { label: 'Frontend chat', value: 'Mocked', context: 'Scoped transparently' },
    ],
    caseStudy: {
      problem:
        'IIT Kanpur students needed a structured way to discover compatible study partners and book capacity-limited campus study tables without double-booking conflicts.',
      motivation:
        'Apply full software-engineering practice in a three-person CS455 course team: clear module boundaries, relational integrity, RBAC authentication, and bounded AI recommendations.',
      designDecisions: [
        'Use PostgreSQL transactions and uniqueness guards to prevent concurrent table double-bookings.',
        'Separate deterministic compatibility scoring from optional, bounded read-only AI recommendations.',
        'Attribute team vs. individual modules explicitly across frontend, base schema, and backend services.',
      ],
      architecture: [
        'React + Vite frontend (largely built by teammates).',
        'Express + TypeScript backend API covering booking, authentication, admin inventory, user profiles, scoring, and AI recommendations (my core modules).',
        'PostgreSQL schema (base migrations by teammates, extended with auth/session/inventory migrations).',
      ],
      implementation: [
        'Implemented booking APIs, authentication/RBAC flows, admin management endpoints, user profile persistence, deterministic scoring engine, and AI recommendation modules.',
        'Social chat and notifications remained mocked on the frontend.',
      ],
      myContribution: [
        'Express and TypeScript backend.',
        'Booking logic and transactional concurrency safeguards.',
        'Authentication, admin functionality, user profiles, scoring, and AI recommendation modules.',
        'Teammates built much of the React frontend and base database schema—this is a collaborative project, not sole authorship.',
      ],
      evaluationMethodology:
        'Team course testing and API/concurrency validation within the CS455 deliverable cycle.',
      resultsSummary: [
        'Delivered functional booking, auth, admin, profile, scoring, and bounded AI recommendation modules inside the 3-person team codebase.',
      ],
      limitations: [
        'Collaborative 3-person course project; not sole-authored.',
        'Social chat and notifications remain mocked in the frontend.',
      ],
      currentStatus: 'Completed CS455 course project.',
      links: [{ label: 'Upstream GitHub Repository', href: 'https://github.com/Manyruumpus/CS455-IITK-Campus-Duo-' }],
    },
  },
];

export const meetingsNote = {
  title: 'Meetings (Cyber Chakra Prototype)',
  repoUrl: 'https://github.com/chaitanyav23/Meetings',
  description:
    'Public prototype exploring Google Calendar/Meet integration, OAuth/JWT auth, PostgreSQL, and Socket.IO alongside the Cyber Chakra Technology internship. Separate from any final company deliverable or deployed product.',
};

export function getProjectBySlug(slug: string): ProjectRecord | undefined {
  return projects.find((p) => p.slug === slug);
}
