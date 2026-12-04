import { useEffect, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { AuthorDossierModal } from './components/AuthorDossierModal';
import { AuthorsSection } from './components/AuthorsSection';
import { BookDossierDrawer } from './components/BookDossierDrawer';
import { CommandPalette } from './components/CommandPalette';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import {
  CatalogViewMode,
  ImprintsAndCatalog,
} from './components/ImprintsAndCatalog';
import { Navbar, ThemeMode } from './components/Navbar';
import { SubmissionPortal } from './components/SubmissionPortal';
import { ThePressSection } from './components/ThePressSection';
import { Author, Book, Imprint, ImprintId } from './data/veritasData';

function getInitialTheme(): ThemeMode {
  try {
    const saved = localStorage.getItem('vph-theme');
    if (saved === 'midnight' || saved === 'alabaster') return saved;
  } catch {
    // Ignore storage read failure
  }
  return 'alabaster';
}

export function App() {
  const [theme, setTheme] = useState<ThemeMode>(getInitialTheme);
  const [isPaletteOpen, setIsPaletteOpen] = useState(false);

  const [selectedImprint, setSelectedImprint] = useState<ImprintId | 'all'>('all');
  const [selectedGenre, setSelectedGenre] = useState<string>('All Genres');
  const [viewMode, setViewMode] = useState<CatalogViewMode>('grid');

  const [activeBook, setActiveBook] = useState<Book | null>(null);
  const [activeAuthor, setActiveAuthor] = useState<Author | null>(null);

  // Persist reading theme to DOM and localStorage
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    try {
      localStorage.setItem('vph-theme', theme);
    } catch {
      // Ignore storage write failure
    }
  }, [theme]);

  // Global Cmd+K / Ctrl+K shortcut listener
  useEffect(() => {
    const handleGlobalKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleGlobalKey);
    return () => window.removeEventListener('keydown', handleGlobalKey);
  }, []);

  // Lock background scroll when any overlay is active
  useEffect(() => {
    const hasOverlay = isPaletteOpen || Boolean(activeBook) || Boolean(activeAuthor);
    document.body.style.overflow = hasOverlay ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [isPaletteOpen, activeBook, activeAuthor]);

  const handleToggleTheme = () => {
    setTheme((prev) => (prev === 'alabaster' ? 'midnight' : 'alabaster'));
  };

  const handleSelectImprintFromPalette = (imprint: Imprint) => {
    setSelectedImprint(imprint.id);
    setSelectedGenre('All Genres');
    const catalogEl = document.getElementById('catalog');
    catalogEl?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-vph-bg text-vph-ink transition-colors duration-300">
        {/* Archival stock paper grain overlay */}
        <div aria-hidden="true" className="vph-paper-grain" />

        <Navbar
          theme={theme}
          onToggleTheme={handleToggleTheme}
          onOpenCommandPalette={() => setIsPaletteOpen(true)}
        />

        <main>
          <HeroSection onSelectBook={(book) => setActiveBook(book)} />

          <ImprintsAndCatalog
            selectedImprint={selectedImprint}
            onSelectImprint={(imprintId) => setSelectedImprint(imprintId)}
            selectedGenre={selectedGenre}
            onSelectGenre={(genre) => setSelectedGenre(genre)}
            viewMode={viewMode}
            onChangeViewMode={(mode) => setViewMode(mode)}
            onSelectBook={(book) => setActiveBook(book)}
          />

          <AuthorsSection
            onSelectAuthor={(author) => setActiveAuthor(author)}
            onSelectBook={(book) => setActiveBook(book)}
          />

          <ThePressSection onSelectAuthor={(author) => setActiveAuthor(author)} />

          <SubmissionPortal />
        </main>

        <Footer />

        <CommandPalette
          isOpen={isPaletteOpen}
          onClose={() => setIsPaletteOpen(false)}
          onSelectBook={(book) => setActiveBook(book)}
          onSelectImprint={handleSelectImprintFromPalette}
          onSelectAuthor={(author) => setActiveAuthor(author)}
        />

        <BookDossierDrawer
          book={activeBook}
          onClose={() => setActiveBook(null)}
          onSelectAuthor={(author) => setActiveAuthor(author)}
        />

        <AuthorDossierModal
          author={activeAuthor}
          onClose={() => setActiveAuthor(null)}
          onSelectBook={(book) => setActiveBook(book)}
        />
      </div>
    </MotionConfig>
  );
}

export default App;
