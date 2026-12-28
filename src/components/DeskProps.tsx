import React, { useId } from 'react';
import type { PropWidgetId } from './DeskMiniWidgets';
import { HalftoneReceiptPortrait, HoloStarSticker } from './ThermalReceiptArt';
import { ClosedSpiralNotebook } from './SpiralNotebookArt';

interface DeskPropsProps {
  activeWidget: PropWidgetId | null;
  onSelectWidget: (id: PropWidgetId) => void;
  blogOpen: boolean;
  onOpenBlog: () => void;
  isCover?: boolean;
}

const PROP_PILLS: { id: PropWidgetId; label: string; emoji: string }[] = [
  { id: 'ruler', label: 'PrintYourFit', emoji: '📐' },
  { id: 'key', label: 'GitHubby', emoji: '💾' },
  { id: 'pager', label: 'MERX / Luxxie', emoji: '🖱️' },
  { id: 'cupcake', label: 'Linux Cake', emoji: '🧁' },
];

export function DeskProps({
  activeWidget,
  onSelectWidget,
  blogOpen,
  onOpenBlog,
  isCover = false,
}: DeskPropsProps) {
  return (
    <>
      {/* 5. Slightly crumpled thermal receipt resting right beside the closed cover (or tucked on the left mat edge when book is open) */}
      <button
        type="button"
        onClick={() => onSelectWidget('printer')}
        aria-label="Uncrumple DISPATCH.EXE Studio Receipt"
        aria-pressed={activeWidget === 'printer'}
        className={`group absolute z-20 flex flex-col items-center cursor-pointer transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6A30FE] rounded-sm ${
          isCover
            ? 'hidden md:flex left-[calc(50%-342px)] top-[29%] -translate-y-1/2 rotate-[-12deg] hover:rotate-[-7deg] hover:-translate-y-[53%]'
            : 'hidden xl:flex left-6 2xl:left-[92px] top-6 2xl:top-[11%] rotate-[-6deg] hover:rotate-[-2deg] hover:-translate-y-1.5'
        } ${activeWidget === 'printer' ? 'opacity-25 scale-95' : 'opacity-100'}`}
      >
        <div className="relative thermal-crumpled-shadow">
          {/* Tiny iridescent holographic star sticker peeking out of the crumpled top-left corner */}
          <HoloStarSticker className="absolute -top-2.5 -left-3 w-8 h-8 z-30 rotate-[-18deg]" />

          {/* Scrunched / partially folded receipt so you only glimpse part of it until clicked */}
          <div
            className={`relative thermal-crumpled-paper thermal-crumpled-clip overflow-hidden flex flex-col items-center text-center transition-all duration-200 ${
              isCover ? 'w-[122px] h-[112px] px-2.5 pt-2.5 pb-1' : 'w-[96px] h-[108px] px-2 pt-2.5 pb-1'
            }`}
          >
            {/* Peek of the dithered monochrome halftone portrait */}
            <HalftoneReceiptPortrait
              className={
                isCover
                  ? 'w-[62px] h-[54px] border border-black/10 opacity-90'
                  : 'w-[54px] h-[50px] border border-black/10 opacity-90'
              }
            />
            <span className="mt-1 thermal-stamp-ink text-[8.5px] font-bold tracking-[0.06em] leading-none">
              DISPATCH.EXE
            </span>
            <span className="mt-0.5 thermal-stamp-ink text-[6.5px] opacity-75 leading-none">
              @skatebyrne
            </span>
            <div className="w-full border-t border-dashed border-[#27272B]/40 my-1" />
            <span className="thermal-stamp-ink text-[6px] tracking-[0.04em] leading-tight opacity-85">
              SPRINTS .. <strong className="blue-pen-ink">OPEN</strong>
            </span>

            {/* Diagonal folded crease flap curling up across the bottom-right corner, hiding the rest */}
            <div
              className="pointer-events-none absolute -bottom-2 -right-3 w-[68px] h-[48px] z-20"
              style={{
                background:
                  'linear-gradient(132deg, rgba(255,255,255,0.92) 0%, #eae8ee 44%, rgba(116,112,128,0.34) 100%)',
                boxShadow: '-3px -3px 8px rgba(39,39,43,0.22)',
                transform: 'rotate(-16deg)',
                borderTop: '1px solid rgba(255,255,255,0.82)',
              }}
              aria-hidden="true"
            />
            {/* Secondary sharp paper crinkle ridge across upper corner */}
            <div
              className="pointer-events-none absolute top-0 right-0 w-10 h-14 z-20 opacity-75"
              style={{
                background:
                  'linear-gradient(218deg, rgba(98,94,110,0.26) 0%, rgba(255,255,255,0.65) 48%, transparent 56%)',
              }}
              aria-hidden="true"
            />
            {/* Tiny blue pen doodle peeking near the fold */}
            <span className="pointer-events-none font-hand text-[12px] font-bold blue-pen-ink absolute bottom-2 left-2.5 rotate-[-8deg] z-10 opacity-80">
              open!
            </span>
          </div>
        </div>

        <span
          className={`mt-1.5 px-2 py-0.5 rounded bg-[#27272B]/94 text-[#FAF9FC] font-mono text-[9.5px] whitespace-nowrap shadow transition-opacity duration-150 ${
            activeWidget === 'printer' ? 'opacity-0' : 'opacity-0 group-hover:opacity-100'
          }`}
        >
          Click to uncrumple
        </span>
      </button>

      {/* 3. GITHUBBY — Kawaii Y2K pixel-art keychain tag / retro 3.5" floppy disk sticker balancing DISPATCH.EXE on the right of the closed cover, tucked on outer right margin when open */}
      <button
        type="button"
        onClick={() => onSelectWidget('key')}
        aria-label="Open GitHubby preview modal"
        aria-pressed={activeWidget === 'key'}
        className={`group absolute z-20 flex flex-col items-center cursor-pointer transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6A30FE] rounded-xl ${
          isCover
            ? 'hidden md:flex left-[calc(50%+214px)] top-[29%] -translate-y-1/2 rotate-[11deg] hover:rotate-[6deg] hover:-translate-y-[54%]'
            : 'hidden xl:flex right-4 top-[27%] rotate-[7deg] hover:rotate-[2deg] hover:-translate-y-1'
        } ${activeWidget === 'key' ? 'opacity-30 scale-95' : 'opacity-100'}`}
      >
        <GitHubbyFloppyCharm compact={!isCover} />

        <span
          className={`mt-1.5 px-2 py-0.5 rounded bg-[#27272B]/94 text-[#FB89CC] border border-white/15 font-mono text-[9.5px] whitespace-nowrap shadow transition-opacity duration-150 ${
            activeWidget === 'key' ? 'opacity-0' : 'opacity-0 group-hover:opacity-100'
          }`}
        >
          GitHubby Preview
        </span>
      </button>

      {/* 1. PRINTYOURFIT — Y2K Cyber Angel physical sewing pattern envelope resting fully on bottom-left of the desk on cover, tucked on outer left margin when open */}
      <button
        type="button"
        onClick={() => onSelectWidget('ruler')}
        aria-label="Open PrintYourFit Quick-Draft sewing pattern tool"
        aria-pressed={activeWidget === 'ruler'}
        className={`group absolute z-20 flex flex-col items-center cursor-pointer transition-all duration-250 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F4B7EA] rounded-sm ${
          isCover
            ? 'hidden md:flex left-[28px] lg:left-[48px] xl:left-[72px] 2xl:left-[108px] bottom-[28px] lg:bottom-[34px] rotate-[-13deg] hover:rotate-[-8deg] hover:-translate-y-2.5 hover:translate-x-1'
            : 'hidden xl:flex left-3 top-[58%] -translate-y-1/2 rotate-[-10deg] hover:rotate-[-4deg] hover:-translate-y-[52%]'
        } ${activeWidget === 'ruler' ? 'opacity-30 scale-95' : 'opacity-100'}`}
      >
        <div
          className={`relative overflow-hidden rounded-[4px] shadow-[0_20px_32px_-8px_rgba(19,18,23,0.46),0_6px_12px_-4px_rgba(19,18,23,0.3)] transition-transform duration-200 ${
            isCover ? 'w-[186px] h-[254px] lg:w-[208px] lg:h-[284px]' : 'w-[86px] h-[118px]'
          }`}
          style={{ backgroundColor: '#131217' }}
        >
          <img
            src="/assets/aistudio/4778dd20-4f88-4360-83c9-413773f6b2e6_9f04b46a.webp"
            alt="PrintYourFit Y2K Cyber Angel sewing pattern envelope"
            referrerPolicy="no-referrer"
            draggable={false}
            className="pointer-events-none select-none absolute max-w-none"
            style={{
              width: '149.5%',
              left: '-24.7%',
              top: '-22.2%',
            }}
          />
          {/* Subtle diagonal matte-gloss envelope sheen */}
          <div
            className="pointer-events-none absolute inset-0 opacity-25"
            style={{
              background:
                'linear-gradient(125deg, rgba(255,255,255,0.45) 0%, transparent 32%, transparent 68%, rgba(244,183,234,0.22) 100%)',
            }}
            aria-hidden="true"
          />
        </div>

        <span
          className={`px-2 py-0.5 rounded bg-[#131217]/92 text-[#F4B7EA] font-mono text-[9.5px] whitespace-nowrap shadow transition-opacity duration-150 ${
            isCover ? 'absolute -top-7 left-1/2 -translate-x-1/2' : 'mt-1.5'
          } ${activeWidget === 'ruler' ? 'opacity-0' : 'opacity-0 group-hover:opacity-100'}`}
        >
          PrintYourFit Quick-Draft
        </span>
      </button>

      {/* 6. BLOG / FIELD NOTES — Closed matte-black top-spiral pocket notebook resting fully on bottom-right of the desk on cover, tucked on outer right margin when open */}
      <button
        type="button"
        onClick={onOpenBlog}
        aria-label="Open Blog and Field Notes spiral notebook"
        aria-pressed={blogOpen}
        className={`group absolute z-20 flex flex-col items-center cursor-pointer transition-all duration-250 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f1f3f6] rounded-sm ${
          isCover
            ? 'hidden md:flex right-[28px] lg:right-[48px] xl:right-[112px] 2xl:right-[138px] bottom-[26px] lg:bottom-[32px] rotate-[12deg] hover:rotate-[7deg] hover:-translate-y-2.5 hover:-translate-x-1'
            : 'hidden xl:flex right-3.5 bottom-5 rotate-[8deg] hover:rotate-[2deg] hover:-translate-y-1.5'
        } ${blogOpen ? 'opacity-25 scale-95' : 'opacity-100'}`}
      >
        <ClosedSpiralNotebook compact={!isCover} />

        <span
          className={`px-2 py-0.5 rounded bg-[#18171b]/94 text-[#f5f3ef] border border-white/15 font-mono text-[9.5px] whitespace-nowrap shadow transition-opacity duration-150 ${
            isCover ? 'absolute -top-7 left-1/2 -translate-x-1/2' : 'mt-1.5'
          } ${blogOpen ? 'opacity-0' : 'opacity-0 group-hover:opacity-100'}`}
        >
          Open Blog / Field Notes
        </span>
      </button>

      {/* 4. TOP-RIGHT — Clean Alabaster Grey wireless mouse printed with minimalist "MERX" lettering */}
      <button
        type="button"
        onClick={() => onSelectWidget('pager')}
        aria-label="Open MERX / Luxxie Dispatch"
        aria-pressed={activeWidget === 'pager'}
        className={`group absolute z-20 hidden xl:flex items-center cursor-pointer transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6A30FE] rounded-full ${
          isCover ? 'right-3.5 top-4' : 'right-4 top-3.5'
        } ${activeWidget === 'pager' ? 'scale-[1.03]' : ''}`}
      >
        {/* Small tooltip pill positioned cleanly to the left of the mouse */}
        <span
          className={`pointer-events-none absolute right-full mr-2.5 top-1/2 -translate-y-1/2 px-2.5 py-1 rounded-full bg-[#FAF9FC]/96 text-[#27272B] border border-[#27272B]/20 font-mono text-[9.5px] font-bold tracking-[0.06em] whitespace-nowrap shadow-md transition-all duration-150 ${
            activeWidget === 'pager'
              ? 'opacity-100 translate-x-0'
              : 'opacity-0 translate-x-1 group-hover:opacity-100 group-hover:translate-x-0'
          }`}
        >
          MERX / Luxxie
        </span>

        {/* Ergonomic matte Alabaster Grey wireless mouse with subtle hover lift, tilt, and deeper shadow */}
        <div
          className={`transition-all duration-200 ease-out group-hover:-translate-y-1.5 group-hover:rotate-[-5deg] ${
            activeWidget === 'pager'
              ? '-translate-y-1 rotate-[-4deg] [filter:drop-shadow(0_16px_22px_rgba(39,39,43,0.34))_drop-shadow(0_4px_8px_rgba(39,39,43,0.20))]'
              : '[filter:drop-shadow(0_8px_12px_rgba(39,39,43,0.22))_drop-shadow(0_2px_4px_rgba(39,39,43,0.14))] group-hover:[filter:drop-shadow(0_18px_24px_rgba(39,39,43,0.36))_drop-shadow(0_6px_10px_rgba(39,39,43,0.22))]'
          }`}
        >
          <MerxWirelessMouse compact={!isCover} />
        </div>
      </button>

      {/* 2. MIDDLE-RIGHT — Frosted pastel cupcake eraser */}
      <PropAnchor
        positionClass={
          isCover
            ? 'hidden xl:flex right-4 top-[46%] -translate-y-1/2'
            : 'hidden xl:flex right-4 top-[54%] -translate-y-1/2'
        }
        tooltip="Linux Cake Mini-CLI"
        active={activeWidget === 'cupcake'}
        onClick={() => onSelectWidget('cupcake')}
        ariaLabel="Open Linux Cake Mini-CLI widget"
      >
        <svg viewBox="0 0 88 94" className="w-[78px] h-[84px] drop-shadow-md" fill="none" aria-hidden="true">
          {/* Cupcake paper wrapper */}
          <path d="M20 52L27 80H61L68 52H20Z" fill="#eae7f0" stroke="#7d7694" strokeWidth="1.6" strokeLinejoin="round" />
          <path d="M32 52L35 80M44 52V80M56 52L53 80" stroke="#b5aec9" strokeWidth="1.1" />
          {/* Swirled pastel frosting dome */}
          <path
            d="M16 52C16 42 26 38 28 32C30 24 58 24 60 32C62 38 72 42 72 52C64 56 54 54 44 56C34 54 24 56 16 52Z"
            fill="#FB89CC"
            stroke="#9F4CFD"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <path
            d="M28 33C32 22 40 16 48 18C56 20 58 28 60 33"
            fill="#fde6f4"
            stroke="#9F4CFD"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
          {/* Cherry eraser topper */}
          <circle cx="44" cy="14" r="6" fill="#6A30FE" stroke="#27272B" strokeWidth="1.2" />
          <circle cx="42" cy="12" r="1.6" fill="#ebe4ff" />
          {/* Pastel sprinkles */}
          <rect x="30" y="42" width="5" height="2" rx="1" transform="rotate(-18 30 42)" fill="#6A30FE" />
          <rect x="48" y="38" width="5" height="2" rx="1" transform="rotate(24 48 38)" fill="#DFDCDF" />
          <rect x="55" y="46" width="5" height="2" rx="1" transform="rotate(-12 55 46)" fill="#9F4CFD" />
          <rect x="37" y="48" width="5" height="2" rx="1" transform="rotate(14 37 48)" fill="#FAF9FC" />
        </svg>
      </PropAnchor>

      {/* MOBILE / TABLET (< xl): Mini crinkled receipt slip trigger + compact pill bar for other props */}
      <div className="flex xl:hidden items-center justify-center gap-2 flex-wrap px-2 pt-2 pb-1.5 z-30">
        <button
          type="button"
          onClick={() => onSelectWidget('printer')}
          aria-label="Uncrumple DISPATCH.EXE Studio Receipt"
          aria-pressed={activeWidget === 'printer'}
          className={`relative thermal-crumpled-shadow cursor-pointer transition-transform hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6A30FE] ${
            isCover ? 'md:hidden' : ''
          } ${activeWidget === 'printer' ? 'scale-105 rotate-[-1deg]' : 'rotate-[-5deg]'}`}
        >
          <HoloStarSticker className="absolute -top-2 -left-2 w-5 h-5 z-20 rotate-[-12deg]" />
          <div className="thermal-crumpled-paper thermal-crumpled-clip px-2.5 py-1.5 flex items-center gap-1.5">
            <HalftoneReceiptPortrait className="w-5 h-6 border border-black/10 shrink-0" />
            <span className="thermal-stamp-ink text-[9.5px] font-bold whitespace-nowrap">
              DISPATCH
            </span>
          </div>
        </button>

        {PROP_PILLS.map((pill) => {
          const active = activeWidget === pill.id;
          return (
            <button
              key={pill.id}
              type="button"
              onClick={() => onSelectWidget(pill.id)}
              className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-full font-mono text-[10.5px] border shadow-xs cursor-pointer transition-colors whitespace-nowrap ${
                isCover && (pill.id === 'ruler' || pill.id === 'key') ? 'md:hidden' : ''
              } ${
                active
                  ? 'bg-[#27272B] text-[#FAF9FC] border-[#27272B]'
                  : 'bg-[#FAF9FC]/92 text-[#27272B] border-[#27272B]/20 hover:bg-white'
              }`}
              aria-pressed={active}
            >
              <span aria-hidden="true">{pill.emoji}</span>
              <span>{pill.label}</span>
            </button>
          );
        })}

        <button
          type="button"
          onClick={onOpenBlog}
          className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-full font-mono text-[10.5px] border shadow-xs cursor-pointer transition-colors whitespace-nowrap ${
            isCover ? 'md:hidden' : ''
          } ${
            blogOpen
              ? 'bg-[#1b1a1f] text-[#f5f3ef] border-[#1b1a1f]'
              : 'bg-[#1b1a1f]/90 text-[#f5f3ef] border-white/15 hover:bg-[#1b1a1f]'
          }`}
          aria-pressed={blogOpen}
        >
          <span aria-hidden="true">📓</span>
          <span>Blog</span>
        </button>
      </div>
    </>
  );
}

function MerxWirelessMouse({ compact = false }: { compact?: boolean }) {
  const uid = useId();
  const bodyGrad = `${uid}-body`;
  const rimGrad = `${uid}-rim`;
  const wheelGrad = `${uid}-wheel`;
  const glossGrad = `${uid}-gloss`;

  return (
    <svg
      viewBox="0 0 92 146"
      className={`block select-none ${compact ? 'w-[70px] h-[112px]' : 'w-[88px] h-[140px]'}`}
      fill="none"
      aria-hidden="true"
    >
      <defs>
        {/* Cool Alabaster Grey matte shell harmonized with Shadow Grey & Electric Indigo */}
        <linearGradient id={bodyGrad} x1="16" y1="12" x2="78" y2="136" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#f8f7fa" />
          <stop offset="38%" stopColor="#ebe9ef" />
          <stop offset="78%" stopColor="#dfdcdf" />
          <stop offset="100%" stopColor="#cbc7d4" />
        </linearGradient>

        {/* Subtle contoured base rim shading */}
        <linearGradient id={rimGrad} x1="8" y1="20" x2="84" y2="130" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.95" />
          <stop offset="50%" stopColor="#ccc7d6" stopOpacity="0.58" />
          <stop offset="100%" stopColor="#8d879c" stopOpacity="0.6" />
        </linearGradient>

        {/* Sculpted cool-slate scroll wheel */}
        <linearGradient id={wheelGrad} x1="41" y1="24" x2="51" y2="54" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#c4bfd0" />
          <stop offset="45%" stopColor="#dedae6" />
          <stop offset="100%" stopColor="#9c96ad" />
        </linearGradient>

        {/* Soft diffused highlight on left palm curve */}
        <radialGradient id={glossGrad} cx="0.34" cy="0.28" r="0.62">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.72" />
          <stop offset="55%" stopColor="#f3ecff" stopOpacity="0.16" />
          <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Main ergonomic wireless mouse silhouette */}
      <path
        d="M46 6 C68 6 82 22 84 48 C86 78 86 106 81 124 C77 137 64 142 46 142 C28 142 15 137 11 124 C6 106 6 78 8 48 C10 22 24 6 46 6 Z"
        fill={`url(#${bodyGrad})`}
        stroke={`url(#${rimGrad})`}
        strokeWidth="1.6"
      />

      {/* Soft dome sheen */}
      <path
        d="M46 8 C66 8 80 23 82 48 C84 76 84 104 79 122 C75 135 63 140 46 140 C29 140 17 135 13 122 C8 104 8 76 10 48 C12 23 26 8 46 8 Z"
        fill={`url(#${glossGrad})`}
      />

      {/* Fine top-edge seam between left & right click buttons */}
      <line x1="46" y1="8.5" x2="46" y2="62" stroke="#7c768c" strokeWidth="1.2" strokeLinecap="round" opacity="0.58" />

      {/* Subtle scroll-wheel recessed housing well */}
      <rect
        x="38.5"
        y="22.5"
        width="15"
        height="31"
        rx="7.5"
        fill="#b4aec2"
        fillOpacity="0.5"
        stroke="#7e788e"
        strokeWidth="0.9"
        strokeOpacity="0.45"
      />

      {/* Rounded tactile scroll wheel */}
      <rect
        x="41"
        y="25.5"
        width="10"
        height="24.5"
        rx="5"
        fill={`url(#${wheelGrad})`}
        stroke="#6d677d"
        strokeWidth="0.85"
      />
      {/* Delicate horizontal wheel grip ticks */}
      <g stroke="#6c667d" strokeWidth="0.65" strokeOpacity="0.45">
        <line x1="42.6" y1="31" x2="49.4" y2="31" />
        <line x1="42.6" y1="35" x2="49.4" y2="35" />
        <line x1="42.6" y1="39" x2="49.4" y2="39" />
        <line x1="42.6" y1="43" x2="49.4" y2="43" />
      </g>

      {/* Dark minimalist MERX lettering printed gently on the palm rest */}
      <text
        x="46"
        y="108"
        textAnchor="middle"
        fill="#27272B"
        fillOpacity="0.9"
        fontFamily="Courier Prime, ui-monospace, monospace"
        fontSize="14.5"
        fontWeight="700"
        letterSpacing="1.6"
      >
        MERX
      </text>

      {/* Faint lower palm edge shadow for 3D curvature */}
      <path
        d="M15 124 C22 135 33 139 46 139 C59 139 70 135 77 124"
        stroke="rgba(39,39,43,0.24)"
        strokeWidth="1.4"
        strokeLinecap="round"
        fill="none"
      />
    </svg>
  );
}

function GitHubbyFloppyCharm({ compact = false }: { compact?: boolean }) {
  const uid = useId();
  const shellGrad = `${uid}-shell`;
  const shutterGrad = `${uid}-shutter`;
  const claspGrad = `${uid}-clasp`;
  const sheenGrad = `${uid}-sheen`;
  const clipBody = `${uid}-clip`;

  return (
    <div
      className={`relative select-none ${compact ? 'w-[80px]' : 'w-[124px]'}`}
      style={{
        filter:
          'drop-shadow(0 16px 20px rgba(34, 24, 30, 0.34)) drop-shadow(0 4px 6px rgba(34, 24, 30, 0.2))',
      }}
    >
      <svg
        viewBox="0 0 132 168"
        className="w-full h-auto block overflow-visible"
        fill="none"
        aria-hidden="true"
      >
        <defs>
          {/* Pastel translucent Y2K shell gradient harmonized with pink passport & sky-cyan reference */}
          <linearGradient id={shellGrad} x1="20" y1="54" x2="112" y2="156" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#cceeff" stopOpacity="0.96" />
            <stop offset="48%" stopColor="#94dafc" stopOpacity="0.95" />
            <stop offset="100%" stopColor="#72c2f7" stopOpacity="0.97" />
          </linearGradient>

          {/* Deep royal indigo-cobalt sliding shutter */}
          <linearGradient id={shutterGrad} x1="48" y1="53" x2="86" y2="95" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#141da6" />
            <stop offset="55%" stopColor="#1d28c2" />
            <stop offset="100%" stopColor="#0f1582" />
          </linearGradient>

          {/* Pastel baby-blue plastic/coated lobster clasp */}
          <linearGradient id={claspGrad} x1="50" y1="4" x2="72" y2="48" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#cde9ff" />
            <stop offset="50%" stopColor="#a7d7fa" />
            <stop offset="100%" stopColor="#85c1f0" />
          </linearGradient>

          {/* Glossy diagonal acrylic light sweep */}
          <linearGradient id={sheenGrad} x1="12" y1="52" x2="122" y2="156" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.58" />
            <stop offset="28%" stopColor="#ffffff" stopOpacity="0.16" />
            <stop offset="46%" stopColor="#f9c2e8" stopOpacity="0.12" />
            <stop offset="72%" stopColor="#ffffff" stopOpacity="0" />
            <stop offset="100%" stopColor="#ffffff" stopOpacity="0.34" />
          </linearGradient>

          <clipPath id={clipBody}>
            <path d="M22 54 H103 L113 64 V88 H118 V116 H123 V133 H114 V154 Q114 157 111 157 H21 Q18 157 18 154 V134 H9 V117 H15 V94 H19 V60 Q19 54 22 54 Z" />
          </clipPath>
        </defs>

        {/* ---- 1. CLEAR DIE-CUT ACRYLIC BORDER (hugging stepped silhouette + top tab) ---- */}
        <path
          d="M52 46 Q52 38 66 38 Q80 38 80 46 L104 46 Q110 46 114 51 L119 57 Q122 61 122 67 V80 H125 Q128 80 128 84 V109 Q132 111 132 116 V133 Q132 139 125 140 H121 V154 Q121 163 112 163 H20 Q11 163 11 154 V141 H7 Q2 141 2 135 V116 Q2 110 8 109 V92 Q8 87 12 86 V60 Q12 46 25 46 Z"
          fill="rgba(248, 251, 255, 0.56)"
          stroke="rgba(255, 255, 255, 0.92)"
          strokeWidth="2.2"
          strokeLinejoin="round"
        />
        {/* Subtle outer acrylic thickness rim */}
        <path
          d="M52 46 Q52 38 66 38 Q80 38 80 46 L104 46 Q110 46 114 51 L119 57 Q122 61 122 67 V80 H125 Q128 80 128 84 V109 Q132 111 132 116 V133 Q132 139 125 140 H121 V154 Q121 163 112 163 H20 Q11 163 11 154 V141 H7 Q2 141 2 135 V116 Q2 110 8 109 V92 Q8 87 12 86 V60 Q12 46 25 46 Z"
          stroke="rgba(168, 198, 224, 0.55)"
          strokeWidth="1"
          fill="none"
          strokeLinejoin="round"
        />

        {/* ---- 2. TOP PASTEL LOBSTER CLASP & SWIVEL JUMP RING ---- */}
        <g transform="translate(-2, 0)">
          {/* Main teardrop clasp body */}
          <path
            d="M57 12 C57 4 70 4 70 12 V26 H57 Z"
            fill="none"
            stroke={`url(#${claspGrad})`}
            strokeWidth="4.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Left spring latch edge */}
          <rect x="53.5" y="13" width="3.8" height="12" rx="1.8" fill="#a2d3f7" stroke="#6aa9db" strokeWidth="0.6" />
          {/* Clasp collar block */}
          <rect x="54.5" y="23" width="18" height="11" rx="2.8" fill={`url(#${claspGrad})`} stroke="#6aa9db" strokeWidth="0.9" />
          <circle cx="59.5" cy="28.5" r="1.5" fill="#467aa6" />
          {/* Swivel ring */}
          <ellipse cx="63.5" cy="37.5" rx="8.5" ry="6.2" fill="none" stroke={`url(#${claspGrad})`} strokeWidth="3.6" />
          <ellipse cx="63.5" cy="37.5" rx="8.5" ry="6.2" fill="none" stroke="#6aa9db" strokeWidth="0.7" />
          {/* Small connector jump ring going into acrylic top tab hole */}
          <path
            d="M66.5 41.5 C71 42.5 72.5 47 69.5 49.5"
            stroke="#92c8f2"
            strokeWidth="2.8"
            strokeLinecap="round"
            fill="none"
          />
        </g>

        {/* Acrylic top tab punch hole */}
        <circle cx="67.5" cy="48.5" r="2.8" fill="rgba(223, 220, 223, 0.72)" stroke="rgba(168, 198, 224, 0.65)" strokeWidth="0.8" />

        {/* ---- 3. STEPPED / GLITCHY FLOPPY DISK BODY ---- */}
        <path
          d="M22 54 H103 L113 64 V88 H118 V116 H123 V133 H114 V154 Q114 157 111 157 H21 Q18 157 18 154 V134 H9 V117 H15 V94 H19 V60 Q19 54 22 54 Z"
          fill={`url(#${shellGrad})`}
          stroke="#1934b8"
          strokeWidth="1.9"
          strokeLinejoin="round"
        />

        {/* Subtle translucent internal magnetic disk platter visible inside shell */}
        <g clipPath={`url(#${clipBody})`}>
          <circle cx="66" cy="108" r="44" fill="#dff5ff" fillOpacity="0.62" />
          <circle cx="66" cy="108" r="16" fill="#64a8eb" fillOpacity="0.58" stroke="#2244c4" strokeWidth="0.8" strokeOpacity="0.35" />
          <circle cx="66" cy="108" r="8.5" fill="#dff5ff" fillOpacity="0.72" />

          {/* Corner technical micro-details echoing the reference */}
          <rect x="20" y="61" width="10" height="7" rx="1" fill="#46a3eb" fillOpacity="0.32" stroke="#1e4ac7" strokeWidth="0.7" />
          <circle cx="24" cy="74" r="2.2" fill="none" stroke="#1e4ac7" strokeWidth="0.8" opacity="0.55" />
          <circle cx="106" cy="72" r="2.2" fill="none" stroke="#1e4ac7" strokeWidth="0.8" opacity="0.55" />

          {/* Side glitch step color bars */}
          <rect x="11" y="119" width="7" height="13" fill="#2aa3f5" fillOpacity="0.62" />
          <rect x="114" y="118" width="7" height="13" fill="#2aa3f5" fillOpacity="0.62" />
          <rect x="111" y="88" width="5" height="24" fill="#3bb1ff" fillOpacity="0.62" />
          <rect x="17" y="79" width="5" height="14" fill="#3bb1ff" fillOpacity="0.55" />

          {/* Lower cobalt trim strip */}
          <rect x="18" y="143" width="96" height="15" fill="#2a94f0" fillOpacity="0.65" />

          {/* Bottom write-protect corner square notches */}
          <rect x="23" y="145" width="7.5" height="8" rx="0.8" fill="#49b5ff" stroke="#15269e" strokeWidth="1.2" />
          <rect x="100" y="145" width="7.5" height="8" rx="0.8" fill="#49b5ff" stroke="#15269e" strokeWidth="1.2" />

          {/* Glossy diagonal edge highlight inside body */}
          <path d="M18 54 H114 V158 H18 Z" fill={`url(#${sheenGrad})`} />
        </g>

        {/* Crisp stepped inner rim outline */}
        <path
          d="M22 54 H103 L113 64 V88 H118 V116 H123 V133 H114 V154 Q114 157 111 157 H21 Q18 157 18 154 V134 H9 V117 H15 V94 H19 V60 Q19 54 22 54 Z"
          fill="none"
          stroke="#1934b8"
          strokeWidth="1.9"
          strokeLinejoin="round"
        />

        {/* ---- 4. DEEP ROYAL COBALT SLIDING SHUTTER ---- */}
        <rect
          x="45"
          y="54"
          width="43"
          height="39"
          rx="2.5"
          fill={`url(#${shutterGrad})`}
          stroke="#0c1269"
          strokeWidth="1.4"
        />
        {/* Translucent window slot on right of shutter */}
        <rect x="69.5" y="61" width="11.5" height="25" rx="1.2" fill="#d8eeff" stroke="#0d1575" strokeWidth="1" />
        {/* Crisp top gloss band on shutter */}
        <path d="M48 56.5 H85" stroke="rgba(255,255,255,0.42)" strokeWidth="1.4" strokeLinecap="round" />

        {/* ---- 5. PASTEL-PINK & WHITE RULED LABEL STRIP ---- */}
        <g>
          {/* Subtle recessed plastic label bay */}
          <rect
            x="27"
            y="102"
            width="78"
            height="43"
            rx="3"
            fill="#fff2fb"
            stroke="#59a2e0"
            strokeWidth="0.9"
          />
          {/* Vivid pastel-pink header strip matching reference */}
          <path
            d="M27 105 Q27 102 30 102 H102 Q105 102 105 105 V112 H27 Z"
            fill="#f785cf"
          />
          {/* Subtle ruled lines */}
          <line x1="29" y1="120" x2="103" y2="120" stroke="#f0a8d7" strokeWidth="0.9" />
          <line x1="29" y1="128" x2="103" y2="128" stroke="#f0a8d7" strokeWidth="0.9" />
          <line x1="29" y1="136" x2="103" y2="136" stroke="#f0a8d7" strokeWidth="0.9" />

          {/* Subtle dainty git-branch motif on the left of the label */}
          <g stroke="#1b26a8" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <line x1="36.5" y1="116" x2="36.5" y2="133" />
            <path d="M44.5 119 C44.5 124 39.5 123 36.5 127" />
            <circle cx="36.5" cy="116.5" r="2.7" fill="#8ee3c5" stroke="#1b26a8" strokeWidth="1.4" />
            <circle cx="44.5" cy="118.5" r="2.7" fill="#f785cf" stroke="#1b26a8" strokeWidth="1.4" />
            <circle cx="36.5" cy="133" r="2.7" fill="#ffe794" stroke="#1b26a8" strokeWidth="1.4" />
          </g>

          {/* Crisp GITHUBBY label in punchy royal-indigo matching reference ink */}
          <text
            x="0"
            y="0"
            textAnchor="middle"
            fill="#1921a3"
            fontFamily="Courier Prime, monospace"
            fontSize="9.8"
            fontWeight="700"
            letterSpacing="0.1"
            transform="translate(76.5, 128) skewX(-8)"
          >
            GITHUBBY
          </text>
          {/* Tiny dainty pastel corner stars */}
          <rect x="94" y="138" width="2.2" height="2.2" fill="#f785cf" />
          <rect x="98" y="138" width="2.2" height="2.2" fill="#7ec9f7" />
        </g>

        {/* Final crisp acrylic diagonal highlight across the whole charm */}
        <path
          d="M25 56 L46 56 L22 104 L18 96 Z"
          fill="#ffffff"
          fillOpacity="0.22"
          pointerEvents="none"
        />
        <path
          d="M84 56 L102 56 L42 155 L28 155 Z"
          fill="#ffffff"
          fillOpacity="0.1"
          pointerEvents="none"
        />
      </svg>
    </div>
  );
}

function PropAnchor({
  positionClass,
  tooltip,
  active,
  onClick,
  ariaLabel,
  children,
}: {
  positionClass: string;
  tooltip: string;
  active: boolean;
  onClick: () => void;
  ariaLabel: string;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={ariaLabel}
      aria-pressed={active}
      className={`group absolute z-20 flex flex-col items-center cursor-pointer transition-transform duration-150 hover:-translate-y-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6A30FE] rounded-xl p-1 ${positionClass} ${
        active ? 'scale-105' : ''
      }`}
    >
      {children}
      {/* Clean subtle tooltip label on hover */}
      <span
        className={`mt-0.5 px-2 py-0.5 rounded bg-[#27272B]/94 text-[#FAF9FC] font-mono text-[9.5px] whitespace-nowrap shadow transition-opacity duration-150 ${
          active ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'
        }`}
      >
        {tooltip}
      </span>
    </button>
  );
}
