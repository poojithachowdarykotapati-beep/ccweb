import React, { useCallback, useEffect, useState } from 'react';
import Sidebar from './components/Sidebar';
import TopBar from './components/TopBar';
import CommandSearch from './components/CommandSearch';
import HomeView from './views/HomeView';
import SubjectsView from './views/SubjectsView';
import CloudComputingView from './views/CloudComputingView';
import DataScienceView from './views/DataScienceView';
import ProjectsView from './views/ProjectsView';
import HackathonsView from './views/HackathonsView';
import SkillsView from './views/SkillsView';
import CertificationsView from './views/CertificationsView';
import CareersView from './views/CareersView';
import ProfileView from './views/ProfileView';
import { PROFILE } from './data/libraryData';
import { loadLibraryState, saveLibraryState } from './utils/storage';
import SparkleBackdrop from './components/SparkleBackdrop';
import AdvancedPythonCompiler from './components/AdvancedPythonCompiler';

function readHashRoute() {
  const hash = window.location.hash.replace(/^#\/?/, '').trim();
  return hash || 'home';
}

export default function App() {
  const [state, setState] = useState(() => loadLibraryState());
  const [route, setRoute] = useState(() => readHashRoute());
  const [routeMeta, setRouteMeta] = useState({});
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', state.theme === 'dark');
  }, [state.theme]);

  useEffect(() => {
    saveLibraryState(state);
  }, [state]);

  useEffect(() => {
    const onHash = () => setRoute(readHashRoute());
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  useEffect(() => {
    const onKey = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((v) => !v);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const navigate = useCallback((nextRoute, meta = {}) => {
    setRoute(nextRoute);
    setRouteMeta(meta);
    window.location.hash = `#/${nextRoute}`;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleToggleTheme = () => {
    setState((prev) => ({
      ...prev,
      theme: prev.theme === 'dark' ? 'light' : 'dark',
    }));
  };

  const handleUpdateCcData = (nextCcData) => {
    setState((prev) => ({ ...prev, ccData: nextCcData }));
  };

  const expMatch = route.match(/^experiment\/(\d+)$/);

  const renderView = () => {
    if (expMatch) {
      return (
        <DataScienceView
          selectedExpId={expMatch[1]}
          onNavigate={navigate}
        />
      );
    }

    switch (route) {
      case 'subjects':
        return <SubjectsView onNavigate={navigate} ccData={state.ccData} />;
      case 'subjects/cc':
        return (
          <CloudComputingView
            ccData={state.ccData}
            onUpdateCcData={handleUpdateCcData}
            onNavigate={navigate}
            initialTab={routeMeta.tab}
          />
        );
      case 'subjects/ds':
        return (
          <DataScienceView
            initialTab={routeMeta.tab}
            onNavigate={navigate}
          />
        );
      case 'certifications':
        return <CertificationsView />;
      case 'projects':
        return <ProjectsView />;
      case 'hackathons':
        return <HackathonsView />;
      case 'skills':
        return <SkillsView />;
      case 'careers':
        return <CareersView />;
      case 'compiler':
        return (
          <div className="space-y-5 animate-view">
            <div>
              <h1 className="font-display text-2xl sm:text-3xl font-extrabold gradient-title">
                Advanced Python Compiler
              </h1>
              <p className="mt-1 text-sm text-ink-secondary dark:text-slate-300">
                Write and execute Python 3.12 right in your browser with NumPy, Pandas, Matplotlib, SciPy, Scikit-Learn, SQLite, and instant pip package installation.
              </p>
            </div>
            <AdvancedPythonCompiler />
          </div>
        );
      case 'profile':
        return <ProfileView />;
      default:
        return <HomeView onNavigate={navigate} ccData={state.ccData} />;
    }
  };

  return (
    <div className="relative flex min-h-screen bg-canvas dark:bg-canvas-dark text-ink dark:text-ink-dark overflow-x-clip">
      <SparkleBackdrop theme={state.theme} />
      <Sidebar
        activeRoute={route}
        onNavigate={navigate}
        collapsed={sidebarCollapsed}
        onToggleCollapse={() => setSidebarCollapsed((c) => !c)}
        mobileOpen={mobileMenuOpen}
        onCloseMobile={() => setMobileMenuOpen(false)}
      />

      <div className="relative z-10 flex flex-1 flex-col min-w-0">
        <TopBar
          activeRoute={route}
          onOpenMobile={() => setMobileMenuOpen(true)}
          onOpenSearch={() => setSearchOpen(true)}
          theme={state.theme}
          onToggleTheme={handleToggleTheme}
          onNavigate={navigate}
        />

        <main className="flex-1 w-full max-w-[1220px] mx-auto px-4 sm:px-6 lg:px-8 py-7 sm:py-9">
          {renderView()}
        </main>

        <footer className="no-print border-t border-slate-200/80 dark:border-slate-800 mt-10">
          <div className="max-w-[1220px] mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-ink-muted dark:text-ink-darkSecondary">
            <div>
              © 2026 <span className="font-medium text-ink dark:text-ink-dark">Poojitha&rsquo;s Digital Library</span> • {PROFILE.university}
            </div>
            <div className="flex items-center gap-4">
              <a
                href={PROFILE.github}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-accent-700 dark:hover:text-accent-300"
              >
                GitHub
              </a>
              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-accent-700 dark:hover:text-accent-300"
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
        ccData={state.ccData}
      />
    </div>
  );
}
