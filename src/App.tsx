import React, { useCallback, useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Mail, Volume2, VolumeX } from 'lucide-react';
import { DEFAULT_PASSPORT, DESK_BACKDROP_URL } from './data/defaultPassport';
import type { DiaryTheme, InkColor, PassportProfile, VisitorStamp } from './types/passport';
import { cozyAudio } from './utils/audio';
import { DeskProps } from './components/DeskProps';
import { ActiveWidgetModal, type PropWidgetId } from './components/DeskMiniWidgets';
import { PassportBook, TOTAL_SPREADS } from './components/PassportBook';
import { LightboxModal } from './components/LightboxModal';
import { BlogNotebookModal } from './components/BlogNotebookModal';

const STORAGE_PROFILE_KEY = 'passport2026_profile_v1';
const STORAGE_THEME_KEY = 'passport2026_theme_v1';
const STORAGE_STAMPS_KEY = 'passport2026_visitor_stamps_v1';

const SPREAD_LABELS = [
  'Front Cover',
  'Intro & Contents',
  'ID & Bio',
  'Skills & Stamps',
  'PrintYourFit',
  'Linux Cake',
  'GitHubby',
  'MERX Thesis',
  'Zine Spread',
  'Contact / Hire Skate',
];

const OLD_DEFAULT_PORTRAIT = '/src/assets/images/id_polaroid_portrait_1797960771299.jpg';

function loadSavedProfile(): PassportProfile {
  try {
    const raw = localStorage.getItem(STORAGE_PROFILE_KEY);
    if (!raw) return DEFAULT_PASSPORT;
    const parsed: PassportProfile = { ...DEFAULT_PASSPORT, ...JSON.parse(raw) };
    if (parsed.portraitUrl === OLD_DEFAULT_PORTRAIT) {
      parsed.portraitUrl = DEFAULT_PASSPORT.portraitUrl;
    }
    if (parsed.surname === 'BENNETT') parsed.surname = DEFAULT_PASSPORT.surname;
    if (parsed.givenNames === 'CLARA MAE') parsed.givenNames = DEFAULT_PASSPORT.givenNames;
    if (parsed.displayName === 'Clara Bennett') parsed.displayName = DEFAULT_PASSPORT.displayName;
    if (parsed.signature === 'Clara Mae') parsed.signature = DEFAULT_PASSPORT.signature;
    if (parsed.email === 'hello@clarabennett.studio' || parsed.email === 'hello@skatebyrne.studio') {
      parsed.email = DEFAULT_PASSPORT.email;
    }
    if (parsed.location === 'Portland, OR') parsed.location = DEFAULT_PASSPORT.location;
    if (parsed.role === 'Product Designer & Illustrator') parsed.role = DEFAULT_PASSPORT.role;
    if (parsed.studioName === 'Daydream Desk Studio') parsed.studioName = DEFAULT_PASSPORT.studioName;
    if (parsed.passportNo === 'CB-2026-0419') parsed.passportNo = DEFAULT_PASSPORT.passportNo;
    if (parsed.linkedin === 'linkedin.com/in/clarabennett') parsed.linkedin = DEFAULT_PASSPORT.linkedin;
    if (parsed.github === 'github.com/clarabennett') parsed.github = DEFAULT_PASSPORT.github;
    if (parsed.dribbble === 'dribbble.com/clarabennett') parsed.dribbble = DEFAULT_PASSPORT.dribbble;
    // Upgrade legacy sample project entries to Skate's 4 prop-linked destinations
    const legacyIds = new Set(['petal-stem', 'matcha-mochi', 'ribbon-press', 'sunday-journal']);
    if (Array.isArray(parsed.projects) && parsed.projects.some((p) => legacyIds.has(p.id))) {
      parsed.projects = DEFAULT_PASSPORT.projects;
      parsed.testimonials = DEFAULT_PASSPORT.testimonials;
    } else {
      if (Array.isArray(parsed.projects)) {
        parsed.projects = parsed.projects.map((p) => {
          if (p.id === 'printyourfit') {
            const nextUrl =
              p.imageUrl === '/src/assets/images/project_petal_app_1797960771654.jpg'
                ? DEFAULT_PASSPORT.projects[0].imageUrl
                : p.imageUrl;
            const nextLink =
              p.linkUrl === 'https://github.com/skatebyrne' ? 'https://printyourfit.com' : p.linkUrl;
            if (nextUrl !== p.imageUrl || nextLink !== p.linkUrl) {
              return { ...p, imageUrl: nextUrl, linkUrl: nextLink };
            }
          }
          if (p.id === 'linux-cake') {
            const nextUrl =
              p.imageUrl === '/src/assets/images/project_matcha_brand_1797960772704.jpg'
                ? DEFAULT_PASSPORT.projects[1].imageUrl
                : p.imageUrl;
            const nextLink =
              p.linkUrl === 'https://github.com/skatebyrne'
                ? 'https://lumpyspaceprogrammer.github.io/linux-cake'
                : p.linkUrl;
            if (nextUrl !== p.imageUrl || nextLink !== p.linkUrl) {
              return { ...p, imageUrl: nextUrl, linkUrl: nextLink };
            }
          }
          if (p.id === 'githubby' && p.marginNote.includes('brass key')) {
            return { ...p, marginNote: DEFAULT_PASSPORT.projects[2].marginNote };
          }
          return p;
        });
      }
      if (Array.isArray(parsed.testimonials)) {
        parsed.testimonials = parsed.testimonials.map((t) => ({
          ...t,
          quote: t.quote.replace(/\bClara\b/g, 'Skate'),
        }));
      }
    }
    if (Array.isArray(parsed.skills)) {
      if (parsed.skills[4]?.id === 'illustration' && parsed.skills[9]?.id === 'copy') {
        parsed.skills = DEFAULT_PASSPORT.skills;
      } else {
        parsed.skills = parsed.skills.map((skill) => {
          if (skill.id === 'photo' || skill.label === '35MM FILM') {
            return DEFAULT_PASSPORT.skills[8];
          }
          if (skill.id === 'illustration' || skill.label === 'INK ART') {
            return DEFAULT_PASSPORT.skills[9];
          }
          return skill;
        });
      }
    }
    return parsed;
  } catch {
    return DEFAULT_PASSPORT;
  }
}

function loadSavedTheme(): DiaryTheme {
  try {
    const raw = localStorage.getItem(STORAGE_THEME_KEY);
    if (raw === 'coquette' || raw === 'y2k' || raw === 'stationery') return raw;
  } catch {
    // ignore
  }
  return 'coquette';
}

function loadSavedStamps(): VisitorStamp[] {
  try {
    const raw = localStorage.getItem(STORAGE_STAMPS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export default function App() {
  const [profile] = useState<PassportProfile>(loadSavedProfile);
  const [theme] = useState<DiaryTheme>(loadSavedTheme);
  const [visitorStamps, setVisitorStamps] = useState<VisitorStamp[]>(loadSavedStamps);
  const [selectedInk] = useState<InkColor>('berry');

  const [spread, setSpread] = useState<number>(0);
  const [mobileSide, setMobileSide] = useState<'left' | 'right'>('left');
  const [direction, setDirection] = useState<'next' | 'prev'>('next');
  const [isMobile, setIsMobile] = useState<boolean>(
    () => typeof window !== 'undefined' && window.innerWidth < 768
  );

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener('resize', check);
    return () => window.removeEventListener('resize', check);
  }, []);

  const [musicOn, setMusicOn] = useState(false);
  const [activeWidget, setActiveWidget] = useState<PropWidgetId | null>(null);
  const [blogOpen, setBlogOpen] = useState(false);
  const [lightboxImage, setLightboxImage] = useState<{
    url: string;
    title: string;
    caption?: string;
  } | null>(null);

  // Sync theme attribute on document root
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    try {
      localStorage.setItem(STORAGE_THEME_KEY, theme);
    } catch {
      // ignore quota errors
    }
  }, [theme]);

  // Persist profile edits
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_PROFILE_KEY, JSON.stringify(profile));
    } catch {
      // ignore quota errors (e.g. huge uploaded photos)
    }
  }, [profile]);

  // Persist visitor stamps
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_STAMPS_KEY, JSON.stringify(visitorStamps));
    } catch {
      // ignore
    }
  }, [visitorStamps]);

  // Cleanup audio on unmount
  useEffect(() => {
    return () => cozyAudio.stopLofi();
  }, []);

  const goToSpread = useCallback(
    (target: number, side: 'left' | 'right' = 'left') => {
      const clamped = Math.max(0, Math.min(TOTAL_SPREADS - 1, target));
      if (clamped === spread && (!isMobile || mobileSide === side)) return;
      setDirection(clamped > spread || (clamped === spread && side === 'right') ? 'next' : 'prev');
      setSpread(clamped);
      setMobileSide(side);
      cozyAudio.playPageFlip();
    },
    [spread, isMobile, mobileSide]
  );

  const handleNext = useCallback(() => {
    if (isMobile) {
      if (spread === 0) {
        setDirection('next');
        setSpread(1);
        setMobileSide('left');
        cozyAudio.playPageFlip();
      } else if (mobileSide === 'left') {
        setDirection('next');
        setMobileSide('right');
        cozyAudio.playPageFlip();
      } else if (spread < TOTAL_SPREADS - 1) {
        setDirection('next');
        setSpread((s) => s + 1);
        setMobileSide('left');
        cozyAudio.playPageFlip();
      }
      return;
    }
    if (spread < TOTAL_SPREADS - 1) {
      setDirection('next');
      setSpread((s) => s + 1);
      cozyAudio.playPageFlip();
    }
  }, [spread, isMobile, mobileSide]);

  const handlePrev = useCallback(() => {
    if (isMobile) {
      if (spread === 0) return;
      if (mobileSide === 'right') {
        setDirection('prev');
        setMobileSide('left');
        cozyAudio.playPageFlip();
      } else if (spread === 1) {
        setDirection('prev');
        setSpread(0);
        setMobileSide('left');
        cozyAudio.playPageFlip();
      } else {
        setDirection('prev');
        setSpread((s) => s - 1);
        setMobileSide('right');
        cozyAudio.playPageFlip();
      }
      return;
    }
    if (spread > 0) {
      setDirection('prev');
      setSpread((s) => s - 1);
      cozyAudio.playPageFlip();
    }
  }, [spread, isMobile, mobileSide]);

  // Keyboard arrow navigation
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (lightboxImage || blogOpen) return;
      const tag = (e.target as HTMLElement)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA') return;
      if (e.key === 'ArrowRight') handleNext();
      if (e.key === 'ArrowLeft') handlePrev();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightboxImage, blogOpen, handleNext, handlePrev]);

  const handleToggleMusic = () => {
    const nextState = cozyAudio.toggleLofi();
    setMusicOn(nextState);
  };

  const handleAddVisitorStamp = (xPct: number, yPct: number) => {
    const today = new Date();
    const formatted = today.toLocaleDateString('en-US', {
      month: 'short',
      day: '2-digit',
    }).toUpperCase();
    const newStamp: VisitorStamp = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      xPct,
      yPct,
      color: selectedInk,
      rotation: Math.round((Math.random() * 24 - 12) * 10) / 10,
      date: `${formatted} 2026`,
      label: 'VISITED',
    };
    setVisitorStamps((prev) => [...prev.slice(-11), newStamp]);
  };

  const currentLabel =
    spread >= 4 && spread <= 7
      ? profile.projects[spread - 4]?.title || SPREAD_LABELS[spread]
      : SPREAD_LABELS[spread];

  const mobilePageNumber =
    spread === 0 ? 0 : spread * 2 + (mobileSide === 'right' ? 1 : 0);
  const mobileTotalPages = (TOTAL_SPREADS - 1) * 2 + 1;
  const isAtEnd = isMobile
    ? spread === TOTAL_SPREADS - 1 && mobileSide === 'right'
    : spread === TOTAL_SPREADS - 1;

  return (
    <div className="relative min-h-screen w-full flex flex-col overflow-x-hidden select-none sm:select-auto">
      {/* Sunlit Messy-Cute Desk Backdrop Photo */}
      <div className="fixed inset-0 -z-10">
        <img
          src={DESK_BACKDROP_URL}
          alt=""
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover object-center"
        />
        {/* Subtle cool alabaster veil so crisp ink text and paper stay unmistakably legible */}
        <div
          className="absolute inset-0 bg-[#DFDCDF]/12"
          aria-hidden="true"
        />
      </div>

      {/* Top Navigation Bar — strict 3-zone contract */}
      <header className="relative z-30 h-13 sm:h-14 px-3.5 sm:px-8 flex items-center justify-between gap-4 sm:gap-8 bg-[#FAF9FC]/86 backdrop-blur-md border-b border-[#27272B]/14">
        <button
          type="button"
          onClick={() => goToSpread(0)}
          className="font-display text-lg font-semibold tracking-tight text-[var(--ink-primary)] whitespace-nowrap shrink-0 cursor-pointer hover:text-[var(--ink-accent)] transition-colors"
        >
          Passport 2026
        </button>

        <nav className="hidden md:flex items-center gap-7 font-mono text-[12px] text-[var(--ink-secondary)]">
          <button
            type="button"
            onClick={() => goToSpread(0)}
            className={`whitespace-nowrap shrink-0 cursor-pointer transition-colors hover:text-[var(--ink-primary)] ${
              spread === 0 ? 'text-[var(--ink-accent)] font-bold underline underline-offset-4' : ''
            }`}
          >
            Cover
          </button>
          <button
            type="button"
            onClick={() => goToSpread(2)}
            className={`whitespace-nowrap shrink-0 cursor-pointer transition-colors hover:text-[var(--ink-primary)] ${
              spread === 2 ? 'text-[var(--ink-accent)] font-bold underline underline-offset-4' : ''
            }`}
          >
            Bio
          </button>
          <button
            type="button"
            onClick={() => goToSpread(3)}
            className={`whitespace-nowrap shrink-0 cursor-pointer transition-colors hover:text-[var(--ink-primary)] ${
              spread === 3 ? 'text-[var(--ink-accent)] font-bold underline underline-offset-4' : ''
            }`}
          >
            Skills
          </button>
          <button
            type="button"
            onClick={() => goToSpread(4)}
            className={`whitespace-nowrap shrink-0 cursor-pointer transition-colors hover:text-[var(--ink-primary)] ${
              spread >= 4 && spread <= 7 ? 'text-[var(--ink-accent)] font-bold underline underline-offset-4' : ''
            }`}
          >
            Projects
          </button>
          <button
            type="button"
            onClick={() => goToSpread(8)}
            className={`whitespace-nowrap shrink-0 cursor-pointer transition-colors hover:text-[var(--ink-primary)] ${
              spread === 8 ? 'text-[var(--ink-accent)] font-bold underline underline-offset-4' : ''
            }`}
          >
            Zine
          </button>
          <button
            type="button"
            onClick={() => goToSpread(9, 'right')}
            className={`whitespace-nowrap shrink-0 cursor-pointer transition-colors hover:text-[var(--ink-primary)] ${
              spread === 9 ? 'text-[var(--ink-accent)] font-bold underline underline-offset-4' : ''
            }`}
          >
            Contact
          </button>
        </nav>

        <button
          type="button"
          onClick={() => {
            setBlogOpen(false);
            setActiveWidget(null);
            goToSpread(9, 'right');
          }}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-md bg-[var(--ink-primary)] text-[#FAF9FC] font-mono text-[11.5px] whitespace-nowrap shrink-0 hover:bg-[#6A30FE] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FB89CC]"
        >
          <Mail className="w-3.5 h-3.5" />
          Say Hello
        </button>
      </header>

      {/* Main Desk Stage */}
      <main className="relative flex-1 flex flex-col items-center justify-center px-1.5 sm:px-6 lg:px-8 py-2 sm:py-5">
        {/* Centerpiece Interactive 2026 Passport Book */}
        <div className="relative z-10 w-full flex flex-col items-center justify-center">
          <PassportBook
            profile={profile}
            spread={spread}
            direction={direction}
            isMobile={isMobile}
            mobileSide={mobileSide}
            onGoToSpread={goToSpread}
            onNext={handleNext}
            onPrev={handlePrev}
            selectedInk={selectedInk}
            visitorStamps={visitorStamps}
            onAddVisitorStamp={handleAddVisitorStamp}
            onClearVisitorStamps={() => setVisitorStamps([])}
            onOpenLightbox={setLightboxImage}
          />
        </div>

        {/* Interactive Desk Props (outer wooden margins on xl+, bottom pill bar on mobile) */}
        <DeskProps
          activeWidget={activeWidget}
          blogOpen={blogOpen}
          isCover={spread === 0}
          onSelectWidget={(id) => {
            setBlogOpen(false);
            setActiveWidget((prev) => (prev === id ? null : id));
            if (id === 'printer') {
              cozyAudio.playPageFlip();
            } else {
              cozyAudio.playGlassClink();
            }
          }}
          onOpenBlog={() => {
            setActiveWidget(null);
            setBlogOpen((prev) => !prev);
            cozyAudio.playPageFlip();
          }}
        />
      </main>

      {/* Bottom Compact Flip Controls Bar */}
      <footer className="relative z-30 pb-4 pt-1 px-4 flex flex-col items-center gap-2">
        <div className="flex items-center gap-3 px-3 py-1.5 rounded-full bg-[#FAF9FC]/92 backdrop-blur-md border border-[#27272B]/16 shadow-md">
          <button
            type="button"
            onClick={handlePrev}
            disabled={spread === 0}
            className="w-8 h-8 rounded-full flex items-center justify-center text-[var(--ink-primary)] hover:bg-[#6A30FE]/10 disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer transition-colors"
            aria-label="Previous spread"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>

          <div className="flex items-center gap-2 px-1 font-mono text-[11px] text-[var(--ink-primary)] whitespace-nowrap">
            <span className="font-bold">{currentLabel}</span>
            <span aria-hidden="true" className="text-[var(--ink-secondary)]">•</span>
            <span className="text-[var(--ink-secondary)] tabular-nums">
              {isMobile
                ? spread === 0
                  ? 'Cover'
                  : `p.${String(mobilePageNumber).padStart(2, '0')}/${mobileTotalPages}`
                : `${spread + 1}/${TOTAL_SPREADS}`}
            </span>
          </div>

          <button
            type="button"
            onClick={handleNext}
            disabled={isAtEnd}
            className="w-8 h-8 rounded-full flex items-center justify-center text-[var(--ink-primary)] hover:bg-[#6A30FE]/10 disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer transition-colors"
            aria-label={isMobile ? 'Next page' : 'Next spread'}
          >
            <ChevronRight className="w-4 h-4" />
          </button>

          {/* Compact cozy audio toggle */}
          <button
            type="button"
            onClick={handleToggleMusic}
            className="w-8 h-8 rounded-full flex items-center justify-center text-[var(--ink-primary)] hover:bg-[#6A30FE]/10 border-l border-[#27272B]/14 pl-1 cursor-pointer"
            aria-label={musicOn ? 'Mute cozy audio' : 'Play cozy audio'}
            title={musicOn ? 'Mute cozy lo-fi' : 'Play cozy lo-fi'}
          >
            {musicOn ? <Volume2 className="w-3.5 h-3.5 text-[var(--ink-accent)]" /> : <VolumeX className="w-3.5 h-3.5 opacity-60" />}
          </button>
        </div>
      </footer>

      {/* Active Floating / Draggable Pastel Mini-Widget (only one open at a time) */}
      {activeWidget && (
        <ActiveWidgetModal
          widgetId={activeWidget}
          onClose={() => setActiveWidget(null)}
          onJumpToSpread={(target) => goToSpread(target, target === 9 ? 'right' : 'left')}
        />
      )}

      {/* Fullscreen Photo Lightbox */}
      <LightboxModal
        image={lightboxImage}
        onClose={() => setLightboxImage(null)}
      />

      {/* Open Top-Spiral Blog / Field Notes Overlay */}
      <BlogNotebookModal
        open={blogOpen}
        onClose={() => {
          setBlogOpen(false);
          cozyAudio.playPageFlip();
        }}
      />
    </div>
  );
}
