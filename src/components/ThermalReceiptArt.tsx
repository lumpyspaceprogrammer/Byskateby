import React from 'react';

export const RECEIPT_REF_IMAGE_URL =
  '/assets/aistudio/BackgroundEraser_20260814_163742232_b5f5be82.png';

/**
 * Crops the dithered monochrome halftone portrait directly out of Skate's
 * attached thermal receipt reference image so it blends authentically onto
 * our crinkled thermal paper using multiply compositing.
 */
export function HalftoneReceiptPortrait({
  className = 'w-[128px] h-[146px]',
}: {
  className?: string;
}) {
  return (
    <div
      className={`relative overflow-hidden bg-[#f2f1ed] mix-blend-multiply ${className}`}
      aria-hidden="true"
    >
      <img
        src={RECEIPT_REF_IMAGE_URL}
        alt=""
        referrerPolicy="no-referrer"
        draggable={false}
        className="pointer-events-none select-none absolute max-w-none grayscale contrast-[1.12] brightness-[1.03]"
        style={{
          width: '355%',
          left: '-130%',
          top: '-64%',
        }}
      />
      {/* Faint thermal scanline grit */}
      <div
        className="pointer-events-none absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            'repeating-linear-gradient(0deg, rgba(0,0,0,0.18) 0px, rgba(0,0,0,0.18) 1px, transparent 1px, transparent 2.5px)',
        }}
      />
    </div>
  );
}

/** Iridescent glossy holographic star sticker */
export function HoloStarSticker({
  className = 'w-12 h-12',
}: {
  className?: string;
}) {
  const gradId = React.useId();
  const shineId = React.useId();
  return (
    <svg
      viewBox="0 0 64 64"
      className={`drop-shadow-[0_2px_3px_rgba(32,20,30,0.28)] select-none pointer-events-none ${className}`}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#ffd77d" />
          <stop offset="28%" stopColor="#ff91c7" />
          <stop offset="56%" stopColor="#b9a5ff" />
          <stop offset="80%" stopColor="#86e8f2" />
          <stop offset="100%" stopColor="#d7f7a3" />
        </linearGradient>
        <linearGradient id={shineId} x1="15%" y1="0%" x2="85%" y2="100%">
          <stop offset="0%" stopColor="rgba(255,255,255,0.75)" />
          <stop offset="42%" stopColor="rgba(255,255,255,0.08)" />
          <stop offset="72%" stopColor="rgba(255,255,255,0.35)" />
          <stop offset="100%" stopColor="rgba(255,255,255,0)" />
        </linearGradient>
      </defs>
      <path
        d="M32 5 L39.5 22 L58 23.5 L44 36 L48 54.5 L32 44.5 L16 54.5 L20 36 L6 23.5 L24.5 22 Z"
        fill={`url(#${gradId})`}
        stroke="rgba(255,255,255,0.9)"
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      <path
        d="M32 9 L38 23 L53 24.5 L41.5 34.5 L44.5 49 L32 41 L19.5 49 L22.5 34.5 L11 24.5 L26 23 Z"
        fill={`url(#${shineId})`}
        stroke="rgba(120,100,150,0.22)"
        strokeWidth="0.9"
      />
    </svg>
  );
}

/** Iridescent glossy holographic heart sticker */
export function HoloHeartSticker({
  className = 'w-10 h-10',
}: {
  className?: string;
}) {
  const gradId = React.useId();
  return (
    <svg
      viewBox="0 0 60 56"
      className={`drop-shadow-[0_2px_3px_rgba(32,20,30,0.28)] select-none pointer-events-none ${className}`}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={gradId} x1="0%" y1="10%" x2="100%" y2="95%">
          <stop offset="0%" stopColor="#ffe47a" />
          <stop offset="32%" stopColor="#a4f0a8" />
          <stop offset="62%" stopColor="#92c8ff" />
          <stop offset="100%" stopColor="#e299ff" />
        </linearGradient>
      </defs>
      <path
        d="M30 50 C14 39 5 29 5 18 C5 10 11 5 18.5 5 C23.5 5 27.6 7.8 30 12 C32.4 7.8 36.5 5 41.5 5 C49 5 55 10 55 18 C55 29 46 39 30 50 Z"
        fill={`url(#${gradId})`}
        stroke="rgba(255,255,255,0.92)"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      <path
        d="M14 14 C16 10 21 9 24 11"
        stroke="rgba(255,255,255,0.8)"
        strokeWidth="2.6"
        strokeLinecap="round"
        fill="none"
      />
    </svg>
  );
}

/** Iridescent glossy holographic smiley sticker */
export function HoloSmileySticker({
  className = 'w-10 h-10',
}: {
  className?: string;
}) {
  const gradId = React.useId();
  return (
    <svg
      viewBox="0 0 60 60"
      className={`drop-shadow-[0_2px_3px_rgba(32,20,30,0.3)] select-none pointer-events-none ${className}`}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#ff9bd2" />
          <stop offset="30%" stopColor="#c5a4ff" />
          <stop offset="60%" stopColor="#8fe8ff" />
          <stop offset="85%" stopColor="#a7f5b4" />
          <stop offset="100%" stopColor="#ffe885" />
        </linearGradient>
      </defs>
      <circle
        cx="30"
        cy="30"
        r="26"
        fill={`url(#${gradId})`}
        stroke="rgba(255,255,255,0.88)"
        strokeWidth="2"
      />
      <ellipse cx="21" cy="23" rx="2.6" ry="4.5" fill="#2c242b" />
      <ellipse cx="39" cy="23" rx="2.6" ry="4.5" fill="#2c242b" />
      <path
        d="M17 34 C21 43 39 43 43 34"
        fill="none"
        stroke="#2c242b"
        strokeWidth="2.6"
        strokeLinecap="round"
      />
      <path
        d="M15 15 A20 20 0 0 1 28 9"
        fill="none"
        stroke="rgba(255,255,255,0.72)"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
    </svg>
  );
}

/** Sketchy hand-drawn blue ballpoint pen star doodle */
export function BluePenStar({ className = 'w-9 h-9' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 56 56"
      fill="none"
      className={`pointer-events-none select-none ${className}`}
      aria-hidden="true"
    >
      <path
        d="M29 5 L21 49 L49 21 L7 23 L42 47 Z"
        stroke="#213ca8"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity="0.88"
      />
      <path
        d="M28.5 7 L22 47"
        stroke="#213ca8"
        strokeWidth="0.9"
        strokeLinecap="round"
        opacity="0.45"
      />
    </svg>
  );
}

/** Sketchy hand-drawn blue ballpoint pen arrow */
export function BluePenArrow({ className = 'w-16 h-6' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 80 26"
      fill="none"
      className={`pointer-events-none select-none ${className}`}
      aria-hidden="true"
    >
      <path
        d="M4 17 C24 14 48 13 72 13"
        stroke="#213ca8"
        strokeWidth="1.5"
        strokeLinecap="round"
        opacity="0.88"
      />
      <path
        d="M60 6 L73 13 L59 21"
        stroke="#213ca8"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity="0.88"
      />
    </svg>
  );
}

/** Sketchy hand-drawn blue ballpoint pen double-loop oval */
export function BluePenCircle({ className = 'w-full h-full' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 220 44"
      preserveAspectRatio="none"
      fill="none"
      className={`pointer-events-none select-none ${className}`}
      aria-hidden="true"
    >
      <path
        d="M12 22 C14 7 68 4 114 4 C166 4 210 10 212 22 C214 35 162 40 112 40 C58 40 8 34 10 21"
        stroke="#213ca8"
        strokeWidth="1.4"
        strokeLinecap="round"
        opacity="0.85"
      />
      <path
        d="M8 24 C14 9 72 6 122 7 C174 8 214 14 210 25 C206 36 154 39 102 38 C52 37 10 31 15 19"
        stroke="#213ca8"
        strokeWidth="0.95"
        strokeLinecap="round"
        opacity="0.62"
      />
    </svg>
  );
}
