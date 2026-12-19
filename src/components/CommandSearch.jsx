import React, { useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  Search,
  BookOpen,
  FlaskConical,
  Wrench,
  FolderGit2,
  Trophy,
  Sparkles,
  Award,
  Briefcase,
  ArrowRight,
  X,
} from 'lucide-react';
import {
  MODULES,
  EXPERIMENTS,
  TOOLS,
  PROJECTS,
  HACKATHONS,
  SKILLS,
  CERTIFICATIONS,
  INTERNSHIPS,
  JOB_ROLES,
} from '../data/libraryData';

const QUICK_SUGGESTIONS = ['Pandas', 'K-Means', 'Sentiment', 'SQL', 'Kubernetes', 'Time Series'];

export default function CommandSearch({ open, onClose, onNavigate }) {
  const [query, setQuery] = useState('');
  const inputRef = useRef(null);

  useEffect(() => {
    if (open) {
      setQuery('');
      setTimeout(() => inputRef.current?.focus(), 40);
    }
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  const index = useMemo(() => {
    const items = [];
    MODULES.forEach((m) =>
      items.push({
        group: 'Modules',
        icon: BookOpen,
        title: `${m.code}: ${m.title}`,
        subtitle: m.desc,
        keywords: m.topics.join(' '),
        route: 'modules',
        meta: { moduleId: m.id },
      })
    );
    EXPERIMENTS.forEach((exp) => {
      items.push({
        group: 'Experiments',
        icon: FlaskConical,
        title: `${exp.code} — ${exp.title}`,
        subtitle: exp.summary,
        keywords: `${exp.category} ${exp.technologies.join(' ')}`,
        route: `experiment/${exp.id}`,
      });
      exp.subExperiments.forEach((sub) => {
        items.push({
          group: 'Lab Parts',
          icon: FlaskConical,
          title: sub.fullName,
          subtitle: `Inside ${exp.fullTitle}`,
          keywords: exp.technologies.join(' '),
          route: `experiment/${exp.id}`,
          meta: { partId: sub.id },
        });
      });
    });
    TOOLS.forEach((t) =>
      items.push({
        group: 'Tools',
        icon: Wrench,
        title: t.name,
        subtitle: `${t.category} — ${t.desc}`,
        keywords: t.category,
        route: 'tools',
      })
    );
    PROJECTS.forEach((p) =>
      items.push({
        group: 'Projects',
        icon: FolderGit2,
        title: p.name,
        subtitle: p.desc,
        keywords: `${p.track} ${(p.technologies || []).join(' ')}`,
        route: 'projects',
      })
    );
    HACKATHONS.forEach((h) =>
      items.push({
        group: 'Hackathons',
        icon: Trophy,
        title: h.title,
        subtitle: h.theme,
        keywords: `${h.domain} ${(h.technologies || []).join(' ')}`,
        route: 'hackathons',
      })
    );
    SKILLS.forEach((s) =>
      items.push({
        group: 'Skills',
        icon: Sparkles,
        title: s.name,
        subtitle: s.desc,
        keywords: `${s.track} ${(s.topics || []).join(' ')}`,
        route: 'skills',
      })
    );
    CERTIFICATIONS.forEach((c) =>
      items.push({
        group: 'Certifications',
        icon: Award,
        title: c.title,
        subtitle: `${c.provider} • ${c.issueDate}`,
        keywords: `${c.track} ${(c.skills || []).join(' ')}`,
        route: 'certifications',
      })
    );
    INTERNSHIPS.forEach((i) =>
      items.push({
        group: 'Careers',
        icon: Briefcase,
        title: i.role,
        subtitle: `${i.status} • ${i.domain}`,
        keywords: (i.technologies || []).join(' '),
        route: 'careers',
      })
    );
    JOB_ROLES.forEach((j) =>
      items.push({
        group: 'Careers',
        icon: Briefcase,
        title: j.title,
        subtitle: `${j.level} • ${j.domain}`,
        keywords: (j.technologies || []).join(' '),
        route: 'careers',
      })
    );
    return items;
  }, []);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return index.filter((i) => i.group !== 'Lab Parts').slice(0, 10);
    return index
      .filter(
        (item) =>
          item.title.toLowerCase().includes(q) ||
          item.subtitle.toLowerCase().includes(q) ||
          item.keywords.toLowerCase().includes(q) ||
          item.group.toLowerCase().includes(q)
      )
      .slice(0, 18);
  }, [index, query]);

  if (!open) return null;

  return createPortal(
    <div className="no-print fixed inset-0 z-[100] flex items-start justify-center pt-[10vh] px-4">
      <div
        className="fixed inset-0 bg-gray-950/45 backdrop-blur-sm"
        onClick={onClose}
      />
      <div className="relative w-full max-w-2xl overflow-hidden rounded-2xl bg-white dark:bg-surface-dark border border-gray-200 dark:border-gray-800 shadow-elevated animate-view">
        <div className="flex items-center gap-3 border-b border-gray-200 dark:border-gray-800 px-4 py-3.5">
          <Search className="h-4 w-4 text-ink-muted shrink-0" />
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search modules, experiments, sub-labs, skills, certificates, careers..."
            className="w-full bg-transparent text-sm text-ink dark:text-ink-dark placeholder:text-ink-muted focus:outline-none"
          />
          {query && (
            <button
              onClick={() => setQuery('')}
              className="text-ink-muted hover:text-ink dark:hover:text-ink-dark p-1"
            >
              <X className="h-4 w-4" />
            </button>
          )}
          <kbd className="hidden sm:inline rounded border border-gray-200 dark:border-gray-700 px-1.5 py-0.5 font-mono text-[10px] text-ink-muted">
            ESC
          </kbd>
        </div>

        {!query && (
          <div className="flex flex-wrap items-center gap-1.5 px-4 py-2.5 border-b border-gray-100 dark:border-gray-800/80 bg-surface-muted/40 dark:bg-surface-darkMuted/40">
            <span className="text-[11px] font-medium text-ink-muted mr-1">Try:</span>
            {QUICK_SUGGESTIONS.map((s) => (
              <button
                key={s}
                onClick={() => setQuery(s)}
                className="rounded-md bg-white dark:bg-surface-dark border border-gray-200 dark:border-gray-700 px-2 py-0.5 text-[11px] text-ink-secondary dark:text-ink-darkSecondary hover:border-accent-500 hover:text-accent-700 dark:hover:text-accent-200 transition-colors"
              >
                {s}
              </button>
            ))}
          </div>
        )}

        <div className="max-h-[60vh] overflow-y-auto p-2">
          {results.length === 0 ? (
            <div className="py-12 text-center text-sm text-ink-muted">
              No results found for &ldquo;{query}&rdquo;.
            </div>
          ) : (
            <ul className="space-y-0.5">
              {results.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <li key={`${item.group}-${item.title}-${idx}`}>
                    <button
                      onClick={() => {
                        onNavigate(item.route, item.meta);
                        onClose();
                      }}
                      className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left hover:bg-surface-muted dark:hover:bg-surface-darkMuted transition-colors group"
                    >
                      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-accent-50 dark:bg-accent-900/40 text-accent-700 dark:text-accent-200">
                        <Icon className="h-4 w-4" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-2">
                          <span className="text-sm font-medium text-ink dark:text-ink-dark truncate">
                            {item.title}
                          </span>
                          <span className="shrink-0 rounded bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 font-mono text-[10px] text-ink-muted dark:text-gray-400">
                            {item.group}
                          </span>
                        </div>
                        <p className="text-xs text-ink-muted dark:text-ink-darkSecondary truncate mt-0.5">
                          {item.subtitle}
                        </p>
                      </div>
                      <ArrowRight className="h-4 w-4 text-gray-300 group-hover:text-accent-600 dark:text-gray-700 dark:group-hover:text-accent-200 shrink-0" />
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      </div>
    </div>,
    document.body
  );
}
