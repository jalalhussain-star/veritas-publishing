import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, BookOpen } from 'lucide-react';
import {
  AUTHORS,
  Author,
  Book,
  getBooksByAuthorId,
} from '../data/veritasData';

interface AuthorsSectionProps {
  onSelectAuthor: (author: Author) => void;
  onSelectBook: (book: Book) => void;
}

const AuthorPortrait: React.FC<{
  author: Author;
  sizeClass: string;
  textSizeClass?: string;
}> = ({ author, sizeClass, textSizeClass = 'text-base' }) => {
  const [imgFailed, setImgFailed] = useState(false);

  if (imgFailed || !author.headshotImage) {
    return (
      <span
        className={`inline-flex ${sizeClass} shrink-0 items-center justify-center rounded-full border border-vph-border bg-vph-surface-muted font-serif ${textSizeClass} text-vph-ink group-hover:border-vph-accent group-hover:text-vph-accent transition-colors`}
      >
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
      referrerPolicy="no-referrer"
      onError={() => setImgFailed(true)}
      className={`${sizeClass} shrink-0 rounded-full border border-vph-border bg-vph-surface-muted object-cover object-top transition-transform duration-200 group-hover:scale-[1.03]`}
    />
  );
};

export const AuthorsSection: React.FC<AuthorsSectionProps> = ({
  onSelectAuthor,
  onSelectBook,
}) => {
  const featuredAuthors = AUTHORS.filter((a) => a.featured);
  const directoryAuthors = AUTHORS.filter((a) => !a.featured);

  return (
    <section
      id="authors"
      className="scroll-mt-24 border-b border-vph-border bg-vph-bg py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="max-w-3xl mb-12">
          <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-vph-accent tabular-nums">
            The Veritas Family · {AUTHORS.length} Published Authors
          </span>
          <h2 className="mt-2 font-serif font-medium text-3xl sm:text-4xl lg:text-5xl text-vph-ink text-balance">
            Voices across leadership, memoir,{' '}
            <em className="italic font-normal">healing, faith, and fiction.</em>
          </h2>
          <p className="mt-3 text-sm sm:text-base text-vph-muted">
            Explore our authors from North America, Australia, New Zealand, and
            beyond. Select any author to inspect their biography, books, and
            speaking contact.
          </p>
        </div>

        {/* 10 Featured Author Portrait Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
          {featuredAuthors.map((author, idx) => {
            const catalogMatches = getBooksByAuthorId(author.id);

            return (
              <motion.article
                key={author.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.06 }}
                transition={{
                  duration: 0.34,
                  delay: Math.min(idx * 0.035, 0.25),
                  ease: [0.16, 1, 0.3, 1],
                }}
                whileHover={{ y: -4 }}
                className="group flex flex-col justify-between rounded-sm border border-vph-border bg-vph-surface p-5 hover:border-vph-ink/40 transition-colors duration-200"
              >
                <div>
                  <div className="flex items-start justify-between gap-2 mb-4">
                    <button
                      type="button"
                      onClick={() => onSelectAuthor(author)}
                      aria-label={`Inspect ${author.name}`}
                      className="rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-vph-accent"
                    >
                      <AuthorPortrait
                        author={author}
                        sizeClass="h-16 w-16"
                        textSizeClass="text-xl"
                      />
                    </button>
                    <button
                      type="button"
                      onClick={() => onSelectAuthor(author)}
                      aria-label={`Open author dossier for ${author.name}`}
                      className="font-mono text-[10px] uppercase tracking-wider text-vph-muted hover:text-vph-accent inline-flex items-center gap-1 whitespace-nowrap"
                    >
                      Dossier
                      <ArrowUpRight className="h-3 w-3" />
                    </button>
                  </div>

                  <h3 className="font-serif font-medium text-[25px] leading-[1.08] text-vph-ink">
                    <button
                      type="button"
                      onClick={() => onSelectAuthor(author)}
                      className="text-left hover:text-vph-accent transition-colors"
                    >
                      {author.name}
                    </button>
                  </h3>

                  {author.bio && (
                    <p className="mt-2 text-xs leading-relaxed text-vph-muted line-clamp-5">
                      {author.bio}
                    </p>
                  )}
                </div>

                {/* Linked Books */}
                <div className="mt-5 pt-3 border-t border-vph-border space-y-2">
                  <span className="font-mono text-[9.5px] uppercase tracking-[0.16em] text-vph-muted block">
                    Published Titles
                  </span>
                  <div className="flex flex-col items-start gap-1.5">
                    {catalogMatches.map((book) => (
                      <button
                        key={book.id}
                        type="button"
                        onClick={() => onSelectBook(book)}
                        className="inline-flex items-center gap-1.5 text-xs font-medium text-vph-ink hover:text-vph-accent transition-colors text-left"
                      >
                        <BookOpen className="h-3 w-3 text-vph-accent shrink-0" />
                        <span className="underline decoration-vph-border underline-offset-4 hover:decoration-vph-accent">
                          {book.title}
                        </span>
                      </button>
                    ))}
                    {author.listedTitles
                      .filter(
                        (title) =>
                          !catalogMatches.some(
                            (b) => b.title.toLowerCase() === title.toLowerCase()
                          )
                      )
                      .map((extraTitle) => (
                        <button
                          key={extraTitle}
                          type="button"
                          onClick={() => onSelectAuthor(author)}
                          className="text-xs text-vph-muted hover:text-vph-ink transition-colors text-left"
                        >
                          {extraTitle}
                        </button>
                      ))}
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Complete Roster Directory for Remaining 15 Authors */}
        <div className="mt-12 rounded-sm border border-vph-border bg-vph-surface p-6 sm:p-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-5 border-b border-vph-border">
            <div>
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-vph-accent">
                COMPLETE ROSTER INDEX
              </span>
              <h3 className="mt-1 font-serif text-2xl text-vph-ink">
                More Veritas Publishing House Authors
              </h3>
            </div>
            <span className="font-mono text-[11px] text-vph-muted tabular-nums">
              {directoryAuthors.length} Roster Entries
            </span>
          </div>

          <div className="mt-2 divide-y divide-vph-border grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 md:divide-y-0 md:gap-x-8">
            {directoryAuthors.map((author) => (
              <button
                key={author.id}
                type="button"
                onClick={() => onSelectAuthor(author)}
                className="group flex items-center justify-between gap-3.5 py-4 md:border-b md:border-vph-border text-left hover:text-vph-accent transition-colors"
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <AuthorPortrait
                    author={author}
                    sizeClass="h-12 w-12"
                    textSizeClass="text-sm"
                  />
                  <div className="min-w-0">
                    <p className="font-serif text-xl text-vph-ink group-hover:text-vph-accent truncate">
                      {author.name}
                    </p>
                    <p className="text-xs text-vph-muted truncate">
                      {author.listedTitles.length > 0
                        ? author.listedTitles.join(', ')
                        : author.imprintAssociation || author.bio}
                    </p>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 shrink-0 text-vph-muted group-hover:text-vph-accent" />
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
