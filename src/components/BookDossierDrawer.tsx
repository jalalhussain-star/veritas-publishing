import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowUpRight,
  Check,
  Copy,
  Mail,
  Minus,
  Plus,
  ShoppingBag,
  User,
  X,
} from 'lucide-react';
import {
  Author,
  BRAND_INFO,
  Book,
  IMPRINT_META_MAP,
  getAuthorById,
} from '../data/veritasData';
import { BookCover } from './BookCover';

type ReaderSurface = 'alabaster' | 'sepia' | 'midnight';

interface BookDossierDrawerProps {
  book: Book | null;
  onClose: () => void;
  onSelectAuthor: (author: Author) => void;
}

const SURFACE_STYLES: Record<
  ReaderSurface,
  {
    label: string;
    container: string;
    muted: string;
    border: string;
    cardBg: string;
  }
> = {
  alabaster: {
    label: 'Alabaster Paper',
    container: 'bg-[#FBF9F4] text-[#141413]',
    muted: 'text-[#5A5751]',
    border: 'border-[#E3DED3]',
    cardBg: 'bg-[#F3EFE6]',
  },
  sepia: {
    label: 'Warm Sepia',
    container: 'bg-[#F3EAD8] text-[#2A2016]',
    muted: 'text-[#6A5744]',
    border: 'border-[#DFD1B8]',
    cardBg: 'bg-[#E9DEC6]',
  },
  midnight: {
    label: 'Midnight Ink',
    container: 'bg-[#121210] text-[#F2EFE9]',
    muted: 'text-[#A6A095]',
    border: 'border-[#2A2926]',
    cardBg: 'bg-[#1B1A17]',
  },
};

const AuthorThumb: React.FC<{ author: Author }> = ({ author }) => {
  const [failed, setFailed] = useState(false);

  if (failed || !author.headshotImage) {
    return (
      <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-current/20 font-serif text-base">
        {author.initials}
      </span>
    );
  }

  return (
    <img
      src={author.headshotImage}
      alt={author.name}
      loading="lazy"
      decoding="async"
      onError={() => setFailed(true)}
      className="h-12 w-12 shrink-0 rounded-full border border-current/20 object-cover object-top"
    />
  );
};

export const BookDossierDrawer: React.FC<BookDossierDrawerProps> = ({
  book,
  onClose,
  onSelectAuthor,
}) => {
  const [surface, setSurface] = useState<ReaderSurface>('alabaster');
  const [fontSize, setFontSize] = useState<number>(16);
  const [copiedIsbn, setCopiedIsbn] = useState(false);

  useEffect(() => {
    setCopiedIsbn(false);
  }, [book?.id]);

  useEffect(() => {
    if (!book) return;
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [book, onClose]);

  const surfaceTheme = SURFACE_STYLES[surface];

  return (
    <AnimatePresence>
      {book &&
        (() => {
          const imprintMeta = IMPRINT_META_MAP[book.imprintId];
          const linkedAuthors = book.authorIds
            .map((id) => getAuthorById(id))
            .filter((a): a is Author => Boolean(a));

          const mailSubject = encodeURIComponent(
            `Book & Bulk Order Inquiry: ${book.title}`
          );
          const mailBody = encodeURIComponent(
            `Hello Veritas Publishing House Team,\n\nI would like to inquire about "${book.title}" (${book.imprintName}${book.isbn ? `, ISBN: ${book.isbn}` : ''}).\n\nThank you.`
          );

          const handleCopyIsbn = async () => {
            if (!book.isbn) return;
            try {
              await navigator.clipboard.writeText(book.isbn);
              setCopiedIsbn(true);
              window.setTimeout(() => setCopiedIsbn(false), 2000);
            } catch {
              // Clipboard fallback ignored
            }
          };

          return (
            <motion.div
              key="book-dossier-backdrop"
              role="dialog"
              aria-modal="true"
              aria-label={`Book Dossier: ${book.title}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              className="fixed inset-0 z-50 flex justify-end bg-black/55 backdrop-blur-sm"
              onClick={onClose}
            >
              <motion.aside
                key={book.id}
                onClick={(e) => e.stopPropagation()}
                initial={{ x: '100%' }}
                animate={{ x: 0 }}
                exit={{ x: '100%' }}
                transition={{ duration: 0.34, ease: [0.16, 1, 0.3, 1] }}
                className={`relative h-full w-full max-w-2xl overflow-y-auto vph-scroll border-l shadow-2xl transition-colors duration-250 ${surfaceTheme.container} ${surfaceTheme.border}`}
              >
                {/* Sticky Drawer Reader Toolbar */}
                <div
                  className={`sticky top-0 z-20 flex flex-wrap items-center justify-between gap-3 border-b px-5 sm:px-7 py-3.5 backdrop-blur-md bg-inherit/95 ${surfaceTheme.border}`}
                >
                  {/* Independent Reader Surface Switcher */}
                  <div className="flex items-center gap-1.5 flex-wrap">
                    {(Object.keys(SURFACE_STYLES) as ReaderSurface[]).map((mode) => (
                      <button
                        key={mode}
                        type="button"
                        onClick={() => setSurface(mode)}
                        aria-pressed={surface === mode}
                        className={`rounded-sm border px-2.5 py-1 text-[11px] font-medium transition-all duration-150 active:scale-95 whitespace-nowrap shrink-0 ${
                          surface === mode
                            ? 'border-current font-semibold'
                            : `${surfaceTheme.border} ${surfaceTheme.muted} hover:opacity-100`
                        }`}
                      >
                        {SURFACE_STYLES[mode].label}
                      </button>
                    ))}
                  </div>

          <div className="flex items-center gap-2 shrink-0">
            {/* Font Size Controls */}
            <div
              className={`inline-flex items-center rounded-sm border px-1 py-0.5 ${surfaceTheme.border}`}
            >
              <button
                type="button"
                onClick={() => setFontSize((s) => Math.max(14, s - 2))}
                disabled={fontSize <= 14}
                aria-label="Decrease reading font size"
                className="p-1.5 disabled:opacity-35 inline-flex items-center gap-0.5 text-[11px] font-mono"
              >
                <Minus className="h-3 w-3" />
                <span>A-</span>
              </button>
              <span className="px-1.5 font-mono text-[10px] tabular-nums">
                {fontSize}px
              </span>
              <button
                type="button"
                onClick={() => setFontSize((s) => Math.min(20, s + 2))}
                disabled={fontSize >= 20}
                aria-label="Increase reading font size"
                className="p-1.5 disabled:opacity-35 inline-flex items-center gap-0.5 text-[11px] font-mono"
              >
                <span>A+</span>
                <Plus className="h-3 w-3" />
              </button>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close Book Dossier"
              className={`rounded-sm border p-2 ${surfaceTheme.border} hover:opacity-75`}
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Drawer Body */}
        <div className="p-6 sm:p-8 space-y-8">
          {/* Header & Real Cover Preview */}
          <div className="flex flex-col sm:flex-row gap-7 items-start">
            <div className="mx-auto sm:mx-0 shrink-0">
              <BookCover
                book={book}
                size="lg"
                priority
                pedestal
                className="!w-52 sm:!w-60"
              />
            </div>

            <div className="space-y-3 min-w-0">
              <div className="flex items-center gap-2.5">
                <span
                  style={{ backgroundColor: imprintMeta.accentHex }}
                  className="h-[2px] w-5 shrink-0"
                />
                <span className={`font-mono text-[11px] uppercase tracking-[0.16em] ${surfaceTheme.muted}`}>
                  {book.imprintName} · {book.genre}
                </span>
              </div>

              <h2 className="font-serif font-medium text-3xl sm:text-[42px] leading-[1.03] text-balance">
                {book.title}
              </h2>

              {book.subtitle && (
                <p className={`font-serif italic text-xl sm:text-2xl leading-snug ${surfaceTheme.muted}`}>
                  {book.subtitle}
                </p>
              )}

              <p className="text-sm font-semibold tracking-wide pt-1">
                {book.authorDisplay}
              </p>

              {book.creditsNote && (
                <p className={`text-xs font-mono ${surfaceTheme.muted}`}>
                  {book.creditsNote}
                </p>
              )}
            </div>
          </div>

          {/* Direct Purchase Channels from Live Site */}
          {book.buyLinks.length > 0 && (
            <div className={`border-t pt-6 ${surfaceTheme.border}`}>
              <span className={`font-mono text-[10px] uppercase tracking-[0.2em] ${surfaceTheme.muted}`}>
                Official Purchase Channels
              </span>
              <div className="mt-3 flex flex-wrap gap-2.5">
                {book.buyLinks.map((link, index) => (
                  <a
                    key={link.url}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`inline-flex items-center gap-2 rounded-sm px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] transition-opacity whitespace-nowrap ${
                      index === 0
                        ? 'bg-vph-accent text-vph-accent-ink hover:opacity-90'
                        : `border ${surfaceTheme.border} ${surfaceTheme.cardBg} hover:opacity-80`
                    }`}
                  >
                    <ShoppingBag className="h-3.5 w-3.5 shrink-0" />
                    <span>{link.label}</span>
                    <ArrowUpRight className="h-3.5 w-3.5 shrink-0" />
                  </a>
                ))}
              </div>
            </div>
          )}

          {/* Official Publisher Overview with Editorial Drop Cap */}
          <div className={`border-t pt-6 ${surfaceTheme.border}`}>
            <span className={`font-mono text-[10px] uppercase tracking-[0.2em] ${surfaceTheme.muted}`}>
              Publisher Overview
            </span>
            <p
              style={{ fontSize: `${fontSize}px`, lineHeight: 1.78 }}
              className="mt-3.5 font-sans max-w-prose first-letter:font-serif first-letter:text-[3.35rem] first-letter:font-medium first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:leading-[0.8]"
            >
              {book.overview}
            </p>
          </div>

          {/* Verified Specification Table */}
          <div className={`rounded-sm border p-5 ${surfaceTheme.border} ${surfaceTheme.cardBg}`}>
            <span className={`font-mono text-[10px] uppercase tracking-[0.2em] ${surfaceTheme.muted}`}>
              VERIFIED EDITION SPECIFICATIONS
            </span>

            <dl className="mt-3 divide-y divide-current/10 text-sm">
              <div className="py-2.5 flex items-center justify-between gap-4">
                <dt className={surfaceTheme.muted}>Imprint</dt>
                <dd className="font-medium text-right">{book.imprintName}</dd>
              </div>
              <div className="py-2.5 flex items-center justify-between gap-4">
                <dt className={surfaceTheme.muted}>Genre</dt>
                <dd className="font-medium text-right">{book.genre}</dd>
              </div>
              {book.pages !== undefined && (
                <div className="py-2.5 flex items-center justify-between gap-4">
                  <dt className={surfaceTheme.muted}>Page Count</dt>
                  <dd className="font-mono text-xs tabular-nums text-right">
                    {book.pages} pages
                  </dd>
                </div>
              )}
              {book.trim && (
                <div className="py-2.5 flex items-center justify-between gap-4">
                  <dt className={surfaceTheme.muted}>Trim Size</dt>
                  <dd className="font-mono text-xs tabular-nums text-right">
                    {book.trim}
                  </dd>
                </div>
              )}
              {book.isbn && (
                <div className="py-2.5 flex items-center justify-between gap-4">
                  <dt className={surfaceTheme.muted}>ISBN</dt>
                  <dd className="flex items-center gap-2 font-mono text-xs tabular-nums text-right">
                    <span>{book.isbn}</span>
                    <button
                      type="button"
                      onClick={handleCopyIsbn}
                      aria-label="Copy ISBN"
                      className="inline-flex items-center gap-1 rounded border border-current/20 px-2 py-0.5 text-[10px] hover:opacity-75"
                    >
                      {copiedIsbn ? (
                        <>
                          <Check className="h-3 w-3" />
                          Copied
                        </>
                      ) : (
                        <>
                          <Copy className="h-3 w-3" />
                          Copy
                        </>
                      )}
                    </button>
                  </dd>
                </div>
              )}
            </dl>
          </div>

          {/* Linked Author Spotlight */}
          {linkedAuthors.length > 0 && (
            <div className={`border-t pt-6 ${surfaceTheme.border}`}>
              <span className={`font-mono text-[10px] uppercase tracking-[0.2em] ${surfaceTheme.muted}`}>
                AUTHOR SPOTLIGHT
              </span>
              <div className="mt-3 space-y-3">
                {linkedAuthors.map((author) => (
                  <button
                    key={author.id}
                    type="button"
                    onClick={() => {
                      onClose();
                      onSelectAuthor(author);
                    }}
                    className={`w-full flex items-start justify-between gap-4 rounded-sm border p-4 text-left transition-opacity hover:opacity-85 ${surfaceTheme.border} ${surfaceTheme.cardBg}`}
                  >
                    <div className="flex items-start gap-3.5 min-w-0">
                      <AuthorThumb author={author} />
                      <div className="min-w-0">
                        <p className="font-serif text-xl leading-tight">
                          {author.name}
                        </p>
                        {author.bio && (
                          <p className={`mt-1 text-xs leading-relaxed ${surfaceTheme.muted}`}>
                            {author.bio}
                          </p>
                        )}
                      </div>
                    </div>
                    <span className="inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-wider shrink-0 mt-1">
                      <User className="h-3 w-3" />
                      Dossier
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Action Buttons */}
          <div className={`border-t pt-6 flex flex-col sm:flex-row gap-3 ${surfaceTheme.border}`}>
            <a
              href={BRAND_INFO.domain}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 inline-flex items-center justify-center gap-2 rounded-sm border border-current/25 px-5 py-3 text-xs font-semibold uppercase tracking-[0.14em] hover:opacity-80 transition-opacity whitespace-nowrap"
            >
              Veritas Publishing House
              <ArrowUpRight className="h-4 w-4" />
            </a>
            <a
              href={`mailto:${BRAND_INFO.email}?subject=${mailSubject}&body=${mailBody}`}
              className={`flex-1 inline-flex items-center justify-center gap-2 rounded-sm border px-5 py-3 text-xs font-semibold uppercase tracking-[0.14em] hover:opacity-80 transition-opacity whitespace-nowrap ${surfaceTheme.border}`}
            >
              <Mail className="h-4 w-4" />
              Inquire / Bulk Orders
            </a>
          </div>
        </div>
              </motion.aside>
            </motion.div>
          );
        })()}
    </AnimatePresence>
  );
};
