import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, BookOpen } from 'lucide-react';
import {
  BRAND_INFO,
  Book,
  CATALOG_BOOKS,
  IMPRINT_META_MAP,
  OFFICIAL_IMPRINTS,
} from '../data/veritasData';

interface HeroSectionProps {
  onSelectBook: (book: Book) => void;
}

const EASE_GALLERY = [0.16, 1, 0.3, 1] as const;

export const HeroSection: React.FC<HeroSectionProps> = ({ onSelectBook }) => {
  const stageBooks = CATALOG_BOOKS.filter((b) => b.featuredOnStage);
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  const activeStageBook =
    stageBooks.find((b) => b.id === hoveredId) ?? stageBooks[1] ?? stageBooks[0];
  const activeImprintMeta = activeStageBook
    ? IMPRINT_META_MAP[activeStageBook.imprintId]
    : undefined;

  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-vph-border bg-vph-bg"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* Left Editorial Column */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: EASE_GALLERY }}
            className="lg:col-span-6 space-y-6"
          >
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-vph-muted tabular-nums">
              Veritas Publishing House <span aria-hidden="true">·</span>{' '}
              {OFFICIAL_IMPRINTS.length} Imprints <span aria-hidden="true">·</span>{' '}
              Author-First Publishing
            </p>

            <h1 className="font-serif font-medium text-5xl sm:text-6xl lg:text-[66px] xl:text-[74px] leading-[0.94] tracking-[-0.025em] text-vph-ink text-balance">
              Stories that{' '}
              <em className="italic font-normal text-vph-accent">
                inspire, educate,
              </em>{' '}
              and empower.
            </h1>

            <div className="max-w-xl space-y-3 border-y border-vph-border py-5">
              <p className="font-serif italic text-2xl sm:text-[27px] leading-snug text-vph-ink">
                “{BRAND_INFO.philosophy}”
              </p>
              <p className="text-sm sm:text-base leading-relaxed text-vph-muted">
                {BRAND_INFO.aboutLead}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3.5 pt-1">
              <a
                href="#catalog"
                className="inline-flex items-center gap-2.5 rounded-sm bg-vph-ink px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-vph-bg hover:bg-vph-accent hover:text-vph-accent-ink active:scale-[0.98] transition-all duration-200 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-vph-accent"
              >
                <BookOpen className="h-4 w-4" />
                Explore {CATALOG_BOOKS.length} Editions
              </a>
              <a
                href="#submit"
                className="inline-flex items-center gap-2.5 rounded-sm border border-vph-border bg-vph-surface px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-vph-ink hover:border-vph-ink active:scale-[0.98] transition-all duration-200 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-vph-accent"
              >
                Submit a Manuscript
                <ArrowRight className="h-3.5 w-3.5" />
              </a>
            </div>

            {/* Verified Editorial Foundation Strip */}
            <div className="pt-2 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-vph-muted">
              <span>Authors retain copyright</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono text-[11px] uppercase tracking-wider">
                Concept to Global Visibility
              </span>
              <span aria-hidden="true">·</span>
              <span className="font-mono text-[11px] uppercase tracking-wider">
                DNP Presents × The 4Ps Group
              </span>
            </div>
          </motion.div>

          {/* Right Museum Gallery Diorama Stage — Height-Aligned Trimmed Standing Covers */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.08, ease: EASE_GALLERY }}
            className="lg:col-span-6"
          >
            <div className="vph-gallery-pedestal relative overflow-hidden rounded-sm border border-vph-border bg-vph-surface-muted/55 p-5 sm:p-7 shadow-archival">
              {activeImprintMeta && (
                <motion.div
                  key={activeImprintMeta.code}
                  aria-hidden="true"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.4, ease: EASE_GALLERY }}
                  style={{
                    background: `radial-gradient(circle at 50% 42%, ${activeImprintMeta.accentHex}2e 0%, transparent 68%)`,
                  }}
                  className="pointer-events-none absolute inset-0"
                />
              )}

              <div className="relative z-10 flex items-center justify-between mb-3">
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-vph-muted">
                  Curated Exhibition <span aria-hidden="true">·</span> 2026 Frontlist
                </span>
                <span className="font-mono text-[10px] uppercase tracking-widest text-vph-accent tabular-nums">
                  {stageBooks.length} Editions
                </span>
              </div>

              <div className="relative z-10 grid grid-cols-[0.94fr_1.12fr_0.94fr] items-end gap-2.5 sm:gap-5 pt-5 pb-8">
                {/* Architectural gallery plinth horizon */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute bottom-5 inset-x-1 h-px bg-vph-border"
                />

                {stageBooks.map((book, idx) => {
                  const isCenter = idx === 1;
                  const isHovered = hoveredId === book.id;
                  const restingY = isCenter ? -10 : 0;

                  return (
                    <motion.button
                      key={book.id}
                      type="button"
                      onClick={() => onSelectBook(book)}
                      onMouseEnter={() => setHoveredId(book.id)}
                      onMouseLeave={() => setHoveredId(null)}
                      onFocus={() => setHoveredId(book.id)}
                      onBlur={() => setHoveredId(null)}
                      aria-label={`Inspect ${book.title} by ${book.authorDisplay}`}
                      initial={{ opacity: 0, y: restingY + 26 }}
                      animate={{
                        opacity: 1,
                        y: isHovered ? restingY - 12 : restingY,
                        scale: isHovered ? 1.05 : 1,
                      }}
                      whileTap={{ scale: 0.98 }}
                      transition={{
                        opacity: { duration: 0.5, delay: 0.14 + idx * 0.08, ease: EASE_GALLERY },
                        y: { type: 'spring', stiffness: 320, damping: 24 },
                        scale: { type: 'spring', stiffness: 360, damping: 26 },
                      }}
                      style={{
                        zIndex: isHovered ? 30 : isCenter ? 20 : 10,
                      }}
                      className={`group relative mx-auto w-full aspect-[0.63] ${
                        isCenter ? 'max-w-[204px]' : 'max-w-[172px]'
                      } focus:outline-none focus-visible:ring-2 focus-visible:ring-vph-accent rounded-sm`}
                    >
                      <img
                        src={book.coverImage}
                        alt={`${book.title} by ${book.authorDisplay}`}
                        loading="eager"
                        decoding="async"
                        referrerPolicy="no-referrer"
                        className="h-full w-full object-contain object-bottom drop-shadow-[0_20px_26px_rgba(14,14,13,0.34)]"
                      />
                      <span
                        aria-hidden="true"
                        className={`vph-book-floor-shadow pointer-events-none absolute -bottom-3.5 left-1/2 -translate-x-1/2 h-4 rounded-full blur-[2px] transition-all duration-300 vph-ease-gallery ${
                          isHovered ? 'w-[72%] opacity-70' : 'w-[86%] opacity-90'
                        }`}
                      />
                    </motion.button>
                  );
                })}
              </div>

              {/* Active Curatorial Plaque with Smooth Crossfade */}
              <div className="relative z-10 mt-1 border-t border-vph-border pt-4 flex items-center justify-between gap-4 min-h-[68px]">
                <AnimatePresence mode="wait">
                  {activeStageBook && (
                    <motion.div
                      key={activeStageBook.id}
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.2, ease: EASE_GALLERY }}
                      className="min-w-0 flex-1"
                    >
                      <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-vph-muted">
                        {activeStageBook.imprintName} <span aria-hidden="true">·</span>{' '}
                        {activeStageBook.genre}
                      </p>
                      <p className="mt-0.5 font-serif text-xl sm:text-2xl font-medium text-vph-ink truncate">
                        {activeStageBook.title}
                        {activeStageBook.subtitle ? (
                          <span className="italic font-normal text-vph-muted text-base ml-2">
                            {activeStageBook.subtitle}
                          </span>
                        ) : null}
                      </p>
                      <p className="text-xs text-vph-muted truncate">
                        {activeStageBook.authorDisplay}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>

                {activeStageBook && (
                  <button
                    type="button"
                    onClick={() => onSelectBook(activeStageBook)}
                    className="font-mono text-[10px] uppercase tracking-wider text-vph-accent hover:underline whitespace-nowrap shrink-0 active:scale-95 transition-transform"
                  >
                    Open Dossier →
                  </button>
                )}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
