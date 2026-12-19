import React from 'react';
import {
  Home,
  BookMarked,
  Cloud,
  Database,
  Terminal,
  FolderGit2,
  Trophy,
  Sparkles,
  Award,
  Briefcase,
  User,
  PanelLeftClose,
  PanelLeftOpen,
  X,
} from 'lucide-react';
import { PROFILE } from '../data/libraryData';

export default function Sidebar({
  activeRoute,
  onNavigate,
  collapsed,
  onToggleCollapse,
  mobileOpen,
  onCloseMobile,
}) {
  const isSubjectActive = activeRoute === 'subjects';
  const isCcActive = activeRoute === 'subjects/cc';
  const isDsActive = activeRoute === 'subjects/ds' || activeRoute.startsWith('experiment/');

  const navBtnClass = (active, indent = false) =>
    `group flex w-full items-center gap-2.5 rounded-lg ${
      indent && !collapsed ? 'pl-8 pr-2.5 py-1.5 text-[12.5px]' : 'px-2.5 py-2 text-[13px]'
    } font-medium transition-colors ${
      active
        ? 'bg-gradient-to-r from-indigo-500/20 via-cyan-500/15 to-transparent text-indigo-800 dark:text-white border border-indigo-300/60 dark:border-cyan-400/35 shadow-[0_0_16px_rgba(56,189,248,0.12)]'
        : 'text-ink-secondary hover:bg-indigo-50/70 hover:text-ink dark:text-slate-300 dark:hover:bg-white/[0.06] dark:hover:text-white border border-transparent'
    } ${collapsed ? 'justify-center px-2' : ''}`;

  const renderLink = ({ id, label, icon: Icon, active, indent = false }, isMobile) => (
    <li key={id}>
      <button
        onClick={() => {
          onNavigate(id);
          if (isMobile) onCloseMobile();
        }}
        title={collapsed && !isMobile ? label : undefined}
        className={navBtnClass(active, indent && !isMobile)}
      >
        <Icon
          className={`h-4 w-4 shrink-0 ${
            active
              ? 'text-accent-700 dark:text-accent-300'
              : 'text-slate-400 group-hover:text-ink dark:text-slate-500 dark:group-hover:text-slate-200'
          }`}
        />
        {(!collapsed || isMobile) && <span className="truncate">{label}</span>}
      </button>
    </li>
  );

  const renderContent = (isMobile = false) => (
    <div className="flex h-full flex-col">
      {/* Brand */}
      <div className="flex h-16 shrink-0 items-center justify-between border-b border-slate-200/80 dark:border-slate-800 px-4">
        <button
          onClick={() => {
            onNavigate('home');
            if (isMobile) onCloseMobile();
          }}
          className="flex items-center gap-2.5 text-left min-w-0"
        >
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-cyan-400 via-indigo-500 to-fuchsia-500 text-white font-display font-bold text-xs tracking-tight shadow-[0_0_18px_rgba(99,102,241,0.45)]">
            PL
          </div>
          {(!collapsed || isMobile) && (
            <div className="min-w-0">
              <div className="font-display font-bold text-[13.5px] leading-tight text-ink dark:text-ink-dark truncate">
                Poojitha&rsquo;s Library
              </div>
              <div className="text-[10.5px] text-ink-muted dark:text-ink-darkSecondary truncate">
                Digital Library
              </div>
            </div>
          )}
        </button>

        {isMobile ? (
          <button
            onClick={onCloseMobile}
            aria-label="Close menu"
            className="rounded-lg p-1.5 text-ink-muted hover:bg-slate-100 dark:hover:bg-slate-800"
          >
            <X className="h-5 w-5" />
          </button>
        ) : (
          <button
            onClick={onToggleCollapse}
            title={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            className="hidden lg:inline-flex rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-ink dark:hover:bg-slate-800 dark:hover:text-ink-dark transition-colors"
          >
            {collapsed ? (
              <PanelLeftOpen className="h-4 w-4" />
            ) : (
              <PanelLeftClose className="h-4 w-4" />
            )}
          </button>
        )}
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto px-3 py-5 space-y-6">
        <ul className="space-y-0.5">
          {renderLink(
            { id: 'home', label: 'Home', icon: Home, active: activeRoute === 'home' },
            isMobile
          )}
          {renderLink(
            { id: 'subjects', label: 'Subjects', icon: BookMarked, active: isSubjectActive },
            isMobile
          )}
          {(!collapsed || isMobile) && (
            <>
              {renderLink(
                { id: 'subjects/cc', label: 'Cloud Computing', icon: Cloud, active: isCcActive, indent: true },
                isMobile
              )}
              {renderLink(
                { id: 'subjects/ds', label: 'Data Science', icon: Database, active: isDsActive, indent: true },
                isMobile
              )}
            </>
          )}
          {renderLink(
            { id: 'compiler', label: 'Python Compiler', icon: Terminal, active: activeRoute === 'compiler' },
            isMobile
          )}
        </ul>

        <div>
          {(!collapsed || isMobile) && (
            <div className="px-2.5 mb-2 text-[10.5px] font-semibold uppercase tracking-[0.12em] text-slate-400 dark:text-slate-500">
              Portfolio
            </div>
          )}
          <ul className="space-y-0.5">
            {renderLink(
              { id: 'certifications', label: 'Certifications', icon: Award, active: activeRoute === 'certifications' },
              isMobile
            )}
            {renderLink(
              { id: 'projects', label: 'Projects', icon: FolderGit2, active: activeRoute === 'projects' },
              isMobile
            )}
            {renderLink(
              { id: 'hackathons', label: 'Hackathons', icon: Trophy, active: activeRoute === 'hackathons' },
              isMobile
            )}
            {renderLink(
              { id: 'skills', label: 'Skills', icon: Sparkles, active: activeRoute === 'skills' },
              isMobile
            )}
            {renderLink(
              { id: 'careers', label: 'Careers', icon: Briefcase, active: activeRoute === 'careers' },
              isMobile
            )}
          </ul>
        </div>

        <div>
          {(!collapsed || isMobile) && (
            <div className="px-2.5 mb-2 text-[10.5px] font-semibold uppercase tracking-[0.12em] text-slate-400 dark:text-slate-500">
              About
            </div>
          )}
          <ul className="space-y-0.5">
            {renderLink(
              { id: 'profile', label: 'Profile & CV', icon: User, active: activeRoute === 'profile' },
              isMobile
            )}
          </ul>
        </div>
      </nav>

      {/* Clean minimal student footer */}
      <div className="shrink-0 border-t border-slate-200/80 dark:border-slate-800 p-3">
        <button
          onClick={() => {
            onNavigate('profile');
            if (isMobile) onCloseMobile();
          }}
          className={`flex w-full items-center gap-2.5 rounded-lg p-1.5 hover:bg-slate-100 dark:hover:bg-slate-800/70 transition-colors ${
            collapsed && !isMobile ? 'justify-center' : ''
          }`}
          title="Open Profile & CV"
        >
          <img
            src={PROFILE.photo}
            alt={PROFILE.displayName}
            className="h-8 w-8 rounded-full object-cover ring-1 ring-slate-200 dark:ring-slate-700 shrink-0"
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
      <aside
        className={`no-print hidden lg:flex lg:flex-col lg:shrink-0 border-r border-indigo-200/60 dark:border-white/10 bg-white/75 dark:bg-[#090F20]/75 backdrop-blur-xl transition-[width] duration-200 h-screen sticky top-0 z-30 ${
          collapsed ? 'w-[68px]' : 'w-60'
        }`}
      >
        {renderContent(false)}
      </aside>

      {mobileOpen && (
        <div className="no-print fixed inset-0 z-50 flex lg:hidden">
          <div
            className="fixed inset-0 bg-slate-950/45 backdrop-blur-[2px]"
            onClick={onCloseMobile}
          />
          <aside className="relative flex w-64 max-w-[82vw] flex-col bg-white/90 dark:bg-[#090F20]/95 backdrop-blur-xl border-r border-indigo-200/60 dark:border-white/10 shadow-elevated h-full">
            {renderContent(true)}
          </aside>
        </div>
      )}
    </>
  );
}
