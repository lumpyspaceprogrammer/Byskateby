import React, { useCallback, useEffect, useState } from 'react';
import { Mail } from 'lucide-react';
import { DEFAULT_PASSPORT, DESK_BACKDROP_URL } from './data/defaultPassport';
import type { DiaryTheme, InkColor, VisitorStamp } from './types/passport';
import type {
  BookMode,
  PlacedScrap,
  ScrapCategory,
  ScrapItemDef,
} from './data/scrapbookStickers';
import { cozyAudio } from './utils/audio';
import { DeskProps } from './components/DeskProps';
import { ActiveWidgetModal, type PropWidgetId } from './components/DeskMiniWidgets';
import { PassportBook, TOTAL_SPREADS } from './components/PassportBook';
import { ScrapbookStudioBar } from './components/ScrapbookStudioBar';
import { LightboxModal } from './components/LightboxModal';
import { BlogNotebookModal } from './components/BlogNotebookModal';

const STORAGE_PROFILE_KEY = 'passport2026_profile_v1';
const STORAGE_THEME_KEY = 'passport2026_theme_v1';
const STORAGE_STAMPS_KEY = 'passport2026_visitor_stamps_v1';
const STORAGE_SCRAPS_KEY = 'passport2026_scraps_v1';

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

function loadSavedScraps(): PlacedScrap[] {
  try {
    const raw = localStorage.getItem(STORAGE_SCRAPS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export default function App() {
  const profile = DEFAULT_PASSPORT;
  const [theme] = useState<DiaryTheme>(loadSavedTheme);
  const [visitorStamps, setVisitorStamps] = useState<VisitorStamp[]>(loadSavedStamps);
  const [selectedInk] = useState<InkColor>('berry');

  const [spread, setSpread] = useState<number>(0);
  const [mobileSide, setMobileSide] = useState<'left' | 'right'>('left');
  const [direction, setDirection] = useState<'next' | 'prev'>('next');
  const [isMobile, setIsMobile] = useState<boolean>(
    () => typeof window !== 'undefined' && window.innerWidth < 768
  );

  // Interactive junk-journal studio state
  const [bookMode, setBookMode] = useState<BookMode>('turn');
  const [zoom, setZoom] = useState<number>(1);
  const [orbit, setOrbit] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [placedScraps, setPlacedScraps] = useState<PlacedScrap[]>(loadSavedScraps);
  const [selectedScrapId, setSelectedScrapId] = useState<string | null>(null);
  const [activeCategory, setActiveCategory] = useState<ScrapCategory>('all');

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

  // Remove legacy cached profile copy so published content is always fresh
  useEffect(() => {
    try {
      localStorage.removeItem(STORAGE_PROFILE_KEY);
    } catch {
      // ignore storage errors
    }
  }, []);

  // Persist visitor stamps
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_STAMPS_KEY, JSON.stringify(visitorStamps));
    } catch {
      // ignore
    }
  }, [visitorStamps]);

  // Persist user-placed junk-journal scraps per spread
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_SCRAPS_KEY, JSON.stringify(placedScraps));
    } catch {
      // ignore
    }
  }, [placedScraps]);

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

  const handleAddScrap = (item: ScrapItemDef) => {
    const targetSpread = spread === 0 ? 1 : spread;
    if (spread === 0) {
      setDirection('next');
      setSpread(1);
    }
    const spreadCount = placedScraps.filter((s) => s.spread === targetSpread).length;
    const maxZ = placedScraps.reduce((m, s) => Math.max(m, s.zIndex), 0);
    const offset = ((spreadCount % 5) - 2) * 5;
    const next: PlacedScrap = {
      uid: `sc-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      scrapId: item.id,
      spread: targetSpread,
      xPct: 50 + offset,
      yPct: 48 + ((spreadCount % 3) - 1) * 7,
      rotation: item.defaultRot + ((spreadCount % 3) - 1) * 4,
      scale: 1,
      zIndex: maxZ + 1,
    };
    setPlacedScraps((prev) => [...prev, next]);
    setSelectedScrapId(next.uid);
    cozyAudio.playStampThump();
  };

  const handleMoveScrap = (uid: string, xPct: number, yPct: number) => {
    setPlacedScraps((prev) =>
      prev.map((s) => (s.uid === uid ? { ...s, xPct, yPct } : s))
    );
  };

  const handleUpdateSelected = (patch: Partial<PlacedScrap>) => {
    if (!selectedScrapId) return;
    setPlacedScraps((prev) =>
      prev.map((s) => (s.uid === selectedScrapId ? { ...s, ...patch } : s))
    );
  };

  const handleLayerSelected = (dir: 'front' | 'back') => {
    if (!selectedScrapId) return;
    setPlacedScraps((prev) => {
      const zValues = prev.map((s) => s.zIndex);
      const maxZ = Math.max(0, ...zValues);
      const minZ = Math.min(0, ...zValues);
      return prev.map((s) =>
        s.uid === selectedScrapId
          ? { ...s, zIndex: dir === 'front' ? maxZ + 1 : Math.max(0, minZ - 1) }
          : s
      );
    });
  };

  const handleDeleteSelected = () => {
    if (!selectedScrapId) return;
    setPlacedScraps((prev) => prev.filter((s) => s.uid !== selectedScrapId));
    setSelectedScrapId(null);
  };

  const selectedScrap = placedScraps.find((s) => s.uid === selectedScrapId) ?? null;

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
            bookMode={bookMode}
            zoom={zoom}
            orbit={orbit}
            onOrbitChange={setOrbit}
            onZoomChange={setZoom}
            placedScraps={placedScraps}
            selectedScrapId={selectedScrapId}
            onSelectScrap={setSelectedScrapId}
            onMoveScrap={handleMoveScrap}
            onGoToSpread={(target) => {
              setSelectedScrapId(null);
              goToSpread(target);
            }}
            onNext={() => {
              setSelectedScrapId(null);
              handleNext();
            }}
            onPrev={() => {
              setSelectedScrapId(null);
              handlePrev();
            }}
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

      {/* Bottom Minimalist Junk-Journal Studio Dock (turn · stick · orbit · zoom · front · close) */}
      <ScrapbookStudioBar
        spread={spread}
        totalSpreads={TOTAL_SPREADS}
        isMobile={isMobile}
        mobilePageNumber={mobilePageNumber}
        mobileTotalPages={mobileTotalPages}
        currentLabel={currentLabel}
        isAtEnd={isAtEnd}
        bookMode={bookMode}
        onChangeMode={(mode) => {
          setBookMode(mode);
          if (mode !== 'stick') setSelectedScrapId(null);
        }}
        zoom={zoom}
        onZoomIn={() => setZoom((z) => Math.min(1.55, Number((z + 0.14).toFixed(2))))}
        onZoomOut={() => setZoom((z) => Math.max(0.75, Number((z - 0.14).toFixed(2))))}
        onResetView={() => {
          setZoom(1);
          setOrbit({ x: 0, y: 0 });
        }}
        onGoFront={() => {
          setSelectedScrapId(null);
          setOrbit({ x: 0, y: 0 });
          setZoom(1);
          goToSpread(0);
        }}
        onPrev={() => {
          setSelectedScrapId(null);
          handlePrev();
        }}
        onNext={() => {
          setSelectedScrapId(null);
          handleNext();
        }}
        musicOn={musicOn}
        onToggleMusic={handleToggleMusic}
        activeCategory={activeCategory}
        onChangeCategory={setActiveCategory}
        onAddScrap={handleAddScrap}
        selectedScrap={selectedScrap}
        onUpdateSelected={handleUpdateSelected}
        onLayerSelected={handleLayerSelected}
        onDeleteSelected={handleDeleteSelected}
        onClearSelected={() => setSelectedScrapId(null)}
      />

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
