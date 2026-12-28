import React, { useId } from 'react';

/**
 * Twin-loop black/gunmetal double-wire spiral coils along the top edge,
 * structurally modeled after both the closed black and open white pocket notebook references.
 */
export function TwinLoopWireCoils({
  count = 12,
  className = '',
  showHoles = true,
  holeBg = '#1f1d1e',
}: {
  count?: number;
  className?: string;
  showHoles?: boolean;
  holeBg?: string;
}) {
  const uid = useId();
  return (
    <div
      className={`pointer-events-none select-none flex items-center justify-between px-[5%] w-full ${className}`}
      aria-hidden="true"
    >
      {Array.from({ length: count }).map((_, idx) => {
        const gradA = `${uid}-a-${idx}`;
        const gradB = `${uid}-b-${idx}`;
        return (
          <div key={idx} className="relative flex flex-col items-center">
            {/* Twin metallic double wire loop arching cleanly above the top edge */}
            <svg
              viewBox="0 0 22 30"
              className="w-[14px] h-[22px] sm:w-[17px] sm:h-[26px] drop-shadow-[0_1px_1.5px_rgba(0,0,0,0.45)]"
              fill="none"
            >
              {/* Left wire ring */}
              <path
                d="M7.5 27C5 22 4.5 9.5 6.8 4.2C7.8 2 9.4 2 9.7 4.2C10.2 9.5 9.8 22 8.8 27"
                stroke={`url(#${gradA})`}
                strokeWidth="2.1"
                strokeLinecap="round"
              />
              {/* Right wire ring */}
              <path
                d="M13.2 27C11.4 22 11.1 9.5 12.8 4.2C13.7 2 15.3 2 15.8 4.2C16.8 9.5 16.5 22 14.7 27"
                stroke={`url(#${gradB})`}
                strokeWidth="2.1"
                strokeLinecap="round"
              />
              {/* Crisp specular highlight glints */}
              <path d="M6.8 7.5C6.5 11 6.5 15 6.9 18.5" stroke="rgba(255,255,255,0.48)" strokeWidth="0.7" strokeLinecap="round" />
              <path d="M12.9 7.5C12.6 11 12.6 15 13 18.5" stroke="rgba(255,255,255,0.48)" strokeWidth="0.7" strokeLinecap="round" />
              <defs>
                <linearGradient id={gradA} x1="5" y1="3" x2="10" y2="26" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#4f4f56" />
                  <stop offset="0.35" stopColor="#1b1a1e" />
                  <stop offset="0.65" stopColor="#3c3b42" />
                  <stop offset="1" stopColor="#121114" />
                </linearGradient>
                <linearGradient id={gradB} x1="11" y1="3" x2="16.5" y2="26" gradientUnits="userSpaceOnUse">
                  <stop stopColor="#585860" />
                  <stop offset="0.35" stopColor="#1b1a1e" />
                  <stop offset="0.65" stopColor="#3f3e46" />
                  <stop offset="1" stopColor="#111013" />
                </linearGradient>
              </defs>
            </svg>
            {/* Square punch slot */}
            {showHoles && (
              <span
                className="-mt-[6px] w-[11px] h-[5px] sm:w-[13px] sm:h-[6px] rounded-[1px] shadow-[inset_0_1px_1.5px_rgba(0,0,0,0.65)]"
                style={{ backgroundColor: holeBg }}
              />
            )}
          </div>
        );
      })}
    </div>
  );
}

/**
 * Closed matte-black top-spiral pocket notebook prop for the desk mat.
 */
export function ClosedSpiralNotebook({
  compact = false,
}: {
  compact?: boolean;
}) {
  return (
    <div
      className={`relative flex flex-col select-none ${
        compact ? 'w-[88px] h-[118px]' : 'w-[174px] h-[236px] lg:w-[192px] lg:h-[260px]'
      }`}
    >
      {/* Top wire coil row extending above the black cover edge */}
      <div className={`relative z-20 ${compact ? '-mb-[12px]' : '-mb-[16px] sm:-mb-[18px]'}`}>
        <TwinLoopWireCoils
          count={compact ? 8 : 11}
          showHoles={false}
          className={compact ? 'px-[7%] [&>div>svg]:w-[7px] [&>div>svg]:h-[12px]' : 'px-[6%]'}
        />
      </div>

      {/* Matte black cardstock cover body */}
      <div
        className={`relative flex-1 blog-cover-matte rounded-[4px] overflow-hidden border border-white/10 ${
          compact
            ? 'shadow-[0_12px_20px_-6px_rgba(14,12,16,0.55),0_4px_8px_-3px_rgba(14,12,16,0.35)]'
            : 'shadow-[0_24px_38px_-10px_rgba(14,12,16,0.62),0_8px_16px_-6px_rgba(14,12,16,0.4)]'
        }`}
      >
        {/* Row of punched square holes along top edge */}
        <div
          className={`flex items-center justify-between ${
            compact ? 'px-[8%] pt-[8px]' : 'px-[6.5%] pt-[13px] lg:pt-[15px]'
          }`}
          aria-hidden="true"
        >
          {Array.from({ length: compact ? 8 : 11 }).map((_, idx) => (
            <span
              key={idx}
              className={`rounded-[1px] bg-[#0b0a0c] border-b border-white/12 shadow-[inset_0_1px_2px_rgba(0,0,0,0.85)] ${
                compact ? 'w-[5px] h-[3.5px]' : 'w-[10px] h-[6px] lg:w-[11px] lg:h-[6.5px]'
              }`}
            />
          ))}
        </div>

        {/* Crisp white/silver printed notebook label positioned in the upper two-thirds so it always reads clearly */}
        <div
          className={`relative z-10 flex flex-col items-center justify-center ${
            compact ? 'mt-4 px-2' : 'mt-7 lg:mt-8 px-4'
          }`}
        >
          <div
            className={`w-full border border-[#e9edf2]/75 bg-gradient-to-br from-[#ffffff]/96 via-[#f1f3f6]/92 to-[#dce1e8]/92 text-center shadow-[0_2px_6px_rgba(0,0,0,0.35)] ${
              compact ? 'py-1.5 px-1 rounded-[1.5px]' : 'py-3.5 lg:py-4 px-3 rounded-[2px]'
            }`}
          >
            <div
              className={`font-mono font-bold tracking-[0.22em] text-[#17161a] leading-none ${
                compact ? 'text-[7px]' : 'text-[13px] lg:text-[14.5px]'
              }`}
            >
              BLOG
            </div>
            <div
              className={`mx-auto bg-[#17161a]/30 ${
                compact ? 'w-6 h-[0.5px] my-[3px]' : 'w-14 h-[1px] my-2'
              }`}
              aria-hidden="true"
            />
            <div
              className={`font-mono font-bold tracking-[0.14em] text-[#35333b] leading-none ${
                compact ? 'text-[4.5px]' : 'text-[9.5px] lg:text-[10.5px]'
              }`}
            >
              FIELD NOTES
            </div>
          </div>

          {!compact && (
            <p className="mt-3 font-mono text-[8.5px] tracking-[0.18em] text-[#cfd3da]/62 uppercase">
              No. 01 · @skatebyrne
            </p>
          )}
        </div>

        {/* Delicate subtle edge bevel highlight along left/top */}
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'linear-gradient(125deg, rgba(255,255,255,0.08) 0%, transparent 28%, transparent 74%, rgba(0,0,0,0.22) 100%)',
          }}
          aria-hidden="true"
        />

        {/* Subtle elastic/crease edge along bottom */}
        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 h-[10px] bg-gradient-to-t from-black/35 to-transparent"
          aria-hidden="true"
        />
      </div>

      {/* Subtle layered white paper block peeking beneath the right/bottom edge */}
      <div
        className={`pointer-events-none absolute -z-10 rounded-[2px] bg-[#ece8e1] ${
          compact
            ? 'inset-x-[2px] top-[14px] bottom-[-2px]'
            : 'inset-x-[3px] top-[18px] bottom-[-4px] shadow-[0_3px_0_#d7d2c8]'
        }`}
        aria-hidden="true"
      />
    </div>
  );
}
