export type SkillLevel = 'handsOn' | 'explored';

export interface SkillGroup {
  category: string;
  items: ReadonlyArray<{ name: string; level: SkillLevel }>;
}

export const skillGroups: readonly SkillGroup[] = [
  {
    category: 'Programming',
    items: [
      { name: 'Python', level: 'handsOn' },
      { name: 'TypeScript', level: 'handsOn' },
      { name: 'JavaScript', level: 'handsOn' },
      { name: 'SQL', level: 'handsOn' },
      { name: 'C++', level: 'explored' },
      { name: 'Shell', level: 'explored' },
      { name: 'Verilog', level: 'explored' },
    ],
  },
  {
    category: 'Machine Learning & Deep Learning',
    items: [
      { name: 'PyTorch', level: 'handsOn' },
      { name: 'scikit-learn', level: 'handsOn' },
      { name: 'Neural Networks', level: 'handsOn' },
      { name: 'Representation Learning', level: 'handsOn' },
      { name: 'Classification & Clustering', level: 'handsOn' },
      { name: '3D CNNs & Attention', level: 'handsOn' },
      { name: 'BiLSTM + Pooling', level: 'explored' },
    ],
  },
  {
    category: 'Speech AI',
    items: [
      { name: 'WhisperX', level: 'handsOn' },
      { name: 'Faster-Whisper', level: 'handsOn' },
      { name: 'NVIDIA NeMo (MSDD, TitaNet)', level: 'handsOn' },
      { name: 'WeSpeaker', level: 'handsOn' },
      { name: 'pyannote.audio', level: 'handsOn' },
      { name: 'Silero VAD', level: 'handsOn' },
      { name: 'DeepFilterNet', level: 'handsOn' },
      { name: 'Wav2Vec2 Alignment', level: 'handsOn' },
      { name: 'HuBERT', level: 'explored' },
    ],
  },
  {
    category: 'Multimodal AI',
    items: [
      { name: 'SigLIP', level: 'handsOn' },
      { name: 'EasyOCR', level: 'handsOn' },
      { name: 'Qwen2.5-VL', level: 'handsOn' },
      { name: 'rPPG Video Processing', level: 'handsOn' },
      { name: 'YOLOv8', level: 'explored' },
      { name: 'OpenVINO', level: 'explored' },
    ],
  },
  {
    category: 'LLMs & Retrieval',
    items: [
      { name: 'MiniLM Embeddings', level: 'handsOn' },
      { name: 'ChromaDB', level: 'handsOn' },
      { name: 'SQLite FTS5', level: 'handsOn' },
      { name: 'Ollama (local inference)', level: 'handsOn' },
      { name: 'Gemini API', level: 'handsOn' },
      { name: 'Schema-Constrained Outputs', level: 'handsOn' },
      { name: 'Deterministic Verification', level: 'handsOn' },
    ],
  },
  {
    category: 'Backend & Web',
    items: [
      { name: 'FastAPI', level: 'handsOn' },
      { name: 'Next.js 15', level: 'handsOn' },
      { name: 'React', level: 'handsOn' },
      { name: 'Tailwind CSS', level: 'handsOn' },
      { name: 'Express', level: 'handsOn' },
      { name: 'Socket.IO', level: 'handsOn' },
      { name: 'OAuth 2.0 / JWT / RBAC', level: 'handsOn' },
      { name: 'Gradio', level: 'explored' },
    ],
  },
  {
    category: 'Data Engineering',
    items: [
      { name: 'SQLite (WAL, STRICT)', level: 'handsOn' },
      { name: 'PostgreSQL', level: 'handsOn' },
      { name: 'PyMuPDF', level: 'handsOn' },
      { name: 'pdfplumber', level: 'handsOn' },
      { name: 'RapidFuzz', level: 'handsOn' },
      { name: 'NetworkX', level: 'handsOn' },
      { name: 'SHA-256 Provenance', level: 'handsOn' },
    ],
  },
  {
    category: 'Scientific Computing',
    items: [
      { name: 'NumPy', level: 'handsOn' },
      { name: 'HDF5 / h5py', level: 'handsOn' },
      { name: 'Fornberg Finite Differences', level: 'handsOn' },
      { name: 'Numerical Validation', level: 'handsOn' },
      { name: 'JHTDB Cutout Processing', level: 'handsOn' },
      { name: 'xarray', level: 'explored' },
    ],
  },
  {
    category: 'Developer Tools & Infrastructure',
    items: [
      { name: 'Git', level: 'handsOn' },
      { name: 'Linux', level: 'handsOn' },
      { name: 'Docker', level: 'handsOn' },
      { name: 'pytest', level: 'handsOn' },
      { name: 'Vercel', level: 'handsOn' },
      { name: 'Hugging Face Spaces', level: 'handsOn' },
      { name: 'Vitest', level: 'explored' },
      { name: 'Playwright', level: 'explored' },
    ],
  },
];
