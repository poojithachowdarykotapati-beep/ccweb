import React, { useCallback, useEffect, useState } from 'react';
import Sidebar from './components/Sidebar';
import TopBar from './components/TopBar';
import CommandSearch from './components/CommandSearch';
import OverviewView from './views/OverviewView';
import ModulesView from './views/ModulesView';
import ExperimentsView from './views/ExperimentsView';
import ToolsStudioView from './views/ToolsStudioView';
import ProjectsView from './views/ProjectsView';
import HackathonsView from './views/HackathonsView';
import SkillsView from './views/SkillsView';
import CertificationsView from './views/CertificationsView';
import CareersView from './views/CareersView';
import ProfileView from './views/ProfileView';
import SettingsView from './views/SettingsView';
import { TOTAL_SUB_EXPERIMENTS, PROFILE } from './data/libraryData';
import { DEFAULT_SETTINGS, loadWorkspaceState, saveWorkspaceState } from './utils/storage';

function readHashRoute() {
  const hash = window.location.hash.replace(/^#\/?/, '').trim();
  return hash || 'overview';
}

export default function App() {
  const [workspace, setWorkspace] = useState(() => loadWorkspaceState());
  const [route, setRoute] = useState(() => readHashRoute());
  const [routeMeta, setRouteMeta] = useState({});
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  // Sync theme class on <html>
  useEffect(() => {
    const root = document.documentElement;
    if (workspace.settings.theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [workspace.settings.theme]);

  // Persist workspace state
  useEffect(() => {
    saveWorkspaceState(workspace);
  }, [workspace]);

  // Sync hash navigation
  useEffect(() => {
    const onHashChange = () => setRoute(readHashRoute());
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  // Global Ctrl+K / Cmd+K search shortcut
  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const navigate = useCallback((nextRoute, meta = {}) => {
    setRoute(nextRoute);
    setRouteMeta(meta);
    window.location.hash = `#/${nextRoute}`;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleToggleTheme = () => {
    setWorkspace((prev) => ({
      ...prev,
      settings: {
        ...prev.settings,
        theme: prev.settings.theme === 'dark' ? 'light' : 'dark',
      },
    }));
  };

  const handleUpdateSettings = (patch) => {
    setWorkspace((prev) => ({
      ...prev,
      settings: { ...prev.settings, ...patch },
    }));
  };

  const handleToggleComplete = (partId) => {
    setWorkspace((prev) => {
      const exists = prev.completedParts.includes(partId);
      return {
        ...prev,
        completedParts: exists
          ? prev.completedParts.filter((id) => id !== partId)
          : [...prev.completedParts, partId],
      };
    });
  };

  const handleSaveDraft = (partId, code) => {
    setWorkspace((prev) => ({
      ...prev,
      codeDrafts: { ...prev.codeDrafts, [partId]: code },
    }));
  };

  const handleResetProgress = () => {
    setWorkspace({
      completedParts: [],
      codeDrafts: {},
      settings: { ...DEFAULT_SETTINGS, theme: workspace.settings.theme },
    });
  };

  const handleExportBackup = () => {
    const blob = new Blob([JSON.stringify(workspace, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `ccweb-progress-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const expMatch = route.match(/^experiment\/(\d+)$/);

  const renderView = () => {
    if (expMatch) {
      return (
        <ExperimentsView
          selectedExpId={expMatch[1]}
          initialPartId={routeMeta.partId}
          completedParts={workspace.completedParts}
          onToggleComplete={handleToggleComplete}
          codeDrafts={workspace.codeDrafts}
          onSaveDraft={handleSaveDraft}
          settings={workspace.settings}
          onNavigate={navigate}
        />
      );
    }

    switch (route) {
      case 'modules':
        return <ModulesView initialModuleId={routeMeta.moduleId} onNavigate={navigate} />;
      case 'experiments':
        return (
          <ExperimentsView
            completedParts={workspace.completedParts}
            onToggleComplete={handleToggleComplete}
            codeDrafts={workspace.codeDrafts}
            onSaveDraft={handleSaveDraft}
            settings={workspace.settings}
            onNavigate={navigate}
          />
        );
      case 'tools':
        return <ToolsStudioView onNavigate={navigate} />;
      case 'projects':
        return <ProjectsView />;
      case 'hackathons':
        return <HackathonsView />;
      case 'skills':
        return <SkillsView />;
      case 'certifications':
        return <CertificationsView />;
      case 'careers':
        return <CareersView />;
      case 'profile':
        return <ProfileView />;
      case 'settings':
        return (
          <SettingsView
            settings={workspace.settings}
            onUpdateSettings={handleUpdateSettings}
            completedParts={workspace.completedParts}
            onResetProgress={handleResetProgress}
            onExportBackup={handleExportBackup}
          />
        );
      default:
        return (
          <OverviewView
            completedParts={workspace.completedParts}
            onNavigate={navigate}
          />
        );
    }
  };

  return (
    <div className="flex min-h-screen bg-canvas dark:bg-canvas-dark text-ink dark:text-ink-dark">
      <Sidebar
        activeRoute={route}
        onNavigate={navigate}
        collapsed={sidebarCollapsed}
        onToggleCollapse={() => setSidebarCollapsed((c) => !c)}
        mobileOpen={mobileMenuOpen}
        onCloseMobile={() => setMobileMenuOpen(false)}
        completedCount={workspace.completedParts.length}
        totalParts={TOTAL_SUB_EXPERIMENTS}
      />

      <div className="flex flex-1 flex-col min-w-0">
        <TopBar
          activeRoute={route}
          onOpenMobile={() => setMobileMenuOpen(true)}
          onOpenSearch={() => setSearchOpen(true)}
          theme={workspace.settings.theme}
          onToggleTheme={handleToggleTheme}
          completedCount={workspace.completedParts.length}
          totalParts={TOTAL_SUB_EXPERIMENTS}
          onNavigate={navigate}
        />

        <main className="flex-1 w-full max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
          {renderView()}
        </main>

        <footer className="no-print border-t border-gray-200/80 dark:border-gray-800/80 mt-8">
          <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-ink-muted dark:text-ink-darkSecondary">
            <div>
              © 2026 <span className="font-medium text-ink dark:text-ink-dark">{PROFILE.displayName}</span> • {PROFILE.university}
            </div>
            <div className="flex items-center gap-4">
              <a
                href={PROFILE.dslabUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-accent-700 dark:hover:text-accent-200"
              >
                Original dslab Data
              </a>
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-accent-700 dark:hover:text-accent-200"
              >
                GitHub
              </a>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-accent-700 dark:hover:text-accent-200"
              >
                LinkedIn
              </a>
            </div>
          </div>
        </footer>
      </div>

      <CommandSearch
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
        onNavigate={navigate}
      />
    </div>
  );
}
