import React, { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { BookOpen, CornerDownLeft, Layers, Search, User, X } from 'lucide-react';
import {
  AUTHORS,
  Author,
  Book,
  CATALOG_BOOKS,
  Imprint,
  OFFICIAL_IMPRINTS,
} from '../data/veritasData';

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectBook: (book: Book) => void;
  onSelectImprint: (imprint: Imprint) => void;
  onSelectAuthor: (author: Author) => void;
}

type PaletteEntry =
  | {
      kind: 'book';
      id: string;
      item: Book;
      label: string;
      meta: string;
      thumb: string;
    }
  | {
      kind: 'imprint';
      id: string;
      item: Imprint;
      label: string;
      meta: string;
      thumb: string;
    }
  | {
      kind: 'author';
      id: string;
      item: Author;
      label: string;
      meta: string;
      thumb: string;
    };

const EntryThumbnail: React.FC<{ entry: PaletteEntry }> = ({ entry }) => {
  const [failed, setFailed] = useState(false);

  if (failed || !entry.thumb) {
    return (
      <span className="mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded border border-vph-border bg-vph-bg text-vph-accent">
        {entry.kind === 'book' && <BookOpen className="h-3.5 w-3.5" />}
        {entry.kind === 'imprint' && <Layers className="h-3.5 w-3.5" />}
        {entry.kind === 'author' && <User className="h-3.5 w-3.5" />}
      </span>
    );
  }

  return (
    <span
      className={`mt-0.5 inline-flex shrink-0 items-center justify-center overflow-hidden border border-vph-border ${
        entry.kind === 'author'
          ? 'h-9 w-9 rounded-full bg-vph-surface-muted'
          : entry.kind === 'imprint'
            ? 'h-9 w-9 rounded-sm bg-white p-0.5'
            : 'h-11 w-8 rounded-sm bg-vph-surface-muted p-0.5'
      }`}
    >
      <img
        src={entry.thumb}
        alt=""
        loading="lazy"
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        className={`h-full w-full ${
          entry.kind === 'author'
            ? 'object-cover object-top'
            : 'object-contain'
        }`}
      />
    </span>
  );
};

export const CommandPalette: React.FC<CommandPaletteProps> = ({
  isOpen,
  onClose,
  onSelectBook,
  onSelectImprint,
  onSelectAuthor,
}) => {
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);

  const results = useMemo<PaletteEntry[]>(() => {
    const q = query.trim().toLowerCase();

    const matchedBooks: PaletteEntry[] = CATALOG_BOOKS.filter((book) => {
      if (!q) return true;
      return (
        book.title.toLowerCase().includes(q) ||
        (book.subtitle && book.subtitle.toLowerCase().includes(q)) ||
        book.authorDisplay.toLowerCase().includes(q) ||
        book.imprintName.toLowerCase().includes(q) ||
        book.genre.toLowerCase().includes(q) ||
        (book.isbn && book.isbn.toLowerCase().includes(q))
      );
    }).map((book) => ({
      kind: 'book',
      id: `book-${book.id}`,
      item: book,
      label: book.subtitle ? `${book.title}: ${book.subtitle}` : book.title,
      meta: `${book.authorDisplay} · ${book.imprintName}${book.isbn ? ` · ${book.isbn}` : ''}`,
      thumb: book.coverImage,
    }));

    const matchedImprints: PaletteEntry[] = OFFICIAL_IMPRINTS.filter((imp) => {
      if (!q) return true;
      return (
        imp.name.toLowerCase().includes(q) ||
        imp.focus.toLowerCase().includes(q) ||
        imp.code.toLowerCase().includes(q)
      );
    }).map((imp) => ({
      kind: 'imprint',
      id: `imprint-${imp.id}`,
      item: imp,
      label: imp.name,
      meta: imp.focus,
      thumb: imp.logoImage,
    }));

    const matchedAuthors: PaletteEntry[] = AUTHORS.filter((author) => {
      if (!q) return true;
      return (
        author.name.toLowerCase().includes(q) ||
        (author.bio && author.bio.toLowerCase().includes(q)) ||
        author.listedTitles.some((t) => t.toLowerCase().includes(q)) ||
        (author.imprintAssociation &&
          author.imprintAssociation.toLowerCase().includes(q))
      );
    }).map((author) => ({
      kind: 'author',
      id: `author-${author.id}`,
      item: author,
      label: author.name,
      meta:
        author.listedTitles.length > 0
          ? author.listedTitles.join(', ')
          : author.bio || author.imprintAssociation || 'Veritas Author',
      thumb: author.headshotImage,
    }));

    return [...matchedBooks, ...matchedImprints, ...matchedAuthors];
  }, [query]);

  useEffect(() => {
    if (isOpen) {
      setQuery('');
      setActiveIndex(0);
      const timer = window.setTimeout(() => {
        inputRef.current?.focus();
      }, 20);
      return () => window.clearTimeout(timer);
    }
  }, [isOpen]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  useEffect(() => {
    if (!isOpen) return;
    const activeEl = listRef.current?.querySelector<HTMLElement>(
      `[data-index="${activeIndex}"]`
    );
    activeEl?.scrollIntoView({ block: 'nearest' });
  }, [activeIndex, isOpen]);

  const activateEntry = (entry: PaletteEntry) => {
    onClose();
    if (entry.kind === 'book') onSelectBook(entry.item);
    else if (entry.kind === 'imprint') onSelectImprint(entry.item);
    else onSelectAuthor(entry.item);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'Escape') {
      e.preventDefault();
      onClose();
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      if (results.length > 0) {
        setActiveIndex((prev) => (prev + 1) % results.length);
      }
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      if (results.length > 0) {
        setActiveIndex((prev) => (prev - 1 + results.length) % results.length);
      }
    } else if (e.key === 'Enter') {
      e.preventDefault();
      const target = results[activeIndex];
      if (target) activateEntry(target);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          key="command-palette-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label="Search Veritas Index"
          onKeyDown={handleKeyDown}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-0 z-50 flex items-start justify-center bg-black/60 backdrop-blur-sm px-4 pt-16 sm:pt-24"
          onClick={onClose}
        >
          <motion.div
            key="command-palette-panel"
            onClick={(e) => e.stopPropagation()}
            initial={{ opacity: 0, y: -14, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.98 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="w-full max-w-2xl overflow-hidden rounded-md border border-vph-border bg-vph-surface shadow-2xl"
          >
        {/* Search Input Header */}
        <div className="flex items-center gap-3 border-b border-vph-border px-4 py-3.5">
          <Search className="h-4 w-4 text-vph-muted shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={`Search ${CATALOG_BOOKS.length} titles, ISBNs, ${OFFICIAL_IMPRINTS.length} imprints, or ${AUTHORS.length} Veritas authors...`}
            className="w-full bg-transparent text-sm text-vph-ink placeholder:text-vph-muted focus:outline-none"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              aria-label="Clear search query"
              className="text-xs font-mono text-vph-muted hover:text-vph-ink px-1.5 py-0.5"
            >
              Clear
            </button>
          )}
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search palette"
            className="rounded p-1.5 text-vph-muted hover:bg-vph-surface-muted hover:text-vph-ink"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Live Search Results */}
        <div ref={listRef} className="vph-scroll max-h-[60vh] overflow-y-auto p-2">
          {results.length === 0 ? (
            <div className="py-12 text-center">
              <p className="font-serif text-xl text-vph-ink">No matching records</p>
              <p className="mt-1 text-xs text-vph-muted">
                Try searching by book title, author name, imprint, or ISBN.
              </p>
            </div>
          ) : (
            <div className="space-y-1">
              {results.map((entry, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={entry.id}
                    type="button"
                    data-index={idx}
                    onMouseEnter={() => setActiveIndex(idx)}
                    onClick={() => activateEntry(entry)}
                    className={`w-full flex items-center justify-between gap-3 rounded px-3 py-2.5 text-left transition-colors ${
                      isActive
                        ? 'bg-vph-surface-muted text-vph-ink'
                        : 'text-vph-ink hover:bg-vph-surface-muted/60'
                    }`}
                  >
                    <div className="flex items-start gap-3 min-w-0">
                      <EntryThumbnail entry={entry} />
                      <div className="min-w-0">
                        <p className="text-sm font-medium text-vph-ink truncate">
                          {entry.label}
                        </p>
                        <p className="text-xs text-vph-muted truncate">{entry.meta}</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <span className="font-mono text-[10px] uppercase tracking-wider text-vph-muted">
                        {entry.kind}
                      </span>
                      {isActive && (
                        <CornerDownLeft className="h-3.5 w-3.5 text-vph-accent" />
                      )}
                    </div>
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Keyboard Legend Footer */}
        <div className="flex items-center justify-between border-t border-vph-border bg-vph-bg/70 px-4 py-2 text-[11px] font-mono text-vph-muted tabular-nums">
          <div className="flex items-center gap-4">
            <span>↑↓ Navigate</span>
            <span>↵ Open dossier</span>
            <span>Esc Close</span>
          </div>
          <span>{results.length} records</span>
        </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
