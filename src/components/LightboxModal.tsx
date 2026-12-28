import React, { useEffect } from 'react';
import { X } from 'lucide-react';

interface LightboxModalProps {
  image: { url: string; title: string; caption?: string } | null;
  onClose: () => void;
}

export function LightboxModal({ image, onClose }: LightboxModalProps) {
  useEffect(() => {
    if (!image) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [image, onClose]);

  if (!image) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#1c1b24]/76 backdrop-blur-xs p-4 sm:p-8"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={image.title}
    >
      <div
        className="relative max-w-3xl w-full bg-[var(--paper-bg)] p-3 sm:p-5 rounded-md shadow-2xl border border-white/60"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute -top-3 -right-3 w-10 h-10 rounded-full bg-[var(--ink-primary)] text-[#FAF9FC] flex items-center justify-center shadow-lg hover:scale-105 transition-transform cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FB89CC]"
          aria-label="Close photo preview"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="overflow-hidden rounded-sm bg-[#DFDCDF] aspect-[4/3]">
          <img
            src={image.url}
            alt={image.title}
            referrerPolicy="no-referrer"
            className="w-full h-full object-contain"
          />
        </div>

        <div className="mt-3 flex flex-wrap items-baseline justify-between gap-2 px-1">
          <h3 className="font-display text-lg sm:text-xl font-semibold text-[var(--ink-primary)]">
            {image.title}
          </h3>
          {image.caption && (
            <p className="font-hand text-xl text-[var(--ink-secondary)]">
              {image.caption}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
