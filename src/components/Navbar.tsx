import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Menu, Moon, Search, Sun, X } from 'lucide-react';
import { VeritasLogo } from './VeritasLogo';

export type ThemeMode = 'alabaster' | 'midnight';

interface NavbarProps {
  theme: ThemeMode;
  onToggleTheme: () => void;
  onOpenCommandPalette: () => void;
}

const NAV_LINKS = [
  { label: 'Catalog', href: '#catalog' },
  { label: 'Imprints', href: '#imprints' },
  { label: 'Authors', href: '#authors' },
  { label: 'The Press', href: '#the-press' },
  { label: 'Submit', href: '#submit' },
];

export const Navbar: React.FC<NavbarProps> = ({
  theme,
  onToggleTheme,
  onOpenCommandPalette,
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-vph-border bg-vph-bg/90 backdrop-blur-md">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 sm:h-20 items-center justify-between gap-6">
          {/* Brand Logo */}
          <a
            href="#top"
            aria-label="Veritas Publishing House Home"
            className="focus:outline-none focus-visible:ring-2 focus-visible:ring-vph-accent rounded-sm shrink-0"
          >
            <VeritasLogo size="md" />
          </a>

          {/* Center Editorial Nav */}
          <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-7">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="whitespace-nowrap shrink-0 text-sm font-medium text-vph-muted hover:text-vph-ink transition-colors relative py-1 after:absolute after:bottom-0 after:left-0 after:h-px after:w-0 after:bg-vph-accent hover:after:w-full after:transition-all after:duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-vph-accent rounded-sm"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Right Utilities & Primary CTA */}
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            {/* Cmd+K Search Control */}
            <button
              type="button"
              onClick={onOpenCommandPalette}
              aria-label="Search catalog, imprints, and authors"
              className="inline-flex items-center gap-2 rounded-sm border border-vph-border bg-vph-surface px-3 py-1.5 text-xs font-medium text-vph-muted hover:border-vph-ink/40 hover:text-vph-ink transition-colors whitespace-nowrap shrink-0 min-h-[38px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-vph-accent"
            >
              <Search className="h-3.5 w-3.5 shrink-0" />
              <span className="hidden sm:inline">Search index</span>
              <kbd className="font-mono text-[10px] tracking-wider rounded-sm border border-vph-border bg-vph-surface-muted px-1.5 py-0.5 text-vph-ink">
                ⌘K
              </kbd>
            </button>

            {/* Theme Switcher */}
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={
                theme === 'alabaster'
                  ? 'Switch to Midnight Press dark mode'
                  : 'Switch to Archival Alabaster light mode'
              }
              title={
                theme === 'alabaster'
                  ? 'Midnight Press (Dark)'
                  : 'Archival Alabaster (Light)'
              }
              className="inline-flex h-[38px] w-[38px] items-center justify-center rounded-sm border border-vph-border bg-vph-surface text-vph-ink hover:border-vph-ink/40 active:scale-95 transition-all shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-vph-accent overflow-hidden"
            >
              <AnimatePresence mode="wait" initial={false}>
                {theme === 'alabaster' ? (
                  <motion.span
                    key="moon"
                    initial={{ opacity: 0, rotate: -35, scale: 0.75 }}
                    animate={{ opacity: 1, rotate: 0, scale: 1 }}
                    exit={{ opacity: 0, rotate: 35, scale: 0.75 }}
                    transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                    className="inline-flex"
                  >
                    <Moon className="h-4 w-4" />
                  </motion.span>
                ) : (
                  <motion.span
                    key="sun"
                    initial={{ opacity: 0, rotate: -35, scale: 0.75 }}
                    animate={{ opacity: 1, rotate: 0, scale: 1 }}
                    exit={{ opacity: 0, rotate: 35, scale: 0.75 }}
                    transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                    className="inline-flex"
                  >
                    <Sun className="h-4 w-4" />
                  </motion.span>
                )}
              </AnimatePresence>
            </button>

            {/* High-Contrast Submit Manuscript CTA */}
            <a
              href="#submit"
              className="hidden sm:inline-flex items-center justify-center rounded-sm bg-vph-ink px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] text-vph-bg hover:bg-vph-accent hover:text-vph-accent-ink active:scale-[0.98] transition-all whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-vph-accent"
            >
              Submit Manuscript
            </a>

            {/* Mobile Nav Toggle */}
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              className="inline-flex lg:hidden h-[38px] w-[38px] items-center justify-center rounded-sm border border-vph-border bg-vph-surface text-vph-ink active:scale-95 transition-transform shrink-0"
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Panel */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.nav
              key="mobile-nav"
              aria-label="Mobile Navigation"
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="lg:hidden border-t border-vph-border py-4 flex flex-col gap-3"
            >
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="px-1 py-2 text-sm font-medium text-vph-ink hover:text-vph-accent transition-colors"
                >
                  {link.label}
                </a>
              ))}
              <a
                href="#submit"
                onClick={() => setMobileOpen(false)}
                className="mt-2 inline-flex items-center justify-center rounded-sm bg-vph-ink px-4 py-3 text-xs font-semibold uppercase tracking-[0.12em] text-vph-bg"
              >
                Submit Manuscript
              </a>
            </motion.nav>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
};
