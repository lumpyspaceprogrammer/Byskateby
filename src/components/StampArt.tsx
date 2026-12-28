import React from 'react';
import { INK_HEX, type InkColor, type SkillStamp } from '../types/passport';

export function BowCrestEmblem({ className = 'w-28 h-24' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 140 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Delicate outer laurel/dotted halo */}
      <circle cx="70" cy="62" r="46" stroke="currentColor" strokeWidth="1" strokeDasharray="3 4" opacity="0.72" />
      <circle cx="70" cy="62" r="39" stroke="currentColor" strokeWidth="0.9" opacity="0.55" />

      {/* Ribbon bow top loops */}
      <path
        d="M70 54C56 36 33 36 32 50C31 62 50 61 70 56Z"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinejoin="round"
        fill="currentColor"
        fillOpacity="0.14"
      />
      <path
        d="M70 54C84 36 107 36 108 50C109 62 90 61 70 56Z"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinejoin="round"
        fill="currentColor"
        fillOpacity="0.14"
      />
      {/* Ribbon tails */}
      <path
        d="M64 59C55 72 47 84 44 92L54 88L58 95C61 84 65 71 69 61"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinejoin="round"
        strokeLinecap="round"
      />
      <path
        d="M76 59C85 72 93 84 96 92L86 88L82 95C79 84 75 71 71 61"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinejoin="round"
        strokeLinecap="round"
      />
      {/* Center knot heart */}
      <circle cx="70" cy="56" r="6" fill="currentColor" fillOpacity="0.22" stroke="currentColor" strokeWidth="1.8" />

      {/* Tiny four-point compass stars */}
      <path d="M70 22L72.2 28.8L79 31L72.2 33.2L70 40L67.8 33.2L61 31L67.8 28.8L70 22Z" fill="currentColor" opacity="0.92" />
      <path d="M35 76L36.3 79.7L40 81L36.3 82.3L35 86L33.7 82.3L30 81L33.7 79.7L35 76Z" fill="currentColor" opacity="0.8" />
      <path d="M105 76L106.3 79.7L110 81L106.3 82.3L105 86L103.7 82.3L100 81L103.7 79.7L105 76Z" fill="currentColor" opacity="0.8" />
    </svg>
  );
}

export function SkillStampBadge({
  stamp,
  isSelected,
  onClick,
}: {
  stamp: SkillStamp;
  isSelected: boolean;
  onClick: () => void;
}) {
  const color = INK_HEX[stamp.color];

  return (
    <button
      type="button"
      onClick={onClick}
      style={{
        ['--stamp-rot' as string]: `${stamp.rotation}deg`,
        transform: `rotate(${stamp.rotation}deg)`,
        color,
      }}
      className={`group relative flex items-center justify-center p-1 cursor-pointer transition-transform duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#6A30FE] rounded-lg hover:scale-105 ${
        isSelected ? 'scale-108 animate-stamp-pop' : ''
      }`}
      aria-pressed={isSelected}
      aria-label={`${stamp.label} — ${stamp.category}`}
    >
      <svg viewBox="0 0 116 84" className="w-[106px] h-[76px] sm:w-[114px] sm:h-[82px]" fill="none" aria-hidden="true">
        {stamp.shape === 'oval' && (
          <>
            <ellipse cx="58" cy="42" rx="51" ry="33" stroke="currentColor" strokeWidth="2.1" opacity="0.86" />
            <ellipse cx="58" cy="42" rx="45" ry="27" stroke="currentColor" strokeWidth="1" strokeDasharray="4 3" opacity="0.7" />
          </>
        )}
        {stamp.shape === 'scallop' && (
          <>
            <rect x="8" y="10" width="100" height="64" rx="22" stroke="currentColor" strokeWidth="2.1" strokeDasharray="7 3" opacity="0.88" />
            <rect x="14" y="16" width="88" height="52" rx="16" stroke="currentColor" strokeWidth="1" opacity="0.68" />
          </>
        )}
        {stamp.shape === 'ticket' && (
          <>
            <path
              d="M10 14H106V34C100 34 100 50 106 50V70H10V50C16 50 16 34 10 34V14Z"
              stroke="currentColor"
              strokeWidth="2"
              opacity="0.86"
            />
            <line x1="20" y1="22" x2="96" y2="22" stroke="currentColor" strokeWidth="0.9" strokeDasharray="2 3" opacity="0.6" />
            <line x1="20" y1="62" x2="96" y2="62" stroke="currentColor" strokeWidth="0.9" strokeDasharray="2 3" opacity="0.6" />
          </>
        )}
        {stamp.shape === 'star' && (
          <>
            <circle cx="58" cy="42" r="35" stroke="currentColor" strokeWidth="2" opacity="0.85" />
            <circle cx="58" cy="42" r="29" stroke="currentColor" strokeWidth="1" strokeDasharray="2 2.5" opacity="0.65" />
            <path d="M58 14L59.5 18L63.5 19L59.5 20L58 24L56.5 20L52.5 19L56.5 18L58 14Z" fill="currentColor" opacity="0.75" />
            <path d="M58 60L59.5 64L63.5 65L59.5 66L58 70L56.5 66L52.5 65L56.5 64L58 60Z" fill="currentColor" opacity="0.75" />
          </>
        )}
        {stamp.shape === 'heart' && (
          <>
            <rect x="14" y="12" width="88" height="60" rx="10" stroke="currentColor" strokeWidth="2" opacity="0.85" />
            <rect x="19" y="17" width="78" height="50" rx="7" stroke="currentColor" strokeWidth="0.9" strokeDasharray="3 2" opacity="0.6" />
            <path
              d="M58 27C56 23.5 50.5 24 50.5 28C50.5 31.8 55.6 34.4 58 36C60.4 34.4 65.5 31.8 65.5 28C65.5 24 60 23.5 58 27Z"
              fill="currentColor"
              opacity="0.7"
            />
          </>
        )}
      </svg>

      <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center leading-tight opacity-90 px-2 text-center">
        <span className="font-mono text-[11px] font-bold tracking-[0.12em]">
          {stamp.label}
        </span>
        <span
          className={`font-mono text-[8.5px] opacity-80 mt-0.5 ${
            stamp.sublabel.length > 10 ? 'tracking-[0.04em] text-[8px]' : 'tracking-[0.1em]'
          }`}
        >
          {stamp.sublabel}
        </span>
      </div>

      {isSelected && (
        <span
          className="absolute inset-0 rounded-xl opacity-15 pointer-events-none"
          style={{ backgroundColor: color }}
        />
      )}
    </button>
  );
}

export function ApprovedStamp({ label = 'PROJECT APPROVED', date = '2026' }: { label?: string; date?: string }) {
  return (
    <div
      className="inline-flex flex-col items-center justify-center px-3 py-1.5 border-2 rounded-md select-none pointer-events-none opacity-85"
      style={{
        borderColor: 'var(--ink-accent)',
        color: 'var(--ink-accent)',
        transform: 'rotate(-8deg)',
      }}
    >
      <span className="font-mono text-[9px] font-bold tracking-[0.16em] whitespace-nowrap">{label}</span>
      <span className="font-mono text-[8px] tracking-[0.2em] border-t border-current/40 mt-0.5 pt-0.5 whitespace-nowrap">
        ENTRY · {date}
      </span>
    </div>
  );
}

export function VisitorInkMark({
  color,
  date,
  label,
}: {
  color: InkColor;
  date: string;
  label: string;
}) {
  const hex = INK_HEX[color];
  return (
    <svg viewBox="0 0 88 52" className="w-[74px] h-[44px]" fill="none" style={{ color: hex }} aria-hidden="true">
      <ellipse cx="44" cy="26" rx="40" ry="22" stroke="currentColor" strokeWidth="1.9" strokeDasharray="5 2" opacity="0.88" />
      <ellipse cx="44" cy="26" rx="34" ry="16" stroke="currentColor" strokeWidth="0.9" opacity="0.65" />
      <text x="44" y="24" textAnchor="middle" fill="currentColor" fontFamily="Courier Prime, monospace" fontSize="8.5" fontWeight="700" letterSpacing="1.2">
        {label}
      </text>
      <text x="44" y="34" textAnchor="middle" fill="currentColor" fontFamily="Courier Prime, monospace" fontSize="6.5" letterSpacing="0.8" opacity="0.85">
        {date}
      </text>
    </svg>
  );
}

export function BoardingBarcode({ code }: { code: string }) {
  // Deterministic crisp bar pattern from passport code
  const bars: number[] = [];
  let seed = 0;
  for (let i = 0; i < code.length; i++) seed += code.charCodeAt(i) * (i + 3);
  for (let i = 0; i < 42; i++) {
    seed = (seed * 16807) % 2147483647;
    bars.push((seed % 3) + 1);
  }
  let x = 2;
  return (
    <svg viewBox="0 0 180 34" className="w-full h-8 text-[var(--ink-primary)]" aria-hidden="true">
      {bars.map((w, idx) => {
        const currentX = x;
        x += w + (idx % 3 === 0 ? 2.6 : 1.7);
        if (currentX > 176) return null;
        return (
          <rect
            key={idx}
            x={currentX}
            y={2}
            width={w === 3 ? 2.4 : w === 2 ? 1.5 : 0.9}
            height={idx % 9 === 0 ? 30 : 25}
            fill="currentColor"
            opacity="0.82"
          />
        );
      })}
    </svg>
  );
}

export function TinyHeartDoodle({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 20s-7-4.6-8.7-8.7C2 8.2 4 5 7.2 5c1.9 0 3.4 1 4.8 2.6C13.4 6 14.9 5 16.8 5 20 5 22 8.2 20.7 11.3 19 15.4 12 20 12 20Z" />
    </svg>
  );
}
