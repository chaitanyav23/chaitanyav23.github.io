export const paperData = {
  title: 'Towards Operational Conversational Intelligence: A Speech Intelligence Framework',
  role: 'First Author',
  authors: [
    'Chaitanya Vishnoi',
    'Shudhant Khurana',
    'Abhilash Timmapur',
    'Somya Rai',
    'Saket Mohanty',
  ],
  identifier: 'arXiv:2607.24958 [eess.AS]',
  date: 'July 2026',
  absUrl: 'https://arxiv.org/abs/2607.24958',
  pdfUrl: 'https://arxiv.org/pdf/2607.24958v1',
  context: 'First-author publication arising from speech-intelligence research conducted during my internship at EXL.',
  problem:
    'Body-worn camera (BWC) audio combines high ambient noise, variable recording acoustics, moving microphones, and overlapping speakers. Single-path pipelines often apply aggressive enhancement everywhere, which can improve diarization while introducing artifacts that hurt transcription.',
  architecture:
    'A modular dual-path framework preprocesses raw BWC audio into two task-specific branches operating on a shared timeline: a denoised diarization branch (DeepFilterNet, VAD, NVIDIA NeMo MSDD with TitaNet embeddings) and a loudness-normalised transcription branch (WhisperX Large-v3, forced alignment, probability-guided speech segmentation). Word-level speaker attribution fuses both outputs by maximum temporal overlap.',
  methodology:
    'Evaluated stage-by-stage on eight manually annotated public recordings (~31.5 minutes total from publicly available U.S. and U.K. police body-worn camera recordings) so VAD, diarization, ASR, and word-level attribution errors can be inspected independently.',
  keyFindings: [
    {
      title: 'Task-Specific Conditioning ("Enhancement Trap")',
      body: 'Speech enhancement is not uniformly beneficial across downstream tasks. Conditioning diarization on enhanced audio while keeping ASR on loudness-normalised audio avoids blindly degrading transcription.',
    },
    {
      title: 'Probability-Guided Speech Segmentation',
      body: 'Recursively partitioning long neural speech regions respects ASR length limits without arbitrary hard cuts mid-utterance.',
    },
    {
      title: 'Speaker Attribution vs. WER Trade-off',
      body: 'Relative to the reported single-path baseline, speaker confusion fell from 9.49% to 7.71% (−18.8% rel.) and timeline accuracy rose from 66.46% to 70.53% (+4.07 pp), while WER increased from 29.68% to 32.44% (+2.76 pp).',
    },
    {
      title: 'Modular, Inspectable Evaluation',
      body: 'Evaluating VAD, diarization, ASR, and word attribution separately makes failure attribution explicit rather than hiding regressions inside a single aggregate score.',
    },
  ],
  limitations: [
    'Evaluated on eight public recordings (~31.5 minutes), which is small relative to broad operational deployment.',
    'WER worsened by 2.76 percentage points compared with the single-path baseline (32.44% vs. 29.68%).',
    'Diarization DER (44.71%) and JER (84.24%) reflect difficult real-world noise and overlap conditions rather than uniform superiority over every alternative configuration.',
    'Collaborative framework-level evaluation; individual engineering contributions are distinguished from overall outcomes.',
  ],
  bibtex: `@misc{vishnoi2026operational,
  title         = {Towards Operational Conversational Intelligence:
                   A Speech Intelligence Framework},
  author        = {Vishnoi, Chaitanya and Khurana, Shudhant and
                   Timmapur, Abhilash and Rai, Somya and Mohanty, Saket},
  year          = {2026},
  eprint        = {2607.24958},
  archivePrefix = {arXiv},
  primaryClass  = {eess.AS},
  url           = {https://arxiv.org/abs/2607.24958}
}`,
} as const;

export const convofuseResearch = {
  title: 'ConvoFuse — Multi-View Speaker Representation Learning',
  type: 'Independent Research & Engineering',
  repo: 'https://github.com/chaitanyav23/Multi-View-Speaker-Representation-Learning',
  summary:
    'An independently developed dual-path, multi-view speaker representation and diarization framework combining task-specific audio conditioning, calibrated affinity fusion, NME-SC spectral clustering, word-level ASR speaker attribution, and safeguarded LG-TPST generative refinement.',
  architecture: [
    'NVIDIA NeMo TitaNet-Large (192-D) embeddings on DeepFilterNet3-enhanced audio',
    'WeSpeaker ResNet293-LM (256-D) embeddings on unprocessed raw 16 kHz mono audio',
    'Off-diagonal Z-score + sigmoid calibrated affinity fusion and NME-SC spectral clustering',
    'Word-level ASR speaker attribution with explicit UNK preservation and overlap metadata',
    'Safeguarded local DiarizationLM-Gemma-4-E4B-v1 refinement with Locality-Gated TPST (LG-TPST)',
  ],
  corpus: {
    recordings: '8 recordings',
    duration: '~31.56 minutes',
    embeddings: '15,994 multiscale embeddings',
    pairs: '9,489 verification pairs',
  },
  metrics: [
    { metric: 'Normalised equal-fusion ROC-AUC', value: '0.8450', baseline: '0.8238 (TitaNet baseline)' },
    { metric: 'Equal-fusion HTER', value: '32.69%', baseline: '33.80% (TitaNet baseline)' },
    { metric: 'Complementary verification errors', value: '58.03%', baseline: 'Disjoint error pairs across views' },
    { metric: 'Speaker-count MAE', value: '1.25', baseline: '1.50 (legacy baseline)' },
    { metric: 'Macro-SACC', value: '50.25%', baseline: '49.27% (legacy baseline)' },
  ],
  limitations: [
    'Safeguarded LG-TPST refinement improved macro cpWER by only 0.25 percentage points (37.23% to 36.98%; 5 improved, 2 unchanged, 1 degraded on R03).',
    'Timestamp WDER worsened by 0.25 percentage points (16.11% to 16.36%).',
    'Raw-audio WeSpeaker macro cpWER was 36.44%, compared with 39.96% for DeepFilterNet3-enhanced WeSpeaker—reinforcing that enhancement does not uniformly help every encoder or metric.',
    'Single-stream ASR cannot transcribe simultaneous overlapping talkers separately (overlap is exposed as metadata), and extreme noise on R07 still causes unsupervised clustering collapse.',
  ],
  myContributions: [
    'Independently conceived, designed, implemented, evaluated, and documented ConvoFuse across the full research repository and CLI framework.',
    'Built the end-to-end pipeline: task-specific audio conditioning, dual-encoder embedding extraction, calibrated affinity fusion, spectral clustering, word-level speaker attribution, and safeguarded LG-TPST generative refinement.',
    'Curated and annotated the 8-recording benchmark (R01–R08), engineered the post-inference evaluation and SHA-256 reproducibility tooling, and authored all technical reports.',
  ],
} as const;
