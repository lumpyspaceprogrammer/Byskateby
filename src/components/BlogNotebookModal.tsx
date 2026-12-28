import React, { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, ExternalLink, X } from 'lucide-react';
import { BLOG_ENTRIES, BLOG_POSTS_PER_PAGE, type BlogEntry } from '../data/blogPosts';
import { cozyAudio } from '../utils/audio';
import { TwinLoopWireCoils } from './SpiralNotebookArt';

interface BlogNotebookModalProps {
  open: boolean;
  onClose: () => void;
}

const TOTAL_PAGES = Math.ceil(BLOG_ENTRIES.length / BLOG_POSTS_PER_PAGE);

export function BlogNotebookModal({ open, onClose }: BlogNotebookModalProps) {
  const [page, setPage] = useState(0);
  const [flipState, setFlipState] = useState<'idle' | 'flip-older' | 'flip-newer'>('idle');
  const [activeStory, setActiveStory] = useState<BlogEntry | null>(null);

  // Close cleanly on Escape (return to index first if reading an open story)
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (activeStory) {
          setActiveStory(null);
        } else {
          onClose();
        }
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, activeStory, onClose]);

  if (!open) return null;

  const pageEntries = BLOG_ENTRIES.slice(
    page * BLOG_POSTS_PER_PAGE,
    page * BLOG_POSTS_PER_PAGE + BLOG_POSTS_PER_PAGE
  );

  const flipToPage = (target: number, dir: 'older' | 'newer') => {
    if (flipState !== 'idle' || target < 0 || target >= TOTAL_PAGES || target === page) return;
    setActiveStory(null);
    cozyAudio.playPageFlip();
    setFlipState(dir === 'older' ? 'flip-older' : 'flip-newer');

    // Swap sheet content mid-turn for an authentic top-coil rotateX flip
    window.setTimeout(() => {
      setPage(target);
    }, 175);

    window.setTimeout(() => {
      setFlipState('idle');
    }, 390);
  };

  const handleFlipOlder = () => {
    if (page < TOTAL_PAGES - 1) {
      flipToPage(page + 1, 'older');
    }
  };

  const handleFlipNewer = () => {
    if (page > 0) {
      flipToPage(page - 1, 'newer');
    }
  };

  const handleBottomEdgeClick = () => {
    if (activeStory) return;
    if (page < TOTAL_PAGES - 1) {
      handleFlipOlder();
    } else if (page > 0) {
      handleFlipNewer();
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex flex-col items-center justify-center px-4 py-4 sm:py-6 bg-[#1c1b24]/58 backdrop-blur-[2.5px]"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          onClose();
        }
      }}
      role="dialog"
      aria-modal="true"
      aria-label="Blog and Field Notes Spiral Notebook"
    >
      {/* Top floating close control */}
      <div className="w-full max-w-[446px] flex items-center justify-between mb-2.5 px-1">
        <span className="font-mono text-[10.5px] tracking-[0.14em] text-[#DFDCDF] uppercase drop-shadow-sm">
          Blog / Field Notes
        </span>
        <button
          type="button"
          onClick={onClose}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#27272B]/94 hover:bg-[#27272B] text-[#FAF9FC] border border-white/18 font-mono text-[11px] shadow-md cursor-pointer transition-transform hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FB89CC]"
        >
          <X className="w-3.5 h-3.5" />
          <span>Put back on desk</span>
        </button>
      </div>

      {/* Tactile open top-spiral pocket notebook shell */}
      <div className="relative w-full max-w-[446px] animate-notebook-open">
        {/* Matte-black back cover backing peeking slightly around sides & bottom */}
        <div
          className="relative rounded-[7px] bg-[#1b1a1f] px-[8px] pb-[10px] pt-[12px] shadow-[0_30px_60px_-14px_rgba(12,8,10,0.68),0_12px_24px_-10px_rgba(12,8,10,0.45)]"
        >
          {/* Twin-loop metallic spiral wire binding anchored along the top edge */}
          <div className="relative z-30 -mt-[28px] mb-[2px]">
            <TwinLoopWireCoils count={12} showHoles={true} holeBg="#1a191d" />
          </div>

          {/* 3D Perspective stage for top-coil rotateX flipping */}
          <div className="relative" style={{ perspective: '1400px' }}>
            {/* Underlying layered white paper sheets stack */}
            <div
              className="pointer-events-none absolute inset-x-[2px] top-[2px] -bottom-[5px] rounded-[2px] bg-[#DFDCDF] border border-[#c5c0cd]"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute inset-x-[1px] top-[1px] -bottom-[2.5px] rounded-[2px] bg-[#efedf2] border border-[#d6d2dd]"
              aria-hidden="true"
            />

            {/* Active ruled notebook sheet anchored at the top spiral coils */}
            <div
              className={`relative z-10 blog-lined-paper rounded-[2px] min-h-[428px] sm:min-h-[472px] max-h-[68vh] flex flex-col justify-between overflow-hidden shadow-[inset_0_12px_18px_-14px_rgba(24,20,18,0.34),0_2px_6px_rgba(0,0,0,0.18)] ${
                flipState === 'flip-older'
                  ? 'animate-spiral-flip-older'
                  : flipState === 'flip-newer'
                  ? 'animate-spiral-flip-newer'
                  : ''
              }`}
              style={{ transformOrigin: '50% 0%' }}
            >
              {/* Soft shadow cast underneath the top coils */}
              <div
                className="pointer-events-none absolute inset-x-0 top-0 h-5 bg-gradient-to-b from-black/10 to-transparent z-10"
                aria-hidden="true"
              />

              {/* Scroll-safe interior body */}
              <div className="relative z-10 flex-1 overflow-y-auto soft-scroll pl-10 sm:pl-11 pr-4 sm:pr-6 pt-4 pb-2">
                {/* Notebook page running header */}
                <div className="flex items-baseline justify-between gap-2 border-b border-[#5b7194]/30 pb-1.5 mb-3">
                  <h2 className="font-display text-[17px] sm:text-[18px] font-semibold tracking-tight text-[#252124] leading-none">
                    {activeStory ? activeStory.platform : 'Field Notes'}
                  </h2>
                  <span className="font-mono text-[10px] text-[#6d6266] tabular-nums">
                    {activeStory ? activeStory.date : `p. 0${page + 1} / 0${TOTAL_PAGES}`}
                  </span>
                </div>

                {activeStory ? (
                  <article className="space-y-3 py-1">
                    <button
                      type="button"
                      onClick={() => setActiveStory(null)}
                      className="inline-flex items-center gap-1 font-mono text-[10.5px] text-[#6A30FE] hover:text-[#9F4CFD] hover:underline cursor-pointer"
                    >
                      <ArrowLeft className="w-3 h-3" />
                      Back to index
                    </button>

                    <h3 className="font-display text-[21px] font-semibold leading-snug text-[#27272B]">
                      {activeStory.title}
                    </h3>

                    <div className="space-y-3 font-mono text-[11.5px] leading-[1.68] text-[#3a3642]">
                      {activeStory.body.map((para, idx) => (
                        <p key={idx}>{para}</p>
                      ))}
                    </div>

                    {activeStory.externalUrl && (
                      <div className="pt-2">
                        <a
                          href={activeStory.externalUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded bg-[#27272B] hover:bg-[#6A30FE] text-[#FAF9FC] font-mono text-[11px] transition-colors"
                        >
                          <span>Read on {activeStory.platform}</span>
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      </div>
                    )}
                  </article>
                ) : (
                  <ul className="divide-y divide-[#6d83a4]/22">
                    {pageEntries.map((entry) => (
                      <li key={entry.id} className="py-2.5 sm:py-3 first:pt-1 last:pb-1">
                        <div className="flex items-baseline justify-between gap-2">
                          <h3 className="font-display text-[15px] sm:text-[15.5px] font-semibold leading-snug text-[#211d20]">
                            {entry.title}
                          </h3>
                          <span className="shrink-0 font-mono text-[9.5px] text-[#73686c] tabular-nums whitespace-nowrap">
                            {entry.date}
                          </span>
                        </div>

                        <p className="mt-1 font-mono text-[10.5px] sm:text-[11px] leading-[1.45] text-[#4b4346] line-clamp-2">
                          {entry.summary}
                        </p>

                        <div className="mt-1.5 flex items-center justify-between gap-2">
                          {entry.externalUrl ? (
                            <a
                              href={entry.externalUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 font-mono text-[10.5px] font-bold text-[#6A30FE] hover:text-[#9F4CFD] hover:underline"
                            >
                              Read full story →
                            </a>
                          ) : (
                            <button
                              type="button"
                              onClick={() => setActiveStory(entry)}
                              className="inline-flex items-center gap-1 font-mono text-[10.5px] font-bold text-[#6A30FE] hover:text-[#9F4CFD] hover:underline cursor-pointer"
                            >
                              Read full story →
                            </button>
                          )}

                          <span className="font-mono text-[9px] uppercase tracking-[0.08em] text-[#7e7276]">
                            {entry.platform}
                          </span>
                        </div>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              {/* Clickable bottom page edge trigger to flip the sheet up over the coils */}
              {!activeStory ? (
                <button
                  type="button"
                  onClick={handleBottomEdgeClick}
                  className="group relative z-10 w-full h-9 px-5 flex items-center justify-between border-t border-[#5b7194]/18 bg-gradient-to-t from-[#DFDCDF]/78 via-[#f2f0f5]/45 to-transparent hover:from-[#d4d0db]/90 transition-colors cursor-pointer"
                  aria-label={
                    page < TOTAL_PAGES - 1 ? 'Click bottom edge to flip to older entries' : 'Click bottom edge to flip back to newer entries'
                  }
                >
                  <span className="font-mono text-[9.5px] text-[#595366] group-hover:text-[#27272B] transition-colors">
                    {page < TOTAL_PAGES - 1
                      ? 'Tap bottom edge to flip page up'
                      : 'Tap bottom edge to flip back to p. 01'}
                  </span>
                  <span
                    className="font-mono text-[10px] text-[#6A30FE] opacity-80 group-hover:opacity-100 transition-opacity"
                    aria-hidden="true"
                  >
                    {page < TOTAL_PAGES - 1 ? '↑' : '↓'}
                  </span>
                  {/* Subtle curled corner shadow cue */}
                  <span
                    className="pointer-events-none absolute right-0 bottom-0 w-7 h-7 opacity-45 group-hover:opacity-75 transition-opacity"
                    style={{
                      background:
                        'linear-gradient(135deg, transparent 48%, rgba(39,39,43,0.16) 50%, #DFDCDF 54%, #FAF9FC 100%)',
                    }}
                    aria-hidden="true"
                  />
                </button>
              ) : (
                <div className="h-3 shrink-0" aria-hidden="true" />
              )}
            </div>
          </div>
        </div>

        {/* Clean page-flip control bar beneath the open notebook */}
        <div className="mt-3 flex items-center justify-between gap-2 px-1">
          <button
            type="button"
            onClick={handleFlipNewer}
            disabled={page === 0 || flipState !== 'idle'}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#FAF9FC]/94 text-[#27272B] border border-white/40 font-mono text-[10.5px] font-bold shadow-md hover:bg-white disabled:opacity-38 disabled:cursor-not-allowed cursor-pointer transition-all whitespace-nowrap"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Next / Newer</span>
          </button>

          <span className="font-mono text-[10.5px] text-[#DFDCDF] tabular-nums">
            {page + 1} / {TOTAL_PAGES}
          </span>

          <button
            type="button"
            onClick={handleFlipOlder}
            disabled={page === TOTAL_PAGES - 1 || flipState !== 'idle'}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#FAF9FC]/94 text-[#27272B] border border-white/40 font-mono text-[10.5px] font-bold shadow-md hover:bg-white disabled:opacity-38 disabled:cursor-not-allowed cursor-pointer transition-all whitespace-nowrap"
          >
            <span>Flip Back / Older</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}
