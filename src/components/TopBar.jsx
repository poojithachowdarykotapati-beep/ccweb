import React from 'react';
import { Menu, Search, Sun, Moon } from 'lucide-react';
import { PROFILE } from '../data/libraryData';

function getBreadcrumb(route) {
  if (route === 'home') return { parent: 'Library', label: 'Home' };
  if (route === 'subjects') return { parent: 'Library', label: 'Subjects' };
  if (route === 'compiler') return { parent: 'Library', label: 'Python Compiler' };
  if (route === 'subjects/cc') return { parent: 'Subjects', label: 'Cloud Computing' };
  if (route === 'subjects/ds') return { parent: 'Subjects', label: 'Data Science' };
  if (route.startsWith('experiment/')) {
    return { parent: 'Data Science', label: `Experiment ${route.split('/')[1]}` };
  }
  const map = {
    certifications: { parent: 'Portfolio', label: 'Certifications' },
    projects: { parent: 'Portfolio', label: 'Projects' },
    hackathons: { parent: 'Portfolio', label: 'Hackathons' },
    skills: { parent: 'Portfolio', label: 'Skills' },
    careers: { parent: 'Portfolio', label: 'Careers' },
    profile: { parent: 'About', label: 'Profile & CV' },
  };
  return map[route] || { parent: 'Library', label: 'Home' };
}

export default function TopBar({
  activeRoute,
  onOpenMobile,
  onOpenSearch,
  theme,
  onToggleTheme,
  onNavigate,
}) {
  const crumb = getBreadcrumb(activeRoute);

  return (
    <header className="no-print sticky top-0 z-20 flex h-16 shrink-0 items-center justify-between border-b border-indigo-200/60 dark:border-white/10 bg-white/70 dark:bg-[#090F20]/70 backdrop-blur-xl px-4 sm:px-6 lg:px-8">
      <div className="flex items-center gap-3 min-w-0">
        <button
          onClick={onOpenMobile}
          aria-label="Open menu"
          className="lg:hidden rounded-lg p-2 -ml-2 text-ink-secondary hover:bg-slate-100 dark:text-ink-darkSecondary dark:hover:bg-slate-800"
        >
          <Menu className="h-5 w-5" />
        </button>

        <div className="flex items-center gap-2 text-sm min-w-0">
          <span className="hidden sm:inline text-ink-muted dark:text-ink-darkSecondary">
            {crumb.parent}
          </span>
          <span className="hidden sm:inline text-slate-300 dark:text-slate-700">/</span>
          <h2 className="font-display font-semibold text-ink dark:text-ink-dark truncate">
            {crumb.label}
          </h2>
        </div>
      </div>

      <div className="flex items-center gap-2 sm:gap-2.5">
        <button
          onClick={onOpenSearch}
          className="flex items-center gap-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/70 px-3 py-1.5 text-xs text-ink-muted dark:text-slate-300 hover:border-slate-300 dark:hover:border-slate-600 transition-colors sm:w-52 md:w-60"
        >
          <Search className="h-3.5 w-3.5 shrink-0" />
          <span className="hidden sm:inline flex-1 text-left truncate">Search library...</span>
          <kbd className="hidden md:inline rounded border border-slate-200 dark:border-slate-700 bg-white dark:bg-surface-dark px-1.5 py-0.5 font-mono text-[10px]">
            Ctrl K
          </kbd>
        </button>

        <button
          onClick={onToggleTheme}
          title={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
          aria-label="Toggle theme"
          className="rounded-lg border border-slate-200 dark:border-slate-700/80 p-2 text-ink-secondary dark:text-ink-darkSecondary hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
        >
          {theme === 'dark' ? <Sun className="h-4 w-4 text-amber-400" /> : <Moon className="h-4 w-4" />}
        </button>

        <button
          onClick={() => onNavigate('profile')}
          title={PROFILE.displayName}
          className="hidden sm:block rounded-full ring-1 ring-slate-200 dark:ring-slate-700 hover:ring-accent-500 transition-all"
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
