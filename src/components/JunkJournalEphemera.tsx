import React from 'react';

/**
 * Renders any individual junk-journal scrap graphic (tapes, tickets, stamps, stickers, labels).
 * Used both in the Stick drawer palette, on the open spreads, and as built-in aesthetic fullness.
 */
export function ScrapPieceGraphic({
  scrapId,
  className = 'w-full h-full',
}: {
  scrapId: string;
  className?: string;
}) {
  switch (scrapId) {
    case 'tape-lime-gingham':
      return (
        <div
          className={`${className} relative overflow-hidden shadow-[0_2px_6px_rgba(39,39,43,0.18)] opacity-[0.94]`}
          style={{
            backgroundColor: '#e8fbd0',
            backgroundImage:
              'linear-gradient(90deg, rgba(132,204,22,0.5) 50%, transparent 50%), linear-gradient(rgba(132,204,22,0.5) 50%, transparent 50%)',
            backgroundSize: '12px 12px',
            clipPath:
              'polygon(1.5% 0%, 98.5% 0%, 100% 18%, 97.8% 36%, 100% 54%, 98% 72%, 100% 90%, 98.5% 100%, 1.5% 100%, 0% 82%, 2% 62%, 0% 42%, 1.8% 22%)',
          }}
          aria-hidden="true"
        />
      );

    case 'tape-pink-gingham':
      return (
        <div
          className={`${className} relative overflow-hidden shadow-[0_2px_6px_rgba(39,39,43,0.18)] opacity-[0.93]`}
          style={{
            backgroundColor: '#ffe7f5',
            backgroundImage:
              'linear-gradient(90deg, rgba(251,137,204,0.62) 50%, transparent 50%), linear-gradient(rgba(251,137,204,0.62) 50%, transparent 50%)',
            backgroundSize: '11px 11px',
            clipPath:
              'polygon(2% 0%, 98% 0%, 100% 24%, 97.5% 50%, 100% 78%, 98.5% 100%, 1.5% 100%, 0% 74%, 2.2% 48%, 0% 22%)',
          }}
          aria-hidden="true"
        />
      );

    case 'tape-indigo-checker':
      return (
        <div
          className={`${className} relative overflow-hidden shadow-[0_2px_6px_rgba(39,39,43,0.18)] opacity-[0.9]`}
          style={{
            backgroundColor: '#f3efff',
            backgroundImage:
              'repeating-conic-gradient(rgba(106,48,254,0.52) 0% 25%, transparent 0% 50%)',
            backgroundSize: '14px 14px',
            clipPath:
              'polygon(1% 0%, 99% 0%, 100% 20%, 98% 45%, 100% 70%, 98.5% 100%, 1% 100%, 0% 78%, 2% 52%, 0% 26%)',
          }}
          aria-hidden="true"
        />
      );

    case 'tape-lace-pink':
      return (
        <svg viewBox="0 0 146 24" className={`${className} drop-shadow-[0_2px_3px_rgba(39,39,43,0.16)]`} fill="none" aria-hidden="true">
          <rect x="0" y="3" width="146" height="18" fill="#ffeaf6" fillOpacity="0.92" />
          <path
            d="M0 3 H146 M0 21 H146"
            stroke="#fb89cc"
            strokeWidth="1.2"
            strokeDasharray="3 3"
          />
          {Array.from({ length: 12 }).map((_, i) => (
            <circle key={i} cx={6 + i * 12} cy="12" r="3" fill="none" stroke="#9f4cfd" strokeOpacity="0.55" strokeWidth="1" />
          ))}
        </svg>
      );

    case 'ticket-fare-pink':
      return (
        <div
          className={`${className} relative bg-[#ffd2ec] border border-[#27272B]/22 text-[#27272B] shadow-[2px_4px_10px_rgba(39,39,43,0.22)] flex flex-col items-center justify-between py-2 px-1.5 font-mono select-none`}
          style={{
            backgroundImage: 'radial-gradient(circle at 0 50%, transparent 5px, transparent 5px)',
          }}
          aria-hidden="true"
        >
          <span className="text-[7px] tracking-[0.14em] font-bold uppercase text-[#6A30FE]">
            ADMIT ONE
          </span>
          <div className="w-full border-y border-dashed border-[#27272B]/35 py-1.5 text-center">
            <span className="block text-[10px] font-bold tracking-[0.06em] leading-none">
              FARE
            </span>
            <span className="block text-[11px] font-bold tracking-[0.04em] leading-tight">
              TICKET
            </span>
            <span className="block text-[6.5px] opacity-75 mt-0.5">TEMPE · 2026</span>
          </div>
          <span className="text-[7px] tabular-nums tracking-[0.08em]">NO. 041926</span>
        </div>
      );

    case 'ticket-airmail-blue':
      return (
        <div
          className={`${className} relative bg-[#fcfbff] border-[3px] border-transparent shadow-[2px_4px_10px_rgba(39,39,43,0.2)] flex flex-col justify-between p-2 font-mono select-none`}
          style={{
            borderImage:
              'repeating-linear-gradient(-45deg, #0E63E8 0 8px, #ffffff 8px 14px, #FF4F9E 14px 22px, #ffffff 22px 28px) 4',
          }}
          aria-hidden="true"
        >
          <div className="flex items-center justify-between">
            <span className="text-[8.5px] font-bold tracking-[0.14em] text-[#0E63E8]">
              AIR MAIL
            </span>
            <span className="text-[6.5px] text-[#FF4F9E] font-bold">PAR AVION</span>
          </div>
          <div className="border-t border-dashed border-[#27272B]/25 pt-1 flex items-center justify-between">
            <span className="text-[6.5px] text-[#595366]">PRIORITY · AZ</span>
            <span className="text-[6.5px] font-bold text-[#27272B]">2026</span>
          </div>
        </div>
      );

    case 'ticket-parcel-green':
      return (
        <div
          className={`${className} bg-[#c6f26d] border border-[#1d4ed8]/35 text-[#172554] shadow-[2px_4px_10px_rgba(39,39,43,0.22)] flex flex-col items-center justify-between py-2.5 px-1 font-mono select-none`}
          aria-hidden="true"
        >
          <span
            className="text-[7px] font-bold tracking-[0.14em] uppercase"
            style={{ writingMode: 'vertical-rl' }}
          >
            PARCEL · SB-26
          </span>
          <div className="w-7 h-px bg-[#172554]/30" />
          <span className="text-[6.5px] font-bold tabular-nums">8831</span>
        </div>
      );

    case 'ticket-receipt-mini':
      return (
        <div
          className={`${className} bg-[#fcfbf8] border border-[#27272B]/14 shadow-[2px_4px_10px_rgba(39,39,43,0.2)] px-2 py-2 flex flex-col justify-between font-mono text-[#27272B] select-none`}
          aria-hidden="true"
        >
          <div className="text-center border-b border-dashed border-[#27272B]/30 pb-1">
            <span className="block text-[7px] font-bold tracking-[0.1em]">DISPATCH.EXE</span>
            <span className="block text-[5.5px] opacity-65">EST. 2026 · TEMPE</span>
          </div>
          <div className="space-y-0.5 text-[5.5px] leading-tight my-1">
            <div className="flex justify-between"><span>COFFEE</span><span>5.50</span></div>
            <div className="flex justify-between"><span>STAMPS</span><span>4.20</span></div>
            <div className="flex justify-between"><span>ZINE ED.</span><span>12.00</span></div>
            <div className="flex justify-between font-bold border-t border-dashed border-[#27272B]/25 pt-0.5">
              <span>TOTAL</span><span>21.70</span>
            </div>
          </div>
          <div className="flex items-end justify-center gap-[1.5px] h-4 pt-1">
            {[2, 1, 3, 1, 1, 2, 3, 1, 2, 1, 2, 3, 1, 2, 1].map((w, i) => (
              <span key={i} className="bg-[#27272B] h-full" style={{ width: `${w}px` }} />
            ))}
          </div>
        </div>
      );

    case 'stamp-handmade-red':
      return (
        <div
          className={`${className} flex items-center justify-center border-2 border-dashed border-[#e11d48]/85 p-1 text-[#e11d48] font-mono select-none`}
          aria-hidden="true"
        >
          <div className="w-full h-full border border-[#e11d48]/80 flex flex-col items-center justify-center leading-none">
            <span className="text-[7px] font-bold tracking-[0.12em]">HANDMADE</span>
            <span className="text-[9px] font-bold my-0.5">★</span>
            <span className="text-[7px] font-bold tracking-[0.16em]">BY SKATE</span>
          </div>
        </div>
      );

    case 'stamp-airmail-indigo':
      return (
        <div
          className={`${className} flex flex-col items-center justify-center border-[1.5px] border-[#6A30FE]/85 text-[#6A30FE] px-2 py-1 font-mono select-none bg-[#6A30FE]/[0.05]`}
          aria-hidden="true"
        >
          <span className="text-[9px] font-bold tracking-[0.18em] leading-none">POSTED</span>
          <span className="text-[6.5px] tracking-[0.12em] mt-1">TEMPE · AZ · 2026</span>
        </div>
      );

    case 'stamp-approved-pink':
      return (
        <div
          className={`${className} flex flex-col items-center justify-center rounded-full border-2 border-[#d92d7a]/80 text-[#d92d7a] font-mono select-none`}
          aria-hidden="true"
        >
          <span className="text-[6.5px] font-bold tracking-[0.15em]">ARCHIVE</span>
          <span className="text-[11px] font-bold leading-none my-0.5">2026</span>
          <span className="text-[6px] tracking-[0.12em]">VERIFIED</span>
        </div>
      );

    case 'sticker-smiley-heart':
      return (
        <svg viewBox="0 0 92 84" className={`${className} drop-shadow-[0_4px_7px_rgba(39,39,43,0.22)]`} fill="none" aria-hidden="true">
          <path
            d="M46 76C46 76 10 54 10 28C10 15 20 7 31 7C38 7 43 11 46 16C49 11 54 7 61 7C72 7 82 15 82 28C82 54 46 76 46 76Z"
            fill="#FB89CC"
            stroke="#27272B"
            strokeWidth="5"
            strokeLinejoin="round"
          />
          <rect x="33" y="25" width="6" height="11" rx="3" fill="#27272B" />
          <rect x="53" y="25" width="6" height="11" rx="3" fill="#27272B" />
          <path d="M27 46C34 55 58 55 65 46" stroke="#27272B" strokeWidth="4.5" strokeLinecap="round" />
        </svg>
      );

    case 'sticker-sour-star':
      return (
        <svg viewBox="0 0 80 80" className={`${className} drop-shadow-[0_3px_6px_rgba(39,39,43,0.22)]`} fill="none" aria-hidden="true">
          <path
            d="M40 4 L49 27 L74 24 L56 42 L68 66 L44 55 L28 74 L27 49 L5 40 L28 31 L24 8 Z"
            fill="#C6F26D"
            stroke="#0E63E8"
            strokeWidth="3"
            strokeLinejoin="round"
          />
        </svg>
      );

    case 'sticker-lace-heart':
      return (
        <svg viewBox="0 0 100 92" className={`${className} drop-shadow-[0_3px_6px_rgba(39,39,43,0.2)]`} fill="none" aria-hidden="true">
          <path
            d="M50 84C50 84 10 58 10 30C10 15 22 6 34 6C41 6 47 10 50 16C53 10 59 6 66 6C78 6 90 15 90 30C90 58 50 84 50 84Z"
            fill="#e11d48"
            stroke="#ffe4ec"
            strokeWidth="3"
            strokeDasharray="4 3"
          />
          <path
            d="M50 70C50 70 22 51 22 31C22 22 29 17 36 17C42 17 47 20 50 26C53 20 58 17 64 17C71 17 78 22 78 31C78 51 50 70 50 70Z"
            fill="#ffd6e5"
            stroke="#e11d48"
            strokeWidth="1.5"
            strokeDasharray="2 2"
          />
        </svg>
      );

    case 'sticker-plumbob-bow':
      return (
        <svg viewBox="0 0 80 80" className={`${className} drop-shadow-[0_3px_6px_rgba(39,39,43,0.24)]`} fill="none" aria-hidden="true">
          <path d="M40 36C31 20 12 18 12 34C12 46 31 44 40 36Z" fill="#9F4CFD" stroke="#27272B" strokeWidth="2.5" />
          <path d="M40 36C49 20 68 18 68 34C68 46 49 44 40 36Z" fill="#9F4CFD" stroke="#27272B" strokeWidth="2.5" />
          <path d="M36 40L24 68L36 60L40 44Z" fill="#6A30FE" stroke="#27272B" strokeWidth="2" />
          <path d="M44 40L56 68L44 60L40 44Z" fill="#6A30FE" stroke="#27272B" strokeWidth="2" />
          <path d="M40 20L50 38L40 58L30 38Z" fill="#84cc16" stroke="#1a2e05" strokeWidth="2.2" />
          <path d="M40 20L40 58" stroke="#ecfccb" strokeWidth="1.4" />
        </svg>
      );

    case 'label-barcode-tag':
      return (
        <div
          className={`${className} relative bg-[#faf9fc] border border-[#27272B]/22 rounded-t-[20px] rounded-b-[4px] shadow-[2px_6px_14px_rgba(39,39,43,0.22)] flex flex-col items-center justify-between pt-4 pb-2.5 px-2 font-mono text-[#27272B] select-none`}
          aria-hidden="true"
        >
          <span className="w-2.5 h-2.5 rounded-full bg-[#DFDCDF] border border-[#27272B]/35 absolute top-2 left-1/2 -translate-x-1/2" />
          <span className="font-display text-[13px] font-bold tracking-tight text-[#6A30FE] mt-2">
            skate
          </span>
          <div className="w-full space-y-0.5 text-[5.5px] text-center opacity-75 border-y border-dashed border-[#27272B]/25 py-1">
            <span className="block">PASSPORT 2026</span>
            <span className="block">TEMPE, AZ</span>
          </div>
          <div className="flex items-end justify-center gap-[1.5px] h-5 w-full">
            {[2, 1, 2, 3, 1, 1, 2, 1, 3, 2, 1, 1, 2, 3, 1, 2].map((w, i) => (
              <span key={i} className="bg-[#27272B] h-full" style={{ width: `${w}px` }} />
            ))}
          </div>
        </div>
      );

    case 'label-archive-lime':
      return (
        <div
          className={`${className} bg-[#4ade80] border border-[#14532d]/30 text-[#052e16] shadow-[2px_5px_12px_rgba(39,39,43,0.2)] p-2.5 flex flex-col justify-between font-mono select-none`}
          aria-hidden="true"
        >
          <div className="space-y-1 text-[7px] font-bold tracking-[0.06em]">
            <div>ARCHIVE / 01</div>
            <div>PROJECT / 02</div>
            <div>STUDIO / 03</div>
            <div>ZINE / 04</div>
          </div>
          <div className="text-[5.5px] opacity-80 border-t border-[#052e16]/30 pt-1">
            LIMITED ED. · 2026
          </div>
        </div>
      );

    case 'label-cobalt-54782':
      return (
        <div
          className={`${className} bg-[#f8faff] border border-[#0E63E8]/30 shadow-[2px_4px_10px_rgba(39,39,43,0.2)] p-1.5 flex flex-col justify-between font-mono select-none`}
          aria-hidden="true"
        >
          <div className="bg-[#0E63E8] text-white text-[7px] font-bold px-1.5 py-0.5 flex justify-between">
            <span>PRIORITY</span>
            <span>AZ</span>
          </div>
          <div className="text-[11px] font-bold tracking-[0.08em] text-[#0E63E8] text-center leading-none">
            54782
          </div>
          <div className="h-[3px] w-full bg-[#FF62C0]/75" />
        </div>
      );

    default:
      return null;
  }
}

/**
 * Overstuffed junk-journal scraps fanning out behind Skate's untouched closed cover cutout.
 * Clicking tabs jumps directly into matching portfolio spreads.
 */
export function ClosedCoverUnderStack({
  onGoToSpread,
}: {
  onGoToSpread: (target: number) => void;
}) {
  return (
    <div className="pointer-events-none absolute inset-0 z-0" aria-hidden="false">
      {/* Top-right peeking cream card ("SKATE 2026") */}
      <button
        type="button"
        onClick={() => onGoToSpread(8)}
        title="Jump to Zine Spread"
        className="pointer-events-auto absolute -top-9 right-2 w-[92px] h-[112px] bg-[#faf9fc] border border-[#27272B]/18 shadow-[0_8px_18px_rgba(39,39,43,0.22)] rounded-[2px] flex flex-col items-end justify-start p-2 transition-transform duration-200 hover:-translate-y-2 cursor-pointer"
        style={{ transform: 'rotate(7deg)' }}
      >
        <span className="font-mono text-[7.5px] font-bold tracking-[0.1em] text-[#27272B] uppercase leading-tight text-right">
          ISSUE 01<br />ZINE · 26
        </span>
        <span className="mt-auto text-[#6A30FE] font-mono text-[7px] font-bold">p.16 →</span>
      </button>

      {/* Right peeking white/lilac shipping slip */}
      <button
        type="button"
        onClick={() => onGoToSpread(2)}
        title="Jump to Bio & Passport ID"
        className="pointer-events-auto absolute top-8 -right-[56px] w-[78px] h-[196px] bg-[#f7f4ff] border border-[#6A30FE]/28 shadow-[4px_8px_18px_rgba(39,39,43,0.2)] flex flex-col justify-between p-2 transition-transform duration-200 hover:translate-x-2 cursor-pointer"
        style={{ transform: 'rotate(2.2deg)' }}
      >
        <span
          className="font-mono text-[8px] font-bold tracking-[0.14em] text-[#6A30FE] uppercase self-end"
          style={{ writingMode: 'vertical-rl' }}
        >
          ID · SB-2026-0419
        </span>
        <span className="w-full h-1.5 bg-[#FB89CC]" />
      </button>

      {/* Bright acid-lime gingham tape sticking boldly out top-right */}
      <div
        className="pointer-events-none absolute top-[54px] -right-[76px] w-[108px] h-[22px]"
        style={{ transform: 'rotate(-1.5deg)' }}
      >
        <ScrapPieceGraphic scrapId="tape-lime-gingham" />
      </div>

      {/* Hanging white barcode tag dangling past right middle */}
      <div
        className="pointer-events-none absolute top-[122px] -right-[48px] w-[74px] h-[108px]"
        style={{ transform: 'rotate(6deg)' }}
      >
        <ScrapPieceGraphic scrapId="label-barcode-tag" />
      </div>

      {/* Pink airmail envelope peeking behind right-lower side */}
      <button
        type="button"
        onClick={() => onGoToSpread(9)}
        title="Jump to Boarding Pass Contact"
        className="pointer-events-auto absolute top-[210px] -right-[62px] w-[86px] h-[156px] bg-[#ffd2ec] border border-[#27272B]/18 shadow-[4px_8px_16px_rgba(39,39,43,0.22)] flex flex-col justify-end p-2 transition-transform duration-200 hover:translate-x-2 cursor-pointer"
        style={{ transform: 'rotate(-3deg)' }}
      >
        <span
          className="font-mono text-[7px] font-bold tracking-[0.14em] text-[#27272B] uppercase self-end"
          style={{ writingMode: 'vertical-rl' }}
        >
          AIR MAIL · RSVP
        </span>
      </button>

      {/* Blue checkered scrap peeking bottom-right */}
      <div
        className="pointer-events-none absolute bottom-[26px] -right-[50px] w-[62px] h-[104px] shadow-[3px_6px_12px_rgba(39,39,43,0.2)]"
        style={{
          transform: 'rotate(8deg)',
          backgroundColor: '#e0e7ff',
          backgroundImage:
            'repeating-conic-gradient(rgba(14,99,232,0.58) 0% 25%, rgba(251,137,204,0.4) 0% 50%)',
          backgroundSize: '14px 14px',
        }}
      />

      {/* Indigo ticket tab peeking from left edge */}
      <button
        type="button"
        onClick={() => onGoToSpread(4)}
        title="Jump to PrintYourFit"
        className="pointer-events-auto absolute top-[156px] -left-[34px] w-[52px] h-[74px] bg-[#C6F26D] border border-[#0E63E8]/35 shadow-[-3px_6px_12px_rgba(39,39,43,0.18)] flex items-center justify-center transition-transform duration-200 hover:-translate-x-2 cursor-pointer"
        style={{ transform: 'rotate(-5deg)' }}
      >
        <span
          className="font-mono text-[7px] font-bold tracking-[0.12em] text-[#0E63E8] uppercase"
          style={{ writingMode: 'vertical-rl' }}
        >
          DST-01
        </span>
      </button>

      {/* Pink gingham tape sticking out top-left */}
      <div
        className="pointer-events-none absolute top-[68px] -left-[46px] w-[72px] h-[18px]"
        style={{ transform: 'rotate(3deg)' }}
      >
        <ScrapPieceGraphic scrapId="tape-pink-gingham" />
      </div>

      {/* Bottom peeking Polaroid corner + receipt strip */}
      <div
        className="pointer-events-none absolute -bottom-7 left-[22px] w-[96px] h-[44px] bg-[#fcfbf8] border border-[#27272B]/15 shadow-[0_6px_14px_rgba(39,39,43,0.2)] flex items-center justify-center font-mono text-[6.5px] text-[#595366]"
        style={{ transform: 'rotate(-4deg)' }}
      >
        NO. 0419 · 2026
      </div>
      <div
        className="pointer-events-none absolute -bottom-9 left-[126px] w-[82px] h-[46px] bg-white border border-[#27272B]/15 shadow-[0_6px_14px_rgba(39,39,43,0.2)] p-1"
        style={{ transform: 'rotate(3.5deg)' }}
      >
        <div className="w-full h-full bg-[#DFDCDF] overflow-hidden">
          <img
            src="/assets/aistudio/PYF_PAGES-1794449210089_50318954.webp"
            alt=""
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-top opacity-90"
          />
        </div>
      </div>

      {/* Purple lace peek under bottom-right */}
      <div
        className="pointer-events-none absolute -bottom-6 right-[32px] w-[112px] h-[22px]"
        style={{ transform: 'rotate(-2deg)' }}
      >
        <ScrapPieceGraphic scrapId="tape-lace-pink" />
      </div>
    </div>
  );
}

/**
 * Dynamic overhanging tabs, envelopes, tickets, and gingham tapes peeking OUT from beneath the open spread.
 * Tabs naturally shift from the right side to the left side as the user flips forward through the book!
 */
export function SpreadEdgeOverflow({
  spread,
  onGoToSpread,
}: {
  spread: number;
  onGoToSpread: (target: number) => void;
}) {
  const showLeftParcel = spread >= 2;
  const showLeftPink = spread >= 4;
  const showLeftBlue = spread >= 6;
  const showRightTag = spread <= 2;
  const showRightEnvelope = spread <= 7;
  const showRightGingham = spread <= 8;

  return (
    <div className="pointer-events-none absolute inset-0 z-0" aria-hidden="false">
      {/* LEFT OVERHANGING STACK (grows as you flip forward!) */}
      {showLeftParcel && (
        <button
          type="button"
          onClick={() => onGoToSpread(1)}
          title="Jump to Intro"
          className="pointer-events-auto absolute top-[62px] -left-[46px] w-[62px] h-[180px] bg-[#C6F26D] border border-[#0E63E8]/35 shadow-[-4px_8px_16px_rgba(39,39,43,0.18)] flex flex-col justify-between p-1.5 transition-transform duration-200 hover:-translate-x-1.5 cursor-pointer"
          style={{ transform: 'rotate(-1.8deg)' }}
        >
          <span
            className="font-mono text-[7px] font-bold tracking-[0.14em] text-[#0E63E8] uppercase"
            style={{ writingMode: 'vertical-rl' }}
          >
            ARCHIVED · 2026
          </span>
          <span className="font-mono text-[7px] font-bold text-[#14532d]">01</span>
        </button>
      )}

      {showLeftPink && (
        <div
          className="pointer-events-none absolute top-[210px] -left-[60px] w-[76px] h-[158px] bg-[#ffd2ec] border border-[#27272B]/15 shadow-[-4px_8px_16px_rgba(39,39,43,0.18)] flex items-end p-2"
          style={{ transform: 'rotate(-4deg)' }}
        >
          <span className="font-mono text-[6.5px] font-bold text-[#6A30FE] tracking-[0.12em]">
            p.08
          </span>
        </div>
      )}

      {showLeftBlue && (
        <div
          className="pointer-events-none absolute bottom-[34px] -left-[42px] w-[66px] h-[126px] shadow-[-3px_6px_14px_rgba(39,39,43,0.2)]"
          style={{
            transform: 'rotate(-7deg)',
            backgroundColor: '#e0e7ff',
            backgroundImage:
              'repeating-conic-gradient(rgba(14,99,232,0.52) 0% 25%, rgba(251,137,204,0.42) 0% 50%)',
            backgroundSize: '14px 14px',
          }}
        />
      )}

      {/* Left protruding gingham tape tab */}
      <div
        className="pointer-events-none absolute top-[18px] -left-[52px] w-[78px] h-[18px]"
        style={{ transform: 'rotate(-2deg)' }}
      >
        <ScrapPieceGraphic scrapId={spread % 2 === 0 ? 'tape-lime-gingham' : 'tape-pink-gingham'} />
      </div>

      {/* Bottom-left protruding photo/ticket stub */}
      <div
        className="pointer-events-none absolute -bottom-7 left-[64px] w-[86px] h-[40px] bg-[#faf9fc] border border-[#27272B]/15 shadow-[0_6px_12px_rgba(39,39,43,0.18)] flex items-center justify-center font-mono text-[7px] font-bold text-[#6A30FE]"
        style={{ transform: 'rotate(-3deg)' }}
      >
        SB · 2026
      </div>

      {/* RIGHT OVERHANGING STACK (thins out as you approach the end!) */}
      {showRightTag && (
        <div
          className="pointer-events-none absolute top-[110px] -right-[56px] w-[74px] h-[112px]"
          style={{ transform: 'rotate(7deg)' }}
        >
          <ScrapPieceGraphic scrapId="label-barcode-tag" />
        </div>
      )}

      {showRightEnvelope && (
        <button
          type="button"
          onClick={() => onGoToSpread(9)}
          title="Jump to Boarding Pass Contact"
          className="pointer-events-auto absolute top-[188px] -right-[62px] w-[82px] h-[168px] bg-[#ffd2ec] border border-[#27272B]/18 shadow-[4px_8px_18px_rgba(39,39,43,0.2)] flex flex-col justify-between p-2 transition-transform duration-200 hover:translate-x-1.5 cursor-pointer"
          style={{ transform: 'rotate(2.8deg)' }}
        >
          <span className="font-mono text-[6.5px] font-bold text-[#27272B] bg-[#fde047] px-1 py-0.5 self-end">
            RSVP
          </span>
          <span
            className="font-mono text-[7px] font-bold tracking-[0.14em] text-[#6A30FE] self-end"
            style={{ writingMode: 'vertical-rl' }}
          >
            BOARDING PASS →
          </span>
        </button>
      )}

      {/* Top-right peeking card ("SEASON / ISSUE") */}
      <button
        type="button"
        onClick={() => onGoToSpread(8)}
        title="Jump to Zine Spread"
        className="pointer-events-auto absolute -top-9 right-[24px] w-[96px] h-[64px] bg-[#faf9fc] border border-[#27272B]/16 shadow-[0_6px_14px_rgba(39,39,43,0.18)] p-2 flex flex-col justify-start transition-transform duration-200 hover:-translate-y-1.5 cursor-pointer"
        style={{ transform: 'rotate(5deg)' }}
      >
        <span className="font-mono text-[7px] font-bold tracking-[0.12em] text-[#27272B] uppercase">
          Zine · p.16
        </span>
        <span className="w-full h-1 bg-[#C6F26D] mt-1" />
      </button>

      {showRightGingham && (
        <div
          className="pointer-events-none absolute top-[34px] -right-[76px] w-[112px] h-[22px]"
          style={{ transform: 'rotate(1.5deg)' }}
        >
          <ScrapPieceGraphic scrapId="tape-lime-gingham" />
        </div>
      )}

      {/* Right-bottom gingham checker scrap */}
      {spread <= 8 && (
        <div
          className="pointer-events-none absolute bottom-[14px] -right-[46px] w-[58px] h-[108px] shadow-[3px_6px_12px_rgba(39,39,43,0.2)]"
          style={{
            transform: 'rotate(6deg)',
            backgroundColor: '#e0e7ff',
            backgroundImage:
              'repeating-conic-gradient(rgba(14,99,232,0.52) 0% 25%, rgba(251,137,204,0.42) 0% 50%)',
            backgroundSize: '13px 13px',
          }}
        />
      )}

      {/* Bottom-right fare ticket stub peeking beneath cover */}
      <div
        className="pointer-events-none absolute -bottom-7 right-[112px] w-[96px] h-[36px] bg-[#ffd2ec] border border-[#27272B]/18 shadow-[0_6px_12px_rgba(39,39,43,0.16)] flex items-center justify-center font-mono text-[6.5px] font-bold tracking-[0.1em] text-[#27272B]"
        style={{ transform: 'rotate(2.4deg)' }}
      >
        ADMIT ONE · 2026
      </div>
    </div>
  );
}

/**
 * Curated chaotic-but-aesthetic junk-journal collage accents baked into each spread's margins.
 * Strictly pointer-events-none and carefully positioned around edges so all text & links stay readable.
 */
export function BuiltInSpreadDecor({
  spread,
  side,
}: {
  spread: number;
  side: 'left' | 'right';
}) {
  // Spread 1: Intro & Contents
  if (spread === 1 && side === 'left') {
    return (
      <>
        <div className="pointer-events-none absolute -top-2.5 right-10 w-[86px] h-[18px] z-20" style={{ transform: 'rotate(2.5deg)' }}>
          <ScrapPieceGraphic scrapId="tape-pink-gingham" />
        </div>
        <div className="pointer-events-none absolute bottom-16 right-5 w-[64px] h-[64px] z-20 opacity-85" style={{ transform: 'rotate(-10deg)' }}>
          <ScrapPieceGraphic scrapId="stamp-handmade-red" />
        </div>
        <div className="pointer-events-none absolute top-[185px] -right-3 w-[38px] h-[38px] z-20" style={{ transform: 'rotate(14deg)' }}>
          <ScrapPieceGraphic scrapId="sticker-sour-star" />
        </div>
      </>
    );
  }
  if (spread === 1 && side === 'right') {
    return (
      <>
        <div className="pointer-events-none absolute -top-2.5 left-12 w-[92px] h-[18px] z-20" style={{ transform: 'rotate(-2deg)' }}>
          <ScrapPieceGraphic scrapId="tape-lime-gingham" />
        </div>
        <div className="pointer-events-none absolute top-4 right-14 w-[76px] h-[44px] z-20 opacity-80" style={{ transform: 'rotate(7deg)' }}>
          <ScrapPieceGraphic scrapId="stamp-airmail-indigo" />
        </div>
        <div className="pointer-events-none absolute bottom-9 right-10 w-[40px] h-[40px] z-20" style={{ transform: 'rotate(-8deg)' }}>
          <ScrapPieceGraphic scrapId="sticker-plumbob-bow" />
        </div>
      </>
    );
  }

  // Spread 2: ID & Bio
  if (spread === 2 && side === 'left') {
    return (
      <>
        <div className="pointer-events-none absolute top-11 left-3 w-[74px] h-[44px] z-20" style={{ transform: 'rotate(-7deg)' }}>
          <ScrapPieceGraphic scrapId="label-cobalt-54782" />
        </div>
        <div className="pointer-events-none absolute bottom-14 right-4 w-[58px] h-[54px] z-20" style={{ transform: 'rotate(11deg)' }}>
          <ScrapPieceGraphic scrapId="sticker-smiley-heart" />
        </div>
        <div className="pointer-events-none absolute top-14 -right-2 w-[48px] h-[100px] z-20 opacity-90" style={{ transform: 'rotate(4deg)' }}>
          <ScrapPieceGraphic scrapId="ticket-parcel-green" />
        </div>
      </>
    );
  }
  if (spread === 2 && side === 'right') {
    return (
      <>
        <div className="pointer-events-none absolute top-10 right-4 w-[58px] h-[58px] z-20 opacity-80" style={{ transform: 'rotate(9deg)' }}>
          <ScrapPieceGraphic scrapId="stamp-approved-pink" />
        </div>
        <div className="pointer-events-none absolute bottom-14 left-5 w-[104px] h-[18px] z-20" style={{ transform: 'rotate(-2deg)' }}>
          <ScrapPieceGraphic scrapId="tape-indigo-checker" />
        </div>
      </>
    );
  }

  // Spread 3: Visas & Craft
  if (spread === 3 && side === 'left') {
    return (
      <>
        <div className="pointer-events-none absolute -top-2 left-10 w-[86px] h-[16px] z-20" style={{ transform: 'rotate(-2.5deg)' }}>
          <ScrapPieceGraphic scrapId="tape-lace-pink" />
        </div>
        <div className="pointer-events-none absolute bottom-[88px] right-4 w-[46px] h-[46px] z-20" style={{ transform: 'rotate(12deg)' }}>
          <ScrapPieceGraphic scrapId="sticker-sour-star" />
        </div>
      </>
    );
  }
  if (spread === 3 && side === 'right') {
    return (
      <>
        <div className="pointer-events-none absolute -top-2 right-10 w-[92px] h-[18px] z-20" style={{ transform: 'rotate(3deg)' }}>
          <ScrapPieceGraphic scrapId="tape-lime-gingham" />
        </div>
        <div className="pointer-events-none absolute bottom-12 right-3 w-[68px] h-[36px] z-20 opacity-75" style={{ transform: 'rotate(-8deg)' }}>
          <ScrapPieceGraphic scrapId="stamp-airmail-indigo" />
        </div>
      </>
    );
  }

  // Spreads 4–7: Project destinations — bespoke tactile corners for each!
  if (spread >= 4 && spread <= 7) {
    if (side === 'left') {
      const leftTape =
        spread === 4
          ? 'tape-pink-gingham'
          : spread === 5
          ? 'tape-lime-gingham'
          : spread === 6
          ? 'tape-indigo-checker'
          : 'tape-lace-pink';
      return (
        <>
          <div className="pointer-events-none absolute -top-2 right-8 w-[96px] h-[18px] z-20" style={{ transform: 'rotate(1.8deg)' }}>
            <ScrapPieceGraphic scrapId={leftTape} />
          </div>
          <div className="pointer-events-none absolute bottom-8 right-5 w-[64px] h-[40px] z-20 opacity-85" style={{ transform: 'rotate(-6deg)' }}>
            <ScrapPieceGraphic scrapId={spread === 6 ? 'label-cobalt-54782' : 'stamp-airmail-indigo'} />
          </div>
        </>
      );
    }

    // Right scrapbook plate page
    const cornerSticker =
      spread === 4
        ? 'sticker-sour-star'
        : spread === 5
        ? 'sticker-lace-heart'
        : spread === 6
        ? 'sticker-smiley-heart'
        : 'sticker-plumbob-bow';
    const cornerTicket =
      spread === 4
        ? 'ticket-parcel-green'
        : spread === 5
        ? 'ticket-fare-pink'
        : spread === 6
        ? 'label-barcode-tag'
        : 'ticket-airmail-blue';

    return (
      <>
        <div
          className={`pointer-events-none absolute z-20 ${
            spread === 7
              ? 'top-12 -right-3 w-[94px] h-[44px]'
              : 'top-14 -right-2 w-[54px] h-[94px]'
          }`}
          style={{ transform: `rotate(${spread % 2 === 0 ? 7 : -6}deg)` }}
        >
          <ScrapPieceGraphic scrapId={cornerTicket} />
        </div>
        <div
          className="pointer-events-none absolute bottom-12 left-3 w-[56px] h-[54px] z-20"
          style={{ transform: `rotate(${spread % 2 === 0 ? -9 : 8}deg)` }}
        >
          <ScrapPieceGraphic scrapId={cornerSticker} />
        </div>
        <div
          className="pointer-events-none absolute -bottom-1.5 right-12 w-[92px] h-[16px] z-20"
          style={{ transform: 'rotate(-1.5deg)' }}
        >
          <ScrapPieceGraphic scrapId="tape-pink-gingham" />
        </div>
      </>
    );
  }

  // Spread 8: Zine Spread — playful tape across top edge without touching crossword or bodice dots
  if (spread === 8 && side === 'left') {
    return (
      <div className="pointer-events-none absolute -top-2 right-2 w-[92px] h-[16px] z-20" style={{ transform: 'rotate(-1deg)' }}>
        <ScrapPieceGraphic scrapId="tape-lime-gingham" />
      </div>
    );
  }
  if (spread === 8 && side === 'right') {
    return (
      <>
        <div className="pointer-events-none absolute -top-2 left-2 w-[84px] h-[16px] z-20" style={{ transform: 'rotate(1.5deg)' }}>
          <ScrapPieceGraphic scrapId="tape-lime-gingham" />
        </div>
        <div className="pointer-events-none absolute bottom-8 right-2 w-[38px] h-[38px] z-20 opacity-90" style={{ transform: 'rotate(12deg)' }}>
          <ScrapPieceGraphic scrapId="sticker-sour-star" />
        </div>
      </>
    );
  }

  // Spread 9: Customs Notes & Boarding Pass
  if (spread === 9 && side === 'left') {
    return (
      <>
        <div className="pointer-events-none absolute -top-2 left-8 w-[90px] h-[18px] z-20" style={{ transform: 'rotate(-2deg)' }}>
          <ScrapPieceGraphic scrapId="tape-indigo-checker" />
        </div>
        <div className="pointer-events-none absolute bottom-9 right-4 w-[62px] h-[60px] z-20 opacity-90" style={{ transform: 'rotate(10deg)' }}>
          <ScrapPieceGraphic scrapId="sticker-lace-heart" />
        </div>
      </>
    );
  }
  if (spread === 9 && side === 'right') {
    return (
      <>
        <div className="pointer-events-none absolute top-4 right-16 w-[74px] h-[36px] z-20 opacity-80" style={{ transform: 'rotate(6deg)' }}>
          <ScrapPieceGraphic scrapId="stamp-airmail-indigo" />
        </div>
        <div className="pointer-events-none absolute bottom-8 right-4 w-[50px] h-[48px] z-20" style={{ transform: 'rotate(-8deg)' }}>
          <ScrapPieceGraphic scrapId="sticker-plumbob-bow" />
        </div>
      </>
    );
  }

  return null;
}
