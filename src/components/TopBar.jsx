import React from 'react';
import { Menu, Search, Sun, Moon, CheckCircle2 } from 'lucide-react';
import { PROFILE } from '../data/libraryData';

const ROUTE_TITLES = {
  overview: { section: 'Digital Library', title: 'Overview' },
  modules: { section: 'Digital Library', title: 'Curriculum Modules' },
  experiments: { section: 'Digital Library', title: 'Lab Experiments' },
  tools: { section: 'Digital Library', title: 'Tools & SQL Studio' },
  projects: { section: 'Portfolio', title: 'Projects' },
  hackathons: { section: 'Portfolio', title: 'Hackathons' },
  skills: { section: 'Portfolio', title: 'Technical Skills' },
  certifications: { section: 'Portfolio', title: 'Certifications' },
  careers: { section: 'Portfolio', title: 'Careers & Internships' },
  profile: { section: 'Workspace', title: 'Profile & CV' },
  settings: { section: 'Workspace', title: 'Settings' },
};

export default function TopBar({
  activeRoute,
  onOpenMobile,
  onOpenSearch,
  theme,
  onToggleTheme,
  completedCount,
  totalParts,
  onNavigate,
}) {
  const meta = activeRoute.startsWith('experiment/')
    ? { section: 'Experiments', title: `Lab ${activeRoute.split('/')[1].padStart(2, '0')} Workbench` }
    : ROUTE_TITLES[activeRoute] || ROUTE_TITLES.overview;

  return (
    <header className="no-print sticky top-0 z-20 flex h-16 shrink-0 items-center justify-between border-b border-gray-200/80 dark:border-gray-800/80 bg-white/85 dark:bg-surface-dark/85 backdrop-blur-md px-4 sm:px-6 lg:px-8">
      <div className="flex items-center gap-3 min-w-0">
        <button
          onClick={onOpenMobile}
          aria-label="Open navigation menu"
          className="lg:hidden rounded-lg p-2 -ml-2 text-ink-secondary hover:bg-gray-100 dark:text-ink-darkSecondary dark:hover:bg-gray-800"
        >
          <Menu className="h-5 w-5" />
        </button>

        <div className="flex items-center gap-2 text-sm min-w-0">
          <span className="hidden sm:inline text-ink-muted dark:text-ink-darkSecondary">
            {meta.section}
          </span>
          <span className="hidden sm:inline text-gray-300 dark:text-gray-700">/</span>
          <h2 className="font-display font-semibold text-ink dark:text-ink-dark truncate">
            {meta.title}
          </h2>
        </div>
      </div>

      <div className="flex items-center gap-2 sm:gap-3">
        <button
          onClick={onOpenSearch}
          className="flex items-center gap-2.5 rounded-lg border border-gray-200 dark:border-gray-700/80 bg-surface-muted/70 dark:bg-surface-darkMuted/70 px-3 py-1.5 text-xs text-ink-muted dark:text-ink-darkSecondary hover:border-gray-300 dark:hover:border-gray-600 transition-colors sm:w-56 md:w-64"
        >
          <Search className="h-3.5 w-3.5 shrink-0" />
          <span className="hidden sm:inline flex-1 text-left truncate">Search library...</span>
          <kbd className="hidden md:inline-flex items-center rounded border border-gray-200 dark:border-gray-700 bg-white dark:bg-surface-dark px-1.5 py-0.5 font-mono text-[10px] font-medium text-ink-muted">
            Ctrl K
          </kbd>
        </button>

        <button
          onClick={() => onNavigate('experiments')}
          title="Completed lab sub-experiments"
          className="hidden md:inline-flex items-center gap-1.5 rounded-full border border-emerald-200/80 dark:border-emerald-800/60 bg-emerald-50 dark:bg-emerald-950/50 px-2.5 py-1 text-[11px] font-medium text-emerald-700 dark:text-emerald-300"
        >
          <CheckCircle2 className="h-3.5 w-3.5" />
          <span className="font-mono">
            {completedCount}/{totalParts}
          </span>
        </button>

        <button
          onClick={onToggleTheme}
          title={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
          aria-label={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
          className="rounded-lg border border-gray-200 dark:border-gray-700/80 p-2 text-ink-secondary dark:text-ink-darkSecondary hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
        >
          {theme === 'dark' ? <Sun className="h-4 w-4 text-amber-400" /> : <Moon className="h-4 w-4" />}
        </button>

        <button
          onClick={() => onNavigate('profile')}
          className="hidden sm:block rounded-full ring-1 ring-gray-200 dark:ring-gray-700 hover:ring-accent-500 transition-all"
          title={`${PROFILE.displayName} — Profile & CV`}
        >
          <img
            src={PROFILE.photo}
            alt={PROFILE.displayName}
            className="h-8 w-8 rounded-full object-cover"
          />
        </button>
      </div>
    </header>
  );
}
