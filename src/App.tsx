import { useEffect, useState } from 'react';
import { ArrowUpRight, Menu, Moon, Sun, X } from 'lucide-react';
import {
  AUTHOR,
  ArchiveEntry,
  MaturityStage,
} from './data/archiveData';
import { AccessionModal } from './components/AccessionModal';
import { CatalogView } from './components/CatalogView';
import { DevPostView } from './components/DevPostView';
import { GitHubView } from './components/GitHubView';
import { OverviewView } from './components/OverviewView';
import { TimelineView } from './components/TimelineView';

type ViewId = 'overview' | 'catalog' | 'timeline' | 'github' | 'devpost';

const THEME_KEY = 'archive_2026_theme';
const MOTION_KEY = 'archive_2026_reduced_motion';

const NAV_LINKS: Array<{ id: Exclude<ViewId, 'devpost'>; label: string }> = [
  { id: 'overview', label: 'Overview' },
  { id: 'catalog', label: 'Catalog' },
  { id: 'timeline', label: 'Timeline' },
  { id: 'github', label: 'GitHub' },
];

export default function App() {
  const [activeView, setActiveView] = useState<ViewId>('overview');
  const [catalogStage, setCatalogStage] = useState<MaturityStage | 'all'>('all');
  const [selectedEntry, setSelectedEntry] = useState<ArchiveEntry | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const [isDark, setIsDark] = useState<boolean>(() => {
    try {
      const saved = localStorage.getItem(THEME_KEY);
      if (saved === 'dark') return true;
      if (saved === 'light') return false;
      return window.matchMedia?.('(prefers-color-scheme: dark)').matches ?? false;
    } catch {
      return false;
    }
  });

  const [reducedMotion, setReducedMotion] = useState<boolean>(() => {
    try {
      const saved = localStorage.getItem(MOTION_KEY);
      if (saved === 'true') return true;
      if (saved === 'false') return false;
      return (
        window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false
      );
    } catch {
      return false;
    }
  });

  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDark);
    try {
      localStorage.setItem(THEME_KEY, isDark ? 'dark' : 'light');
    } catch {
      // Ignore storage errors.
    }
  }, [isDark]);

  useEffect(() => {
    document.documentElement.classList.toggle('reduced-motion', reducedMotion);
    try {
      localStorage.setItem(MOTION_KEY, String(reducedMotion));
    } catch {
      // Ignore storage errors.
    }
  }, [reducedMotion]);

  const navigate = (
    view: ViewId,
    stage: MaturityStage | 'all' = 'all',
  ) => {
    if (view === 'catalog') {
      setCatalogStage(stage);
    }
    setActiveView(view);
    setMobileMenuOpen(false);
    window.scrollTo({
      top: 0,
      behavior: reducedMotion ? 'auto' : 'smooth',
    });
  };

  return (
    <div className="min-h-screen flex flex-col bg-[var(--bg-canvas)] text-[var(--text-primary)]">
      {/* Strict 3-zone Top Bar Contract */}
      <header className="sticky top-0 z-40 bg-[var(--bg-canvas)]/95 backdrop-blur-sm hairline-b">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Single-line brand wordmark */}
          <button
            type="button"
            onClick={() => navigate('overview')}
            className="font-serif text-xl font-semibold tracking-tight text-[var(--text-primary)] whitespace-nowrap shrink-0 cursor-pointer"
          >
            Archive 2026
          </button>

          {/* Zone 2: 4 concise single-line nav links */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-7 text-sm"
          >
            {NAV_LINKS.map((link) => {
              const active = activeView === link.id;
              return (
                <button
                  key={link.id}
                  type="button"
                  onClick={() => navigate(link.id)}
                  className={`whitespace-nowrap shrink-0 transition-colors cursor-pointer py-1 ${
                    active
                      ? 'font-semibold text-[var(--text-primary)] underline underline-offset-8 decoration-[var(--accent-primary)] decoration-2'
                      : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:underline hover:underline-offset-8 decoration-[var(--border-strong)]'
                  }`}
                >
                  {link.label}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: 1 primary action (plus mobile menu button on small screens only) */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => navigate('devpost')}
              className="px-4 py-2 text-xs font-medium bg-[var(--accent-primary)] text-[var(--accent-contrast)] hover:opacity-90 transition-opacity whitespace-nowrap shrink-0 cursor-pointer"
            >
              DEV Post
            </button>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileMenuOpen}
              className="md:hidden inline-flex h-10 w-10 items-center justify-center text-[var(--text-primary)] hover:bg-[var(--bg-subtle)] cursor-pointer"
            >
              {mobileMenuOpen ? (
                <X className="h-5 w-5" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Nav Sheet */}
        {mobileMenuOpen && (
          <nav
            aria-label="Mobile navigation"
            className="md:hidden hairline-t bg-[var(--bg-surface)] px-4 py-3 flex flex-col gap-1"
          >
            {NAV_LINKS.map((link) => {
              const active = activeView === link.id;
              return (
                <button
                  key={link.id}
                  type="button"
                  onClick={() => navigate(link.id)}
                  className={`text-left px-3 py-2.5 text-sm whitespace-nowrap cursor-pointer ${
                    active
                      ? 'font-semibold text-[var(--accent-primary)] bg-[var(--bg-subtle)]'
                      : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  {link.label}
                </button>
              );
            })}
          </nav>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-1 mx-auto w-full max-w-[1200px] px-4 sm:px-6 lg:px-8">
        {activeView === 'overview' && (
          <OverviewView
            onSelectEntry={setSelectedEntry}
            onNavigate={(view, stage) => navigate(view, stage)}
          />
        )}
        {activeView === 'catalog' && (
          <CatalogView
            key={catalogStage}
            initialStage={catalogStage}
            onSelectEntry={setSelectedEntry}
          />
        )}
        {activeView === 'timeline' && (
          <TimelineView onSelectEntry={setSelectedEntry} />
        )}
        {activeView === 'github' && <GitHubView />}
        {activeView === 'devpost' && <DevPostView />}
      </main>

      {/* Quiet Archival Footer */}
      <footer className="hairline-t bg-[var(--bg-surface)]">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 py-8 flex flex-col md:flex-row md:items-center justify-between gap-6 text-xs text-[var(--text-secondary)]">
          <div className="space-y-1">
            <p className="font-medium text-[var(--text-primary)]">
              {AUTHOR.fullName} ({AUTHOR.githubUser}) · 2026 Archive
            </p>
            <p className="text-[var(--text-muted)]">
              Static client-side monograph · No backend · No trackers · Local
              fonts only
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <a
              href={AUTHOR.siteUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-[var(--text-primary)] hover:text-[var(--accent-primary)]"
            >
              GitHub Pages <ArrowUpRight className="h-3 w-3" />
            </a>
            <a
              href={AUTHOR.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 hover:text-[var(--text-primary)]"
            >
              GitHub <ArrowUpRight className="h-3 w-3" />
            </a>
            <a
              href="https://alexsheff.github.io/Neuromicon-ArtMaze/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 hover:text-[var(--text-primary)]"
            >
              ArtMaze <ArrowUpRight className="h-3 w-3" />
            </a>
            <a
              href="https://alexsheff.github.io/dumarescue/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 hover:text-[var(--text-primary)]"
            >
              dumarescue <ArrowUpRight className="h-3 w-3" />
            </a>
            <a
              href={AUTHOR.challengeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 hover:text-[var(--text-primary)]"
            >
              DEV Challenge <ArrowUpRight className="h-3 w-3" />
            </a>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setIsDark((prev) => !prev)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 hairline-all text-[var(--text-primary)] hover:bg-[var(--bg-subtle)] whitespace-nowrap cursor-pointer"
            >
              {isDark ? (
                <>
                  <Sun className="h-3.5 w-3.5" />
                  <span>Light paper</span>
                </>
              ) : (
                <>
                  <Moon className="h-3.5 w-3.5" />
                  <span>Dark ink</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => setReducedMotion((prev) => !prev)}
              className="px-3 py-1.5 hairline-all text-[var(--text-primary)] hover:bg-[var(--bg-subtle)] whitespace-nowrap cursor-pointer"
            >
              {reducedMotion ? 'Motion: reduced' : 'Motion: standard'}
            </button>
          </div>
        </div>
      </footer>

      <AccessionModal
        entry={selectedEntry}
        onClose={() => setSelectedEntry(null)}
      />
    </div>
  );
}
