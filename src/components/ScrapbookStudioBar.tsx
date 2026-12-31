import React from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Minus,
  Plus,
  RotateCcw,
  RotateCw,
  Trash2,
  Volume2,
  VolumeX,
  ArrowUp,
  ArrowDown,
} from 'lucide-react';
import {
  SCRAP_CATALOG,
  SCRAP_CATEGORIES,
  type BookMode,
  type PlacedScrap,
  type ScrapCategory,
  type ScrapItemDef,
} from '../data/scrapbookStickers';
import { ScrapPieceGraphic } from './JunkJournalEphemera';

interface ScrapbookStudioBarProps {
  spread: number;
  totalSpreads: number;
  isMobile: boolean;
  mobilePageNumber: number;
  mobileTotalPages: number;
  currentLabel: string;
  isAtEnd: boolean;
  bookMode: BookMode;
  onChangeMode: (mode: BookMode) => void;
  zoom: number;
  onZoomIn: () => void;
  onZoomOut: () => void;
  onResetView: () => void;
  onGoFront: () => void;
  onPrev: () => void;
  onNext: () => void;
  musicOn: boolean;
  onToggleMusic: () => void;
  activeCategory: ScrapCategory;
  onChangeCategory: (cat: ScrapCategory) => void;
  onAddScrap: (item: ScrapItemDef) => void;
  selectedScrap: PlacedScrap | null;
  onUpdateSelected: (patch: Partial<PlacedScrap>) => void;
  onLayerSelected: (dir: 'front' | 'back') => void;
  onDeleteSelected: () => void;
  onClearSelected: () => void;
}

export function ScrapbookStudioBar({
  spread,
  totalSpreads,
  isMobile,
  mobilePageNumber,
  mobileTotalPages,
  currentLabel,
  isAtEnd,
  bookMode,
  onChangeMode,
  zoom,
  onZoomIn,
  onZoomOut,
  onResetView,
  onGoFront,
  onPrev,
  onNext,
  musicOn,
  onToggleMusic,
  activeCategory,
  onChangeCategory,
  onAddScrap,
  selectedScrap,
  onUpdateSelected,
  onLayerSelected,
  onDeleteSelected,
  onClearSelected,
}: ScrapbookStudioBarProps) {
  const filteredScraps =
    activeCategory === 'all'
      ? SCRAP_CATALOG
      : SCRAP_CATALOG.filter((item) => item.category === activeCategory);

  const showTray = bookMode === 'stick' && spread > 0;

  return (
    <footer className="relative z-30 pb-3 pt-1 px-2.5 sm:px-4 flex flex-col items-center gap-1.5">
      {/* Contextual controls for the currently selected sticker/scrap (matching video top bar) */}
      {selectedScrap && showTray && (
        <div
          className="flex items-center flex-wrap justify-center gap-1 px-2.5 py-1 rounded-full bg-[#FAF9FC]/95 backdrop-blur-md border border-[#27272B]/16 shadow-sm font-mono text-[10.5px] text-[var(--ink-primary)] animate-widget-pop"
          role="toolbar"
          aria-label="Selected scrap controls"
        >
          <button
            type="button"
            onClick={() => onUpdateSelected({ rotation: selectedScrap.rotation - 10 })}
            className="inline-flex items-center gap-1 px-2 py-1 rounded hover:bg-[#6A30FE]/10 cursor-pointer"
            title="Rotate counter-clockwise"
          >
            <RotateCcw className="w-3 h-3" />
            <span>rotate</span>
          </button>
          <button
            type="button"
            onClick={() => onUpdateSelected({ rotation: selectedScrap.rotation + 10 })}
            className="inline-flex items-center gap-1 px-2 py-1 rounded hover:bg-[#6A30FE]/10 cursor-pointer"
            title="Rotate clockwise"
          >
            <RotateCw className="w-3 h-3" />
            <span>rotate</span>
          </button>
          <span className="w-px h-3.5 bg-[#27272B]/15 mx-0.5" aria-hidden="true" />
          <button
            type="button"
            onClick={() => onUpdateSelected({ scale: Math.max(0.5, Number((selectedScrap.scale - 0.14).toFixed(2))) })}
            className="px-2 py-1 rounded hover:bg-[#6A30FE]/10 cursor-pointer"
          >
            smaller
          </button>
          <button
            type="button"
            onClick={() => onUpdateSelected({ scale: Math.min(2, Number((selectedScrap.scale + 0.14).toFixed(2))) })}
            className="px-2 py-1 rounded hover:bg-[#6A30FE]/10 cursor-pointer"
          >
            larger
          </button>
          <span className="w-px h-3.5 bg-[#27272B]/15 mx-0.5" aria-hidden="true" />
          <button
            type="button"
            onClick={() => onLayerSelected('front')}
            className="inline-flex items-center gap-0.5 px-2 py-1 rounded hover:bg-[#6A30FE]/10 cursor-pointer"
          >
            <ArrowUp className="w-3 h-3" />
            <span>forward</span>
          </button>
          <button
            type="button"
            onClick={() => onLayerSelected('back')}
            className="inline-flex items-center gap-0.5 px-2 py-1 rounded hover:bg-[#6A30FE]/10 cursor-pointer"
          >
            <ArrowDown className="w-3 h-3" />
            <span>back</span>
          </button>
          <span className="w-px h-3.5 bg-[#27272B]/15 mx-0.5" aria-hidden="true" />
          <button
            type="button"
            onClick={onDeleteSelected}
            className="inline-flex items-center gap-1 px-2 py-1 rounded text-[#e11d48] hover:bg-[#e11d48]/10 cursor-pointer"
          >
            <Trash2 className="w-3 h-3" />
            <span>remove</span>
          </button>
          <button
            type="button"
            onClick={onClearSelected}
            className="px-2 py-1 rounded text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] cursor-pointer"
          >
            done
          </button>
        </div>
      )}

      {/* Minimalist Frosted Ephemera Drawer when "stick" mode is active */}
      {showTray && (
        <div
          className="w-full max-w-[760px] bg-[#FAF9FC]/94 backdrop-blur-md border border-[#27272B]/15 rounded-2xl shadow-[0_12px_32px_rgba(39,39,43,0.18)] px-3 pt-2 pb-2.5 animate-widget-pop"
          aria-label="Scrapbook sticker and tape drawer"
        >
          {/* Category tabs */}
          <div className="flex items-center justify-center gap-3 sm:gap-5 pb-1.5 mb-1.5 border-b border-[#27272B]/10 overflow-x-auto">
            {SCRAP_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => onChangeCategory(cat.id)}
                className={`font-display text-[12.5px] whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                  activeCategory === cat.id
                    ? 'text-[var(--ink-primary)] font-semibold underline underline-offset-4 decoration-[#6A30FE]'
                    : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Clickable ephemera strip */}
          <div className="flex items-center gap-2.5 overflow-x-auto py-1 px-1 soft-scroll">
            {filteredScraps.map((item) => {
              const aspectRatio = item.defaultW / item.defaultH;
              const thumbH = aspectRatio > 2 ? 20 : 42;
              const thumbW = Math.min(76, Math.round(thumbH * aspectRatio));
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onAddScrap(item)}
                  title={`Stick ${item.label} onto this spread`}
                  className="shrink-0 flex flex-col items-center justify-center gap-1 min-w-[54px] h-[54px] px-1.5 rounded-lg hover:bg-[#6A30FE]/8 active:scale-95 transition-all cursor-pointer group"
                >
                  <div
                    className="flex items-center justify-center transition-transform duration-150 group-hover:-translate-y-0.5 group-hover:scale-105"
                    style={{ width: `${thumbW}px`, height: `${thumbH}px` }}
                  >
                    <ScrapPieceGraphic scrapId={item.id} />
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Primary Compact Studio Control Dock (turn · stick · orbit · - + · front · close) */}
      <div className="flex items-center gap-1 sm:gap-2 px-2 sm:px-3 py-1.5 rounded-full bg-[#FAF9FC]/92 backdrop-blur-md border border-[#27272B]/16 shadow-md max-w-full overflow-x-auto">
        <button
          type="button"
          onClick={onPrev}
          disabled={spread === 0}
          className="w-7 h-7 sm:w-8 sm:h-8 rounded-full flex items-center justify-center text-[var(--ink-primary)] hover:bg-[#6A30FE]/10 disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer transition-colors shrink-0"
          aria-label="Previous spread"
        >
          <ChevronLeft className="w-4 h-4" />
        </button>

        <div className="flex items-center gap-1.5 px-0.5 font-mono text-[10.5px] sm:text-[11px] text-[var(--ink-primary)] whitespace-nowrap shrink-0">
          <span className="font-bold hidden sm:inline">{currentLabel}</span>
          <span aria-hidden="true" className="text-[var(--ink-secondary)] hidden sm:inline">•</span>
          <span className="text-[var(--ink-secondary)] tabular-nums">
            {isMobile
              ? spread === 0
                ? 'Cover'
                : `p.${String(mobilePageNumber).padStart(2, '0')}/${mobileTotalPages}`
              : `${spread + 1}/${totalSpreads}`}
          </span>
        </div>

        <button
          type="button"
          onClick={onNext}
          disabled={isAtEnd}
          className="w-7 h-7 sm:w-8 sm:h-8 rounded-full flex items-center justify-center text-[var(--ink-primary)] hover:bg-[#6A30FE]/10 disabled:opacity-30 disabled:cursor-not-allowed cursor-pointer transition-colors shrink-0"
          aria-label={isMobile ? 'Next page' : 'Next spread'}
        >
          <ChevronRight className="w-4 h-4" />
        </button>

        <span className="w-px h-4 bg-[#27272B]/14 mx-0.5 shrink-0" aria-hidden="true" />

        {/* Mode switch: turn · stick · orbit (inspired by video) */}
        <div className="flex items-center gap-0.5 font-display text-[12px] shrink-0" role="tablist" aria-label="Book interaction mode">
          <button
            type="button"
            role="tab"
            aria-selected={bookMode === 'turn'}
            onClick={() => onChangeMode('turn')}
            className={`px-2 py-1 rounded-full cursor-pointer whitespace-nowrap transition-colors ${
              bookMode === 'turn'
                ? 'text-[var(--ink-primary)] font-semibold bg-[#FB89CC]/30'
                : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
            }`}
          >
            turn
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={bookMode === 'stick'}
            onClick={() => {
              if (spread === 0) onNext();
              onChangeMode('stick');
            }}
            className={`px-2 py-1 rounded-full cursor-pointer whitespace-nowrap transition-colors ${
              bookMode === 'stick'
                ? 'text-[var(--ink-primary)] font-semibold bg-[#C6F26D]/55'
                : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
            }`}
          >
            stick
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={bookMode === 'orbit'}
            onClick={() => onChangeMode('orbit')}
            className={`px-2 py-1 rounded-full cursor-pointer whitespace-nowrap transition-colors ${
              bookMode === 'orbit'
                ? 'text-[var(--ink-primary)] font-semibold bg-[#6A30FE]/18'
                : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
            }`}
          >
            orbit
          </button>
        </div>

        {/* Zoom + Reset controls (hidden on very narrow mobile screens to avoid clutter) */}
        <span className="hidden md:inline-block w-px h-4 bg-[#27272B]/14 mx-0.5 shrink-0" aria-hidden="true" />
        <div className="hidden md:flex items-center gap-0.5 shrink-0">
          <button
            type="button"
            onClick={onZoomOut}
            disabled={zoom <= 0.75}
            className="w-7 h-7 rounded-full flex items-center justify-center text-[var(--ink-primary)] hover:bg-[#6A30FE]/10 disabled:opacity-30 cursor-pointer"
            aria-label="Zoom out"
          >
            <Minus className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={onZoomIn}
            disabled={zoom >= 1.55}
            className="w-7 h-7 rounded-full flex items-center justify-center text-[var(--ink-primary)] hover:bg-[#6A30FE]/10 disabled:opacity-30 cursor-pointer"
            aria-label="Zoom in"
          >
            <Plus className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={onResetView}
            className="px-2 py-1 font-display text-[12px] text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] cursor-pointer whitespace-nowrap"
          >
            front
          </button>
          {spread > 0 && (
            <button
              type="button"
              onClick={onGoFront}
              className="px-2 py-1 font-display text-[12px] text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] cursor-pointer whitespace-nowrap"
            >
              close
            </button>
          )}
        </div>

        {/* Audio toggle */}
        <button
          type="button"
          onClick={onToggleMusic}
          className="w-7 h-7 sm:w-8 sm:h-8 rounded-full flex items-center justify-center text-[var(--ink-primary)] hover:bg-[#6A30FE]/10 border-l border-[#27272B]/14 pl-1 cursor-pointer shrink-0"
          aria-label={musicOn ? 'Mute cozy audio' : 'Play cozy audio'}
          title={musicOn ? 'Mute cozy lo-fi' : 'Play cozy lo-fi'}
        >
          {musicOn ? <Volume2 className="w-3.5 h-3.5 text-[var(--ink-accent)]" /> : <VolumeX className="w-3.5 h-3.5 opacity-60" />}
        </button>
      </div>
    </footer>
  );
}
