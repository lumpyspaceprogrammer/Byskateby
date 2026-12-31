import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowUpRight,
  BookOpen,
  Check,
  Copy,
  Download,
  Maximize2,
  Stamp,
  Trash2,
} from 'lucide-react';
import type {
  InkColor,
  PassportProfile,
  ProjectDestination,
  VisitorStamp,
} from '../types/passport';
import { buildMrzLines, downloadResumeSummary } from '../utils/mrz';
import { cozyAudio } from '../utils/audio';
import {
  ApprovedStamp,
  BoardingBarcode,
  SkillStampBadge,
  TinyHeartDoodle,
  VisitorInkMark,
} from './StampArt';
import { ZineCrosswordPage, ZineMazePage } from './ZineSpread';
import {
  BuiltInSpreadDecor,
  ClosedCoverUnderStack,
  ScrapPieceGraphic,
  SpreadEdgeOverflow,
} from './JunkJournalEphemera';
import {
  getScrapDef,
  type BookMode,
  type PlacedScrap,
} from '../data/scrapbookStickers';

export const TOTAL_SPREADS = 10; // 0 cover, 1 (p.02–03) intro, 2 (p.04–05) bio, 3 (p.06–07) skills, 4–7 (p.08–15) projects, 8 (p.16–17) zine spread, 9 (p.18–19) notes & contact

const SPREAD_WIDTH = 948;
const SPREAD_HEIGHT = 556;
const COVER_WIDTH = 386;
const COVER_HEIGHT = 520;
const CURVE_SLICES = 6;

interface PassportBookProps {
  profile: PassportProfile;
  spread: number;
  direction: 'next' | 'prev';
  isMobile?: boolean;
  mobileSide?: 'left' | 'right';
  bookMode?: BookMode;
  zoom?: number;
  orbit?: { x: number; y: number };
  onOrbitChange?: (next: { x: number; y: number }) => void;
  onZoomChange?: (next: number) => void;
  placedScraps?: PlacedScrap[];
  selectedScrapId?: string | null;
  onSelectScrap?: (uid: string | null) => void;
  onMoveScrap?: (uid: string, xPct: number, yPct: number) => void;
  onGoToSpread: (target: number) => void;
  onNext: () => void;
  onPrev: () => void;
  selectedInk: InkColor;
  visitorStamps: VisitorStamp[];
  onAddVisitorStamp: (xPct: number, yPct: number) => void;
  onClearVisitorStamps: () => void;
  onOpenLightbox: (img: { url: string; title: string; caption?: string }) => void;
}

const MOBILE_FRAME_W = 479; // 449 page + 10 stack + 20 cover padding
const MOBILE_FRAME_H = 552; // 532 page + 20 cover padding

export function PassportBook({
  profile,
  spread,
  direction,
  isMobile = false,
  mobileSide = 'left',
  bookMode = 'turn',
  zoom = 1,
  orbit = { x: 0, y: 0 },
  onOrbitChange,
  onZoomChange,
  placedScraps = [],
  selectedScrapId = null,
  onSelectScrap,
  onMoveScrap,
  onGoToSpread,
  onNext,
  onPrev,
  selectedInk,
  visitorStamps,
  onAddVisitorStamp,
  onClearVisitorStamps,
  onOpenLightbox,
}: PassportBookProps) {
  const [selectedSkillId, setSelectedSkillId] = useState<string>(
    profile.skills[0]?.id ?? 'figma'
  );
  const [copiedEmail, setCopiedEmail] = useState(false);

  const [flipState, setFlipState] = useState<{
    from: number;
    to: number;
    dir: 'next' | 'prev';
    key: number;
  } | null>(null);
  const [coverSwinging, setCoverSwinging] = useState(false);
  const [dragTurn, setDragTurn] = useState<{
    dir: 'next' | 'prev';
    progress: number;
    startX: number;
  } | null>(null);
  const orbitDragRef = useRef<{ startX: number; startY: number; ox: number; oy: number } | null>(null);
  const scrapDragRef = useRef<{
    uid: string;
    startX: number;
    startY: number;
    origXPct: number;
    origYPct: number;
  } | null>(null);
  const bookSurfaceRef = useRef<HTMLDivElement>(null);

  const prevSpreadRef = useRef<number>(spread);
  const flipTimerRef = useRef<number | null>(null);
  const flipKeyRef = useRef<number>(0);

  const stageRef = useRef<HTMLDivElement>(null);
  const [availableWidth, setAvailableWidth] = useState<number>(SPREAD_WIDTH);

  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;

    const updateWidth = () => {
      setAvailableWidth(el.clientWidth || SPREAD_WIDTH);
    };
    updateWidth();

    if (typeof ResizeObserver !== 'undefined') {
      const observer = new ResizeObserver(updateWidth);
      observer.observe(el);
      return () => observer.disconnect();
    }
    window.addEventListener('resize', updateWidth);
    return () => window.removeEventListener('resize', updateWidth);
  }, []);

  useEffect(() => {
    const prev = prevSpreadRef.current;
    prevSpreadRef.current = spread;
    if (prev === spread) return;

    if (flipTimerRef.current !== null) {
      window.clearTimeout(flipTimerRef.current);
      flipTimerRef.current = null;
    }

    const reduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    if (reduced || spread === 0) {
      setFlipState(null);
      setCoverSwinging(false);
      return;
    }

    if (prev === 0 && spread > 0) {
      setFlipState(null);
      setCoverSwinging(true);
      flipTimerRef.current = window.setTimeout(() => {
        setCoverSwinging(false);
        flipTimerRef.current = null;
      }, 690);
      return;
    }

    setCoverSwinging(false);
    flipKeyRef.current += 1;
    setFlipState({
      from: prev,
      to: spread,
      dir: spread > prev ? 'next' : 'prev',
      key: flipKeyRef.current,
    });

    flipTimerRef.current = window.setTimeout(() => {
      setFlipState(null);
      flipTimerRef.current = null;
    }, 690);
  }, [spread]);

  useEffect(() => {
    return () => {
      if (flipTimerRef.current !== null) {
        window.clearTimeout(flipTimerRef.current);
      }
    };
  }, []);

  const mrz = useMemo(() => buildMrzLines(profile), [profile]);
  const selectedSkill =
    profile.skills.find((s) => s.id === selectedSkillId) || profile.skills[0];

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 1800);
    } catch {
      // silent fallback
    }
  };

  // Proportional scale so the book fills the viewport generously on both desktop & mobile
  const vhCap =
    typeof window !== 'undefined' && isMobile
      ? Math.max(0.56, (window.innerHeight - 220) / MOBILE_FRAME_H)
      : 1;
  const spreadScale = Math.min(1, Math.max(0.36, availableWidth / (SPREAD_WIDTH + (isMobile ? 0 : 90))));
  const mobileScale = Math.min(1, Math.max(0.56, (availableWidth - 16) / MOBILE_FRAME_W), vhCap);
  const coverScale = Math.min(
    isMobile ? 0.96 : 1,
    Math.max(0.62, (availableWidth - 68) / (COVER_WIDTH + 72)),
    typeof window !== 'undefined' && isMobile
      ? Math.max(0.58, (window.innerHeight - 235) / (COVER_HEIGHT + 64))
      : 1
  );

  // Dynamic orbit / wheel handlers
  const handleStagePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (bookMode === 'orbit') {
      if ((e.target as HTMLElement).closest('button, a')) return;
      orbitDragRef.current = {
        startX: e.clientX,
        startY: e.clientY,
        ox: orbit.x,
        oy: orbit.y,
      };
      e.currentTarget.setPointerCapture(e.pointerId);
      return;
    }

    if (bookMode === 'turn' && spread > 0 && !flipState && !coverSwinging) {
      const target = e.target as HTMLElement;
      if (target.closest('button, a, input, textarea, [data-interactive-puzzle="true"]')) return;
      const rect = e.currentTarget.getBoundingClientRect();
      const relX = (e.clientX - rect.left) / rect.width;
      if (relX > 0.52 && spread < TOTAL_SPREADS - 1) {
        setDragTurn({ dir: 'next', progress: 0, startX: e.clientX });
      } else if (relX < 0.48 && spread > 0) {
        setDragTurn({ dir: 'prev', progress: 0, startX: e.clientX });
      }
    }
  };

  const handleStagePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (orbitDragRef.current && onOrbitChange) {
      const dx = e.clientX - orbitDragRef.current.startX;
      const dy = e.clientY - orbitDragRef.current.startY;
      onOrbitChange({
        x: Math.max(-24, Math.min(24, orbitDragRef.current.ox - dy * 0.14)),
        y: Math.max(-32, Math.min(32, orbitDragRef.current.oy + dx * 0.18)),
      });
      return;
    }

    if (dragTurn) {
      const delta = Math.abs(e.clientX - dragTurn.startX);
      if (delta < 8 && dragTurn.progress === 0) return;
      const span = Math.max(220, (bookSurfaceRef.current?.clientWidth || 680) * 0.42);
      const raw =
        dragTurn.dir === 'next'
          ? (dragTurn.startX - e.clientX) / span
          : (e.clientX - dragTurn.startX) / span;
      setDragTurn({ ...dragTurn, progress: Math.max(0, Math.min(1, raw)) });
    }
  };

  const handleStagePointerUp = () => {
    orbitDragRef.current = null;
    if (dragTurn) {
      const { dir, progress } = dragTurn;
      setDragTurn(null);
      if (progress > 0.22) {
        if (dir === 'next') onNext();
        else onPrev();
      }
    }
  };

  const handleStageWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    if (bookMode !== 'orbit' || !onZoomChange) return;
    e.preventDefault();
    const next = Math.max(0.75, Math.min(1.55, zoom - e.deltaY * 0.0012));
    onZoomChange(Number(next.toFixed(2)));
  };

  const handleScrapPointerDown = (
    e: React.PointerEvent<HTMLDivElement>,
    item: PlacedScrap
  ) => {
    if (bookMode !== 'stick') return;
    e.stopPropagation();
    onSelectScrap?.(item.uid);
    scrapDragRef.current = {
      uid: item.uid,
      startX: e.clientX,
      startY: e.clientY,
      origXPct: item.xPct,
      origYPct: item.yPct,
    };
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handleScrapPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const drag = scrapDragRef.current;
    if (!drag || !bookSurfaceRef.current || !onMoveScrap) return;
    e.stopPropagation();
    const rect = bookSurfaceRef.current.getBoundingClientRect();
    const dxPct = ((e.clientX - drag.startX) / rect.width) * 100;
    const dyPct = ((e.clientY - drag.startY) / rect.height) * 100;
    onMoveScrap(
      drag.uid,
      Math.max(-18, Math.min(118, drag.origXPct + dxPct)),
      Math.max(-18, Math.min(118, drag.origYPct + dyPct))
    );
  };

  const handleScrapPointerUp = () => {
    scrapDragRef.current = null;
  };

  const bookTransform = `scale(${spreadScale * zoom}) rotateX(${orbit.x}deg) rotateY(${orbit.y}deg)`;
  const coverTransform = `scale(${coverScale * zoom}) rotateX(${orbit.x}deg) rotateY(${orbit.y}deg)`;

  // --- Closed Front Cover (Spread 0) with overflowing junk-journal ephemera ---
  if (spread === 0) {
    return (
      <div
        ref={stageRef}
        onPointerDown={handleStagePointerDown}
        onPointerMove={handleStagePointerMove}
        onPointerUp={handleStagePointerUp}
        onPointerCancel={handleStagePointerUp}
        onWheel={handleStageWheel}
        className={`w-full max-w-[1040px] mx-auto flex justify-center items-center ${
          bookMode === 'orbit' ? 'cursor-grab active:cursor-grabbing' : ''
        }`}
        style={{
          WebkitTextSizeAdjust: '100%',
          textSizeAdjust: '100%',
          perspective: '2200px',
        }}
      >
        <div
          className="relative flex items-center justify-center"
          style={{
            width: Math.round((COVER_WIDTH + 90) * coverScale),
            height: Math.round((COVER_HEIGHT + 64) * coverScale),
          }}
        >
          <div
            className="relative flex flex-col items-center justify-center animate-book-open origin-center transition-transform duration-150 ease-out"
            style={{
              width: COVER_WIDTH,
              height: COVER_HEIGHT,
              transform: coverTransform,
              transformStyle: 'preserve-3d',
            }}
          >
            {/* Fanned overflowing junk-journal tabs, gingham tape, airmail & tags peeking behind cover */}
            <ClosedCoverUnderStack onGoToSpread={onGoToSpread} />

            {/* Satin Ribbon Bookmark peeking beneath the cover (purple to match bow) */}
            <button
              type="button"
              onClick={() => onGoToSpread(4)}
              title="Jump straight to bookmarked projects"
              aria-label="Open bookmarked projects"
              className="absolute -bottom-11 left-[67%] -translate-x-1/2 z-[2] group cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#fff0d8]"
            >
              <svg
                viewBox="0 0 38 64"
                className="w-8 h-14 drop-shadow-md transition-transform duration-200 group-hover:translate-y-1"
                fill="none"
                aria-hidden="true"
              >
                <path d="M3 0H35V62L19 48L3 62V0Z" fill="#8d66bf" />
                <path d="M10 0V53" stroke="rgba(255,255,255,0.28)" strokeWidth="1" />
                <path d="M28 0V53" stroke="rgba(0,0,0,0.16)" strokeWidth="1" />
              </svg>
            </button>

            {/* Exact untouched Skate Byrne cover cutout */}
            <button
              type="button"
              onClick={() => onNext()}
              aria-label="Open Skate Byrne Passport 2026 Book"
              className="group relative z-10 w-[386px] h-[520px] flex items-center justify-center cursor-pointer transition-transform duration-200 hover:-translate-y-1.5 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#f47cc2]/60 rounded-[10px]"
            >
              <img
                src="/assets/aistudio/IMG_20261227_004715__1__9389b252.png"
                alt="Skate Byrne cream cover with purple ribbon bow, green plumbob charm, and pastel rhinestone gems"
                referrerPolicy="no-referrer"
                draggable={false}
                className="pointer-events-none select-none absolute max-w-none [filter:drop-shadow(0_22px_30px_rgba(39,39,43,0.34))_drop-shadow(0_6px_12px_rgba(39,39,43,0.2))]"
                style={{
                  width: '142.45%',
                  left: '-22.25%',
                  top: '-19.7%',
                }}
              />

              {/* Compact Open Book pill resting neatly along the bottom edge so the whole cover art stays unobstructed */}
              <span className="relative z-20 self-end -mb-3.5 inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[#fffaf4]/95 backdrop-blur-[2px] border border-[#e39ac4]/65 font-mono text-[10.5px] font-bold tracking-[0.12em] uppercase text-[#422d29] shadow-md transition-all duration-150 group-hover:bg-[#ffedf7] group-hover:border-[#e65bb2] group-hover:scale-105">
                <BookOpen className="w-3.5 h-3.5 text-[#d94ba1]" />
                Open Book
              </span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  // --- Mobile Single-Page Book Mode (< 768px): fills phone width & >2x taller with swipe & edge peeks ---
  if (isMobile) {
    const mobilePageNode =
      mobileSide === 'left' ? renderLeftPage(spread) : renderRightPage(spread);
    const isLastMobilePage = spread === TOTAL_SPREADS - 1 && mobileSide === 'right';
    const turnAnim = direction === 'next' ? 'animate-mobile-page-next' : 'animate-mobile-page-prev';
    const spreadScraps = placedScraps.filter((s) => s.spread === spread);

    return (
      <div
        ref={stageRef}
        className="w-full max-w-[948px] mx-auto flex justify-center items-center"
        style={{ WebkitTextSizeAdjust: '100%', textSizeAdjust: '100%' }}
      >
        <div
          className="relative flex items-start justify-center"
          style={{
            width: Math.round(MOBILE_FRAME_W * mobileScale),
            height: Math.round((MOBILE_FRAME_H + 18) * mobileScale),
          }}
        >
          <div
            ref={bookSurfaceRef}
            className="origin-top"
            style={{
              width: MOBILE_FRAME_W,
              height: MOBILE_FRAME_H,
              transform: `scale(${mobileScale})`,
              perspective: '1800px',
            }}
          >
            {/* Subtle overflowing tape & tag peek behind the mobile book frame */}
            <div className="pointer-events-none absolute -top-3 right-6 w-[86px] h-[18px] z-0" style={{ transform: 'rotate(2deg)' }}>
              <ScrapPieceGraphic scrapId="tape-lime-gingham" />
            </div>
            <div className="pointer-events-none absolute top-20 -right-3 w-[34px] h-[112px] bg-[#ffd2ec] border border-[#27272B]/15 shadow-sm z-0" style={{ transform: 'rotate(2deg)' }} />

            <div className="relative z-10 w-full h-full px-2.5 py-2.5 rounded-[14px] leather-cover book-shadow">
              <div className="relative flex w-full h-full rounded-[8px] shadow-[0_2px_8px_rgba(39,39,43,0.22)] bg-[var(--paper-bg)]">
                {/* Left paper edge stack when viewing even (left) pages */}
                {mobileSide === 'left' && (
                  <div className="w-[11px] shrink-0 h-full rounded-l-[8px] paper-stack-left" aria-hidden="true" />
                )}

                {/* Active Single Full Page */}
                <div
                  key={`mob-${spread}-${mobileSide}`}
                  className={`relative flex-1 h-full overflow-hidden rounded-[6px] ${
                    mobileSide === 'left' ? 'page-shadow-left' : 'page-shadow-right'
                  } ${turnAnim}`}
                >
                  {mobilePageNode}
                  <BuiltInSpreadDecor spread={spread} side={mobileSide} />

                  {/* Left edge tap zone → previous page */}
                  <button
                    type="button"
                    onClick={onPrev}
                    aria-label="Previous page"
                    className="absolute inset-y-0 left-0 w-7 z-30 opacity-0"
                  />
                  {/* Right edge tap zone → next page */}
                  {!isLastMobilePage && (
                    <button
                      type="button"
                      onClick={onNext}
                      aria-label="Next page"
                      className="absolute inset-y-0 right-0 w-7 z-30 opacity-0"
                    />
                  )}
                </div>

                {/* Right paper edge stack when viewing odd (right) pages */}
                {mobileSide === 'right' && (
                  <div className="w-[11px] shrink-0 h-full rounded-r-[8px] paper-stack-right" aria-hidden="true" />
                )}
              </div>
            </div>

            {/* User-placed scrapbook items on mobile */}
            {spreadScraps.map((item) => {
              const def = getScrapDef(item.scrapId);
              if (!def) return null;
              const isSelected = selectedScrapId === item.uid && bookMode === 'stick';
              return (
                <div
                  key={item.uid}
                  onPointerDown={(e) => handleScrapPointerDown(e, item)}
                  onPointerMove={handleScrapPointerMove}
                  onPointerUp={handleScrapPointerUp}
                  onPointerCancel={handleScrapPointerUp}
                  style={{
                    left: `${item.xPct}%`,
                    top: `${item.yPct}%`,
                    width: def.defaultW * 0.85,
                    height: def.defaultH * 0.85,
                    zIndex: 40 + item.zIndex,
                    transform: `translate(-50%, -50%) rotate(${item.rotation}deg) scale(${item.scale})`,
                  }}
                  className={`absolute ${
                    bookMode === 'stick' ? 'cursor-move pointer-events-auto touch-none' : 'pointer-events-none'
                  } ${isSelected ? 'ring-2 ring-dashed ring-[#6A30FE] rounded-[3px]' : ''}`}
                >
                  <ScrapPieceGraphic scrapId={item.scrapId} />
                </div>
              );
            })}
          </div>
        </div>
      </div>
    );
  }

  // --- Build Left & Right Facing Pages (and optional live 3D curved turning leaf) ---
  const activeFlip = flipState && flipState.to === spread ? flipState : null;
  const effectiveDrag = !activeFlip && dragTurn && dragTurn.progress > 0.01 ? dragTurn : null;

  const staticLeftNum = activeFlip
    ? activeFlip.dir === 'next'
      ? activeFlip.from
      : activeFlip.to
    : effectiveDrag?.dir === 'prev'
    ? Math.max(0, spread - 1)
    : spread;
  const staticRightNum = activeFlip
    ? activeFlip.dir === 'next'
      ? activeFlip.to
      : activeFlip.from
    : effectiveDrag?.dir === 'next'
    ? Math.min(TOTAL_SPREADS - 1, spread + 1)
    : spread;

  const leftPage = staticLeftNum > 0 ? renderLeftPage(staticLeftNum) : null;
  const rightPage = staticRightNum > 0 ? renderRightPage(staticRightNum) : null;

  // Dynamic proportional page-stack thickness (shifts weight as you read through the book!)
  const progressRatio = Math.max(0, Math.min(1, (spread - 1) / Math.max(1, TOTAL_SPREADS - 2)));
  const leftStackWidth = Math.round(7 + progressRatio * 12);
  const rightStackWidth = Math.round(19 - progressRatio * 12);

  const spreadScraps = placedScraps.filter((s) => s.spread === spread);

  // Curved multi-slice turning leaf builder (recursive nested hinges = true cylindrical paper curl!)
  const renderCurvedLeaf = (
    dir: 'next' | 'prev',
    frontNode: React.ReactNode,
    backNode: React.ReactNode,
    leafKey: string,
    dragProgress: number | null
  ) => {
    const pageHalfW = Math.round((SPREAD_WIDTH - 28 - leftStackWidth - rightStackWidth) / 2);
    const sliceW = pageHalfW / CURVE_SLICES;
    const baseAngle =
      dragProgress !== null
        ? dir === 'next'
          ? -180 * dragProgress
          : 180 * dragProgress
        : 0;
    const sliceBend =
      dragProgress !== null
        ? (dir === 'next' ? -1 : 1) * Math.sin(dragProgress * Math.PI) * 10.5
        : 0;

    const buildSlice = (idx: number): React.ReactNode => {
      if (idx >= CURVE_SLICES) return null;
      const offsetPx = dir === 'next' ? -idx * sliceW : -(CURVE_SLICES - 1 - idx) * sliceW;
      const isRoot = idx === 0;
      const isFirstFaceRight = dir === 'next';

      // Soft curved lighting along each slice to accentuate the cylindrical arch
      const shadePct = idx / CURVE_SLICES;

      const sliceStyle: React.CSSProperties = {
        width: `${sliceW + 0.8}px`,
        transformOrigin: dir === 'next' ? 'left center' : 'right center',
        transformStyle: 'preserve-3d',
        left: isRoot ? undefined : dir === 'next' ? `${sliceW - 0.5}px` : undefined,
        right: isRoot ? undefined : dir === 'prev' ? `${sliceW - 0.5}px` : undefined,
        transform:
          dragProgress !== null
            ? isRoot
              ? `rotateY(${baseAngle}deg)`
              : `rotateY(${sliceBend}deg)`
            : undefined,
      };

      const animClass =
        dragProgress !== null
          ? ''
          : isRoot
          ? dir === 'next'
            ? 'animate-turn-next'
            : 'animate-turn-prev'
          : dir === 'next'
          ? 'animate-curl-slice-next'
          : 'animate-curl-slice-prev';

      return (
        <div
          className={`absolute top-0 bottom-0 book-leaf-3d ${animClass}`}
          style={sliceStyle}
        >
          {/* Front face of slice (leaving page) */}
          <div
            className="book-leaf-face absolute inset-0 overflow-hidden bg-[var(--paper-bg)]"
            style={{
              boxShadow: isRoot
                ? undefined
                : dir === 'next'
                ? '1px 0 0 rgba(255,255,255,0.22)'
                : '-1px 0 0 rgba(255,255,255,0.22)',
            }}
          >
            <div
              className="absolute top-0 bottom-0"
              style={{
                width: `${pageHalfW}px`,
                left: `${offsetPx}px`,
              }}
            >
              {frontNode}
            </div>
            <div
              className={`absolute inset-0 pointer-events-none ${
                dragProgress !== null ? '' : 'animate-leaf-front-shade'
              }`}
              style={{
                background: isFirstFaceRight
                  ? `linear-gradient(90deg, rgba(39,39,43,${0.26 - shadePct * 0.14}), rgba(255,255,255,${shadePct * 0.18}))`
                  : `linear-gradient(270deg, rgba(39,39,43,${0.26 - shadePct * 0.14}), rgba(255,255,255,${shadePct * 0.18}))`,
                opacity: dragProgress !== null ? Math.sin(dragProgress * Math.PI) * 0.65 : undefined,
              }}
            />
          </div>

          {/* Back face of slice (arriving page) */}
          <div
            className="book-leaf-face absolute inset-0 overflow-hidden bg-[var(--paper-bg)]"
            style={{ transform: 'rotateY(180deg)' }}
          >
            <div
              className="absolute top-0 bottom-0"
              style={{
                width: `${pageHalfW}px`,
                left: `${-(pageHalfW - sliceW) - offsetPx}px`,
              }}
            >
              {backNode}
            </div>
            <div
              className={`absolute inset-0 pointer-events-none ${
                dragProgress !== null ? '' : 'animate-leaf-back-shade'
              }`}
              style={{
                background: isFirstFaceRight
                  ? `linear-gradient(270deg, rgba(39,39,43,${0.24 - shadePct * 0.12}), rgba(255,255,255,${shadePct * 0.14}))`
                  : `linear-gradient(90deg, rgba(39,39,43,${0.24 - shadePct * 0.12}), rgba(255,255,255,${shadePct * 0.14}))`,
                opacity: dragProgress !== null ? Math.sin(dragProgress * Math.PI) * 0.55 : undefined,
              }}
            />
          </div>

          {buildSlice(idx + 1)}
        </div>
      );
    };

    return (
      <div
        key={leafKey}
        className={`pointer-events-none absolute top-0 bottom-0 z-40 book-leaf-3d ${
          dir === 'next' ? 'left-1/2' : 'right-1/2'
        }`}
        style={{
          width: `${sliceW}px`,
          transformOrigin: dir === 'next' ? 'left center' : 'right center',
        }}
        aria-hidden="true"
      >
        {buildSlice(0)}
      </div>
    );
  };

  return (
    <div
      ref={stageRef}
      onPointerDown={handleStagePointerDown}
      onPointerMove={handleStagePointerMove}
      onPointerUp={handleStagePointerUp}
      onPointerCancel={handleStagePointerUp}
      onWheel={handleStageWheel}
      onClick={() => {
        if (bookMode === 'stick' && selectedScrapId) onSelectScrap?.(null);
      }}
      className={`w-full max-w-[1060px] mx-auto flex justify-center items-center ${
        bookMode === 'orbit' ? 'cursor-grab active:cursor-grabbing' : ''
      }`}
      style={{
        WebkitTextSizeAdjust: '100%',
        textSizeAdjust: '100%',
        perspective: '2400px',
      }}
    >
      {/* Scaling wrapper matching the exact rendered pixel height so layout never clips or leaves gaps */}
      <div
        className="relative flex items-start justify-center"
        style={{
          width: Math.round((SPREAD_WIDTH + 90) * spreadScale),
          height: Math.round((SPREAD_HEIGHT + 46) * spreadScale),
        }}
      >
        <div
          className="origin-top transition-transform duration-150 ease-out"
          style={{
            width: SPREAD_WIDTH,
            height: SPREAD_HEIGHT,
            transform: bookTransform,
            transformStyle: 'preserve-3d',
          }}
        >
          <div ref={bookSurfaceRef} className="relative w-full h-full">
            {/* Overstuffed Junk-Journal Tabs, Gingham Tapes, Envelopes & Ticket Stubs Peeking Out */}
            <SpreadEdgeOverflow spread={spread} onGoToSpread={onGoToSpread} />

            {/* Subtle Ribbon Bookmark hanging from bottom edge of the open book */}
            <button
              type="button"
              onClick={() => onGoToSpread(spread === 4 ? 9 : 4)}
              title={spread === 4 ? 'Jump to Boarding Pass contact' : 'Jump to Projects'}
              aria-label={spread === 4 ? 'Jump to contact page' : 'Jump to projects'}
              className="absolute -bottom-8 left-[63%] z-[2] cursor-pointer transition-transform duration-200 hover:translate-y-1 focus-visible:outline-none"
            >
              <svg viewBox="0 0 28 38" className="w-6 h-9 drop-shadow-sm" fill="none" aria-hidden="true">
                <path d="M2 0H26V36L14 27L2 36V0Z" fill="var(--ribbon-color)" />
              </svg>
            </button>

            {/* Single Open Book Container: Anchored Faux-Leather Cover Backing */}
            <div className="relative z-10 w-full h-full px-3.5 py-3 rounded-[16px] leather-cover book-shadow">
              {/* Top & Bottom subtle spine cover notches */}
              <div
                className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-12 h-3 rounded-b-sm opacity-45"
                style={{ backgroundColor: 'var(--cover-spine)' }}
                aria-hidden="true"
              />
              <div
                className="pointer-events-none absolute bottom-0 left-1/2 -translate-x-1/2 w-12 h-3 rounded-t-sm opacity-45"
                style={{ backgroundColor: 'var(--cover-spine)' }}
                aria-hidden="true"
              />

              {/* Layered Left & Right Paper Stacks shifting thickness as you read */}
              <div className="relative flex w-full h-full rounded-[9px] shadow-[0_2px_10px_rgba(39,39,43,0.24)]">
                {/* Left Layered Paper Edge Stack */}
                <div
                  className="shrink-0 h-full rounded-l-[9px] paper-stack-left transition-[width] duration-300"
                  style={{ width: `${leftStackWidth}px` }}
                  aria-hidden="true"
                />

                {/* Two Facing Pages Side-by-Side (3D perspective stage for real curved leaf turn) */}
                <div
                  className="relative grid grid-cols-2 flex-1 h-full bg-[var(--paper-bg)]"
                  style={{ perspective: '2400px', transformStyle: 'preserve-3d' }}
                >
                  {/* Left Page (even page number bottom-left) */}
                  <div className="relative h-full overflow-hidden border-r border-[#595366]/24 page-shadow-left">
                    {leftPage}
                    {staticLeftNum > 0 && <BuiltInSpreadDecor spread={staticLeftNum} side="left" />}
                    {activeFlip?.dir === 'next' && (
                      <div
                        key={`shadow-l-${activeFlip.key}`}
                        className="pointer-events-none absolute inset-0 bg-gradient-to-l from-[#27272B]/32 via-[#27272B]/10 to-transparent animate-leaf-shadow z-20"
                        aria-hidden="true"
                      />
                    )}
                    {coverSwinging && (
                      <div
                        className="pointer-events-none absolute inset-0 bg-gradient-to-l from-[#27272B]/40 via-[#27272B]/12 to-transparent animate-cover-shadow z-20"
                        aria-hidden="true"
                      />
                    )}
                    {bookMode === 'turn' && (
                      <button
                        type="button"
                        onClick={onPrev}
                        aria-label="Previous spread"
                        className="absolute inset-y-0 left-0 w-9 z-30 cursor-w-resize opacity-0 hover:opacity-100 transition-opacity bg-gradient-to-r from-[#27272B]/12 to-transparent"
                      />
                    )}
                  </div>

                  {/* Center Spine Crease Shadow & Binding Thread */}
                  <div
                    className="pointer-events-none absolute inset-y-0 left-1/2 -translate-x-1/2 w-14 spine-crease z-20"
                    aria-hidden="true"
                  />
                  <div
                    className="pointer-events-none absolute top-10 bottom-10 left-1/2 -translate-x-1/2 w-px border-l border-dashed border-[#27272B]/22 z-20"
                    aria-hidden="true"
                  />

                  {/* Right Page (odd page number bottom-right) */}
                  <div className="relative h-full overflow-hidden page-shadow-right">
                    {rightPage}
                    {staticRightNum > 0 && <BuiltInSpreadDecor spread={staticRightNum} side="right" />}
                    {activeFlip?.dir === 'prev' && (
                      <div
                        key={`shadow-r-${activeFlip.key}`}
                        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#27272B]/32 via-[#27272B]/10 to-transparent animate-leaf-shadow z-20"
                        aria-hidden="true"
                      />
                    )}
                    {bookMode === 'turn' && spread < TOTAL_SPREADS - 1 && (
                      <button
                        type="button"
                        onClick={onNext}
                        aria-label="Next spread"
                        className="absolute inset-y-0 right-0 w-9 z-30 cursor-e-resize opacity-0 hover:opacity-100 transition-opacity bg-gradient-to-l from-[#27272B]/12 to-transparent"
                      />
                    )}
                  </div>

                  {/* Live 3D Hinged Front Cover Swing (0 -> 1, just like the video!) */}
                  {coverSwinging && (
                    <div
                      className="pointer-events-none absolute top-0 bottom-0 left-1/2 w-1/2 z-50 book-leaf-3d animate-cover-swing"
                      style={{ transformOrigin: 'left center' }}
                      aria-hidden="true"
                    >
                      {/* Front side of swinging cover: Skate Byrne cover cutout */}
                      <div className="book-leaf-face absolute inset-0 overflow-hidden bg-[#faf9fc] rounded-r-[10px] shadow-[8px_0_30px_rgba(39,39,43,0.34)] flex items-center justify-center">
                        <img
                          src="/assets/aistudio/IMG_20261227_004715__1__9389b252.png"
                          alt=""
                          referrerPolicy="no-referrer"
                          className="w-[104%] h-[104%] object-cover"
                        />
                      </div>
                      {/* Inside front cover lining */}
                      <div
                        className="book-leaf-face absolute inset-0 overflow-hidden rounded-l-[10px] leather-cover border-r border-[#27272B]/20 flex items-center justify-center"
                        style={{ transform: 'rotateY(180deg)' }}
                      >
                        <div className="w-[88%] h-[90%] border border-dashed border-white/40 rounded-[6px] flex items-center justify-center">
                          <span className="font-hand text-[26px] text-white/85">
                            Passport 2026
                          </span>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Animated Curved Multi-Slice Leaf Turn (click / arrow keys) */}
                  {activeFlip &&
                    activeFlip.dir === 'next' &&
                    renderCurvedLeaf(
                      'next',
                      <>
                        {renderRightPage(activeFlip.from)}
                        <BuiltInSpreadDecor spread={activeFlip.from} side="right" />
                      </>,
                      <>
                        {renderLeftPage(activeFlip.to)}
                        <BuiltInSpreadDecor spread={activeFlip.to} side="left" />
                      </>,
                      `leaf-next-${activeFlip.key}`,
                      null
                    )}

                  {activeFlip &&
                    activeFlip.dir === 'prev' &&
                    renderCurvedLeaf(
                      'prev',
                      <>
                        {renderLeftPage(activeFlip.from)}
                        <BuiltInSpreadDecor spread={activeFlip.from} side="left" />
                      </>,
                      <>
                        {renderRightPage(activeFlip.to)}
                        <BuiltInSpreadDecor spread={activeFlip.to} side="right" />
                      </>,
                      `leaf-prev-${activeFlip.key}`,
                      null
                    )}

                  {/* Live Interactive Drag-to-Curl Leaf */}
                  {effectiveDrag &&
                    effectiveDrag.dir === 'next' &&
                    spread < TOTAL_SPREADS - 1 &&
                    renderCurvedLeaf(
                      'next',
                      <>
                        {renderRightPage(spread)}
                        <BuiltInSpreadDecor spread={spread} side="right" />
                      </>,
                      <>
                        {renderLeftPage(spread + 1)}
                        <BuiltInSpreadDecor spread={spread + 1} side="left" />
                      </>,
                      'drag-next',
                      effectiveDrag.progress
                    )}

                  {effectiveDrag &&
                    effectiveDrag.dir === 'prev' &&
                    spread > 1 &&
                    renderCurvedLeaf(
                      'prev',
                      <>
                        {renderLeftPage(spread)}
                        <BuiltInSpreadDecor spread={spread} side="left" />
                      </>,
                      <>
                        {renderRightPage(spread - 1)}
                        <BuiltInSpreadDecor spread={spread - 1} side="right" />
                      </>,
                      'drag-prev',
                      effectiveDrag.progress
                    )}
                </div>

                {/* Right Layered Paper Edge Stack */}
                <div
                  className="shrink-0 h-full rounded-r-[9px] paper-stack-right transition-[width] duration-300"
                  style={{ width: `${rightStackWidth}px` }}
                  aria-hidden="true"
                />
              </div>
            </div>

            {/* Interactive User-Placed Junk-Journal Scraps (CAN hang right over edges of the book!) */}
            {spreadScraps.map((item) => {
              const def = getScrapDef(item.scrapId);
              if (!def) return null;
              const isSelected = selectedScrapId === item.uid && bookMode === 'stick';
              return (
                <div
                  key={item.uid}
                  onPointerDown={(e) => handleScrapPointerDown(e, item)}
                  onPointerMove={handleScrapPointerMove}
                  onPointerUp={handleScrapPointerUp}
                  onPointerCancel={handleScrapPointerUp}
                  onClick={(e) => {
                    if (bookMode === 'stick') {
                      e.stopPropagation();
                      onSelectScrap?.(item.uid);
                    }
                  }}
                  style={{
                    left: `${item.xPct}%`,
                    top: `${item.yPct}%`,
                    width: `${def.defaultW}px`,
                    height: `${def.defaultH}px`,
                    zIndex: 50 + item.zIndex,
                    transform: `translate(-50%, -50%) rotate(${item.rotation}deg) scale(${item.scale})`,
                  }}
                  className={`absolute transition-shadow ${
                    bookMode === 'stick'
                      ? 'cursor-grab active:cursor-grabbing pointer-events-auto touch-none'
                      : 'pointer-events-none'
                  } ${
                    isSelected
                      ? 'ring-2 ring-dashed ring-[#6A30FE] ring-offset-2 ring-offset-transparent rounded-[3px] shadow-lg'
                      : ''
                  }`}
                >
                  <ScrapPieceGraphic scrapId={item.scrapId} />
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );

  // =========================================================================
  // SPREAD RENDERERS
  // Left Page = Even page numbers (bottom-left)
  // Right Page = Odd page numbers (bottom-right)
  // =========================================================================

  function renderLeftPage(s: number) {
    // Spread 1: Inside Cover Diary Note — p. 02
    if (s === 1) {
      return (
        <div className="paper-lined h-full px-8 py-7 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between text-[var(--ink-secondary)] mb-5">
              <span className="font-mono text-[10px] tracking-[0.16em] uppercase">
                Inside Cover · 2026
              </span>
              <TinyHeartDoodle className="w-4 h-4 text-[var(--ink-accent)]" />
            </div>

            <h2 className="font-hand text-[34px] text-[var(--ink-primary)] leading-none mb-4">
              Dear Visitor,
            </h2>

            <p className="font-hand text-[22px] leading-[1.32] text-[var(--ink-primary)] max-w-[34ch]">
              {profile.diaryIntro}
            </p>

            <div className="mt-6 flex items-center gap-2 text-[var(--ink-accent)]">
              <span className="font-hand text-[22px]">— {profile.signature}</span>
            </div>
          </div>

          <div className="pt-3.5 border-t border-[var(--border-subtle)] flex items-end justify-between gap-4">
            <span className="font-mono text-[10px] text-[var(--ink-secondary)] tabular-nums shrink-0">
              p. 02
            </span>
            <div className="text-right text-[11px] font-mono text-[var(--ink-secondary)] leading-relaxed min-w-0">
              <p className="uppercase tracking-[0.1em] opacity-75 text-[9px]">
                If lost, please return to
              </p>
              <p className="text-[var(--ink-primary)] font-bold truncate">
                {profile.email}
              </p>
            </div>
          </div>
        </div>
      );
    }

    // Spread 2: ID / Bio Polaroid Page — p. 04
    if (s === 2) {
      return (
        <div className="paper-security h-full px-8 py-7 flex flex-col justify-between">
          <div className="flex items-center justify-between text-[var(--ink-secondary)]">
            <span className="font-mono text-[10px] tracking-[0.16em] uppercase">
              Holder Portrait
            </span>
            <span className="font-mono text-[10px] tracking-[0.1em]">
              {profile.passportNo}
            </span>
          </div>

          <div className="my-auto flex flex-col items-center">
            <button
              type="button"
              onClick={() =>
                onOpenLightbox({
                  url: profile.portraitUrl,
                  title: profile.displayName,
                  caption: profile.portraitCaption,
                })
              }
              className="group relative bg-white p-2.5 pb-10 shadow-md border border-[#27272B]/14 transition-transform duration-200 hover:rotate-0 hover:scale-[1.02] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ink-accent)]"
              style={{ transform: 'rotate(-2.4deg)' }}
            >
              <span
                className="washi-tape absolute -top-2.5 left-1/2 -translate-x-1/2 w-20 h-5 z-10"
                style={{ transform: 'rotate(3deg)' }}
                aria-hidden="true"
              />
              <div className="w-[224px] h-[268px] overflow-hidden bg-[#DFDCDF] relative">
                <img
                  src={profile.portraitUrl}
                  alt={profile.displayName}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-top"
                />
                <span className="absolute right-2 bottom-2 w-7 h-7 rounded-full bg-white/85 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity shadow-sm">
                  <Maximize2 className="w-3.5 h-3.5 text-[#27272B]" />
                </span>
              </div>
              <p className="font-hand text-[20px] text-[var(--ink-primary)] text-center mt-2 leading-none">
                {profile.portraitCaption}
              </p>
            </button>
          </div>

          <div className="flex items-center justify-between text-[var(--ink-secondary)]">
            <span className="font-mono text-[10px] tabular-nums">p. 04</span>
            <span className="font-mono text-[9.5px] tracking-[0.12em] uppercase">
              Verified Creative · 2026
            </span>
          </div>
        </div>
      );
    }

    // Spread 3: Visas / Skill Stamps (Left Page) — p. 06
    if (s === 3) {
      const leftSkills = profile.skills.slice(0, 5);
      return (
        <div className="paper-grid h-full px-7 py-7 flex flex-col justify-between">
          <div>
            <div className="flex items-baseline justify-between mb-1">
              <h2 className="font-display text-[22px] font-semibold text-[var(--ink-primary)]">
                Visas &amp; Craft
              </h2>
              <span className="font-mono text-[10px] tracking-[0.12em] uppercase text-[var(--ink-secondary)]">
                Skills I
              </span>
            </div>
            <p className="font-hand text-[19px] text-[var(--ink-secondary)] mb-4">
              Tap any ink stamp to read the diary note
            </p>

            <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-4 pt-2">
              {leftSkills.map((stamp) => (
                <SkillStampBadge
                  key={stamp.id}
                  stamp={stamp}
                  isSelected={selectedSkill?.id === stamp.id}
                  onClick={() => {
                    setSelectedSkillId(stamp.id);
                    cozyAudio.playStampThump();
                  }}
                />
              ))}
            </div>
          </div>

          {/* Active stamp note strip */}
          <div className="mt-3 pt-3 border-t border-[var(--border-subtle)] flex items-end justify-between gap-3">
            <span className="font-mono text-[10px] text-[var(--ink-secondary)] tabular-nums shrink-0">
              p. 06
            </span>
            {selectedSkill && (
              <div className="min-w-0 text-right">
                <p className="font-mono text-[10px] uppercase tracking-[0.1em] text-[var(--ink-accent)] font-bold">
                  {selectedSkill.label} · {selectedSkill.category}
                </p>
                <p className="font-mono text-[11.5px] text-[var(--ink-primary)] leading-snug mt-0.5">
                  {selectedSkill.note}
                </p>
              </div>
            )}
          </div>
        </div>
      );
    }

    // Spreads 4–7: Project Destination Left Page (Diary Entry) — p. 08, 10, 12, 14
    if (s >= 4 && s <= 7) {
      const proj = profile.projects[s - 4];
      return renderProjectDiaryPage(proj, s - 4);
    }

    // Spread 8: Zine Spread Left Page — DEFINE ME Crossword — p. 16
    if (s === 8) {
      return <ZineCrosswordPage />;
    }

    // Spread 9: Testimonials / Customs Notes — p. 18
    return (
      <div className="paper-plain h-full px-7 py-7 flex flex-col justify-between">
        <div>
          <div className="flex items-baseline justify-between mb-1">
            <h2 className="font-display text-[23px] font-semibold text-[var(--ink-primary)]">
              Customs Notes
            </h2>
            <span className="font-mono text-[10px] tracking-[0.12em] uppercase text-[var(--ink-secondary)]">
              Kind Words
            </span>
          </div>
          <p className="font-hand text-[19px] text-[var(--ink-secondary)] mb-4">
            Little scraps tucked in from collaborators
          </p>

          <div className="space-y-3.5">
            {profile.testimonials.map((item) => (
              <div
                key={item.id}
                className="relative px-4 py-3 rounded-[3px] shadow-sm border border-[#27272B]/14"
                style={{
                  backgroundColor: item.tint,
                  transform: `rotate(${item.rotation}deg)`,
                }}
              >
                <span
                  className="washi-tape absolute -top-2 right-5 w-11 h-3.5"
                  aria-hidden="true"
                />
                <p className="font-mono text-[11.2px] leading-[1.45] text-[var(--ink-primary)]">
                  &ldquo;{item.quote}&rdquo;
                </p>
                <p className="mt-1.5 font-mono text-[10px] text-[var(--ink-secondary)]">
                  <strong className="text-[var(--ink-primary)]">{item.author}</strong> · {item.role}, {item.company}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="flex items-center justify-between pt-2.5 text-[var(--ink-secondary)]">
          <span className="font-mono text-[10px] tabular-nums">p. 18</span>
          <span className="font-mono text-[9.5px] uppercase tracking-[0.1em]">
            Cleared for collaboration
          </span>
        </div>
      </div>
    );
  }

  function renderRightPage(s: number) {
    // Spread 1: Itinerary Table of Contents — p. 03
    if (s === 1) {
      const entries = [
        { label: 'ID & Bio Page', sub: 'Portrait, credentials & MRZ', page: '04–05', target: 2 },
        { label: 'Visas & Craft', sub: 'Interactive tool stamps', page: '06–07', target: 3 },
        ...profile.projects.map((p, idx) => ({
          label: `${p.title}`,
          sub: `${p.code} · ${p.season}`,
          page: `${String(idx * 2 + 8).padStart(2, '0')}–${String(idx * 2 + 9).padStart(2, '0')}`,
          target: idx + 4,
        })),
        { label: 'Zine Spread', sub: 'Define Me crossword & trace maze', page: '16–17', target: 8 },
        { label: 'Customs & Boarding Pass', sub: 'Testimonials, links & resume', page: '18–19', target: 9 },
      ];

      return (
        <div className="paper-security h-full px-8 py-7 flex flex-col justify-between">
          <div>
            <div className="flex items-baseline justify-between mb-4">
              <h2 className="font-display text-[24px] font-semibold text-[var(--ink-primary)]">
                Itinerary
              </h2>
              <span className="font-mono text-[10px] tracking-[0.14em] uppercase text-[var(--ink-secondary)]">
                Contents
              </span>
            </div>

            <div className="divide-y divide-[var(--border-subtle)] border-y border-[var(--border-subtle)]">
              {entries.map((entry) => (
                <button
                  key={entry.label}
                  type="button"
                  onClick={() => onGoToSpread(entry.target)}
                  className="w-full py-2.5 flex items-baseline justify-between gap-3 text-left group cursor-pointer hover:bg-[var(--highlight-bg)]/45 px-1.5 -mx-1.5 rounded transition-colors"
                >
                  <div className="min-w-0">
                    <span className="block font-display text-[15px] font-medium text-[var(--ink-primary)] group-hover:text-[var(--ink-accent)] truncate">
                      {entry.label}
                    </span>
                    <span className="block font-mono text-[10px] text-[var(--ink-secondary)] truncate">
                      {entry.sub}
                    </span>
                  </div>
                  <span className="font-mono text-[11px] tabular-nums text-[var(--ink-secondary)] shrink-0">
                    {entry.page}
                  </span>
                </button>
              ))}
            </div>
          </div>

          <div className="flex items-center justify-between text-[var(--ink-secondary)] pt-2">
            <span className="font-hand text-[19px]">Tap any destination to jump ahead</span>
            <span className="font-mono text-[10px] tabular-nums">p. 03</span>
          </div>
        </div>
      );
    }

    // Spread 2: Official Passport Fields + MRZ — p. 05
    if (s === 2) {
      return (
        <div className="paper-security h-full px-8 py-7 flex flex-col justify-between">
          <div className="space-y-4">
            <div className="flex items-center justify-between border-b border-[var(--border-subtle)] pb-2.5">
              <div>
                <p className="font-mono text-[9.5px] tracking-[0.2em] uppercase text-[var(--ink-accent)] font-bold">
                  Creative Republic · 2026
                </p>
                <h2 className="font-display text-[21px] font-semibold text-[var(--ink-primary)] leading-tight">
                  Portfolio Passport
                </h2>
              </div>
              <span className="font-mono text-[10px] text-[var(--ink-secondary)] uppercase">
                Type P
              </span>
            </div>

            <div className="grid grid-cols-2 gap-x-4 gap-y-3 font-mono">
              <PassportField label="Surname" value={profile.surname} />
              <PassportField label="Given Names" value={profile.givenNames} />
              <PassportField label="Discipline" value={profile.role} span2 />
              <PassportField label="Home Desk" value={profile.location} />
              <PassportField label="Studio" value={profile.studioName} />
              <PassportField label="Date of Issue" value={profile.issueDate} />
              <PassportField label="Date of Expiry" value={profile.expiryDate} accent />
            </div>

            <div className="pt-2">
              <span className="block font-mono text-[9px] tracking-[0.14em] uppercase text-[var(--ink-secondary)]">
                Holder Signature
              </span>
              <p className="font-hand text-[34px] text-[var(--ink-accent)] leading-none mt-0.5">
                {profile.signature}
              </p>
            </div>
          </div>

          {/* Machine Readable Zone */}
          <div className="pt-3 border-t border-[var(--border-subtle)]">
            <div className="bg-[var(--paper-bg)]/85 border border-[var(--border-subtle)] rounded px-3 py-2 font-mono text-[10.5px] tracking-[0.11em] text-[var(--ink-primary)] overflow-hidden leading-relaxed select-all">
              <div>{mrz[0]}</div>
              <div>{mrz[1]}</div>
            </div>
            <div className="mt-1.5 flex justify-end">
              <span className="font-mono text-[10px] text-[var(--ink-secondary)] tabular-nums">
                p. 05
              </span>
            </div>
          </div>
        </div>
      );
    }

    // Spread 3: Visas & Interactive Stamp Guest Page — p. 07
    if (s === 3) {
      const rightSkills = profile.skills.slice(5, 10);
      const handleCanvasClick = (e: React.MouseEvent<HTMLDivElement>) => {
        if ((e.target as HTMLElement).closest('button')) return;
        const rect = e.currentTarget.getBoundingClientRect();
        const xPct = Math.min(82, Math.max(16, ((e.clientX - rect.left) / rect.width) * 100));
        const yPct = Math.min(76, Math.max(22, ((e.clientY - rect.top) / rect.height) * 100));
        onAddVisitorStamp(xPct, yPct);
        cozyAudio.playStampThump();
      };

      return (
        <div
          className="paper-grid relative h-full px-7 py-7 flex flex-col justify-between cursor-crosshair"
          onClick={handleCanvasClick}
        >
          <div className="relative z-10">
            <div className="flex items-baseline justify-between mb-1">
              <h2 className="font-display text-[22px] font-semibold text-[var(--ink-primary)]">
                Entry Stamps
              </h2>
              <span className="font-mono text-[10px] tracking-[0.12em] uppercase text-[var(--ink-secondary)]">
                Skills II
              </span>
            </div>
            <p className="font-hand text-[19px] text-[var(--ink-secondary)] mb-3">
              Click anywhere empty to leave a visitor stamp
            </p>

            <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-3 pt-1">
              {rightSkills.map((stamp) => (
                <SkillStampBadge
                  key={stamp.id}
                  stamp={stamp}
                  isSelected={selectedSkill?.id === stamp.id}
                  onClick={() => {
                    setSelectedSkillId(stamp.id);
                    cozyAudio.playStampThump();
                  }}
                />
              ))}
            </div>
          </div>

          {/* Visitor Ink Stamps overlay */}
          {visitorStamps.map((mark) => (
            <div
              key={mark.id}
              className="pointer-events-none absolute z-20 animate-stamp-pop"
              style={{
                left: `${mark.xPct}%`,
                top: `${mark.yPct}%`,
                ['--stamp-rot' as string]: `${mark.rotation}deg`,
                transform: `translate(-50%, -50%) rotate(${mark.rotation}deg)`,
              }}
            >
              <VisitorInkMark color={mark.color} date={mark.date} label={mark.label} />
            </div>
          ))}

          <div className="relative z-30 pt-3 border-t border-[var(--border-subtle)] flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  const rx = 20 + Math.random() * 58;
                  const ry = 54 + Math.random() * 20;
                  onAddVisitorStamp(rx, ry);
                  cozyAudio.playStampThump();
                }}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-[var(--border-subtle)] bg-[var(--paper-bg)] hover:bg-[var(--surface-tint)] font-mono text-[10.5px] text-[var(--ink-primary)] cursor-pointer transition-colors"
              >
                <Stamp className="w-3.5 h-3.5 text-[var(--ink-accent)]" />
                Stamp Page
              </button>
              {visitorStamps.length > 0 && (
                <button
                  type="button"
                  onClick={onClearVisitorStamps}
                  className="inline-flex items-center gap-1 px-2 py-1.5 font-mono text-[10px] text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] cursor-pointer"
                  aria-label="Clear visitor stamps"
                >
                  <Trash2 className="w-3 h-3" />
                  Clear ({visitorStamps.length})
                </button>
              )}
            </div>
            <span className="font-mono text-[10px] text-[var(--ink-secondary)] tabular-nums">
              p. 07
            </span>
          </div>
        </div>
      );
    }

    // Spreads 4–7: Project Destination Right Page (Scrapbook) — p. 09, 11, 13, 15
    if (s >= 4 && s <= 7) {
      const proj = profile.projects[s - 4];
      return renderProjectScrapbookPage(proj, s - 4);
    }

    // Spread 8: Zine Spread Right Page — Cyber-Tailor Connect-the-Dots — p. 17
    if (s === 8) {
      return <ZineMazePage />;
    }

    // Spread 9: Back Page Perforated Boarding Pass Contact — p. 19
    return (
      <div className="paper-alt h-full px-7 py-7 flex flex-col justify-between">
        <div>
          <div className="flex items-baseline justify-between mb-3">
            <h2 className="font-display text-[23px] font-semibold text-[var(--ink-primary)]">
              Boarding Pass
            </h2>
            <span className="font-mono text-[10px] tracking-[0.12em] uppercase text-[var(--ink-secondary)]">
              Say Hello
            </span>
          </div>

          <div className="bg-[var(--paper-bg)] rounded-lg border border-[var(--border-subtle)] shadow-sm overflow-hidden">
            {/* Ticket Top Strip */}
            <div
              className="px-4 py-2.5 flex items-center justify-between text-[#FAF9FC]"
              style={{ backgroundColor: 'var(--ink-accent)' }}
            >
              <span className="font-mono text-[10px] tracking-[0.18em] uppercase font-bold">
                Return Ticket · 2026
              </span>
              <span className="font-mono text-[10px] tracking-[0.12em]">
                GATE 04
              </span>
            </div>

            {/* Ticket Main Content */}
            <div className="p-4 space-y-3">
              <div className="grid grid-cols-3 gap-2 font-mono pb-2.5 border-b border-dashed border-[var(--border-subtle)]">
                <div>
                  <span className="block text-[8.5px] uppercase tracking-[0.1em] text-[var(--ink-secondary)]">From</span>
                  <span className="text-[13px] font-bold text-[var(--ink-primary)]">HERE</span>
                </div>
                <div>
                  <span className="block text-[8.5px] uppercase tracking-[0.1em] text-[var(--ink-secondary)]">To</span>
                  <span className="text-[13px] font-bold text-[var(--ink-primary)]">STUDIO</span>
                </div>
                <div>
                  <span className="block text-[8.5px] uppercase tracking-[0.1em] text-[var(--ink-secondary)]">Seat</span>
                  <span className="text-[13px] font-bold text-[var(--ink-primary)]">2026A</span>
                </div>
              </div>

              <div className="space-y-1.5 font-mono text-[11px]">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[var(--ink-primary)] font-bold truncate">
                    {profile.email}
                  </span>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded border border-[var(--border-subtle)] bg-white/80 hover:bg-white text-[10px] text-[var(--ink-primary)] cursor-pointer shrink-0 transition-colors"
                  >
                    {copiedEmail ? <Check className="w-3 h-3 text-[#6A30FE]" /> : <Copy className="w-3 h-3" />}
                    {copiedEmail ? 'Copied' : 'Copy'}
                  </button>
                </div>

                <div className="pt-1.5 flex flex-wrap gap-x-3 gap-y-1 text-[10.5px] text-[var(--ink-secondary)]">
                  <a
                    href={`https://${profile.linkedin.replace(/^https?:\/\//, '')}`}
                    target="_blank"
                    rel="noreferrer"
                    className="underline underline-offset-2 hover:text-[var(--ink-accent)]"
                  >
                    LinkedIn
                  </a>
                  <span aria-hidden="true">·</span>
                  <a
                    href={`https://${profile.github.replace(/^https?:\/\//, '')}`}
                    target="_blank"
                    rel="noreferrer"
                    className="underline underline-offset-2 hover:text-[var(--ink-accent)]"
                  >
                    GitHub
                  </a>
                  <span aria-hidden="true">·</span>
                  <a
                    href={`https://${profile.dribbble.replace(/^https?:\/\//, '')}`}
                    target="_blank"
                    rel="noreferrer"
                    className="underline underline-offset-2 hover:text-[var(--ink-accent)]"
                  >
                    Dribbble
                  </a>
                </div>
              </div>

              <button
                type="button"
                onClick={() => downloadResumeSummary(profile)}
                className="w-full mt-1 inline-flex items-center justify-center gap-2 px-4 py-2 rounded-md bg-[var(--ink-primary)] text-[#FAF9FC] font-mono text-[11px] hover:opacity-92 transition-opacity cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" />
                Download Resume Summary
              </button>

              <div className="pt-2 border-t border-dashed border-[var(--border-subtle)]">
                <BoardingBarcode code={`${profile.passportNo}-${profile.surname}`} />
              </div>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between pt-2 text-[var(--ink-secondary)]">
          <button
            type="button"
            onClick={() => onGoToSpread(0)}
            className="font-mono text-[10px] underline underline-offset-2 hover:text-[var(--ink-primary)] cursor-pointer"
          >
            Close to Front Cover
          </button>
          <span className="font-mono text-[10px] tabular-nums">p. 19</span>
        </div>
      </div>
    );
  }

  function renderProjectDiaryPage(proj: ProjectDestination, index: number) {
    const pageNo = String(index * 2 + 8).padStart(2, '0');
    return (
      <div className="paper-lined h-full px-8 py-7 flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between gap-2 text-[var(--ink-accent)] mb-2">
            <span className="font-mono text-[9.5px] font-bold tracking-[0.14em] uppercase">
              {proj.stampLabel}
            </span>
            <span className="font-mono text-[10px] text-[var(--ink-secondary)]">
              {proj.code}
            </span>
          </div>

          <h2 className="font-display text-[30px] font-semibold leading-tight text-[var(--ink-primary)]">
            {proj.title}
          </h2>

          <p className="font-mono text-[11px] text-[var(--ink-secondary)] mt-1.5 mb-5">
            {proj.role} <span aria-hidden="true">·</span> {proj.deliverables}
          </p>

          <div className="space-y-3 font-mono text-[11.6px] leading-[1.52] text-[var(--ink-primary)]">
            <div>
              <span className="font-bold text-[10px] tracking-[0.12em] uppercase text-[var(--ink-secondary)] block mb-0.5">
                {proj.id === 'githubby' ? 'Problem' : 'The Challenge'}
              </span>
              <p>{proj.challenge}</p>
            </div>
            <div>
              <span className="font-bold text-[10px] tracking-[0.12em] uppercase text-[var(--ink-secondary)] block mb-0.5">
                {proj.id === 'githubby' ? 'Resolution' : 'Process'}
              </span>
              <p>{proj.process}</p>
            </div>
            <div>
              <span className="font-bold text-[10px] tracking-[0.12em] uppercase text-[var(--ink-secondary)] block mb-0.5">
                Outcome
              </span>
              <p>
                {proj.outcome}{' '}
                <span className="diary-highlight font-bold">{proj.metric}</span>
              </p>
            </div>
          </div>
        </div>

        <div className="pt-3 flex items-center justify-between text-[var(--ink-secondary)]">
          <span className="font-mono text-[10px] tabular-nums">p. {pageNo}</span>
          <span className="font-mono text-[10px] uppercase tracking-[0.1em]">
            {proj.season}
          </span>
        </div>
      </div>
    );
  }

  function renderProjectScrapbookPage(proj: ProjectDestination, index: number) {
    const pageNo = String(index * 2 + 9).padStart(2, '0');
    return (
      <div className="paper-plain h-full px-7 py-7 flex flex-col justify-between">
        <div className="flex items-center justify-between">
          <span className="font-mono text-[10px] tracking-[0.14em] uppercase text-[var(--ink-secondary)]">
            Scrapbook Plate
          </span>
          <ApprovedStamp date={proj.season.split(' ').pop() || '2026'} />
        </div>

        <div className="my-auto flex flex-col items-center">
          <button
            type="button"
            onClick={() =>
              onOpenLightbox({
                url: proj.imageUrl,
                title: proj.title,
                caption: proj.caption,
              })
            }
            className="group relative bg-white p-2.5 pb-9 shadow-md border border-[#27272B]/14 transition-transform duration-200 hover:rotate-0 hover:scale-[1.02] w-full max-w-[332px] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ink-accent)]"
            style={{ transform: `rotate(${index % 2 === 0 ? 1.8 : -1.8}deg)` }}
          >
            <span
              className="washi-tape absolute -top-2.5 left-8 w-16 h-4 z-10"
              style={{ transform: 'rotate(-4deg)' }}
              aria-hidden="true"
            />
            <span
              className="washi-tape absolute -top-2 right-8 w-14 h-4 z-10"
              style={{ transform: 'rotate(5deg)' }}
              aria-hidden="true"
            />

            <div className="aspect-[4/3] overflow-hidden rounded-[2px] bg-[#DFDCDF] relative">
              <img
                src={proj.imageUrl}
                alt={proj.title}
                referrerPolicy="no-referrer"
                className={`w-full h-full ${
                  proj.id === 'printyourfit'
                    ? 'object-contain bg-white'
                    : proj.id === 'linux-cake'
                    ? 'object-contain bg-[#fff6fb]'
                    : proj.id === 'githubby'
                    ? 'object-contain bg-[#faf7ff]'
                    : 'object-cover'
                }`}
              />
              <span className="absolute right-2 bottom-2 w-7 h-7 rounded-full bg-white/90 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity shadow-sm">
                <Maximize2 className="w-3.5 h-3.5 text-[#27272B]" />
              </span>
            </div>

            <p className="font-hand text-[19px] text-[var(--ink-primary)] text-center mt-2 leading-none">
              {proj.caption}
            </p>
          </button>

          <p className="font-hand text-[21px] text-[var(--ink-accent)] text-center mt-4 max-w-[30ch] leading-snug">
            &ldquo;{proj.marginNote}&rdquo;
          </p>
        </div>

        <div className="flex items-center justify-between pt-2">
          <a
            href={proj.linkUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="relative z-20 inline-flex items-center gap-1 font-mono text-[11px] font-bold text-[var(--ink-primary)] underline underline-offset-4 hover:text-[var(--ink-accent)] cursor-pointer"
          >
            {proj.linkLabel}
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
          <span className="font-mono text-[10px] text-[var(--ink-secondary)] tabular-nums">
            p. {pageNo}
          </span>
        </div>
      </div>
    );
  }
}

function PassportField({
  label,
  value,
  span2 = false,
  accent = false,
}: {
  label: string;
  value: string;
  span2?: boolean;
  accent?: boolean;
}) {
  return (
    <div className={span2 ? 'col-span-2' : ''}>
      <span className="block text-[9px] tracking-[0.14em] uppercase text-[var(--ink-secondary)]">
        {label}
      </span>
      <span
        className={`block text-[12.5px] font-bold leading-snug mt-0.5 ${
          accent ? 'text-[var(--ink-accent)]' : 'text-[var(--ink-primary)]'
        }`}
      >
        {value}
      </span>
    </div>
  );
}
