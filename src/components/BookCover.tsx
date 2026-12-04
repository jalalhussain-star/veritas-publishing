import React, { useState } from 'react';
import { Book, IMPRINT_META_MAP } from '../data/veritasData';

interface BookCoverProps {
  book: Pick<Book, 'title' | 'authorDisplay' | 'imprintName' | 'imprintId' | 'coverImage'>;
  size?: 'xs' | 'sm' | 'md' | 'lg';
  priority?: boolean;
  pedestal?: boolean;
  plateNumber?: string;
  className?: string;
}

export const BookCover: React.FC<BookCoverProps> = ({
  book,
  size = 'md',
  priority = false,
  pedestal = true,
  plateNumber,
  className = '',
}) => {
  const [imgFailed, setImgFailed] = useState(false);
  const imprintMeta = IMPRINT_META_MAP[book.imprintId];

  const dimensionClass =
    size === 'xs'
      ? 'w-11 aspect-[3/4]'
      : size === 'sm'
        ? 'w-24 aspect-[3/4]'
        : size === 'lg'
          ? 'w-56 sm:w-64 aspect-[3/4]'
          : pedestal
            ? 'w-full aspect-[3/4]'
            : 'w-full h-full';

  return (
    <div
      className={`group/cover relative select-none overflow-hidden rounded-sm ${dimensionClass} ${
        pedestal
          ? 'vph-gallery-pedestal border border-vph-border/85 bg-vph-surface-muted/45'
          : ''
      } ${className}`}
    >
      <div className="absolute inset-0 flex flex-col">
        {/* Top Imprint Accent Hairline & Non-Overlapping Plate Registration Bar */}
        {pedestal && (size === 'md' || size === 'lg') && (
          <>
            <div
              aria-hidden="true"
              style={{
                background: `radial-gradient(circle at 50% 45%, ${imprintMeta.accentHex}20 0%, transparent 68%)`,
              }}
              className="pointer-events-none absolute inset-0 opacity-75 transition-opacity duration-300 vph-ease-gallery group-hover/cover:opacity-100"
            />
            <span
              aria-hidden="true"
              style={{ backgroundColor: imprintMeta.accentHex }}
              className="pointer-events-none relative z-10 block h-[2px] w-full opacity-65 transition-opacity duration-300 group-hover/cover:opacity-100 shrink-0"
            />
            <div className="relative z-10 flex items-center justify-between px-3 pt-2 pb-1 shrink-0">
              <span className="font-mono text-[9.5px] uppercase tracking-[0.18em] text-vph-muted/85 tabular-nums">
                {plateNumber || imprintMeta.name}
              </span>
              <span className="font-mono text-[9.5px] uppercase tracking-[0.16em] text-vph-muted/75 tabular-nums">
                {imprintMeta.code}
              </span>
            </div>
          </>
        )}

        {!imgFailed ? (
          <div
            className={`relative z-10 flex-1 min-h-0 flex items-end justify-center ${
              !pedestal
                ? 'p-0'
                : size === 'xs'
                  ? 'p-0.5'
                  : size === 'sm'
                    ? 'p-1'
                    : 'px-3 pt-1 pb-4'
            }`}
          >
            {/* Architectural Exhibition Plinth Floor Line & Physical Cast Shadow */}
            {pedestal && (size === 'md' || size === 'lg') && (
              <>
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute bottom-3.5 inset-x-4 h-px bg-vph-border/80"
                />
                <div
                  aria-hidden="true"
                  className="vph-book-floor-shadow pointer-events-none absolute bottom-1.5 left-1/2 -translate-x-1/2 h-3.5 w-[74%] rounded-full blur-[2px] transition-all duration-300 vph-ease-gallery group-hover/cover:w-[64%] group-hover/cover:opacity-75"
                />
              </>
            )}

            <img
              src={book.coverImage}
              alt={`${book.title} by ${book.authorDisplay}`}
              loading={priority ? 'eager' : 'lazy'}
              decoding="async"
              referrerPolicy="no-referrer"
              onError={() => setImgFailed(true)}
              className={`relative z-10 h-full w-full object-contain object-bottom transition-transform duration-300 vph-ease-gallery ${
                pedestal
                  ? 'drop-shadow-[0_18px_24px_rgba(14,14,13,0.28)] group-hover/cover:-translate-y-1.5 group-hover/cover:scale-[1.03]'
                  : 'drop-shadow-[0_14px_18px_rgba(14,14,13,0.28)]'
              }`}
            />
          </div>
        ) : (
          <div className="relative z-10 flex-1 flex w-full flex-col justify-between bg-vph-surface p-4 text-left">
            <div className="flex items-center justify-between gap-2 border-b border-vph-border pb-2">
              <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-vph-muted truncate">
                {imprintMeta.name}
              </span>
              <span
                style={{ backgroundColor: imprintMeta.accentHex }}
                className="h-0.5 w-4 shrink-0"
              />
            </div>
            <div className="my-auto py-2">
              <p className="font-serif text-xl font-medium leading-tight text-vph-ink line-clamp-3">
                {book.title}
              </p>
            </div>
            <p className="border-t border-vph-border pt-2 text-[10px] font-medium uppercase tracking-wider text-vph-muted truncate">
              {book.authorDisplay}
            </p>
          </div>
        )}
      </div>
    </div>
  );
};
