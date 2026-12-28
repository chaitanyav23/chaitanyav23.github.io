'use client';

import { useEffect, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { cn } from '@/lib/cn';

interface DeckKey {
  id: string;
  label: string;
  sub?: string;
  matchKeys: readonly string[];
  cmd: string;
  out: string;
  href?: string;
  accent?: 'cyan' | 'indigo';
  span?: string;
}

const DECK_ROWS: readonly (readonly DeckKey[])[] = [
  [
    {
      id: 'ai',
      label: 'AI',
      sub: '01',
      matchKeys: ['a'],
      cmd: 'pillar --applied-ai',
      out: 'Complete systems around models: APIs, storage, provenance, and UI.',
      accent: 'cyan',
    },
    {
      id: 'ml',
      label: 'ML',
      sub: '02',
      matchKeys: ['m'],
      cmd: 'pillar --multimodal',
      out: 'Speech (NeMo/WhisperX), rPPG video (PhysFormerX), and VLM RAG.',
    },
    {
      id: 'sp',
      label: 'SP',
      sub: '03',
      matchKeys: ['s'],
      cmd: 'inspect --speech',
      out: 'Dual-path BWC framework: 90.27% speaker acc. | 32.44% WER trade-off.',
      href: '/projects/exl-speech-intelligence/',
    },
    {
      id: 'cf',
      label: 'CF',
      sub: '04',
      matchKeys: ['c'],
      cmd: 'inspect --convofuse',
      out: 'ConvoFuse (independent): 0.8450 ROC-AUC | 58.03% complementary errors.',
      href: '/projects/convofuse/',
    },
    {
      id: 'bl',
      label: 'BL',
      sub: '05',
      matchKeys: ['b'],
      cmd: 'inspect --bazaarlens',
      out: 'BazaarLens: 26/26 Q2 FY27 manual sample | 571 FTS5 evidence spans.',
      href: '/projects/bazaarlens/',
      accent: 'indigo',
    },
  ],
  [
    {
      id: 'fn',
      label: 'FN',
      sub: '06',
      matchKeys: ['f'],
      cmd: 'inspect --finn',
      out: 'FINN (live): 110 Reg 30 PDFs | 139 facts | deterministic runtime.',
      href: '/projects/finn/',
      accent: 'cyan',
    },
    {
      id: 've',
      label: 'VE',
      sub: '07',
      matchKeys: ['v'],
      cmd: 'inspect --vitaleye',
      out: 'VitalEye (CS776 equal contrib): 6.28 BPM MAE | ~5–10× OpenVINO CPU.',
      href: '/projects/vitaleye/',
    },
    {
      id: 'tb',
      label: 'TB',
      sub: '08',
      matchKeys: ['t'],
      cmd: 'inspect --tbl-jhtdb',
      out: 'TBL_JHTDB: 116/116 smoke checks | 4th-order Fornberg | 400-run pending.',
      href: '/projects/tbl-jhtdb/',
    },
    {
      id: 'pf',
      label: 'PF',
      sub: '09',
      matchKeys: ['p'],
      cmd: 'inspect --padfoot',
      out: 'Padfoot: Multimodal RAG (MiniLM + SigLIP + Qwen2.5-VL) over 100+ docs.',
      href: '/projects/padfoot/',
    },
    {
      id: 'cd',
      label: 'CD',
      sub: '10',
      matchKeys: ['d'],
      cmd: 'inspect --campus-duo',
      out: 'Campus Duo (3-person team): backend, booking, auth, scoring & AI.',
      href: '/projects/campus-duo/',
    },
  ],
  [
    {
      id: 'exl',
      label: 'EXP',
      sub: 'work',
      matchKeys: ['e'],
      cmd: 'cd /experience',
      out: 'EXL (AI Engineer) · Cyber Chakra · Pinnacle',
      href: '/experience/',
      span: 'col-span-2',
    },
    {
      id: 'paper',
      label: 'arXiv:2607.24958',
      sub: 'first author',
      matchKeys: ['r', 'enter'],
      cmd: 'open --paper arXiv:2607.24958',
      out: 'Towards Operational Conversational Intelligence (Jul 2026) →',
      href: '/research/',
      accent: 'indigo',
      span: 'col-span-3',
    },
  ],
];

interface InteractiveKeyboardProps {
  onKeyReadout: (readout: { cmd: string; out: string }) => void;
}

export function InteractiveKeyboard({ onKeyReadout }: InteractiveKeyboardProps) {
  const router = useRouter();
  const [activeId, setActiveId] = useState<string | null>(null);
  const timerRef = useRef<number | null>(null);

  const triggerKey = (key: DeckKey, navigate = false) => {
    setActiveId(key.id);
    onKeyReadout({ cmd: key.cmd, out: key.out });
    if (timerRef.current) window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => setActiveId(null), 260);
    if (navigate && key.href) {
      window.setTimeout(() => router.push(key.href!), 180);
    }
  };

  useEffect(() => {
    const allKeys = DECK_ROWS.flat();
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT' ||
          target.isContentEditable)
      ) {
        return;
      }
      const lower = e.key.toLowerCase();
      const match = allKeys.find((k) => k.matchKeys.includes(lower));
      if (match) {
        triggerKey(match, false);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div
      role="group"
      aria-label="Interactive command deck"
      className="rounded-2xl border border-line/80 bg-[#090F1C]/90 p-3.5 shadow-card backdrop-blur-md sm:p-4"
    >
      <div className="mb-2.5 flex items-center justify-between px-1 font-mono text-[10px] uppercase tracking-[0.16em] text-dim">
        <span>Command Deck</span>
        <span className="text-cyan-soft/75">Click to jump · Press keys to probe</span>
      </div>
      <div className="space-y-2.5">
        {DECK_ROWS.map((row, rowIdx) => (
          <div key={rowIdx} className="grid grid-cols-5 gap-2">
            {row.map((key) => {
              const isLit = activeId === key.id;
              return (
                <button
                  key={key.id}
                  type="button"
                  onClick={() => triggerKey(key, Boolean(key.href))}
                  aria-label={`${key.label}: ${key.out}`}
                  className={cn(
                    'keycap group relative flex h-12 flex-col items-start justify-between rounded-lg px-2.5 py-1.5 text-left font-mono text-muted sm:h-[52px]',
                    key.span,
                    key.accent === 'cyan' && 'border-cyan-accent/35 text-cyan-soft',
                    key.accent === 'indigo' && 'border-indigo-accent/35 text-indigo-soft',
                    isLit && 'keycap-active text-ink',
                  )}
                >
                  <span className="text-[11px] font-semibold tracking-tight text-ink sm:text-[12px]">
                    {key.label}
                  </span>
                  {key.sub && (
                    <span className="text-[9px] uppercase tracking-[0.1em] text-dim group-hover:text-cyan-soft/80">
                      {key.sub}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        ))}
      </div>
    </div>
  );
}
