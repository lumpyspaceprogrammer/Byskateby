import React, { useEffect, useRef, useState } from 'react';
import { Check, GripHorizontal, X } from 'lucide-react';
import { cozyAudio } from '../utils/audio';
import {
  BluePenArrow,
  BluePenCircle,
  BluePenStar,
  HalftoneReceiptPortrait,
  HoloHeartSticker,
  HoloSmileySticker,
  HoloStarSticker,
} from './ThermalReceiptArt';

export type PropWidgetId = 'ruler' | 'cupcake' | 'key' | 'pager' | 'printer';

interface ActiveWidgetModalProps {
  widgetId: PropWidgetId;
  onClose: () => void;
  onJumpToSpread: (spread: number) => void;
}

const WIDGET_META: Record<
  PropWidgetId,
  {
    title: string;
    subtitle: string;
    accent: string;
    bg: string;
    border: string;
    cta: string;
    targetSpread: number;
    desktopAnchor: string;
  }
> = {
  ruler: {
    title: 'PrintYourFit Quick-Draft',
    subtitle: 'Parametric mini pattern',
    accent: '#6A30FE',
    bg: '#f8f5ff',
    border: 'rgba(106, 48, 254, 0.28)',
    cta: 'Open Full Case Study in Passport →',
    targetSpread: 4,
    desktopAnchor: 'xl:left-[126px] xl:top-[50%] xl:-translate-y-1/2',
  },
  cupcake: {
    title: 'Linux Cake Mini-CLI',
    subtitle: 'Zero-anxiety shell notes',
    accent: '#6A30FE',
    bg: '#f6f2fe',
    border: 'rgba(106, 48, 254, 0.26)',
    cta: 'Explore Linux Cake in Passport →',
    targetSpread: 5,
    desktopAnchor: 'xl:right-[126px] xl:top-[50%] xl:-translate-y-1/2',
  },
  key: {
    title: 'GitHubby Translator',
    subtitle: 'Calm git command helper',
    accent: '#9F4CFD',
    bg: '#f8f3ff',
    border: 'rgba(159, 76, 253, 0.28)',
    cta: 'View GitHubby & Repos in Passport →',
    targetSpread: 6,
    desktopAnchor: 'xl:left-1/2 xl:-translate-x-1/2 xl:bottom-[104px]',
  },
  pager: {
    title: 'Luxxie & MERX Dispatch',
    subtitle: 'Digital twin pager log',
    accent: '#9F4CFD',
    bg: '#faf3ff',
    border: 'rgba(159, 76, 253, 0.28)',
    cta: 'Read MERX Thesis in Passport →',
    targetSpread: 7,
    desktopAnchor: 'xl:right-[126px] xl:top-[84px]',
  },
  printer: {
    title: 'DISPATCH.EXE Studio Receipt',
    subtitle: 'Live availability slip',
    accent: '#27272B',
    bg: '#FAF9FC',
    border: 'rgba(39, 39, 43, 0.22)',
    cta: 'Book a Sprint in Passport →',
    targetSpread: 9,
    desktopAnchor: 'xl:left-[126px] xl:top-[84px]',
  },
};

export function ActiveWidgetModal({
  widgetId,
  onClose,
  onJumpToSpread,
}: ActiveWidgetModalProps) {
  const meta = WIDGET_META[widgetId];
  const [drag, setDrag] = useState({ x: 0, y: 0 });
  const dragStartRef = useRef<{ px: number; py: number; ox: number; oy: number } | null>(null);

  useEffect(() => {
    setDrag({ x: 0, y: 0 });
  }, [widgetId]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  useEffect(() => {
    const handleMove = (e: PointerEvent) => {
      const st = dragStartRef.current;
      if (!st) return;
      setDrag({ x: st.ox + (e.clientX - st.px), y: st.oy + (e.clientY - st.py) });
    };
    const handleUp = () => {
      dragStartRef.current = null;
    };
    window.addEventListener('pointermove', handleMove);
    window.addEventListener('pointerup', handleUp);
    return () => {
      window.removeEventListener('pointermove', handleMove);
      window.removeEventListener('pointerup', handleUp);
    };
  }, []);

  const startDrag = (e: React.PointerEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest('button')) return;
    dragStartRef.current = { px: e.clientX, py: e.clientY, ox: drag.x, oy: drag.y };
  };

  // Authentic torn-edge crinkled thermal receipt view (replaces white SaaS modal for DISPATCH.EXE)
  if (widgetId === 'printer') {
    return (
      <div
        className="fixed z-40 left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 xl:left-[126px] xl:top-[70px] xl:translate-x-0 xl:translate-y-0 w-[calc(100vw-2.5rem)] max-w-[306px]"
        role="dialog"
        aria-label={meta.title}
      >
        <div
          key={widgetId}
          className={`relative thermal-shadow ${drag.x === 0 && drag.y === 0 ? 'animate-receipt-uncrumple' : ''}`}
          style={{
            transform: `translate3d(${drag.x}px, ${drag.y}px, 0) rotate(-1.3deg)`,
          }}
        >
          {/* Crisp floating close button perched outside the top-right corner */}
          <button
            type="button"
            onClick={onClose}
            className="absolute -top-3 -right-3 z-40 w-8 h-8 rounded-full bg-[#27272B] text-[#FAF9FC] flex items-center justify-center shadow-lg hover:scale-105 transition-transform cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FB89CC]"
            aria-label="Close DISPATCH.EXE Studio Receipt"
          >
            <X className="w-4 h-4" />
          </button>

          {/* Glossy iridescent holographic stickers stuck to the corners of the receipt */}
          <HoloStarSticker className="absolute -top-4 -left-4 w-13 h-13 z-30 rotate-[-14deg]" />
          <HoloHeartSticker className="absolute top-[40%] -right-4 w-10 h-10 z-30 rotate-[12deg]" />
          <HoloSmileySticker className="absolute bottom-2.5 -right-3.5 w-10 h-10 z-30 rotate-[8deg]" />

          {/* Crinkled white thermal paper slip with jagged torn top/bottom borders */}
          <div className="thermal-paper thermal-torn-edge relative px-5 pt-5 pb-5 text-[#1f1c1b] font-mono">
            {/* Draggable top header + dithered halftone portrait */}
            <div
              onPointerDown={startDrag}
              className="relative flex flex-col items-center cursor-grab active:cursor-grabbing select-none"
            >
              {/* Hand-drawn blue ballpoint star doodle */}
              <BluePenStar className="absolute top-1.5 right-0 w-9 h-9 rotate-[8deg]" />

              <HalftoneReceiptPortrait className="w-[124px] h-[140px] border border-black/10" />

              <h3 className="mt-2 thermal-stamp-ink text-[17px] font-bold tracking-[0.06em] leading-none">
                DISPATCH.EXE
              </h3>
              <p className="mt-0.5 thermal-stamp-ink text-[10.5px] tracking-[0.08em] opacity-85">
                @skatebyrne
              </p>
            </div>

            <ReceiptPrinterBody
              onBookSprint={() => {
                onJumpToSpread(meta.targetSpread);
                onClose();
              }}
            />
          </div>
        </div>
      </div>
    );
  }

  // Y2K Cyber Angel sewing pattern envelope theme for PrintYourFit Quick-Draft
  if (widgetId === 'ruler') {
    return (
      <div
        className="fixed z-40 left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 xl:left-[122px] xl:top-[50%] xl:-translate-x-0 xl:-translate-y-1/2 w-[calc(100vw-1.75rem)] max-w-[360px]"
        role="dialog"
        aria-label={meta.title}
      >
        <div
          key={widgetId}
          className="relative animate-widget-pop rounded-[14px] p-[6px] shadow-[0_24px_48px_-12px_rgba(19,18,23,0.62)]"
          style={{
            backgroundColor: '#131217',
            transform: `translate3d(${drag.x}px, ${drag.y}px, 0)`,
          }}
        >
          {/* Floating close button */}
          <button
            type="button"
            onClick={onClose}
            className="absolute -top-3 -right-3 z-40 w-8 h-8 rounded-full bg-[#131217] text-[#F4B7EA] border border-white/30 flex items-center justify-center shadow-lg hover:scale-105 transition-transform cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4E9E94]"
            aria-label="Close PrintYourFit Quick-Draft"
          >
            <X className="w-4 h-4" />
          </button>

          {/* Inner iridescent lavender-to-charcoal-to-teal CAD sheet */}
          <div
            className="relative rounded-[9px] overflow-hidden border border-white/20"
            style={{
              background:
                'linear-gradient(135deg, rgba(244,183,234,0.42) 0%, #1d1b24 46%, rgba(78,158,148,0.46) 100%)',
            }}
          >
            {/* Subtle 1:1 metric CAD grid overlay */}
            <div
              className="pointer-events-none absolute inset-0 opacity-35"
              style={{
                backgroundImage:
                  'linear-gradient(to right, rgba(255,255,255,0.22) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.22) 1px, transparent 1px)',
                backgroundSize: '18px 18px',
              }}
              aria-hidden="true"
            />

            {/* Draggable Y2K chrome header */}
            <div
              onPointerDown={startDrag}
              className="relative z-10 px-3.5 pt-3.5 pb-2.5 flex items-center justify-between gap-3 cursor-grab active:cursor-grabbing select-none border-b border-white/15"
            >
              <div className="flex items-center gap-1.5 shrink-0">
                <GripHorizontal className="w-3.5 h-3.5 text-[#F4B7EA]/80 shrink-0" />
                <div>
                  <h3
                    className="font-display text-[14.5px] sm:text-[15.5px] font-bold tracking-[0.03em] leading-none text-white whitespace-nowrap pr-0.5"
                    style={{
                      background: 'linear-gradient(180deg, #ffffff 0%, #F4B7EA 52%, #b6ede6 100%)',
                      WebkitBackgroundClip: 'text',
                      WebkitTextFillColor: 'transparent',
                    }}
                  >
                    PRINTYOURFIT
                  </h3>
                  <p className="font-mono text-[8.5px] tracking-[0.12em] text-white/70 mt-0.5 uppercase whitespace-nowrap">
                    Quick-Draft Studio
                  </p>
                </div>
              </div>

              {/* Holographic foil badge */}
              <span
                className="shrink-0 px-1.5 py-0.5 rounded-[4px] font-mono text-[7.5px] font-bold tracking-[0.02em] text-[#131217] shadow-sm rotate-[3deg] whitespace-nowrap"
                style={{
                  background:
                    'linear-gradient(115deg, #ffdca8 0%, #f4b7ea 38%, #c0b8ff 68%, #9beae0 100%)',
                }}
              >
                PARAMETRIC CAD // 1:1
              </span>
            </div>

            {/* Live pleated skirt pattern + sliders */}
            <div className="relative z-10 p-3.5">
              <PrintYourFitBody />
            </div>

            {/* Deep-link footer button */}
            <div className="relative z-10 px-3.5 pb-3.5 pt-0.5">
              <button
                type="button"
                onClick={() => {
                  onJumpToSpread(meta.targetSpread);
                  onClose();
                }}
                className="w-full py-2 px-3 rounded-lg font-mono text-[11px] font-bold text-[#131217] transition-opacity hover:opacity-92 cursor-pointer whitespace-nowrap truncate shadow-md"
                style={{
                  background:
                    'linear-gradient(110deg, #f4b7ea 0%, #f5e6f8 48%, #8be0d5 100%)',
                }}
              >
                {meta.cta}
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Mixed-medium zine aesthetic preview modal for GitHubby
  if (widgetId === 'key') {
    return (
      <div
        className="fixed z-40 left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 xl:left-auto xl:right-[116px] xl:top-[50%] xl:translate-x-0 xl:-translate-y-1/2 w-[calc(100vw-1.75rem)] max-w-[356px]"
        role="dialog"
        aria-label="GitHubby Preview"
      >
        <div
          key={widgetId}
          className="relative animate-widget-pop"
          style={{
            transform: `translate3d(${drag.x}px, ${drag.y}px, 0) rotate(0.9deg)`,
          }}
        >
          {/* Washi tape strips holding the zine card down */}
          <div
            className="pointer-events-none absolute -top-2.5 left-6 w-16 h-5 z-30 rotate-[-6deg] opacity-85 border border-[#5f7d55]/20"
            style={{
              background:
                'repeating-linear-gradient(-45deg, rgba(169,219,190,0.82) 0 4px, rgba(206,238,219,0.82) 4px 8px)',
            }}
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute -top-2 right-10 w-14 h-4.5 z-30 rotate-[7deg] opacity-85 border border-[#c2688f]/20"
            style={{
              background:
                'repeating-linear-gradient(45deg, rgba(247,196,218,0.82) 0 4px, rgba(252,226,237,0.82) 4px 8px)',
            }}
            aria-hidden="true"
          />

          {/* Bold comic/zine offset shadow + ink-outlined cardstock */}
          <div className="relative bg-[#FAF9FC] border-[2.5px] border-[#27272B] rounded-[6px] shadow-[6px_6px_0_#27272B] overflow-hidden">
            {/* Subtle halftone dot zine corner */}
            <div
              className="pointer-events-none absolute top-0 right-0 w-24 h-20 opacity-18"
              style={{
                backgroundImage: 'radial-gradient(#27272B 1.1px, transparent 1.1px)',
                backgroundSize: '6px 6px',
              }}
              aria-hidden="true"
            />

            {/* Draggable zine masthead */}
            <div
              onPointerDown={startDrag}
              className="relative z-10 flex items-start justify-between gap-2 px-4 pt-4 pb-2.5 border-b-2 border-dashed border-[#27272B]/25 cursor-grab active:cursor-grabbing select-none"
            >
              <div>
                <div className="inline-flex items-center gap-1.5">
                  <GripHorizontal className="w-3.5 h-3.5 text-[#6A30FE] shrink-0" />
                  <span className="px-1.5 py-0.5 bg-[#DFDCDF] border border-[#27272B] font-mono text-[8.5px] font-bold tracking-[0.08em] text-[#27272B] uppercase rotate-[-2deg]">
                    Zine Cut · v1
                  </span>
                </div>
                <h3 className="mt-1.5 font-display text-[22px] font-bold tracking-tight leading-none text-[#27272B]">
                  GitHubby
                </h3>
                <p className="mt-1 font-mono text-[10.5px] leading-snug text-[#4e4a57]">
                  Making GitHub human-friendly—calm, plain-English buttons instead of scary terminal jargon.
                </p>
              </div>

              <button
                type="button"
                onClick={onClose}
                className="w-7 h-7 rounded-full border-2 border-[#27272B] bg-white hover:bg-[#FB89CC] text-[#27272B] flex items-center justify-center shrink-0 cursor-pointer transition-colors shadow-[2px_2px_0_#27272B]"
                aria-label="Close GitHubby preview"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Interactive single-verb tabs body */}
            <div className="relative z-10 p-3.5">
              <GitHubbyZineBody />
            </div>

            {/* Launch CTA footer */}
            <div className="relative z-10 px-3.5 pb-3.5 pt-1 flex items-center justify-between gap-2">
              <button
                type="button"
                onClick={() => {
                  onJumpToSpread(meta.targetSpread);
                  onClose();
                }}
                className="w-full py-2.5 px-3 bg-[#27272B] hover:bg-[#6A30FE] text-[#FAF9FC] border-2 border-[#27272B] rounded-[4px] font-mono text-[11.5px] font-bold tracking-[0.04em] shadow-[3px_3px_0_#FB89CC] transition-colors cursor-pointer whitespace-nowrap"
              >
                Launch GitHubby →
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      className={`fixed z-40 left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 xl:translate-x-0 xl:translate-y-0 w-[calc(100vw-2rem)] max-w-[328px] ${meta.desktopAnchor}`}
      style={{
        marginLeft: 0,
      }}
      role="dialog"
      aria-label={meta.title}
    >
      <div
        key={widgetId}
        className="animate-widget-pop rounded-xl shadow-[0_18px_42px_-12px_rgba(39,39,43,0.34)] border overflow-hidden flex flex-col"
        style={{
          backgroundColor: meta.bg,
          borderColor: meta.border,
          transform: `translate3d(${drag.x}px, ${drag.y}px, 0)`,
        }}
      >
        {/* Draggable header */}
        <div
          onPointerDown={startDrag}
          className="flex items-center justify-between gap-2 px-3.5 py-2.5 border-b cursor-grab active:cursor-grabbing select-none"
          style={{ borderColor: meta.border, backgroundColor: 'rgba(255,255,255,0.72)' }}
        >
          <div className="flex items-center gap-1.5 min-w-0">
            <GripHorizontal className="w-3.5 h-3.5 opacity-55 shrink-0" style={{ color: meta.accent }} />
            <div className="min-w-0">
              <h3
                className="font-display text-[14.5px] font-semibold leading-tight truncate"
                style={{ color: '#27272B' }}
              >
                {meta.title}
              </h3>
              <p className="font-mono text-[9.5px] text-[#595366] truncate">{meta.subtitle}</p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-7 h-7 rounded-full flex items-center justify-center hover:bg-black/8 text-[#27272B] cursor-pointer shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6A30FE]"
            aria-label={`Close ${meta.title}`}
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Widget interactive body */}
        <div className="p-3.5 text-[#27272B]">
          {widgetId === 'cupcake' && <LinuxCakeBody accent={meta.accent} />}
          {widgetId === 'pager' && <LuxxiePagerBody accent={meta.accent} />}
        </div>

        {/* Deep-link footer button */}
        <div
          className="px-3.5 py-2.5 border-t bg-white/65"
          style={{ borderColor: meta.border }}
        >
          <button
            type="button"
            onClick={() => {
              onJumpToSpread(meta.targetSpread);
              onClose();
            }}
            className="w-full py-2 px-3 rounded-lg font-mono text-[11px] font-bold text-[#FAF9FC] transition-opacity hover:opacity-90 cursor-pointer whitespace-nowrap truncate"
            style={{ backgroundColor: meta.accent }}
          >
            {meta.cta}
          </button>
        </div>
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// 1. PrintYourFit Quick-Draft (Y2K Cyber Angel Pleated Skirt Pattern CAD)
// ---------------------------------------------------------------------------
function PrintYourFitBody() {
  const [waist, setWaist] = useState(28);
  const [length, setLength] = useState(22);

  // Parametric geometry mapped into 300×162 CAD diagram
  const cx = 150;
  const bandTopY = 20;
  const bandH = 11;
  const waistTopY = bandTopY + bandH;
  const halfWaist = 32 + ((waist - 24) / 14) * 28; // 32..60
  const skirtLenPx = 56 + ((length - 14) / 20) * 58; // 56..114
  const hemY = waistTopY + skirtLenPx;
  const hipFlare = halfWaist * 1.4 + 18;
  const pleats = 8;

  // Compute crisp pleat segments from waistband down to hem
  const pleatLines = Array.from({ length: pleats - 1 }, (_, idx) => {
    const t = (idx + 1) / pleats;
    const xTop = cx - halfWaist + t * halfWaist * 2;
    const xBot = cx - hipFlare + t * hipFlare * 2;
    return { xTop, xBot, isRedDart: idx === 1 || idx === pleats - 2 || idx === Math.floor(pleats / 2) - 1 || idx === Math.floor(pleats / 2) };
  });

  // Subtle curved hem scalloped pleats matching the envelope sketch
  const hemPath = `M ${cx - hipFlare} ${hemY} Q ${cx} ${hemY + 12} ${cx + hipFlare} ${hemY}`;

  return (
    <div className="space-y-3">
      <div className="relative rounded-lg border border-white/25 bg-[#131217]/55 p-2 overflow-hidden">
        {/* Corner registration marks */}
        <span className="pointer-events-none absolute top-1.5 left-2 font-mono text-[8px] text-[#F4B7EA]/70">⊕</span>
        <span className="pointer-events-none absolute top-1.5 right-2 font-mono text-[8px] text-[#4E9E94]/90">⊕</span>
        <span className="pointer-events-none absolute bottom-1.5 left-2 font-mono text-[8px] text-[#4E9E94]/90">⊕</span>
        <span className="pointer-events-none absolute bottom-1.5 right-2 font-mono text-[8px] text-[#F4B7EA]/70">⊕</span>

        <svg viewBox="0 0 300 162" className="w-full h-[148px]" aria-label="Live parametric pleated skirt pattern draft">
          <defs>
            <pattern id="pyf-cad-grid" width="16" height="16" patternUnits="userSpaceOnUse">
              <path d="M 16 0 L 0 0 0 16" fill="none" stroke="rgba(244,183,234,0.16)" strokeWidth="0.7" />
            </pattern>
          </defs>
          <rect width="300" height="162" fill="url(#pyf-cad-grid)" rx="4" />

          {/* Center-front technical axis */}
          <line x1={cx} y1={5} x2={cx} y2={157} stroke="rgba(255,255,255,0.22)" strokeWidth="0.9" strokeDasharray="3 3" />

          {/* Main pleated skirt white technical fill */}
          <path
            d={`M ${cx - halfWaist} ${waistTopY}
                L ${cx - hipFlare} ${hemY}
                Q ${cx} ${hemY + 12} ${cx + hipFlare} ${hemY}
                L ${cx + halfWaist} ${waistTopY}
                Z`}
            fill="#faf9fb"
            stroke="#131217"
            strokeWidth="2.1"
            strokeLinejoin="round"
          />

          {/* Pleat fold lines & red dart / stitch guides */}
          {pleatLines.map((p, idx) => (
            <g key={idx}>
              <line
                x1={p.xTop}
                y1={waistTopY}
                x2={p.xBot}
                y2={hemY + Math.sin(((idx + 1) / pleats) * Math.PI) * 6}
                stroke="#131217"
                strokeWidth="1.2"
              />
              {p.isRedDart && (
                <line
                  x1={p.xTop + (p.xTop < cx ? -2 : 2)}
                  y1={waistTopY + 1}
                  x2={p.xTop + (p.xBot - p.xTop) * 0.44 + (p.xTop < cx ? -1 : 1)}
                  y2={waistTopY + skirtLenPx * 0.44}
                  stroke="#d93848"
                  strokeWidth="1.1"
                />
              )}
            </g>
          ))}

          {/* Red dashed seam allowance lines inside side seams & hem */}
          <line
            x1={cx - halfWaist + 5}
            y1={waistTopY + 2}
            x2={cx - hipFlare + 5}
            y2={hemY - 4}
            stroke="#d93848"
            strokeWidth="0.95"
            strokeDasharray="2.5 2.2"
          />
          <line
            x1={cx + halfWaist - 5}
            y1={waistTopY + 2}
            x2={cx + hipFlare - 5}
            y2={hemY - 4}
            stroke="#d93848"
            strokeWidth="0.95"
            strokeDasharray="2.5 2.2"
          />
          <path
            d={`M ${cx - hipFlare + 4} ${hemY - 5} Q ${cx} ${hemY + 7} ${cx + hipFlare - 4} ${hemY - 5}`}
            fill="none"
            stroke="#d93848"
            strokeWidth="0.95"
            strokeDasharray="2.5 2.2"
          />
          {/* Crisp hem highlight */}
          <path d={hemPath} fill="none" stroke="#131217" strokeWidth="1.4" opacity="0.2" />

          {/* Waistband piece */}
          <rect
            x={cx - halfWaist + 2}
            y={bandTopY}
            width={halfWaist * 2 - 4}
            height={bandH}
            rx="1"
            fill="#ffffff"
            stroke="#131217"
            strokeWidth="2"
          />
          <line
            x1={cx - halfWaist + 4}
            y1={bandTopY + bandH - 3}
            x2={cx + halfWaist - 4}
            y2={bandTopY + bandH - 3}
            stroke="#d93848"
            strokeWidth="0.9"
            strokeDasharray="2.2 2"
          />

          {/* Live technical labels */}
          <text x={cx} y={bandTopY - 5} textAnchor="middle" fill="#F4B7EA" fontFamily="Courier Prime, monospace" fontSize="9" fontWeight="700">
            WAIST: {waist}&quot;
          </text>
          <text x={cx + hipFlare + 6} y={waistTopY + skirtLenPx / 2 + 3} fill="#b6ede6" fontFamily="Courier Prime, monospace" fontSize="8.5" fontWeight="700">
            L: {length}&quot;
          </text>
        </svg>
      </div>

      {/* Y2K styled parametric sliders */}
      <div className="space-y-2 font-mono text-[11px] text-white/92">
        <label className="block">
          <div className="flex justify-between mb-1">
            <span className="tracking-[0.06em]">WAIST</span>
            <span className="font-bold tabular-nums text-[#F4B7EA]">{waist}&quot;</span>
          </div>
          <input
            type="range"
            min={24}
            max={38}
            value={waist}
            onChange={(e) => setWaist(Number(e.target.value))}
            className="w-full accent-[#F4B7EA] cursor-pointer"
          />
        </label>

        <label className="block">
          <div className="flex justify-between mb-1">
            <span className="tracking-[0.06em]">LENGTH</span>
            <span className="font-bold tabular-nums text-[#8be0d5]">{length}&quot;</span>
          </div>
          <input
            type="range"
            min={14}
            max={34}
            value={length}
            onChange={(e) => setLength(Number(e.target.value))}
            className="w-full accent-[#4E9E94] cursor-pointer"
          />
        </label>
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// 2. Linux Cake Mini-CLI (3 clickable preset commands with friendly output)
// ---------------------------------------------------------------------------
const CLI_PRESETS: Record<
  'ls' | 'grep' | 'chmod',
  { cmd: string; badge: string; lines: string[] }
> = {
  ls: {
    cmd: 'ls -la',
    badge: 'Peek inside',
    lines: [
      '🎀 recipes/        → all your cozy folders',
      '🍓 frostings.css   → pastel theme styles',
      '🧁 secret_sprinkles → hidden dotfile!',
      'Plain English: “Show every file, even hidden ones.”',
    ],
  },
  grep: {
    cmd: 'grep "magic"',
    badge: 'Find a word',
    lines: [
      'Scanning your sketchbook notes...',
      'line 12: sprinkle a little magic on hover',
      'line 44: micro-interactions feel like magic',
      'Plain English: “Search inside files for a phrase.”',
    ],
  },
  chmod: {
    cmd: 'chmod +x',
    badge: 'Give permission',
    lines: [
      'Tying a satin bow on build-script.sh...',
      '✓ executable switch flipped ON',
      'Plain English: “Let this script actually run!”',
    ],
  },
};

function LinuxCakeBody({ accent }: { accent: string }) {
  const [activeCmd, setActiveCmd] = useState<'ls' | 'grep' | 'chmod'>('ls');
  const [runKey, setRunKey] = useState(0);

  const run = (key: 'ls' | 'grep' | 'chmod') => {
    setActiveCmd(key);
    setRunKey((k) => k + 1);
    cozyAudio.playStampThump();
  };

  const preset = CLI_PRESETS[activeCmd];

  return (
    <div className="space-y-2.5">
      <div className="flex flex-wrap gap-1.5">
        {(['ls', 'grep', 'chmod'] as const).map((key) => {
          const item = CLI_PRESETS[key];
          const active = activeCmd === key;
          return (
            <button
              key={key}
              type="button"
              onClick={() => run(key)}
              className="px-2.5 py-1.5 rounded-md border font-mono text-[10.5px] transition-colors cursor-pointer whitespace-nowrap"
              style={{
                backgroundColor: active ? accent : '#fff',
                borderColor: active ? accent : 'rgba(106,48,254,0.28)',
                color: active ? '#FAF9FC' : '#27272B',
              }}
            >
              {item.cmd}
            </button>
          );
        })}
      </div>

      <div
        key={`${activeCmd}-${runKey}`}
        className="rounded-lg bg-[#27272B] text-[#FAF9FC] p-3 font-mono text-[10.5px] leading-[1.55] min-h-[118px] shadow-inner"
      >
        <div className="text-[#FB89CC] mb-1.5 flex items-center justify-between">
          <span>skate@cake:~$ {preset.cmd}</span>
          <span className="text-[9px] text-[#DFDCDF]">{preset.badge}</span>
        </div>
        <div className="space-y-1">
          {preset.lines.map((line, i) => (
            <div
              key={line}
              className="animate-cli-line"
              style={{ animationDelay: `${i * 95}ms` }}
            >
              {line}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// 3. GitHubby Zine Preview (Plain-English single-verb tabs)
// ---------------------------------------------------------------------------
const GITHUBBY_VERBS: {
  id: 'browse' | 'upload' | 'propose' | 'accept' | 'undo';
  label: string;
  headline: string;
  copy: string;
  replaces: string;
  chipBg: string;
}[] = [
  {
    id: 'browse',
    label: 'Browse',
    headline: 'Peek at your project diary',
    copy: 'Open folders, inspect past snapshots, and see what changed—no cryptic log flags.',
    replaces: 'git log --oneline --graph',
    chipBg: '#d4f1e1',
  },
  {
    id: 'upload',
    label: 'Upload',
    headline: 'Save a fresh snapshot to the cloud',
    copy: 'Bundles your latest edits into a clean checkpoint everyone can read.',
    replaces: 'git add . && git commit && git push',
    chipBg: '#fbe0ec',
  },
  {
    id: 'propose',
    label: 'Propose',
    headline: 'Share a draft without breaking main',
    copy: 'Opens a polite suggestion card so teammates can leave notes before merging.',
    replaces: 'git checkout -b && gh pr create',
    chipBg: '#fff1bf',
  },
  {
    id: 'accept',
    label: 'Accept',
    headline: 'Fold approved edits into your book',
    copy: 'Combines finished changes cleanly with zero scary rebase warnings.',
    replaces: 'git merge --no-ff origin/main',
    chipBg: '#d8eef9',
  },
  {
    id: 'undo',
    label: 'Undo',
    headline: 'Rewind messy edits safely',
    copy: 'Steps gently back to your last good checkpoint—nothing lost by accident.',
    replaces: 'git reset --hard HEAD~1',
    chipBg: '#eadcf7',
  },
];

function GitHubbyZineBody() {
  const [activeVerb, setActiveVerb] = useState<(typeof GITHUBBY_VERBS)[number]['id']>('browse');
  const current = GITHUBBY_VERBS.find((v) => v.id === activeVerb) ?? GITHUBBY_VERBS[0];

  return (
    <div className="space-y-2.5">
      {/* Single-verb tactile zine tab strip */}
      <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="GitHubby plain-English actions">
        {GITHUBBY_VERBS.map((verb) => {
          const active = verb.id === activeVerb;
          return (
            <button
              key={verb.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => {
                setActiveVerb(verb.id);
                cozyAudio.playStampThump();
              }}
              className={`px-2.5 py-1 border-[1.8px] border-[#27272B] rounded-[3px] font-mono text-[10.5px] font-bold transition-all cursor-pointer whitespace-nowrap ${
                active
                  ? 'text-[#27272B] -translate-y-0.5 shadow-[2px_2px_0_#27272B]'
                  : 'bg-white text-[#595366] hover:bg-[#DFDCDF]/45'
              }`}
              style={active ? { backgroundColor: verb.chipBg } : undefined}
            >
              {verb.label}
            </button>
          );
        })}
      </div>

      {/* Cutout paper note matching the selected verb */}
      <div
        key={current.id}
        className="animate-widget-pop rounded-[4px] border-[1.8px] border-dashed border-[#27272B]/55 p-3"
        style={{ backgroundColor: current.chipBg }}
      >
        <p className="font-display text-[15px] font-bold text-[#27272B] leading-snug">
          “{current.headline}”
        </p>
        <p className="mt-1 font-mono text-[10.5px] leading-[1.48] text-[#3a3642]">
          {current.copy}
        </p>
        <div className="mt-2 pt-1.5 border-t border-[#27272B]/18 flex items-center justify-between gap-2 font-mono text-[9px] text-[#595366]">
          <span className="uppercase tracking-[0.06em] opacity-75">Replaces</span>
          <code className="px-1.5 py-0.5 bg-white/80 rounded border border-[#27272B]/20 text-[#27272B] truncate">
            {current.replaces}
          </code>
        </div>
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// 4. Luxxie & MERX Dispatch (Y2K Pager cycling 3 status messages)
// ---------------------------------------------------------------------------
const LUXXIE_MESSAGES = [
  {
    tag: 'DISPATCH 01 · DAO',
    mood: '(｡◕‿◕｡)',
    text: 'MERX creator DAO is live in blueprint: small collectives co-own drops without corporate gatekeepers.',
  },
  {
    tag: 'DISPATCH 02 · RAILS',
    mood: '(✧ω✧)',
    text: 'Split-pay rails route royalties automatically the second a zine, pattern, or remix sells—zero late invoices.',
  },
  {
    tag: 'DISPATCH 03 · BUILD',
    mood: '(づ｡◕‿‿◕｡)づ',
    text: 'Current build note: wiring PrintYourFit pattern exports straight to MERX maker splits + Luxxie status pings.',
  },
];

function LuxxiePagerBody({ accent }: { accent: string }) {
  const [idx, setIdx] = useState(0);
  const msg = LUXXIE_MESSAGES[idx];

  const next = () => {
    setIdx((i) => (i + 1) % LUXXIE_MESSAGES.length);
    cozyAudio.playGlassClink();
  };

  return (
    <div className="space-y-2.5">
      <button
        type="button"
        onClick={next}
        className="w-full text-left rounded-xl p-3 border-2 cursor-pointer transition-transform active:scale-[0.99] shadow-inner"
        style={{
          backgroundColor: '#f5ebff',
          borderColor: 'rgba(159,76,253,0.34)',
        }}
        title="Click to cycle Luxxie pager message"
      >
        <div className="flex items-center justify-between font-mono text-[9.5px] font-bold mb-1.5" style={{ color: accent }}>
          <span>{msg.tag}</span>
          <span>{idx + 1}/3</span>
        </div>
        <div className="rounded-md bg-[#27272B] text-[#FB89CC] p-2.5 font-mono text-[10.5px] leading-relaxed">
          <div className="flex items-center justify-between mb-1">
            <span className="font-bold text-[#FAF9FC]">LUXXIE.TWIN</span>
            <span>{msg.mood}</span>
          </div>
          <p>{msg.text}</p>
        </div>
        <p className="font-mono text-[9.5px] text-center text-[#595366] mt-2">
          Tap pager screen for next dispatch
        </p>
      </button>
    </div>
  );
}

// ---------------------------------------------------------------------------
// 5. DISPATCH.EXE Studio Receipt (Authentic thermal printer slip + doodles)
// ---------------------------------------------------------------------------
function ReceiptPrinterBody({
  onBookSprint,
}: {
  onBookSprint: () => void;
}) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText('hello@byskate.com');
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // silent fallback
    }
  };

  return (
    <div className="mt-2 thermal-stamp-ink text-[11px] leading-snug">
      <div className="border-t border-dashed border-[#2b2624]/60 mb-2" aria-hidden="true" />

      {/* Dotted leader receipt lines */}
      <div className="space-y-0.5 text-[10.5px]">
        <div className="flex items-baseline gap-1">
          <span className="shrink-0">PRODUCT / UI</span>
          <span className="flex-1 border-b border-dotted border-[#2b2624]/55 mb-[3px]" aria-hidden="true" />
          <span className="shrink-0 font-bold">OPEN</span>
        </div>
        <div className="flex items-baseline gap-1">
          <span className="shrink-0">CAD / PATTERNS</span>
          <span className="flex-1 border-b border-dotted border-[#2b2624]/55 mb-[3px]" aria-hidden="true" />
          <span className="shrink-0 font-bold">OPEN</span>
        </div>
        <div className="flex items-baseline gap-1">
          <span className="shrink-0">TEMPE, AZ</span>
          <span className="flex-1 border-b border-dotted border-[#2b2624]/55 mb-[3px]" aria-hidden="true" />
          <span className="shrink-0 font-bold">Q4/Q1</span>
        </div>
      </div>

      <div className="border-t border-dashed border-[#2b2624]/60 my-2" aria-hidden="true" />

      {/* Active status row circled in hand-drawn blue ballpoint pen with "open!" + arrow */}
      <div className="relative py-1 px-1">
        <BluePenCircle className="absolute -inset-x-1 -inset-y-0.5 w-[calc(100%+8px)] h-[calc(100%+4px)]" />
        <span className="pointer-events-none select-none font-hand text-[19px] font-bold blue-pen-ink absolute -top-3.5 right-2 rotate-[-8deg] leading-none">
          open!
        </span>
        <div className="relative z-10 flex items-baseline gap-1 text-[10.5px] font-bold">
          <span className="shrink-0">SPRINT BUILDS</span>
          <span className="flex-1 border-b border-dotted border-[#2b2624]/55 mb-[3px]" aria-hidden="true" />
          <span className="shrink-0">YES</span>
        </div>
      </div>

      <div className="flex justify-center mt-0.5 mb-1.5">
        <BluePenArrow className="w-14 h-4" />
      </div>

      {/* Minimal contact actions */}
      <div className="space-y-1.5">
        <button
          type="button"
          onClick={handleCopy}
          className="w-full py-1.5 px-2 text-center border border-dashed border-[#241e1d]/65 hover:bg-black/5 transition-colors cursor-pointer text-[10px] font-bold tracking-[0.04em]"
        >
          {copied ? (
            <span className="inline-flex items-center justify-center gap-1 blue-pen-ink">
              <Check className="w-3 h-3" />
              COPIED hello@byskate.com
            </span>
          ) : (
            '[ COPY hello@byskate.com ]'
          )}
        </button>

        <button
          type="button"
          onClick={onBookSprint}
          className="w-full py-1.5 px-2 bg-[#1f1c1b] text-[#f8f7f3] hover:opacity-88 transition-opacity cursor-pointer text-[10px] font-bold tracking-[0.06em]"
        >
          Book a Sprint in Passport →
        </button>
      </div>

      <p className="mt-2.5 text-center text-[10px] font-bold tracking-[0.14em] opacity-80">
        THANK YOU
      </p>
    </div>
  );
}
