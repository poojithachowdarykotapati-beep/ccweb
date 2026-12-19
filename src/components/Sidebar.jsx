import React from 'react';
import {
  LayoutDashboard,
  BookOpen,
  FlaskConical,
  Wrench,
  FolderGit2,
  Trophy,
  Sparkles,
  Award,
  Briefcase,
  UserCheck,
  Settings,
  PanelLeftClose,
  PanelLeftOpen,
  X,
} from 'lucide-react';
import {
  PROFILE,
  MODULES,
  EXPERIMENTS,
  PROJECTS,
  HACKATHONS,
  SKILLS,
  CERTIFICATIONS,
} from '../data/libraryData';

export const NAV_GROUPS = [
  {
    label: 'Digital Library',
    items: [
      { id: 'overview', label: 'Overview', icon: LayoutDashboard },
      { id: 'modules', label: 'Modules', icon: BookOpen, count: MODULES.length },
      { id: 'experiments', label: 'Experiments', icon: FlaskConical, count: EXPERIMENTS.length },
      { id: 'tools', label: 'Tools & SQL Studio', icon: Wrench },
    ],
  },
  {
    label: 'Portfolio',
    items: [
      { id: 'projects', label: 'Projects', icon: FolderGit2, count: PROJECTS.length },
      { id: 'hackathons', label: 'Hackathons', icon: Trophy, count: HACKATHONS.length },
      { id: 'skills', label: 'Skills', icon: Sparkles, count: SKILLS.length },
      { id: 'certifications', label: 'Certifications', icon: Award, count: CERTIFICATIONS.length },
      { id: 'careers', label: 'Careers', icon: Briefcase },
    ],
  },
  {
    label: 'Workspace',
    items: [
      { id: 'profile', label: 'Profile & CV', icon: UserCheck },
      { id: 'settings', label: 'Settings', icon: Settings },
    ],
  },
];

export default function Sidebar({
  activeRoute,
  onNavigate,
  collapsed,
  onToggleCollapse,
  mobileOpen,
  onCloseMobile,
  completedCount,
  totalParts,
}) {
  const progressPct = totalParts > 0 ? Math.round((completedCount / totalParts) * 100) : 0;

  const renderContent = (isMobile = false) => (
    <div className="flex h-full flex-col">
      {/* Brand header */}
      <div className="flex h-16 shrink-0 items-center justify-between border-b border-gray-200/80 dark:border-gray-800/80 px-4">
        <button
          onClick={() => {
            onNavigate('overview');
            if (isMobile) onCloseMobile();
          }}
          className="flex items-center gap-3 text-left min-w-0"
        >
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-accent-700 text-white font-display font-bold text-sm shadow-sm">
            PK
          </div>
          {(!collapsed || isMobile) && (
            <div className="min-w-0">
              <div className="font-display font-bold text-sm text-ink dark:text-ink-dark truncate">
                Academic Library
              </div>
              <div className="font-mono text-[10px] uppercase tracking-wider text-ink-muted dark:text-ink-darkSecondary truncate">
                DS &amp; Cloud • MBU
              </div>
            </div>
          )}
        </button>

        {isMobile ? (
          <button
            onClick={onCloseMobile}
            aria-label="Close navigation menu"
            className="rounded-lg p-1.5 text-ink-muted hover:bg-gray-100 dark:hover:bg-gray-800"
          >
            <X className="h-5 w-5" />
          </button>
        ) : (
          <button
            onClick={onToggleCollapse}
            title={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            className="hidden lg:inline-flex rounded-lg p-1.5 text-ink-muted hover:bg-gray-100 hover:text-ink dark:hover:bg-gray-800 dark:hover:text-ink-dark transition-colors"
          >
            {collapsed ? (
              <PanelLeftOpen className="h-4 w-4" />
            ) : (
              <PanelLeftClose className="h-4 w-4" />
            )}
          </button>
        )}
      </div>

      {/* Navigation links */}
      <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-6">
        {NAV_GROUPS.map((group) => (
          <div key={group.label}>
            {(!collapsed || isMobile) && (
              <div className="px-2.5 mb-2 text-[10px] font-semibold uppercase tracking-[0.14em] text-ink-muted dark:text-ink-darkSecondary">
                {group.label}
              </div>
            )}
            <ul className="space-y-0.5">
              {group.items.map((item) => {
                const Icon = item.icon;
                const isActive =
                  activeRoute === item.id ||
                  (item.id === 'experiments' && activeRoute.startsWith('experiment/'));
                return (
                  <li key={item.id}>
                    <button
                      onClick={() => {
                        onNavigate(item.id);
                        if (isMobile) onCloseMobile();
                      }}
                      title={collapsed && !isMobile ? item.label : undefined}
                      className={`group flex w-full items-center gap-3 rounded-lg px-2.5 py-2 text-[13px] font-medium transition-colors ${
                        isActive
                          ? 'bg-accent-50 text-accent-800 dark:bg-accent-900/40 dark:text-accent-200'
                          : 'text-ink-secondary hover:bg-gray-100/80 hover:text-ink dark:text-ink-darkSecondary dark:hover:bg-gray-800/60 dark:hover:text-ink-dark'
                      } ${collapsed && !isMobile ? 'justify-center px-2' : ''}`}
                    >
                      <Icon
                        className={`h-4 w-4 shrink-0 ${
                          isActive
                            ? 'text-accent-700 dark:text-accent-200'
                            : 'text-ink-muted group-hover:text-ink dark:text-gray-500 dark:group-hover:text-gray-300'
                        }`}
                      />
                      {(!collapsed || isMobile) && (
                        <>
                          <span className="truncate flex-1 text-left">{item.label}</span>
                          {item.count !== undefined && (
                            <span
                              className={`font-mono text-[10px] px-1.5 py-0.5 rounded-md ${
                                isActive
                                  ? 'bg-white/80 text-accent-700 dark:bg-accent-800/60 dark:text-accent-100'
                                  : 'bg-gray-100 text-ink-muted dark:bg-gray-800 dark:text-gray-400'
                              }`}
                            >
                              {item.count}
                            </span>
                          )}
                        </>
                      )}
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </nav>

      {/* Lab progress & student mini card */}
      <div className="shrink-0 border-t border-gray-200/80 dark:border-gray-800/80 p-3 space-y-3">
        {(!collapsed || isMobile) && (
          <div className="rounded-lg bg-surface-muted dark:bg-surface-darkMuted p-3">
            <div className="flex items-center justify-between text-[11px] font-medium mb-1.5">
              <span className="text-ink-secondary dark:text-ink-darkSecondary">Lab Progress</span>
              <span className="font-mono text-ink dark:text-ink-dark">
                {completedCount}/{totalParts}
              </span>
            </div>
            <div className="h-1.5 w-full rounded-full bg-gray-200 dark:bg-gray-700 overflow-hidden">
              <div
                className="h-full rounded-full bg-emerald-600 dark:bg-emerald-500 transition-all duration-300"
                style={{ width: `${progressPct}%` }}
              />
            </div>
            <div className="mt-1.5 text-[10px] text-ink-muted dark:text-ink-darkSecondary">
              {progressPct}% of practicals completed
            </div>
          </div>
        )}

        <button
          onClick={() => {
            onNavigate('profile');
            if (isMobile) onCloseMobile();
          }}
          className={`flex w-full items-center gap-2.5 rounded-lg p-1.5 hover:bg-gray-100 dark:hover:bg-gray-800/60 transition-colors ${
            collapsed && !isMobile ? 'justify-center' : ''
          }`}
          title="Open Profile & CV"
        >
          <img
            src={PROFILE.photo}
            alt={PROFILE.displayName}
            className="h-8 w-8 rounded-full object-cover ring-1 ring-gray-200 dark:ring-gray-700 shrink-0"
          />
          {(!collapsed || isMobile) && (
            <div className="min-w-0 text-left">
              <div className="text-xs font-semibold text-ink dark:text-ink-dark truncate">
                {PROFILE.displayName}
              </div>
              <div className="font-mono text-[10px] text-ink-muted dark:text-ink-darkSecondary truncate">
                {PROFILE.roll}
              </div>
            </div>
          )}
        </button>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop rail */}
      <aside
        className={`no-print hidden lg:flex lg:flex-col lg:shrink-0 border-r border-gray-200/80 dark:border-gray-800/80 bg-white dark:bg-surface-dark transition-[width] duration-200 ease-out h-screen sticky top-0 z-30 ${
          collapsed ? 'w-[72px]' : 'w-64'
        }`}
      >
        {renderContent(false)}
      </aside>

      {/* Mobile slide-over */}
      {mobileOpen && (
        <div className="no-print fixed inset-0 z-50 flex lg:hidden">
          <div
            className="fixed inset-0 bg-gray-900/40 backdrop-blur-[2px]"
            onClick={onCloseMobile}
          />
          <aside className="relative flex w-72 max-w-[85vw] flex-col bg-white dark:bg-surface-dark shadow-elevated h-full">
            {renderContent(true)}
          </aside>
        </div>
      )}
    </>
  );
}
