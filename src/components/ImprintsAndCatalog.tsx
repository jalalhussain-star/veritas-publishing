import React, { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowUpRight,
  CalendarClock,
  Filter,
  LayoutGrid,
  List,
  RotateCcw,
  ShoppingBag,
} from 'lucide-react';
import {
  BRAND_INFO,
  Book,
  BookCollection,
  CATALOG_BOOKS,
  IMPRINT_META_MAP,
  ImprintId,
  OFFICIAL_IMPRINTS,
  OTHER_BOOKS_SHOWCASE,
  RETAIL_PARTNERS,
  UPCOMING_RELEASES,
} from '../data/veritasData';
import { BookCover } from './BookCover';

export type CatalogViewMode = 'grid' | 'index';

interface ImprintsAndCatalogProps {
  selectedImprint: ImprintId | 'all';
  onSelectImprint: (imprint: ImprintId | 'all') => void;
  selectedGenre: string;
  onSelectGenre: (genre: string) => void;
  viewMode: CatalogViewMode;
  onChangeViewMode: (mode: CatalogViewMode) => void;
  onSelectBook: (book: Book) => void;
}

const ImprintLogoTile: React.FC<{
  logoImage: string;
  name: string;
  accentHex: string;
}> = ({ logoImage, name, accentHex }) => {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <span
        style={{ backgroundColor: accentHex }}
        className="h-0.5 w-6 shrink-0"
      />
    );
  }

  return (
    <div className="h-12 w-24 rounded-sm bg-white border border-vph-border/75 px-2 py-1.5 flex items-center justify-center shrink-0">
      <img
        src={logoImage}
        alt={`${name} imprint logo`}
        loading="lazy"
        decoding="async"
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        className="max-h-full max-w-full object-contain"
      />
    </div>
  );
};

const ShowcaseImage: React.FC<{ src: string; alt: string }> = ({ src, alt }) => {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div className="flex h-full w-full items-center justify-center p-4 text-center font-serif text-lg text-vph-muted">
        {alt}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      decoding="async"
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className="relative z-10 h-full w-full object-contain object-bottom drop-shadow-[0_16px_22px_rgba(14,14,13,0.28)] transition-transform duration-300 vph-ease-gallery group-hover:-translate-y-1.5 group-hover:scale-[1.03]"
    />
  );
};

const PartnerLogoTile: React.FC<{ name: string; logoImage: string }> = ({
  name,
  logoImage,
}) => {
  const [failed, setFailed] = useState(false);

  return (
    <div className="h-20 rounded-sm bg-white border border-vph-border px-5 py-3 flex items-center justify-center transition-opacity opacity-90 hover:opacity-100">
      {!failed ? (
        <img
          src={logoImage}
          alt={name}
          loading="lazy"
          decoding="async"
          referrerPolicy="no-referrer"
          onError={() => setFailed(true)}
          className="max-h-11 max-w-[155px] object-contain"
        />
      ) : (
        <span className="font-sans text-xs font-semibold text-neutral-800">
          {name}
        </span>
      )}
    </div>
  );
};

export const ImprintsAndCatalog: React.FC<ImprintsAndCatalogProps> = ({
  selectedImprint,
  onSelectImprint,
  selectedGenre,
  onSelectGenre,
  viewMode,
  onChangeViewMode,
  onSelectBook,
}) => {
  const [selectedCollection, setSelectedCollection] = useState<
    BookCollection | 'all'
  >('all');

  const collectionCounts = useMemo(
    () => ({
      all: CATALOG_BOOKS.length,
      '2026-releases': CATALOG_BOOKS.filter(
        (b) => b.collection === '2026-releases'
      ).length,
      anthologies: CATALOG_BOOKS.filter((b) => b.collection === 'anthologies')
        .length,
      'imprint-featured': CATALOG_BOOKS.filter(
        (b) => b.collection === 'imprint-featured'
      ).length,
    }),
    []
  );

  const genres = useMemo(() => {
    const unique = Array.from(new Set(CATALOG_BOOKS.map((b) => b.genre)));
    return ['All Genres', ...unique];
  }, []);

  const filteredBooks = useMemo(() => {
    return CATALOG_BOOKS.filter((book) => {
      const imprintMatch =
        selectedImprint === 'all' || book.imprintId === selectedImprint;
      const genreMatch =
        selectedGenre === 'All Genres' || book.genre === selectedGenre;
      const collectionMatch =
        selectedCollection === 'all' || book.collection === selectedCollection;
      return imprintMatch && genreMatch && collectionMatch;
    });
  }, [selectedImprint, selectedGenre, selectedCollection]);

  const activeImprintObj = OFFICIAL_IMPRINTS.find(
    (i) => i.id === selectedImprint
  );

  return (
    <section className="border-b border-vph-border bg-vph-bg">
      {/* 8 Official Imprints Architectural Bar */}
      <div
        id="imprints"
        className="scroll-mt-24 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-16 pb-12"
      >
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-vph-accent tabular-nums">
              The {OFFICIAL_IMPRINTS.length} Official Imprints
            </span>
            <h2 className="mt-2 font-serif font-medium text-3xl sm:text-4xl lg:text-5xl text-vph-ink text-balance">
              Specialized houses under{' '}
              <em className="italic font-normal">one family crest.</em>
            </h2>
          </div>

          {selectedImprint !== 'all' && (
            <button
              type="button"
              onClick={() => onSelectImprint('all')}
              className="inline-flex items-center gap-2 self-start md:self-auto rounded-sm border border-vph-border bg-vph-surface px-4 py-2 text-xs font-medium text-vph-ink hover:border-vph-accent transition-colors whitespace-nowrap shrink-0"
            >
              <RotateCcw className="h-3.5 w-3.5 text-vph-accent" />
              Show All Imprints ({CATALOG_BOOKS.length} titles)
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
          {OFFICIAL_IMPRINTS.map((imprint, idx) => {
            const isSelected = selectedImprint === imprint.id;
            const titleCount = CATALOG_BOOKS.filter(
              (b) => b.imprintId === imprint.id
            ).length;

            return (
              <motion.button
                key={imprint.id}
                type="button"
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.08 }}
                transition={{
                  duration: 0.34,
                  delay: idx * 0.035,
                  ease: [0.16, 1, 0.3, 1],
                }}
                whileHover={{ y: -3 }}
                whileTap={{ scale: 0.985 }}
                onClick={() =>
                  onSelectImprint(isSelected ? 'all' : imprint.id)
                }
                aria-pressed={isSelected}
                className={`group flex flex-col justify-between rounded-sm border p-5 text-left transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-vph-accent ${
                  isSelected
                    ? 'border-vph-ink bg-vph-surface shadow-archival'
                    : 'border-vph-border bg-vph-surface/65 hover:border-vph-ink/40 hover:bg-vph-surface'
                }`}
              >
                <div>
                  <div className="flex items-start justify-between gap-3 mb-4">
                    <ImprintLogoTile
                      logoImage={imprint.logoImage}
                      name={imprint.name}
                      accentHex={imprint.accentHex}
                    />
                    <div className="text-right">
                      <span className="font-mono text-[10px] tracking-[0.14em] text-vph-muted tabular-nums block">
                        {imprint.code}
                      </span>
                      <span className="block font-mono text-[10px] text-vph-muted tabular-nums mt-0.5">
                        {titleCount} title{titleCount === 1 ? '' : 's'}
                      </span>
                    </div>
                  </div>

                  <div
                    style={{ backgroundColor: imprint.accentHex }}
                    className="h-[2px] w-6 mb-2.5 opacity-80 group-hover:w-10 transition-all duration-200"
                  />

                  <h3 className="font-serif font-medium text-[24px] text-vph-ink group-hover:text-vph-accent transition-colors leading-tight">
                    {imprint.name}
                  </h3>
                </div>

                <p className="mt-2 text-xs leading-relaxed text-vph-muted">
                  {imprint.focus}
                </p>
              </motion.button>
            );
          })}
        </div>
      </div>

      {/* Multi-View Catalog Section */}
      <div
        id="catalog"
        className="scroll-mt-24 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pb-20 pt-6"
      >
        <div className="border-t border-vph-border pt-10">
          {/* Catalog Header & View Switcher */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 mb-7">
            <div>
              <div className="flex items-center gap-2 font-mono text-[11px] tabular-nums">
                <span className="uppercase tracking-[0.2em] text-vph-accent">
                  Published Catalog
                </span>
                <span className="text-vph-muted" aria-hidden="true">
                  ·
                </span>
                <span className="text-vph-muted">
                  {filteredBooks.length} of {CATALOG_BOOKS.length} editions
                </span>
              </div>
              <h2 className="mt-1.5 font-serif font-medium text-3xl sm:text-4xl lg:text-5xl text-vph-ink text-balance">
                {activeImprintObj ? (
                  activeImprintObj.name
                ) : (
                  <>
                    Complete <em className="italic font-normal">Veritas Editions</em>
                  </>
                )}
              </h2>
            </div>

            <div className="flex items-center gap-2 self-start lg:self-auto">
              <div
                role="group"
                aria-label="Catalog view mode"
                className="inline-flex rounded-sm border border-vph-border bg-vph-surface p-1"
              >
                <button
                  type="button"
                  onClick={() => onChangeViewMode('grid')}
                  aria-pressed={viewMode === 'grid'}
                  className={`relative inline-flex items-center gap-1.5 rounded-sm px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                    viewMode === 'grid'
                      ? 'text-vph-bg'
                      : 'text-vph-muted hover:text-vph-ink'
                  }`}
                >
                  {viewMode === 'grid' && (
                    <motion.span
                      layoutId="catalog-view-indicator"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 rounded-sm bg-vph-ink"
                    />
                  )}
                  <LayoutGrid className="relative z-10 h-3.5 w-3.5" />
                  <span className="relative z-10">Gallery Grid</span>
                </button>
                <button
                  type="button"
                  onClick={() => onChangeViewMode('index')}
                  aria-pressed={viewMode === 'index'}
                  className={`relative inline-flex items-center gap-1.5 rounded-sm px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                    viewMode === 'index'
                      ? 'text-vph-bg'
                      : 'text-vph-muted hover:text-vph-ink'
                  }`}
                >
                  {viewMode === 'index' && (
                    <motion.span
                      layoutId="catalog-view-indicator"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 rounded-sm bg-vph-ink"
                    />
                  )}
                  <List className="relative z-10 h-3.5 w-3.5" />
                  <span className="relative z-10">Archival Index</span>
                </button>
              </div>
            </div>
          </div>

          {/* Collection Filter Bar */}
          <div className="mb-4 flex flex-wrap items-center gap-2">
            {(
              [
                { id: 'all', label: `All Editions (${collectionCounts.all})` },
                {
                  id: '2026-releases',
                  label: `2026 Releases (${collectionCounts['2026-releases']})`,
                },
                {
                  id: 'anthologies',
                  label: `"Stories of" Anthologies (${collectionCounts.anthologies})`,
                },
                {
                  id: 'imprint-featured',
                  label: `Imprint Highlights (${collectionCounts['imprint-featured']})`,
                },
              ] as const
            ).map((tab) => {
              const active = selectedCollection === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setSelectedCollection(tab.id)}
                  aria-pressed={active}
                  className={`relative whitespace-nowrap shrink-0 rounded-sm border px-3.5 py-2 text-xs font-medium transition-colors tabular-nums active:scale-[0.98] ${
                    active
                      ? 'border-vph-accent text-vph-accent-ink'
                      : 'border-vph-border bg-vph-surface text-vph-ink hover:border-vph-ink/50'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="collection-filter-indicator"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 rounded-[2px] bg-vph-accent"
                    />
                  )}
                  <span className="relative z-10">{tab.label}</span>
                </button>
              );
            })}
          </div>

          {/* Genre Filter Controls */}
          <div className="mb-9 flex items-center gap-2 overflow-x-auto pb-2 vph-scroll">
            <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-widest text-vph-muted pr-2 shrink-0">
              <Filter className="h-3 w-3" />
              Genre
            </span>
            {genres.map((genre) => {
              const active = selectedGenre === genre;
              return (
                <button
                  key={genre}
                  type="button"
                  onClick={() => onSelectGenre(genre)}
                  aria-pressed={active}
                  className={`relative shrink-0 whitespace-nowrap rounded-sm border px-3.5 py-1.5 text-xs font-medium transition-colors min-h-[34px] active:scale-[0.98] ${
                    active
                      ? 'border-vph-ink text-vph-bg'
                      : 'border-vph-border bg-vph-surface text-vph-muted hover:border-vph-ink/40 hover:text-vph-ink'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="genre-filter-indicator"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 rounded-[2px] bg-vph-ink"
                    />
                  )}
                  <span className="relative z-10">{genre}</span>
                </button>
              );
            })}
          </div>

          {/* Series Banner when viewing "Stories of" Anthologies */}
          <AnimatePresence>
            {selectedCollection === 'anthologies' && (
              <motion.div
                key="stories-of-banner"
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.26, ease: [0.16, 1, 0.3, 1] }}
                className="mb-9 rounded-sm border border-vph-border bg-vph-surface p-4 sm:p-6 flex flex-col sm:flex-row items-center gap-6"
              >
                <img
                  src={BRAND_INFO.seriesBanner}
                  alt="The Stories of Book Series"
                  loading="lazy"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className="h-20 sm:h-24 w-auto object-contain rounded-sm shrink-0"
                />
                <div>
                  <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-vph-accent">
                    Collaborative Anthology Series
                  </span>
                  <h3 className="mt-1 font-serif text-2xl sm:text-3xl text-vph-ink">
                    The “Stories of” Series —{' '}
                    <em className="italic font-normal">Real Voices, Shared Healing</em>
                  </h3>
                  <p className="mt-1 text-sm text-vph-muted leading-relaxed">
                    Curated collaborative volumes bringing together veterans, parents,
                    survivors, and faith leaders to transform lived adversity into hope.
                  </p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Animated Catalog Results View */}
          <AnimatePresence mode="wait">
          {filteredBooks.length === 0 ? (
            <motion.div
              key="empty-catalog"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              className="rounded-sm border border-vph-border bg-vph-surface p-10 text-center"
            >
              <p className="font-serif text-2xl text-vph-ink">
                No catalog titles match this filter combination
              </p>
              <p className="mx-auto mt-2 max-w-xl text-sm text-vph-muted">
                Reset the imprint, collection, or genre filter to inspect all{' '}
                {CATALOG_BOOKS.length} editions.
              </p>
              <button
                type="button"
                onClick={() => {
                  onSelectImprint('all');
                  onSelectGenre('All Genres');
                  setSelectedCollection('all');
                }}
                className="mt-5 inline-flex items-center gap-2 rounded-sm border border-vph-border bg-vph-bg px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-vph-ink hover:border-vph-ink"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Reset Filters
              </button>
            </motion.div>
          ) : viewMode === 'grid' ? (
            /* Museum Gallery Grid View */
            <motion.div
              key={`grid-${selectedImprint}-${selectedCollection}-${selectedGenre}`}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-6 gap-y-12"
            >
              {filteredBooks.map((book, idx) => {
                const primaryBuy = book.buyLinks[0];
                const plateLabel = `Pl. ${String(idx + 1).padStart(2, '0')}`;

                return (
                  <motion.article
                    key={book.id}
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.32,
                      delay: Math.min(idx * 0.025, 0.25),
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className="group flex flex-col justify-between transition-transform duration-200 vph-ease-gallery hover:-translate-y-1"
                  >
                    <div>
                      <button
                        type="button"
                        onClick={() => onSelectBook(book)}
                        aria-label={`Open dossier for ${book.title}`}
                        className="block w-full text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-vph-accent rounded-sm"
                      >
                        <BookCover book={book} size="md" plateNumber={plateLabel} />
                      </button>

                      <p className="mt-4 font-mono text-[10.5px] uppercase tracking-[0.14em] text-vph-muted truncate">
                        {book.imprintName} <span aria-hidden="true">·</span> {book.genre}
                      </p>

                      <h3 className="mt-1.5 font-serif font-medium text-[26px] leading-[1.1] text-vph-ink">
                        <button
                          type="button"
                          onClick={() => onSelectBook(book)}
                          className="text-left hover:text-vph-accent transition-colors"
                        >
                          {book.title}
                        </button>
                      </h3>

                      {book.subtitle && (
                        <p className="mt-0.5 font-serif italic text-[15px] leading-snug text-vph-muted line-clamp-1">
                          {book.subtitle}
                        </p>
                      )}

                      <p className="mt-1.5 text-xs font-semibold tracking-wide text-vph-ink/85">
                        {book.authorDisplay}
                      </p>

                      <p className="mt-2.5 text-sm leading-relaxed text-vph-muted line-clamp-3">
                        {book.overview}
                      </p>
                    </div>

                    <div className="mt-4 pt-3 border-t border-vph-border flex items-center justify-between gap-2">
                      {primaryBuy ? (
                        <a
                          href={primaryBuy.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-vph-accent hover:underline whitespace-nowrap"
                        >
                          <ShoppingBag className="h-3 w-3 shrink-0" />
                          <span>Buy Edition</span>
                          {book.buyLinks.length > 1 && (
                            <span className="text-vph-muted tabular-nums">
                              (+{book.buyLinks.length - 1})
                            </span>
                          )}
                        </a>
                      ) : (
                        <span className="font-mono text-[11px] text-vph-muted truncate">
                          {book.genre}
                        </span>
                      )}

                      <button
                        type="button"
                        onClick={() => onSelectBook(book)}
                        className="inline-flex items-center gap-1 text-xs font-semibold text-vph-ink group-hover:text-vph-accent transition-colors whitespace-nowrap shrink-0"
                      >
                        Dossier
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </motion.article>
                );
              })}
            </motion.div>
          ) : (
            /* Archival Index Table View */
            <motion.div
              key={`index-${selectedImprint}-${selectedCollection}-${selectedGenre}`}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
              className="overflow-x-auto rounded-sm border border-vph-border bg-vph-surface"
            >
              <table className="w-full min-w-[780px] border-collapse text-left">
                <thead>
                  <tr className="border-b border-vph-border bg-vph-surface-muted/60 font-mono text-[10px] uppercase tracking-[0.18em] text-vph-muted">
                    <th className="px-5 py-3.5 font-medium">Title</th>
                    <th className="px-5 py-3.5 font-medium">Author</th>
                    <th className="px-5 py-3.5 font-medium">Imprint</th>
                    <th className="px-5 py-3.5 font-medium">Genre</th>
                    <th className="px-5 py-3.5 font-medium">Edition Link</th>
                    <th className="px-5 py-3.5 font-medium text-right">Dossier</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-vph-border text-sm">
                  {filteredBooks.map((book) => {
                    const imprintMeta = IMPRINT_META_MAP[book.imprintId];
                    const primaryBuy = book.buyLinks[0];
                    return (
                      <tr
                        key={book.id}
                        onClick={() => onSelectBook(book)}
                        className="cursor-pointer hover:bg-vph-surface-muted/45 transition-colors"
                      >
                        <td className="px-5 py-4">
                          <div className="flex items-center gap-3.5">
                            <BookCover
                              book={book}
                              size="xs"
                              pedestal={false}
                              className="shrink-0"
                            />
                            <div>
                              <div className="font-serif font-medium text-xl text-vph-ink leading-snug">
                                {book.title}
                              </div>
                              {book.subtitle && (
                                <div className="font-serif italic text-sm text-vph-muted mt-0.5">
                                  {book.subtitle}
                                </div>
                              )}
                            </div>
                          </div>
                        </td>
                        <td className="px-5 py-4 text-vph-ink text-xs sm:text-sm">
                          {book.authorDisplay}
                        </td>
                        <td className="px-5 py-4">
                          <span className="inline-flex items-center gap-2 text-xs text-vph-ink whitespace-nowrap">
                            <span
                              style={{ backgroundColor: imprintMeta.accentHex }}
                              className="h-[2px] w-3 shrink-0"
                            />
                            {book.imprintName}
                          </span>
                        </td>
                        <td className="px-5 py-4 text-xs text-vph-muted whitespace-nowrap">
                          {book.genre}
                        </td>
                        <td
                          className="px-5 py-4 whitespace-nowrap"
                          onClick={(e) => e.stopPropagation()}
                        >
                          {primaryBuy ? (
                            <a
                              href={primaryBuy.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 font-mono text-[11px] uppercase tracking-wider text-vph-ink hover:text-vph-accent"
                            >
                              <span>{primaryBuy.label.replace(/^Buy on /, '')}</span>
                              <ArrowUpRight className="h-3 w-3" />
                            </a>
                          ) : (
                            <span className="font-mono text-xs text-vph-muted">—</span>
                          )}
                        </td>
                        <td className="px-5 py-4 text-right whitespace-nowrap">
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              onSelectBook(book);
                            }}
                            className="inline-flex items-center gap-1 font-mono text-[11px] uppercase tracking-wider text-vph-accent hover:underline"
                          >
                            Open
                            <ArrowUpRight className="h-3.5 w-3.5" />
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </motion.div>
          )}
          </AnimatePresence>

          {/* Upcoming Launches Strip */}
          <div className="mt-16 border-t border-vph-border pt-12">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-7">
              <div>
                <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-vph-accent">
                  Forthcoming Releases
                </span>
                <h3 className="mt-1.5 font-serif font-medium text-3xl sm:text-4xl text-vph-ink">
                  Upcoming Books from{' '}
                  <em className="italic font-normal">Veritas Authors</em>
                </h3>
              </div>
              <span className="inline-flex items-center gap-1.5 font-mono text-xs text-vph-muted">
                <CalendarClock className="h-4 w-4 text-vph-accent" />
                In Production · 2026–2027
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {UPCOMING_RELEASES.map((release, idx) => (
                <motion.div
                  key={release.id}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.08 }}
                  transition={{
                    duration: 0.36,
                    delay: idx * 0.06,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  whileHover={{ y: -4 }}
                  className="group rounded-sm border border-vph-border bg-vph-surface p-4 flex flex-col justify-between"
                >
                  <div className="vph-gallery-pedestal relative h-64 w-full rounded-sm border border-vph-border/75 bg-vph-surface-muted/45 overflow-hidden">
                    <div className="absolute inset-0 px-5 pt-4 pb-5 flex items-end justify-center">
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute bottom-4 inset-x-5 h-px bg-vph-border/80"
                      />
                      <div
                        aria-hidden="true"
                        className="vph-book-floor-shadow pointer-events-none absolute bottom-2 left-1/2 -translate-x-1/2 h-3.5 w-[68%] rounded-full blur-[2px] transition-all duration-300 vph-ease-gallery group-hover:w-[58%] group-hover:opacity-75"
                      />
                      <ShowcaseImage src={release.coverImage} alt={release.author} />
                    </div>
                  </div>
                  <div className="pt-4">
                    <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-vph-accent">
                      {release.launchWindow}
                    </span>
                    <h4 className="mt-1 font-serif font-medium text-2xl text-vph-ink leading-tight">
                      {release.author}
                    </h4>
                    <p className="mt-0.5 font-serif italic text-sm text-vph-muted">
                      Veritas Publishing House
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* More Published Titles Across Veritas ("Other Books...") */}
          <div className="mt-16 border-t border-vph-border pt-12">
            <div className="max-w-2xl mb-7">
              <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-vph-accent">
                Imprint Backlist &amp; Featured Editions
              </span>
              <h3 className="mt-1.5 font-serif font-medium text-3xl sm:text-4xl text-vph-ink">
                More Titles Published{' '}
                <em className="italic font-normal">at Veritas</em>
              </h3>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">
              {OTHER_BOOKS_SHOWCASE.map((item, idx) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.08 }}
                  transition={{
                    duration: 0.34,
                    delay: Math.min(idx * 0.035, 0.25),
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  whileHover={{ y: -4 }}
                  className="group flex flex-col justify-between"
                >
                  <div className="vph-gallery-pedestal relative aspect-[3/4] w-full rounded-sm border border-vph-border/80 bg-vph-surface-muted/45 overflow-hidden">
                    <div className="absolute inset-0 px-3 pt-3 pb-4 flex items-end justify-center">
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute bottom-3.5 inset-x-4 h-px bg-vph-border/80"
                      />
                      <div
                        aria-hidden="true"
                        className="vph-book-floor-shadow pointer-events-none absolute bottom-1.5 left-1/2 -translate-x-1/2 h-3.5 w-[74%] rounded-full blur-[2px] transition-all duration-300 vph-ease-gallery group-hover:w-[64%] group-hover:opacity-75"
                      />
                      <ShowcaseImage
                        src={item.coverImage}
                        alt={item.title || item.author}
                      />
                    </div>
                  </div>
                  <div className="mt-3 pt-2.5 border-t border-vph-border flex items-end justify-between gap-2">
                    <div className="min-w-0">
                      <p className="font-serif font-medium text-xl leading-tight text-vph-ink truncate">
                        {item.title || item.author}
                      </p>
                      {item.title && (
                        <p className="text-xs text-vph-muted truncate">
                          {item.author}
                        </p>
                      )}
                    </div>
                    {item.buyUrl && (
                      <a
                        href={item.buyUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Buy ${item.title || item.author}`}
                        className="inline-flex items-center gap-0.5 font-mono text-[10px] uppercase tracking-wider text-vph-accent hover:underline shrink-0"
                      >
                        Buy
                        <ArrowUpRight className="h-3 w-3" />
                      </a>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Available Anywhere You Buy Books */}
          <div className="mt-16 border-t border-vph-border pt-12">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-6">
              <div>
                <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-vph-accent">
                  Global Retail Distribution
                </span>
                <h3 className="mt-1.5 font-serif font-medium text-2xl sm:text-3xl text-vph-ink">
                  Available Anywhere You Buy Books
                </h3>
              </div>
              <span className="font-serif italic text-sm text-vph-muted">
                Distributed globally via IngramSpark &amp; major booksellers
              </span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3.5">
              {RETAIL_PARTNERS.map((partner) => (
                <PartnerLogoTile
                  key={partner.name}
                  name={partner.name}
                  logoImage={partner.logoImage}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
