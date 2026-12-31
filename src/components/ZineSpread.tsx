import React, { useMemo, useState } from 'react';
import { RotateCcw, Sparkles } from 'lucide-react';
import { cozyAudio } from '../utils/audio';

type Direction = 'A' | 'D';

interface CrosswordWord {
  id: string;
  num: number;
  word: string;
  dir: Direction;
  row: number;
  col: number;
  clue: string;
  accent: 'pink' | 'apple' | 'blue';
}

// Strict zero-conflict 9x11 intersecting crossword verified mathematically
const GRID_COLS = 9;
const GRID_ROWS = 11;
const CELL = 26;
const GRID_PAD = 4;
const GRID_W = GRID_COLS * CELL + GRID_PAD * 2;
const GRID_H = GRID_ROWS * CELL + GRID_PAD * 2;

const CROSSWORD_WORDS: CrosswordWord[] = [
  {
    id: 'cyborg',
    num: 1,
    word: 'CYBORG',
    dir: 'A',
    row: 0,
    col: 0,
    clue: 'Human taste + machine precision',
    accent: 'pink',
  },
  {
    id: 'geometry',
    num: 2,
    word: 'GEOMETRY',
    dir: 'D',
    row: 0,
    col: 5,
    clue: 'Dart angles & 1:1 sloper math',
    accent: 'apple',
  },
  {
    id: 'tailor',
    num: 3,
    word: 'TAILOR',
    dir: 'A',
    row: 2,
    col: 1,
    clue: 'Shapes flat cloth to a body',
    accent: 'blue',
  },
  {
    id: 'patterns',
    num: 4,
    word: 'PATTERNS',
    dir: 'A',
    row: 4,
    col: 1,
    clue: 'Blueprints you cut & stitch',
    accent: 'pink',
  },
  {
    id: 'aldrich',
    num: 5,
    word: 'ALDRICH',
    dir: 'D',
    row: 4,
    col: 2,
    clue: 'Metric pattern-cutting author',
    accent: 'apple',
  },
  {
    id: 'hacker',
    num: 6,
    word: 'HACKER',
    dir: 'A',
    row: 9,
    col: 0,
    clue: 'Playful tinkerer who remixes rules',
    accent: 'blue',
  },
];

// Decorative Y2K pink & sour-apple offset blocks echoing the inspo grid
const ACCENT_BLOCKS: { row: number; col: number; color: string }[] = [
  { row: 1, col: 4, color: '#FF62C0' },
  { row: 1, col: 6, color: '#C6F26D' },
  { row: 3, col: 4, color: '#FF62C0' },
  { row: 3, col: 6, color: '#C6F26D' },
  { row: 5, col: 1, color: '#FF62C0' },
  { row: 6, col: 3, color: '#C6F26D' },
  { row: 7, col: 6, color: '#C6F26D' },
  { row: 8, col: 3, color: '#FF62C0' },
  { row: 10, col: 3, color: '#FF62C0' },
];

interface CellData {
  row: number;
  col: number;
  letter: string;
  num?: number;
  wordIds: string[];
}

export function ZineCrosswordPage() {
  const [activeWordId, setActiveWordId] = useState<string>('patterns');
  const [revealedIds, setRevealedIds] = useState<Set<string>>(
    () => new Set(CROSSWORD_WORDS.map((w) => w.id))
  );

  const { cellList, acrossClues, downClues } = useMemo(() => {
    const map = new Map<string, CellData>();
    for (const entry of CROSSWORD_WORDS) {
      const dr = entry.dir === 'D' ? 1 : 0;
      const dc = entry.dir === 'A' ? 1 : 0;
      for (let i = 0; i < entry.word.length; i++) {
        const r = entry.row + dr * i;
        const c = entry.col + dc * i;
        const key = `${r},${c}`;
        const existing = map.get(key);
        if (existing) {
          existing.wordIds.push(entry.id);
          if (i === 0) existing.num = entry.num;
        } else {
          map.set(key, {
            row: r,
            col: c,
            letter: entry.word[i],
            num: i === 0 ? entry.num : undefined,
            wordIds: [entry.id],
          });
        }
      }
    }
    return {
      cellList: Array.from(map.values()),
      acrossClues: CROSSWORD_WORDS.filter((w) => w.dir === 'A'),
      downClues: CROSSWORD_WORDS.filter((w) => w.dir === 'D'),
    };
  }, []);

  const handleToggleWord = (id: string) => {
    setActiveWordId(id);
    setRevealedIds((prev) => {
      const next = new Set(prev);
      next.add(id);
      return next;
    });
    cozyAudio.playStampThump();
  };

  const handleClearOrFill = () => {
    cozyAudio.playPageFlip();
    if (revealedIds.size === CROSSWORD_WORDS.length) {
      setRevealedIds(new Set());
    } else {
      setRevealedIds(new Set(CROSSWORD_WORDS.map((w) => w.id)));
    }
  };

  const activeWord = CROSSWORD_WORDS.find((w) => w.id === activeWordId);

  return (
    <div
      data-interactive-puzzle="true"
      className="h-full bg-[#FAF9F3] px-4 pt-3.5 pb-2.5 flex flex-col justify-between select-none"
      style={{ WebkitTextSizeAdjust: '100%', textSizeAdjust: '100%' }}
    >
      {/* Crisp 1px Blueberry hairline editorial frame */}
      <div className="flex-1 min-h-0 flex flex-col border border-[#0E63E8] bg-[#FAF9F3] overflow-hidden">
        {/* Bold Blueberry Header Strip */}
        <div className="h-[38px] shrink-0 bg-[#0A66EE] px-3 flex items-center justify-between border-b border-[#0E63E8]">
          <span className="font-mono text-[8px] tracking-[0.16em] text-white/80 uppercase whitespace-nowrap">
            Issue 01
          </span>
          <h2 className="font-sans text-[19px] font-black tracking-[0.14em] text-white leading-none uppercase whitespace-nowrap">
            DEFINE ME
          </h2>
          <button
            type="button"
            onClick={handleClearOrFill}
            className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded-[2px] border border-white/60 text-white hover:bg-white/15 font-mono text-[8px] tracking-[0.06em] uppercase cursor-pointer transition-colors whitespace-nowrap shrink-0"
            title={
              revealedIds.size === CROSSWORD_WORDS.length
                ? 'Blank puzzle to play'
                : 'Fill all answers'
            }
          >
            {revealedIds.size === CROSSWORD_WORDS.length ? (
              <>
                <RotateCcw className="w-2.5 h-2.5" />
                Play
              </>
            ) : (
              <>
                <Sparkles className="w-2.5 h-2.5" />
                Fill
              </>
            )}
          </button>
        </div>

        {/* Pure Proportional SVG Crossword — scales identically on desktop AND mobile with zero clipping */}
        <div className="flex-1 min-h-0 flex items-center justify-center p-2.5 overflow-hidden">
          <svg
            viewBox={`0 0 ${GRID_W} ${GRID_H}`}
            className="max-w-[238px] w-full h-full max-h-[290px] block"
            preserveAspectRatio="xMidYMid meet"
            role="img"
            aria-label="Define Me intersecting crossword puzzle featuring CYBORG, PATTERNS, TAILOR, GEOMETRY, HACKER, and ALDRICH"
          >
            {/* Decorative Y2K pink & sour-apple offset squares */}
            {ACCENT_BLOCKS.map((decor) => (
              <rect
                key={`${decor.row}-${decor.col}`}
                x={GRID_PAD + decor.col * CELL}
                y={GRID_PAD + decor.row * CELL}
                width={CELL}
                height={CELL}
                fill={decor.color}
              />
            ))}

            {/* Crossword interactive letter cells */}
            {cellList.map((cell) => {
              const x = GRID_PAD + cell.col * CELL;
              const y = GRID_PAD + cell.row * CELL;
              const isHighlighted = cell.wordIds.includes(activeWordId);
              const isRevealed = cell.wordIds.some((wid) => revealedIds.has(wid));
              const isCross = cell.wordIds.length > 1;
              const fill = isHighlighted
                ? activeWord?.accent === 'pink'
                  ? '#FFD6EF'
                  : activeWord?.accent === 'apple'
                  ? '#E8FBC1'
                  : '#D9EBFF'
                : isCross
                ? '#F2F6FF'
                : '#FFFFFF';

              return (
                <g
                  key={`${cell.row}-${cell.col}`}
                  className="cursor-pointer"
                  onClick={() => handleToggleWord(cell.wordIds[0])}
                  role="button"
                  tabIndex={0}
                  aria-label={`Row ${cell.row + 1} Column ${cell.col + 1} ${isRevealed ? cell.letter : 'blank'}`}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      handleToggleWord(cell.wordIds[0]);
                    }
                  }}
                >
                  <rect
                    x={x}
                    y={y}
                    width={CELL}
                    height={CELL}
                    fill={fill}
                    stroke="#0E63E8"
                    strokeWidth="1"
                  />
                  {cell.num && (
                    <text
                      x={x + 2.6}
                      y={y + 7.4}
                      fill="#0E63E8"
                      fontFamily="Courier Prime, ui-monospace, monospace"
                      fontSize="6.5"
                      fontWeight="700"
                    >
                      {cell.num}
                    </text>
                  )}
                  {isRevealed && (
                    <text
                      x={x + CELL / 2}
                      y={y + CELL / 2 + 4.5}
                      textAnchor="middle"
                      fill="#13294B"
                      fontFamily="Inter, ui-sans-serif, system-ui, sans-serif"
                      fontSize="12.5"
                      fontWeight="800"
                    >
                      {cell.letter}
                    </text>
                  )}
                </g>
              );
            })}
          </svg>
        </div>

        {/* Compact Bottom Editorial Clues Panel framed with 1px Blueberry hairline */}
        <div className="shrink-0 border-t border-[#0E63E8] bg-white/80 px-3 py-2 grid grid-cols-2 gap-x-3 font-mono text-[7.8px] leading-[1.3] text-[#1D3254]">
          <div>
            <p className="text-[8px] font-bold tracking-[0.12em] text-[#0E63E8] uppercase mb-1 border-b border-[#0E63E8]/30 pb-0.5">
              Across
            </p>
            <ul className="space-y-0.5">
              {acrossClues.map((entry) => {
                const active = activeWordId === entry.id;
                const isRevealed = revealedIds.has(entry.id);
                return (
                  <li key={entry.id}>
                    <button
                      type="button"
                      onClick={() => handleToggleWord(entry.id)}
                      className={`w-full text-left rounded-[2px] px-1 -mx-1 py-[1px] cursor-pointer transition-colors ${
                        active ? 'bg-[#D9EBFF] text-[#0A3D91] font-bold' : 'hover:bg-[#EEF4FF]'
                      }`}
                    >
                      <span className="text-[#0E63E8] font-bold">{entry.num}.</span> {entry.clue}
                      {!isRevealed && (
                        <span className="ml-1 opacity-55">({entry.word.length})</span>
                      )}
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="flex flex-col justify-between">
            <div>
              <p className="text-[8px] font-bold tracking-[0.12em] text-[#0E63E8] uppercase mb-1 border-b border-[#0E63E8]/30 pb-0.5">
                Down
              </p>
              <ul className="space-y-1">
                {downClues.map((entry) => {
                  const active = activeWordId === entry.id;
                  const isRevealed = revealedIds.has(entry.id);
                  return (
                    <li key={entry.id}>
                      <button
                        type="button"
                        onClick={() => handleToggleWord(entry.id)}
                        className={`w-full text-left rounded-[2px] px-1 -mx-1 py-[1px] cursor-pointer transition-colors ${
                          active ? 'bg-[#E8FBC1] text-[#284708] font-bold' : 'hover:bg-[#EEF4FF]'
                        }`}
                      >
                        <span className="text-[#0E63E8] font-bold">{entry.num}.</span> {entry.clue}
                        {!isRevealed && (
                          <span className="ml-1 opacity-55">({entry.word.length})</span>
                        )}
                      </button>
                    </li>
                  );
                })}
              </ul>
            </div>

            <p className="mt-1.5 pt-1 border-t border-dashed border-[#0E63E8]/35 text-[7px] text-[#0E63E8]/85 flex items-center justify-between">
              <span>
                {revealedIds.size === CROSSWORD_WORDS.length
                  ? 'ALL 6 SOLVED'
                  : `${revealedIds.size}/6 · TAP TO REVEAL`}
              </span>
              <span className="inline-flex gap-1">
                <span className="w-2 h-2 bg-[#FF62C0] border border-[#0E63E8]/40 inline-block" />
                <span className="w-2 h-2 bg-[#C6F26D] border border-[#0E63E8]/40 inline-block" />
              </span>
            </p>
          </div>
        </div>
      </div>

      {/* Zine Page Footer */}
      <div className="pt-1.5 flex items-center justify-between font-mono text-[8.5px] tracking-[0.1em] text-[#1D3254]">
        <span>
          <strong className="text-[#0E63E8] tabular-nums">p. 16</strong>
          <span className="mx-2 opacity-40">|</span>
          SKATE PASSPORT 2026
        </span>
        <span className="uppercase text-[#0E63E8] text-[7.5px] tracking-[0.14em]">
          Zine · Define Me
        </span>
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// RIGHT PAGE: Interactive Connect-the-Dots Bodice Sloper Blueprint
// ---------------------------------------------------------------------------
interface BodiceDot {
  num: number;
  x: number;
  y: number;
  labelOffset?: { dx: number; dy: number; anchor?: 'start' | 'middle' | 'end' };
}

// 14 bilaterally symmetrical dots centered at x=212 forming an unmistakable fitted bodice sloper
const BODICE_DOTS: BodiceDot[] = [
  { num: 1, x: 212, y: 102, labelOffset: { dx: 0, dy: 18, anchor: 'middle' } }, // Center front neckline (START)
  { num: 2, x: 166, y: 58, labelOffset: { dx: -12, dy: -6, anchor: 'end' } }, // Left high shoulder
  { num: 3, x: 108, y: 76, labelOffset: { dx: -13, dy: -4, anchor: 'end' } }, // Left shoulder tip
  { num: 4, x: 126, y: 132, labelOffset: { dx: -13, dy: 3, anchor: 'end' } }, // Left armhole curve
  { num: 5, x: 118, y: 178, labelOffset: { dx: -14, dy: 3, anchor: 'end' } }, // Left bust / underarm
  { num: 6, x: 148, y: 264, labelOffset: { dx: -14, dy: 3, anchor: 'end' } }, // Left waist cinch
  { num: 7, x: 124, y: 334, labelOffset: { dx: -13, dy: 11, anchor: 'end' } }, // Left hip / hem
  { num: 8, x: 212, y: 344, labelOffset: { dx: 0, dy: 18, anchor: 'middle' } }, // Center front hem
  { num: 9, x: 300, y: 334, labelOffset: { dx: 13, dy: 11, anchor: 'start' } }, // Right hip / hem
  { num: 10, x: 276, y: 264, labelOffset: { dx: 14, dy: 3, anchor: 'start' } }, // Right waist cinch
  { num: 11, x: 306, y: 178, labelOffset: { dx: 14, dy: 3, anchor: 'start' } }, // Right bust / underarm
  { num: 12, x: 298, y: 132, labelOffset: { dx: 13, dy: 3, anchor: 'start' } }, // Right armhole curve
  { num: 13, x: 316, y: 76, labelOffset: { dx: 13, dy: -4, anchor: 'start' } }, // Right shoulder tip
  { num: 14, x: 258, y: 58, labelOffset: { dx: 12, dy: -6, anchor: 'start' } }, // Right high shoulder (FINISH)
];

// Graceful curved bodice outline revealed once all dots connect back to 1
const BODICE_CURVED_PATH =
  'M 212 102 C 190 100 174 82 166 58 L 108 76 C 122 106 130 144 118 178 C 132 212 146 238 148 264 C 144 290 132 314 124 334 Q 212 354 300 334 C 292 314 280 290 276 264 C 278 238 292 212 306 178 C 294 144 302 106 316 76 L 258 58 C 250 82 234 100 212 102 Z';

const MEASURE_GUIDES = [
  { label: 'BUST', spec: '36.2"', y: 178 },
  { label: 'WAIST', spec: '29.1"', y: 264 },
  { label: 'HIP', spec: '38.6"', y: 334 },
];

export function ZineMazePage() {
  // Array of connected dot indices in order (0..13), plus optional closing back to 0
  const [connectedCount, setConnectedCount] = useState<number>(1);
  const [closed, setClosed] = useState<boolean>(false);
  const [nudge, setNudge] = useState<boolean>(false);

  const totalDots = BODICE_DOTS.length;
  const nextExpectedNum = connectedCount < totalDots ? connectedCount + 1 : 1;

  const handleDotClick = (dotNum: number) => {
    if (closed) {
      // Restart playfully if they tap Start after completion
      if (dotNum === 1) {
        setConnectedCount(1);
        setClosed(false);
        cozyAudio.playPageFlip();
      }
      return;
    }

    if (dotNum === nextExpectedNum) {
      cozyAudio.playStampThump();
      if (connectedCount < totalDots) {
        setConnectedCount((c) => c + 1);
      } else {
        setClosed(true);
        cozyAudio.playGlassClink();
      }
      setNudge(false);
    } else if (dotNum <= connectedCount) {
      // Gentle feedback if clicking an already connected dot
      setNudge(true);
      window.setTimeout(() => setNudge(false), 380);
    } else {
      setNudge(true);
      window.setTimeout(() => setNudge(false), 380);
    }
  };

  const handleAutoOrReset = () => {
    if (closed) {
      setConnectedCount(1);
      setClosed(false);
      cozyAudio.playPageFlip();
    } else {
      setConnectedCount(totalDots);
      setClosed(true);
      cozyAudio.playGlassClink();
    }
  };

  // Build straight blueprint polyline connecting 1 → connectedCount (and back to 1 when closed)
  const connectedPoints = BODICE_DOTS.slice(0, connectedCount)
    .map((d) => `${d.x},${d.y}`)
    .join(' ');
  const closedPolyPoints = closed ? `${connectedPoints} ${BODICE_DOTS[0].x},${BODICE_DOTS[0].y}` : connectedPoints;

  return (
    <div
      data-interactive-puzzle="true"
      className="h-full bg-[#FAF9F3] px-4 pt-3.5 pb-2.5 flex flex-col justify-between select-none"
      style={{ WebkitTextSizeAdjust: '100%', textSizeAdjust: '100%' }}
    >
      {/* Crisp 1px Blueberry hairline blueprint frame */}
      <div className="flex-1 min-h-0 flex flex-col border border-[#0E63E8] bg-[#CBEAF9] overflow-hidden">
        {/* Soft Ice-Blue Title Bar */}
        <div className="h-[38px] shrink-0 bg-[#E0F3FD] px-3 flex items-center justify-between gap-2 border-b border-[#0E63E8]">
          <h2 className="font-sans text-[13.5px] font-bold tracking-tight text-[#122645] leading-none whitespace-nowrap">
            cyber-tailor connect-the-dots
          </h2>
          <button
            type="button"
            onClick={handleAutoOrReset}
            className="shrink-0 px-2 py-0.5 rounded-full border border-[#0E63E8] bg-white hover:bg-[#FF62C0] hover:text-white font-mono text-[7.5px] font-bold tracking-[0.06em] text-[#0E63E8] uppercase cursor-pointer transition-colors whitespace-nowrap"
          >
            {closed ? 'Reset' : 'Connect All'}
          </button>
        </div>

        {/* Blueprint Connect-the-Dots Bodice SVG */}
        <div className="flex-1 min-h-0 relative overflow-hidden">
          <svg
            viewBox="0 0 415 412"
            className="w-full h-full block"
            preserveAspectRatio="xMidYMid meet"
            role="img"
            aria-label="Connect-the-dots bodice sloper blueprint with 14 numbered measurement vertices"
          >
            <defs>
              <pattern id="zine-bp-grid" width="22" height="22" patternUnits="userSpaceOnUse">
                <path d="M 22 0 L 0 0 0 22" fill="none" stroke="#8FC6E6" strokeWidth="0.7" />
              </pattern>
              <linearGradient id="bodice-fill" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#FFE1F4" stopOpacity="0.88" />
                <stop offset="55%" stopColor="#FAF9F3" stopOpacity="0.82" />
                <stop offset="100%" stopColor="#E4D8FF" stopOpacity="0.86" />
              </linearGradient>
              <linearGradient id="apple-gloss" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#DEFF91" />
                <stop offset="55%" stopColor="#B8EA54" />
                <stop offset="100%" stopColor="#8EC734" />
              </linearGradient>
              <radialGradient id="pink-dot" cx="0.35" cy="0.32" r="0.68">
                <stop offset="0%" stopColor="#FF9ED8" />
                <stop offset="65%" stopColor="#FF62C0" />
                <stop offset="100%" stopColor="#DF3A9B" />
              </radialGradient>
            </defs>

            {/* Cyan blueprint millimeter graph grid */}
            <rect width="415" height="412" fill="#CBEAF9" />
            <rect width="415" height="412" fill="url(#zine-bp-grid)" />

            {/* Subtle vertical center-front fold grainline */}
            <line
              x1="212"
              y1="26"
              x2="212"
              y2="372"
              stroke="#0E63E8"
              strokeWidth="0.85"
              strokeDasharray="2 3"
              opacity="0.48"
            />
            <text
              x="212"
              y="21"
              textAnchor="middle"
              fill="#0E63E8"
              fontFamily="Courier Prime, monospace"
              fontSize="7"
              letterSpacing="1.2"
              opacity="0.72"
            >
              CENTER FRONT · FOLD
            </text>

            {/* Tailoring horizontal measurement guide hairlines (BUST, WAIST, HIP) */}
            {MEASURE_GUIDES.map((g) => (
              <g key={g.label} opacity={closed ? 0.92 : 0.62}>
                <line
                  x1="56"
                  y1={g.y}
                  x2="376"
                  y2={g.y}
                  stroke="#0E63E8"
                  strokeWidth="0.75"
                  strokeDasharray="3 3"
                />
                <text
                  x="12"
                  y={g.y - 2}
                  fill="#123163"
                  fontFamily="Courier Prime, monospace"
                  fontSize="7.5"
                  fontWeight="700"
                  letterSpacing="0.5"
                >
                  {g.label}
                </text>
                <text
                  x="12"
                  y={g.y + 8}
                  fill="#0E63E8"
                  fontFamily="Courier Prime, monospace"
                  fontSize="6.5"
                  opacity="0.85"
                >
                  {g.spec}
                </text>
              </g>
            ))}

            {/* Bottom drafting ruler bar echoing the inspo sheet */}
            <g transform="translate(88, 376)" opacity="0.58">
              <rect
                x="0"
                y="0"
                width="248"
                height="16"
                fill="#E3F5FE"
                stroke="#0E63E8"
                strokeWidth="0.7"
              />
              {Array.from({ length: 32 }).map((_, i) => (
                <line
                  key={i}
                  x1={i * 8}
                  y1={16}
                  x2={i * 8}
                  y2={i % 4 === 0 ? 5 : i % 2 === 0 ? 9 : 12}
                  stroke="#0E63E8"
                  strokeWidth="0.7"
                />
              ))}
            </g>

            {/* ---- Completed Tailored Bodice Illustration (appears when all dots close!) ---- */}
            {closed && (
              <g className="animate-widget-pop">
                {/* Soft fabric silhouette fill */}
                <path
                  d={BODICE_CURVED_PATH}
                  fill="url(#bodice-fill)"
                  stroke="#0E63E8"
                  strokeWidth="2.4"
                  strokeLinejoin="round"
                  strokeLinecap="round"
                />
                {/* Delicate inner pink dashed seam allowance */}
                <path
                  d={BODICE_CURVED_PATH}
                  transform="translate(212,200) scale(0.935) translate(-212,-200)"
                  fill="none"
                  stroke="#FF40B5"
                  strokeWidth="1"
                  strokeDasharray="3.5 2.5"
                  opacity="0.85"
                />
                {/* Symmetrical left & right waist/bust contour darts */}
                <path
                  d="M 176 184 L 183 264 L 176 320 L 169 264 Z"
                  fill="#FF62C0"
                  fillOpacity="0.16"
                  stroke="#0E63E8"
                  strokeWidth="1"
                />
                <path
                  d="M 248 184 L 255 264 L 248 320 L 241 264 Z"
                  fill="#FF62C0"
                  fillOpacity="0.16"
                  stroke="#0E63E8"
                  strokeWidth="1"
                />
                {/* Center-front neckline bow charm */}
                <g transform="translate(212, 108)">
                  <path
                    d="M 0 0 C -7 -6 -13 -1 -9 4 C -6 6 -2 3 0 1 C 2 3 6 6 9 4 C 13 -1 7 -6 0 0 Z"
                    fill="#FF62C0"
                    stroke="#0E63E8"
                    strokeWidth="0.9"
                  />
                  <circle r="2.2" fill="#FFFFFF" stroke="#0E63E8" strokeWidth="0.8" />
                </g>
                {/* Completion badge */}
                <g transform="translate(212, 224)">
                  <rect
                    x="-54"
                    y="-12"
                    width="108"
                    height="22"
                    rx="11"
                    fill="#FFFFFF"
                    stroke="#0E63E8"
                    strokeWidth="1.2"
                  />
                  <text
                    x="0"
                    y="2.5"
                    textAnchor="middle"
                    fill="#0E63E8"
                    fontFamily="Courier Prime, monospace"
                    fontSize="8.5"
                    fontWeight="700"
                    letterSpacing="0.8"
                  >
                    BODICE COMPLETE!
                  </text>
                </g>
              </g>
            )}

            {/* User-connected blueprint lines */}
            {connectedCount > 1 && (
              <polyline
                points={closedPolyPoints}
                fill="none"
                stroke={closed ? '#FF40B5' : '#0E63E8'}
                strokeWidth={closed ? 1.5 : 2.3}
                strokeLinejoin="round"
                strokeLinecap="round"
                strokeDasharray={closed ? '4 3' : undefined}
                opacity={closed ? 0.65 : 1}
              />
            )}

            {/* Tiny Sour Apple motif beside Dot 1 (START) */}
            <g transform="translate(212, 146)" pointerEvents="none" opacity={closed ? 0.35 : 0.95}>
              <path d="M 0 -7 C 0 -10 2 -11 4 -11" stroke="#4D7814" strokeWidth="1.2" fill="none" strokeLinecap="round" />
              <path
                d="M 0 -6 C -5 -8 -9 -4 -7 2 C -6 7 -2 10 0 8 C 2 10 6 7 7 2 C 9 -4 5 -8 0 -6 Z"
                fill="url(#apple-gloss)"
                stroke="#3C6110"
                strokeWidth="0.9"
              />
              <text x="0" y="19" textAnchor="middle" fill="#2A4D09" fontFamily="Courier Prime, monospace" fontSize="6.5" fontWeight="700">
                START
              </text>
            </g>

            {/* Interactive Numbered Connect-the-Dots Nodes */}
            {BODICE_DOTS.map((dot) => {
              const isConnected = dot.num <= connectedCount;
              const isNext = !closed && dot.num === nextExpectedNum;
              const isStart = dot.num === 1;
              const isFinish = dot.num === totalDots;

              return (
                <g
                  key={dot.num}
                  className="cursor-pointer"
                  onClick={() => handleDotClick(dot.num)}
                  role="button"
                  tabIndex={0}
                  aria-label={`Dot ${dot.num}${isStart ? ' start' : isFinish ? ' finish' : ''}`}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      handleDotClick(dot.num);
                    }
                  }}
                >
                  {/* Soft pulsing halo around the next dot to tap */}
                  {isNext && (
                    <circle
                      cx={dot.x}
                      cy={dot.y}
                      r={nudge ? 16 : 12.5}
                      fill="none"
                      stroke="#FF40B5"
                      strokeWidth="1.8"
                      opacity={nudge ? 1 : 0.72}
                    >
                      <animate
                        attributeName="r"
                        values="9;14;9"
                        dur="1.3s"
                        repeatCount="indefinite"
                      />
                      <animate
                        attributeName="opacity"
                        values="0.9;0.25;0.9"
                        dur="1.3s"
                        repeatCount="indefinite"
                      />
                    </circle>
                  )}

                  {/* Generous invisible hit area for easy mobile tapping */}
                  <circle cx={dot.x} cy={dot.y} r="15" fill="transparent" />

                  {/* Visible dot circle */}
                  <circle
                    cx={dot.x}
                    cy={dot.y}
                    r={isStart || isFinish ? 7 : isNext ? 6.2 : 5}
                    fill={
                      isStart
                        ? '#C6F26D'
                        : isFinish && (isConnected || closed)
                        ? 'url(#pink-dot)'
                        : isNext
                        ? '#FF62C0'
                        : isConnected
                        ? '#0E63E8'
                        : '#FFFFFF'
                    }
                    stroke="#0E63E8"
                    strokeWidth="1.5"
                  />

                  {/* Crisp numbered label */}
                  <text
                    x={dot.x + (dot.labelOffset?.dx ?? 0)}
                    y={dot.y + (dot.labelOffset?.dy ?? -10)}
                    textAnchor={dot.labelOffset?.anchor ?? 'middle'}
                    fill={isNext ? '#C91D83' : '#122645'}
                    fontFamily="Courier Prime, monospace"
                    fontSize={isNext ? '10.5' : '9'}
                    fontWeight="700"
                  >
                    {dot.num}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>
      </div>

      {/* Zine Page Footer */}
      <div className="pt-1.5 flex items-center justify-between font-mono text-[8.5px] tracking-[0.1em] text-[#1D3254]">
        <span className="uppercase text-[#0E63E8] text-[7.5px] tracking-[0.14em]">
          {closed
            ? 'Bodice Sloper Drafted'
            : connectedCount < totalDots
            ? `Tap dot ${nextExpectedNum} · ${connectedCount}/${totalDots}`
            : 'Tap dot 1 to close bodice'}
        </span>
        <span>
          SKATE PASSPORT 2026
          <span className="mx-2 opacity-40">|</span>
          <strong className="text-[#0E63E8] tabular-nums">p. 17</strong>
        </span>
      </div>
    </div>
  );
}
