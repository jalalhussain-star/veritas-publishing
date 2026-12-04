import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, Check, Copy } from 'lucide-react';
import { BRAND_INFO } from '../data/veritasData';
import { VeritasLogo } from './VeritasLogo';

export const Footer: React.FC = () => {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(BRAND_INFO.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2600);
    } catch {
      // Clipboard fallback ignored
    }
  };

  return (
    <footer className="relative bg-vph-bg pt-16 pb-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pb-14 border-b border-vph-border">
          {/* Oversized Brand Emblem */}
          <div className="lg:col-span-6 space-y-5">
            <a href="#top" aria-label="Back to top">
              <VeritasLogo size="lg" />
            </a>
            <p className="font-serif italic text-2xl sm:text-3xl text-vph-ink max-w-md leading-snug">
              “{BRAND_INFO.tagline}”
            </p>
            <p className="text-sm text-vph-muted max-w-md leading-relaxed">
              {BRAND_INFO.philosophy}
            </p>
          </div>

          {/* Navigation Links */}
          <div className="lg:col-span-3 space-y-3">
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-vph-accent block">
              HOUSE INDEX
            </span>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a href="#catalog" className="text-vph-ink hover:text-vph-accent transition-colors">
                  Verified Book Catalog
                </a>
              </li>
              <li>
                <a href="#imprints" className="text-vph-ink hover:text-vph-accent transition-colors">
                  The Eight Imprints
                </a>
              </li>
              <li>
                <a href="#authors" className="text-vph-ink hover:text-vph-accent transition-colors">
                  Authors &amp; Roster
                </a>
              </li>
              <li>
                <a href="#the-press" className="text-vph-ink hover:text-vph-accent transition-colors">
                  The Veritas Difference
                </a>
              </li>
              <li>
                <a href="#submit" className="text-vph-ink hover:text-vph-accent transition-colors">
                  Manuscript Submissions
                </a>
              </li>
            </ul>
          </div>

          {/* Official Links & One-Click Copy Email */}
          <div className="lg:col-span-3 space-y-4">
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-vph-accent block">
              OFFICIAL CHANNELS
            </span>

            <div>
              <a
                href={BRAND_INFO.domain}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-vph-ink hover:text-vph-accent transition-colors"
              >
                veritaspublishinghouse.com
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>

            <div className="flex flex-wrap items-center gap-3 text-xs text-vph-muted">
              <a
                href={BRAND_INFO.socials.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-vph-accent transition-colors"
              >
                Facebook
              </a>
              <span aria-hidden="true">·</span>
              <a
                href={BRAND_INFO.socials.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-vph-accent transition-colors"
              >
                Instagram
              </a>
              <span aria-hidden="true">·</span>
              <a
                href={BRAND_INFO.socials.youtube}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-vph-accent transition-colors"
              >
                YouTube
              </a>
            </div>

            <div className="space-y-2">
              <span className="block font-mono text-[10px] uppercase tracking-wider text-vph-muted">
                Editorial &amp; Inquiries
              </span>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="group inline-flex items-center gap-2 rounded-sm border border-vph-border bg-vph-surface px-3 py-2 text-left hover:border-vph-accent transition-colors max-w-full"
              >
                <span className="font-mono text-xs text-vph-ink truncate">
                  {BRAND_INFO.email}
                </span>
                {copied ? (
                  <Check className="h-3.5 w-3.5 text-vph-accent shrink-0" />
                ) : (
                  <Copy className="h-3.5 w-3.5 text-vph-muted group-hover:text-vph-accent shrink-0" />
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Row */}
        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-vph-muted">
          <p>© {new Date().getFullYear()} Veritas Publishing House. Authors retain copyright.</p>
          <p className="font-mono text-[11px] uppercase tracking-wider">
            Press Cmd/Ctrl + K to search catalog &amp; roster
          </p>
        </div>
      </div>

      {/* Copy-to-Clipboard Toast Feedback */}
      <AnimatePresence>
        {copied && (
          <motion.div
            key="copy-toast"
            role="status"
            aria-live="polite"
            initial={{ opacity: 0, y: 12, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.97 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="fixed bottom-5 right-5 z-50 inline-flex items-center gap-2 rounded-sm border border-vph-ink bg-vph-ink px-4 py-2.5 text-xs font-medium text-vph-bg shadow-xl"
          >
            <Check className="h-4 w-4 text-vph-bg" />
            <span>Copied {BRAND_INFO.email} to clipboard</span>
          </motion.div>
        )}
      </AnimatePresence>
    </footer>
  );
};
