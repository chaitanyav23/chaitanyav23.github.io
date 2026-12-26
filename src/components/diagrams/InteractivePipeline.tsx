'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import type { InteractiveDiagramKey } from '@/content/projects';
import { cn } from '@/lib/cn';

interface Stage {
  id: string;
  label: string;
  tag: string;
  detail: string;
  accent?: 'cyan' | 'indigo' | 'amber';
}

interface PipelineSpec {
  title: string;
  subtitle: string;
  layout: 'dual' | 'linear';
  primaryLabel?: string;
  secondaryLabel?: string;
  inputStage: Stage;
  branchA?: readonly Stage[];
  branchB?: readonly Stage[];
  linearStages?: readonly Stage[];
  outputStage?: Stage;
  footnote: string;
}

const PIPELINES: Record<InteractiveDiagramKey, PipelineSpec> = {
  'exl-dual-path': {
    title: 'Dual-Path Speech Intelligence Framework (arXiv:2607.24958)',
    subtitle: 'Task-specific acoustic conditioning avoids the "Enhancement Trap"',
    layout: 'dual',
    primaryLabel: 'Diarization Branch (Enhanced Audio)',
    secondaryLabel: 'ASR Branch (Loudness-Normalised Audio)',
    inputStage: {
      id: 'raw',
      label: 'Raw BWC Audio',
      tag: 'input',
      detail: 'Noisy body-worn camera audio with ambient traffic, wind, moving mic, and overlapping speakers. Shared canonical timeline.',
    },
    branchA: [
      {
        id: 'dfn',
        label: 'DeepFilterNet',
        tag: 'enhance',
        detail: 'Suppresses heavy background noise specifically for speaker separation and diarization.',
        accent: 'indigo',
      },
      {
        id: 'vad',
        label: 'VAD',
        tag: 'segment',
        detail: 'Enhanced-branch VAD reached 80.68% F1 across the eight manually annotated public recordings.',
        accent: 'indigo',
      },
      {
        id: 'msdd',
        label: 'NeMo MSDD + TitaNet',
        tag: 'diarize',
        detail: 'Multi-scale diarization decoder with TitaNet speaker embeddings producing speaker turn segments.',
        accent: 'indigo',
      },
    ],
    branchB: [
      {
        id: 'norm',
        label: 'Loudness Norm',
        tag: 'condition',
        detail: 'Avoids speech-enhancement artifacts that can degrade ASR transcription accuracy.',
        accent: 'cyan',
      },
      {
        id: 'whisperx',
        label: 'WhisperX Large-v3',
        tag: 'asr',
        detail: 'Automatic speech recognition + forced alignment producing word-level timestamps.',
        accent: 'cyan',
      },
      {
        id: 'pgs',
        label: 'Prob.-Guided Split',
        tag: 'post-proc',
        detail: 'Recursively splits long neural speech regions to fit ASR length constraints without mid-word cuts.',
        accent: 'cyan',
      },
    ],
    outputStage: {
      id: 'fusion',
      label: 'Word-Level Temporal-Overlap Fusion',
      tag: 'output',
      detail: 'Deterministic maximum temporal-overlap assignment: 90.27% speaker attribution acc., 70.53% timeline acc., 7.71% confusion (vs. 9.49% baseline), with WER trade-off 32.44% vs. 29.68%.',
      accent: 'amber',
    },
    footnote: 'Collaborative framework results on 8 manually annotated public recordings (~31.5 min).',
  },
  'tbl-pipeline': {
    title: 'TBL_JHTDB Scientific Computing Pipeline',
    subtitle: 'Native-grid acquisition, periodic halo stitching, 4th-order Fornberg stencils, and resumable HDF5',
    layout: 'linear',
    inputStage: {
      id: 'cutout',
      label: 'JHTDB Native Cutout',
      tag: 'fetch',
      detail: 'Fetches native-grid (u, v, w, p) from JHTDB without server-side spatial interpolation; retries & exponential backoff.',
    },
    linearStages: [
      {
        id: 'halo',
        label: 'Periodic z-Halo Split',
        tag: 'geometry',
        detail: 'Splits periodic z-axis halo indices into contiguous in-domain segments, eliminating silent zero-padding beyond domain bounds.',
        accent: 'indigo',
      },
      {
        id: 'fornberg',
        label: '5-pt 4th-Order Fornberg',
        tag: 'numerics',
        detail: 'Local float64 stencils achieving 4.00 (uniform) and 3.99 (stretched) convergence order; ~1.6×10⁻¹² analytic error.',
        accent: 'cyan',
      },
      {
        id: 'validate',
        label: 'Validation & Tensors',
        tag: 'verify',
        detail: 'Computes vorticity, strain/rotation tensors, divergence & Q-criterion. 116/116 online smoke checks passed; 90/90 offline full-config.',
        accent: 'cyan',
      },
    ],
    outputStage: {
      id: 'hdf5',
      label: 'Resumable HDF5 Stores',
      tag: 'storage',
      detail: 'Chunked, compressed, atomic-write HDF5 stores with SHA-256 signature checking and completion bitmaps. Full 400-snapshot run not yet executed.',
      accent: 'amber',
    },
    footnote: '4-snapshot smoke validated. Full 400-snapshot extraction requires a personal JHTDB token.',
  },
  'padfoot-rag': {
    title: 'Padfoot Multimodal RAG Architecture',
    subtitle: 'Text + screenshot retrieval integrated over 100+ legacy IITK Linux documentation pages',
    layout: 'dual',
    primaryLabel: 'Text Retrieval Path',
    secondaryLabel: 'Visual + OCR Retrieval Path',
    inputStage: {
      id: 'docs',
      label: '100+ Legacy HTML Docs',
      tag: 'corpus',
      detail: 'Static documentation pages combining instructions and embedded screenshots. Private corpus files remain excluded from public display.',
    },
    branchA: [
      {
        id: 'minilm',
        label: 'MiniLM Embeddings',
        tag: 'encode',
        detail: 'Chunks HTML text and embeds passages for dense semantic search.',
        accent: 'cyan',
      },
      {
        id: 'chroma-txt',
        label: 'ChromaDB (Text)',
        tag: 'store',
        detail: 'Retrieves top contextual text passages with page-context priority.',
        accent: 'cyan',
      },
    ],
    branchB: [
      {
        id: 'siglip',
        label: 'SigLIP + EasyOCR',
        tag: 'multimodal',
        detail: 'Encodes screenshots with SigLIP and extracts visible UI text via EasyOCR.',
        accent: 'indigo',
      },
      {
        id: 'rerank',
        label: 'OCR Reranker',
        tag: 'rerank',
        detail: 'Reranks candidate screenshots by OCR term overlap and source-page proximity.',
        accent: 'indigo',
      },
    ],
    outputStage: {
      id: 'vlm',
      label: 'Local Qwen2.5-VL (Ollama) / Gemini Fallback',
      tag: 'fastapi + js',
      detail: 'Served via FastAPI to a lightweight JavaScript overlay widget. Working prototype—no validated retrieval benchmark published yet.',
      accent: 'amber',
    },
    footnote: 'Working prototype only. Zero Recall@K / MRR / faithfulness claims invented.',
  },
  'bodycam-escalation': {
    title: 'Early Bodycam Escalation Demo (Exploratory)',
    subtitle: 'Discontinued initial prototype — distinct from arXiv:2607.24958',
    layout: 'linear',
    inputStage: {
      id: 'audio',
      label: '3 s · 16 kHz Mono Audio',
      tag: 'preprocess',
      detail: 'Resampled mono audio clipped to a fixed 3-second input window.',
    },
    linearStages: [
      {
        id: 'hubert',
        label: 'Frozen HuBERT-base',
        tag: 'encoder',
        detail: 'facebook/hubert-base-ls960 acoustic encoder with frozen parameters.',
        accent: 'indigo',
      },
      {
        id: 'bilstm',
        label: 'BiLSTM (256 units)',
        tag: 'sequence',
        detail: 'Bidirectional LSTM capturing frame-level temporal patterns.',
        accent: 'cyan',
      },
      {
        id: 'attn',
        label: 'Attention Pooling',
        tag: 'pooling',
        detail: 'Learned temporal attention weights aggregating sequence states into one representation.',
        accent: 'cyan',
      },
    ],
    outputStage: {
      id: 'gradio',
      label: '3-Class Gradio Demo (Low / Med / High)',
      tag: 'discontinued',
      detail: 'Displays predicted class and confidence values; MELD referenced as weak-supervision dataset. Discontinued as research shifted to dual-path diarization & ASR.',
      accent: 'amber',
    },
    footnote: 'Exploratory prototype only—no validated bodycam accuracy or operational reliability claims.',
  },
};

function StageChip({
  stage,
  active,
  onSelect,
}: {
  stage: Stage;
  active: boolean;
  onSelect: (s: Stage) => void;
}) {
  const toneClass =
    stage.accent === 'cyan'
      ? 'border-cyan-accent/40 hover:border-cyan-accent'
      : stage.accent === 'indigo'
        ? 'border-indigo-accent/40 hover:border-indigo-accent'
        : stage.accent === 'amber'
          ? 'border-amber-warn/40 hover:border-amber-warn'
          : 'border-line-bright hover:border-cyan-accent/60';

  return (
    <motion.button
      type="button"
      onClick={() => onSelect(stage)}
      whileTap={{ scale: 0.98 }}
      className={cn(
        'w-full rounded-xl border bg-card/90 px-3.5 py-2.5 text-left transition-all',
        toneClass,
        active && 'bg-elevated ring-1 ring-cyan-accent/60 shadow-glow',
      )}
    >
      <span className="block font-mono text-[9.5px] uppercase tracking-[0.14em] text-dim">
        {stage.tag}
      </span>
      <span className="mt-0.5 block text-xs font-medium text-ink sm:text-[13px]">
        {stage.label}
      </span>
    </motion.button>
  );
}

export function InteractivePipeline({ diagramKey }: { diagramKey: InteractiveDiagramKey }) {
  const spec = PIPELINES[diagramKey];
  const [selected, setSelected] = useState<Stage>(spec.outputStage ?? spec.inputStage);

  return (
    <div className="rounded-2xl border border-line/85 bg-surface/85 p-5 shadow-card sm:p-6">
      <div className="mb-5 flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h3 className="font-display text-xl text-ink">{spec.title}</h3>
          <p className="text-xs text-muted">{spec.subtitle}</p>
        </div>
        <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-cyan-soft/80">
          Select any node to inspect
        </span>
      </div>

      {/* Input */}
      <div className="mx-auto max-w-xs">
        <StageChip stage={spec.inputStage} active={selected.id === spec.inputStage.id} onSelect={setSelected} />
      </div>

      {/* Animated connector line */}
      <div className="flex justify-center py-2" aria-hidden="true">
        <svg width="24" height="24" viewBox="0 0 24 24" className="text-cyan-accent">
          <line x1="12" y1="0" x2="12" y2="24" stroke="currentColor" strokeOpacity="0.3" strokeWidth="1.5" />
          <line x1="12" y1="0" x2="12" y2="24" stroke="currentColor" strokeWidth="1.5" className="pipeline-pulse" />
        </svg>
      </div>

      {/* Branches or linear row */}
      {spec.layout === 'dual' && spec.branchA && spec.branchB ? (
        <div className="grid gap-4 md:grid-cols-2">
          <div className="rounded-xl border border-indigo-accent/25 bg-indigo-accent/[0.04] p-3.5">
            <p className="mb-2.5 font-mono text-[10px] uppercase tracking-[0.14em] text-indigo-soft">
              {spec.primaryLabel}
            </p>
            <div className="grid gap-2 sm:grid-cols-1">
              {spec.branchA.map((s) => (
                <StageChip key={s.id} stage={s} active={selected.id === s.id} onSelect={setSelected} />
              ))}
            </div>
          </div>
          <div className="rounded-xl border border-cyan-accent/25 bg-cyan-accent/[0.04] p-3.5">
            <p className="mb-2.5 font-mono text-[10px] uppercase tracking-[0.14em] text-cyan-soft">
              {spec.secondaryLabel}
            </p>
            <div className="grid gap-2 sm:grid-cols-1">
              {spec.branchB.map((s) => (
                <StageChip key={s.id} stage={s} active={selected.id === s.id} onSelect={setSelected} />
              ))}
            </div>
          </div>
        </div>
      ) : (
        <div className="grid gap-2.5 md:grid-cols-3">
          {spec.linearStages?.map((s) => (
            <StageChip key={s.id} stage={s} active={selected.id === s.id} onSelect={setSelected} />
          ))}
        </div>
      )}

      {spec.outputStage && (
        <>
          <div className="flex justify-center py-2" aria-hidden="true">
            <svg width="24" height="24" viewBox="0 0 24 24" className="text-indigo-accent">
              <line x1="12" y1="0" x2="12" y2="24" stroke="currentColor" strokeOpacity="0.3" strokeWidth="1.5" />
              <line x1="12" y1="0" x2="12" y2="24" stroke="currentColor" strokeWidth="1.5" className="pipeline-pulse" />
            </svg>
          </div>
          <div className="mx-auto max-w-md">
            <StageChip stage={spec.outputStage} active={selected.id === spec.outputStage.id} onSelect={setSelected} />
          </div>
        </>
      )}

      {/* Active inspector panel */}
      <div className="mt-5 rounded-xl border border-line-bright/60 bg-midnight/70 p-4">
        <div className="flex flex-wrap items-center gap-2">
          <span className="font-mono text-[10px] uppercase tracking-[0.15em] text-cyan-soft">
            {selected.tag}
          </span>
          <span className="text-dim">·</span>
          <span className="text-sm font-medium text-ink">{selected.label}</span>
        </div>
        <p className="mt-1.5 text-sm leading-relaxed text-muted">{selected.detail}</p>
      </div>

      <p className="mt-3 font-mono text-[11px] text-dim">{spec.footnote}</p>
    </div>
  );
}
