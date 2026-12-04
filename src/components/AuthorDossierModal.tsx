import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, BookOpen, Globe, Mail, X } from 'lucide-react';
import {
  Author,
  BRAND_INFO,
  Book,
  getBooksByAuthorId,
} from '../data/veritasData';
import { BookCover } from './BookCover';

interface AuthorDossierModalProps {
  author: Author | null;
  onClose: () => void;
  onSelectBook: (book: Book) => void;
}

export const AuthorDossierModal: React.FC<AuthorDossierModalProps> = ({
  author,
  onClose,
  onSelectBook,
}) => {
  const [imgFailed, setImgFailed] = useState(false);

  useEffect(() => {
    setImgFailed(false);
  }, [author?.id]);

  useEffect(() => {
    if (!author) return;
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [author, onClose]);

  return (
    <AnimatePresence>
      {author &&
        (() => {
          const catalogBooks = getBooksByAuthorId(author.id);
          const additionalTitles = author.listedTitles.filter(
            (title) =>
              !catalogBooks.some(
                (book) => book.title.toLowerCase() === title.toLowerCase()
              )
          );

          const mailSubject = encodeURIComponent(
            `Press & Speaking Inquiry: ${author.name}`
          );
          const mailBody = encodeURIComponent(
            `Hello Veritas Publishing House Team,\n\nI would like to inquire about press, media, or speaking availability for ${author.name}.\n\nThank you.`
          );

          return (
            <motion.div
              key="author-dossier-backdrop"
              role="dialog"
              aria-modal="true"
              aria-label={`Author Dossier: ${author.name}`}
              onClick={onClose}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4"
            >
              <motion.div
                key={author.id}
                onClick={(e) => e.stopPropagation()}
                initial={{ opacity: 0, scale: 0.96, y: 14 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.97, y: 8 }}
                transition={{ duration: 0.26, ease: [0.16, 1, 0.3, 1] }}
                className="w-full max-w-xl max-h-[88vh] overflow-y-auto vph-scroll rounded-md border border-vph-border bg-vph-surface p-6 sm:p-8 shadow-2xl"
              >
                {/* Modal Header */}
                <div className="flex items-start justify-between gap-4 border-b border-vph-border pb-5">
                  <div className="flex items-center gap-4 min-w-0">
                    {!imgFailed && author.headshotImage ? (
                      <img
                        src={author.headshotImage}
                        alt={author.name}
                        referrerPolicy="no-referrer"
                        onError={() => setImgFailed(true)}
                        className="h-16 w-16 sm:h-20 sm:w-20 shrink-0 rounded-full border border-vph-border bg-vph-surface-muted object-cover object-top"
                      />
                    ) : (
                      <span className="inline-flex h-16 w-16 shrink-0 items-center justify-center rounded-full border border-vph-border bg-vph-surface-muted font-serif text-2xl text-vph-ink">
                        {author.initials}
                      </span>
                    )}
                    <div className="min-w-0">
                      <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-vph-accent">
                        Veritas Author Dossier
                      </span>
                      <h2 className="mt-1 font-serif font-medium text-3xl sm:text-4xl text-vph-ink leading-tight">
                        {author.name}
                      </h2>
                      {author.websiteUrl && (
                        <a
                          href={author.websiteUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-1 inline-flex items-center gap-1 font-mono text-[11px] text-vph-muted hover:text-vph-accent transition-colors"
                        >
                          <Globe className="h-3 w-3 shrink-0" />
                          <span className="truncate">{author.websiteUrl.replace(/^https?:\/\//, '')}</span>
                          <ArrowUpRight className="h-3 w-3 shrink-0" />
                        </a>
                      )}
                    </div>
                  </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close Author Dossier"
            className="rounded-sm border border-vph-border p-2 text-vph-muted hover:text-vph-ink shrink-0"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Bio / Imprint Info */}
        <div className="py-5 space-y-3 border-b border-vph-border">
          {author.bio ? (
            <p className="text-sm sm:text-base leading-relaxed text-vph-ink">
              {author.bio}
            </p>
          ) : (
            <p className="text-sm leading-relaxed text-vph-muted">
              Verified author published within the Veritas Publishing House roster.
            </p>
          )}

          {author.imprintAssociation && (
            <p className="font-mono text-xs text-vph-accent">
              Imprint Association: {author.imprintAssociation}
            </p>
          )}
        </div>

        {/* Catalog Books Section */}
        <div className="py-5 space-y-4">
          {catalogBooks.length > 0 && (
            <div>
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-vph-muted">
                CATALOG EDITIONS AT VERITAS
              </span>
              <div className="mt-3 space-y-2.5">
                {catalogBooks.map((book) => (
                  <button
                    key={book.id}
                    type="button"
                    onClick={() => {
                      onClose();
                      onSelectBook(book);
                    }}
                    className="w-full flex items-center justify-between gap-3 rounded-sm border border-vph-border bg-vph-bg p-3 text-left hover:border-vph-accent transition-colors"
                  >
                    <div className="flex items-center gap-3.5 min-w-0">
                      <BookCover
                        book={book}
                        size="sm"
                        pedestal={false}
                        className="shrink-0 !w-16"
                      />
                      <div className="min-w-0">
                        <p className="font-serif text-xl text-vph-ink leading-snug">
                          {book.title}
                        </p>
                        <p className="text-xs text-vph-muted truncate tabular-nums">
                          {book.imprintName} · {book.genre}
                          {book.isbn ? ` · ISBN ${book.isbn}` : ''}
                        </p>
                      </div>
                    </div>
                    <ArrowUpRight className="h-4 w-4 text-vph-accent shrink-0" />
                  </button>
                ))}
              </div>
            </div>
          )}

          {additionalTitles.length > 0 && (
            <div>
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-vph-muted">
                ADDITIONAL VERITAS BIBLIOGRAPHY
              </span>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {additionalTitles.map((title) => (
                  <a
                    key={title}
                    href={author.authorPageUrl || BRAND_INFO.domain}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-sm border border-vph-border bg-vph-surface-muted px-3 py-1.5 text-xs font-medium text-vph-ink hover:border-vph-accent transition-colors"
                  >
                    <BookOpen className="h-3.5 w-3.5 text-vph-accent" />
                    <span>{title}</span>
                    <ArrowUpRight className="h-3 w-3 text-vph-muted" />
                  </a>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Press & Speaking Inquiry Footer */}
        <div className="pt-5 border-t border-vph-border flex flex-col sm:flex-row gap-3">
          <a
            href={`mailto:${BRAND_INFO.email}?subject=${mailSubject}&body=${mailBody}`}
            className="flex-1 inline-flex items-center justify-center gap-2 rounded-sm bg-vph-ink px-5 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-vph-bg hover:bg-vph-accent hover:text-vph-accent-ink transition-colors whitespace-nowrap"
          >
            <Mail className="h-4 w-4" />
            Press &amp; Speaking Inquiry
          </a>
          <a
            href={author.authorPageUrl || BRAND_INFO.domain}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 rounded-sm border border-vph-border px-5 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-vph-ink hover:border-vph-ink transition-colors whitespace-nowrap"
          >
            {author.authorPageUrl ? 'Official Author Page' : 'Veritas Website'}
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>
              </motion.div>
            </motion.div>
          );
        })()}
    </AnimatePresence>
  );
};
