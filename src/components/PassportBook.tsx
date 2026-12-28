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
  BowCrestEmblem,
  SkillStampBadge,
  TinyHeartDoodle,
  VisitorInkMark,
} from './StampArt';

export const TOTAL_SPREADS = 9; // 0 cover, 1 (p.02–03) intro, 2 (p.04–05) bio, 3 (p.06–07) visas, 4–7 (p.08–15) projects, 8 (p.16–17) notes & contact

const SPREAD_WIDTH = 948;
const SPREAD_HEIGHT = 556;
const COVER_WIDTH = 368;
const COVER_HEIGHT = 526;

interface PassportBookProps {
  profile: PassportProfile;
  spread: number;
  direction: 'next' | 'prev';
  onGoToSpread: (target: number) => void;
  onNext: () => void;
  onPrev: () => void;
  selectedInk: InkColor;
  visitorStamps: VisitorStamp[];
  onAddVisitorStamp: (xPct: number, yPct: number) => void;
  onClearVisitorStamps: () => void;
  onOpenLightbox: (img: { url: string; title: string; caption?: string }) => void;
}

export function PassportBook({
  profile,
  spread,
  direction,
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

  // Proportional scale so the side-by-side two-page spread always fits cleanly inside any viewport width
  const spreadScale = Math.min(1, Math.max(0.32, availableWidth / SPREAD_WIDTH));
  const coverScale = Math.min(1, Math.max(0.65, availableWidth / (COVER_WIDTH + 16)));

  // --- Closed Front Cover (Spread 0) ---
  if (spread === 0) {
    return (
      <div
        ref={stageRef}
        className="w-full max-w-[948px] mx-auto flex justify-center items-center"
      >
        <div
          className="relative flex items-center justify-center"
          style={{
            width: Math.round(COVER_WIDTH * coverScale),
            height: Math.round((COVER_HEIGHT + 44) * coverScale),
          }}
        >
          <div
            className="relative flex flex-col items-center justify-center animate-turn-prev origin-center"
            style={{
              width: COVER_WIDTH,
              height: COVER_HEIGHT,
              transform: `scale(${coverScale})`,
            }}
          >
            {/* Satin Ribbon Bookmark peeking beneath the cover */}
            <button
              type="button"
              onClick={() => onGoToSpread(4)}
              title="Jump straight to bookmarked projects"
              aria-label="Open bookmarked projects"
              className="absolute -bottom-11 left-[58%] -translate-x-1/2 z-0 group cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#fff0d8]"
            >
              <svg
                viewBox="0 0 38 64"
                className="w-8 h-14 drop-shadow-md transition-transform duration-200 group-hover:translate-y-1"
                fill="none"
                aria-hidden="true"
              >
                <path d="M3 0H35V62L19 48L3 62V0Z" fill="var(--ribbon-color)" />
                <path d="M10 0V53" stroke="rgba(255,255,255,0.22)" strokeWidth="1" />
                <path d="M28 0V53" stroke="rgba(0,0,0,0.14)" strokeWidth="1" />
              </svg>
            </button>

            {/* Leather-Bound Cover */}
            <button
              type="button"
              onClick={() => onNext()}
              className="group relative z-10 w-[368px] h-[526px] leather-cover rounded-r-[18px] rounded-l-[7px] book-shadow flex flex-col items-center justify-between px-8 py-9 text-center cursor-pointer transition-transform duration-200 hover:-translate-y-1 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#fff0d8]/80"
            >
              {/* Subtle spine groove */}
              <div
                className="absolute inset-y-0 left-0 w-4 rounded-l-[7px] opacity-85"
                style={{ backgroundColor: 'var(--cover-spine)' }}
                aria-hidden="true"
              />
              <div
                className="absolute inset-y-0 left-4 w-px bg-white/25"
                aria-hidden="true"
              />

              {/* Cream faux-stitch perimeter */}
              <div
                className="absolute inset-3.5 left-6 rounded-r-[12px] rounded-l-[3px] border border-dashed pointer-events-none"
                style={{ borderColor: 'var(--cover-border)' }}
                aria-hidden="true"
              />

              {/* Top Foil Title */}
              <div className="relative z-10 pt-2 pl-2 space-y-1.5">
                <p className="font-mono text-[10.5px] tracking-[0.26em] uppercase foil-text opacity-95">
                  Creative Passport
                </p>
                <h1 className="font-display text-[42px] font-semibold tracking-tight leading-none foil-text">
                  2026
                </h1>
                <p className="font-hand text-[22px] foil-text opacity-95 pt-0.5">
                  Portfolio &amp; Diary Edition
                </p>
              </div>

              {/* Central Bow & Compass Star Crest */}
              <div className="relative z-10 pl-2 foil-text transition-transform duration-300 group-hover:scale-105">
                <BowCrestEmblem className="w-36 h-32" />
              </div>

              {/* Bottom Holder & Open Prompt */}
              <div className="relative z-10 pl-2 w-full flex flex-col items-center gap-3">
                <div className="w-full border-t border-white/25 pt-3">
                  <p className="font-display text-[17px] tracking-wide foil-text">
                    {profile.displayName}
                  </p>
                  <p className="font-mono text-[9.5px] tracking-[0.18em] uppercase foil-text opacity-85 mt-1">
                    {profile.passportNo}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-white/20 backdrop-blur-[2px] border border-white/40 font-mono text-[10.5px] tracking-[0.12em] uppercase text-white transition-colors group-hover:bg-white/30">
                  <BookOpen className="w-3.5 h-3.5" />
                  Open Book
                </span>
              </div>
            </button>
          </div>
        </div>
      </div>
    );
  }

  // --- Build Left & Right Facing Pages for the Active Open Spread ---
  const leftPage = renderLeftPage();
  const rightPage = renderRightPage();
  const turnAnimClass = direction === 'next' ? 'animate-turn-next' : 'animate-turn-prev';

  return (
    <div
      ref={stageRef}
      className="w-full max-w-[948px] mx-auto flex justify-center items-center"
    >
      {/* Scaling wrapper matching the exact rendered pixel height so layout never clips or leaves gaps */}
      <div
        className="relative flex items-start justify-center"
        style={{
          width: Math.round(SPREAD_WIDTH * spreadScale),
          height: Math.round((SPREAD_HEIGHT + 22) * spreadScale),
        }}
      >
        <div
          className="origin-top"
          style={{
            width: SPREAD_WIDTH,
            height: SPREAD_HEIGHT,
            transform: `scale(${spreadScale})`,
          }}
        >
          <div className="relative w-full h-full">
            {/* Subtle Ribbon Bookmark hanging from bottom edge of the open book */}
            <button
              type="button"
              onClick={() => onGoToSpread(spread === 4 ? 8 : 4)}
              title={spread === 4 ? 'Jump to Boarding Pass contact' : 'Jump to Projects'}
              aria-label={spread === 4 ? 'Jump to contact page' : 'Jump to projects'}
              className="absolute -bottom-7 left-[63%] z-0 cursor-pointer transition-transform duration-200 hover:translate-y-1 focus-visible:outline-none"
            >
              <svg viewBox="0 0 28 38" className="w-6 h-9 drop-shadow-sm" fill="none" aria-hidden="true">
                <path d="M2 0H26V36L14 27L2 36V0Z" fill="var(--ribbon-color)" />
              </svg>
            </button>

            {/* Single Open Book Container: Faux-Leather Cover Backing */}
            <div
              key={spread}
              className={`relative z-10 w-full h-full px-3.5 py-3 rounded-[16px] leather-cover book-shadow ${turnAnimClass}`}
            >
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

              {/* Layered Left & Right Paper Stacks flanking the two facing pages */}
              <div className="relative flex w-full h-full rounded-[9px] overflow-hidden shadow-[0_2px_8px_rgba(42,24,20,0.22)]">
                {/* Left Layered Paper Edge Stack */}
                <div className="w-[11px] shrink-0 h-full paper-stack-left" aria-hidden="true" />

                {/* Two Facing Pages Side-by-Side (always 2 columns) */}
                <div className="relative grid grid-cols-2 flex-1 h-full bg-[var(--paper-bg)]">
                  {/* Left Page (even page number bottom-left) */}
                  <div className="relative h-full overflow-hidden border-r border-[#6e524c]/25 page-shadow-left">
                    {leftPage}
                    <button
                      type="button"
                      onClick={onPrev}
                      aria-label="Previous spread"
                      className="absolute inset-y-0 left-0 w-9 z-30 cursor-w-resize opacity-0 hover:opacity-100 transition-opacity bg-gradient-to-r from-[#422d29]/10 to-transparent"
                    />
                  </div>

                  {/* Center Spine Crease Shadow & Binding Thread */}
                  <div
                    className="pointer-events-none absolute inset-y-0 left-1/2 -translate-x-1/2 w-14 spine-crease z-20"
                    aria-hidden="true"
                  />
                  <div
                    className="pointer-events-none absolute top-10 bottom-10 left-1/2 -translate-x-1/2 w-px border-l border-dashed border-[#422d29]/22 z-20"
                    aria-hidden="true"
                  />

                  {/* Right Page (odd page number bottom-right) */}
                  <div className="relative h-full overflow-hidden page-shadow-right">
                    {rightPage}
                    {spread < TOTAL_SPREADS - 1 && (
                      <button
                        type="button"
                        onClick={onNext}
                        aria-label="Next spread"
                        className="absolute inset-y-0 right-0 w-9 z-30 cursor-e-resize opacity-0 hover:opacity-100 transition-opacity bg-gradient-to-l from-[#422d29]/10 to-transparent"
                      />
                    )}
                  </div>
                </div>

                {/* Right Layered Paper Edge Stack */}
                <div className="w-[11px] shrink-0 h-full paper-stack-right" aria-hidden="true" />
              </div>
            </div>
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

  function renderLeftPage() {
    // Spread 1: Inside Cover Diary Note — p. 02
    if (spread === 1) {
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
    if (spread === 2) {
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
              className="group relative bg-white p-2.5 pb-10 shadow-md border border-[#d6c2b4]/50 transition-transform duration-200 hover:rotate-0 hover:scale-[1.02] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ink-accent)]"
              style={{ transform: 'rotate(-2.4deg)' }}
            >
              <span
                className="washi-tape absolute -top-2.5 left-1/2 -translate-x-1/2 w-20 h-5 z-10"
                style={{ transform: 'rotate(3deg)' }}
                aria-hidden="true"
              />
              <div className="w-[224px] h-[268px] overflow-hidden bg-[#f2e8dd] relative">
                <img
                  src={profile.portraitUrl}
                  alt={profile.displayName}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-top"
                />
                <span className="absolute right-2 bottom-2 w-7 h-7 rounded-full bg-white/85 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity shadow-sm">
                  <Maximize2 className="w-3.5 h-3.5 text-[#422d29]" />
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
    if (spread === 3) {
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
    if (spread >= 4 && spread <= 7) {
      const proj = profile.projects[spread - 4];
      return renderProjectDiaryPage(proj, spread - 4);
    }

    // Spread 8: Testimonials / Customs Notes — p. 16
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
                className="relative px-4 py-3 rounded-[3px] shadow-sm border border-[#a88a7d]/20"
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
          <span className="font-mono text-[10px] tabular-nums">p. 16</span>
          <span className="font-mono text-[9.5px] uppercase tracking-[0.1em]">
            Cleared for collaboration
          </span>
        </div>
      </div>
    );
  }

  function renderRightPage() {
    // Spread 1: Itinerary Table of Contents — p. 03
    if (spread === 1) {
      const entries = [
        { label: 'ID & Bio Page', sub: 'Portrait, credentials & MRZ', page: '04–05', target: 2 },
        { label: 'Visas & Craft', sub: 'Interactive tool stamps', page: '06–07', target: 3 },
        ...profile.projects.map((p, idx) => ({
          label: `${p.title}`,
          sub: `${p.code} · ${p.season}`,
          page: `${String(idx * 2 + 8).padStart(2, '0')}–${String(idx * 2 + 9).padStart(2, '0')}`,
          target: idx + 4,
        })),
        { label: 'Customs & Boarding Pass', sub: 'Testimonials, links & resume', page: '16–17', target: 8 },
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
    if (spread === 2) {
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
    if (spread === 3) {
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
    if (spread >= 4 && spread <= 7) {
      const proj = profile.projects[spread - 4];
      return renderProjectScrapbookPage(proj, spread - 4);
    }

    // Spread 8: Back Page Perforated Boarding Pass Contact — p. 17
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
              className="px-4 py-2.5 flex items-center justify-between text-[#fffaf4]"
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
                    {copiedEmail ? <Check className="w-3 h-3 text-[#5b7853]" /> : <Copy className="w-3 h-3" />}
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
                className="w-full mt-1 inline-flex items-center justify-center gap-2 px-4 py-2 rounded-md bg-[var(--ink-primary)] text-[#fffaf4] font-mono text-[11px] hover:opacity-92 transition-opacity cursor-pointer"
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
          <span className="font-mono text-[10px] tabular-nums">p. 17</span>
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

          <div className="space-y-3 font-mono text-[11.8px] leading-[1.54] text-[var(--ink-primary)]">
            <div>
              <span className="font-bold text-[10px] tracking-[0.12em] uppercase text-[var(--ink-secondary)] block mb-0.5">
                The Challenge
              </span>
              <p>{proj.challenge}</p>
            </div>
            <div>
              <span className="font-bold text-[10px] tracking-[0.12em] uppercase text-[var(--ink-secondary)] block mb-0.5">
                Process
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
            className="group relative bg-white p-2.5 pb-9 shadow-md border border-[#d6c2b4]/50 transition-transform duration-200 hover:rotate-0 hover:scale-[1.02] w-full max-w-[332px] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ink-accent)]"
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

            <div className="aspect-[4/3] overflow-hidden rounded-[2px] bg-[#efe4d8] relative">
              <img
                src={proj.imageUrl}
                alt={proj.title}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
              <span className="absolute right-2 bottom-2 w-7 h-7 rounded-full bg-white/90 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity shadow-sm">
                <Maximize2 className="w-3.5 h-3.5 text-[#422d29]" />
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
            rel="noreferrer"
            className="inline-flex items-center gap-1 font-mono text-[11px] font-bold text-[var(--ink-primary)] underline underline-offset-4 hover:text-[var(--ink-accent)]"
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
