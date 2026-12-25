import React, { useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  Search,
  BookOpen,
  FlaskConical,
  Cloud,
  Wrench,
  FolderGit2,
  Trophy,
  Sparkles,
  Award,
  Briefcase,
  ArrowRight,
  X,
  GraduationCap,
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

export default function CommandSearch({ open, onClose, onNavigate, ccData }) {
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
    const items = [
      {
        group: 'Subjects',
        icon: Cloud,
        title: 'Cloud Computing',
        subtitle: 'Open Cloud Computing workspace (add modules, experiments, tools & projects)',
        keywords: 'cc cloud aws azure docker kubernetes',
        route: 'subjects/cc',
      },
      {
        group: 'Subjects',
        icon: BookOpen,
        title: 'Data Science',
        subtitle: '5 modules, 10 lab experiments, Python tools & datasets',
        keywords: 'ds data science pandas numpy matplotlib ml nlp',
        route: 'subjects/ds',
      },
      {
        group: 'Faculty',
        icon: GraduationCap,
        title: 'Bosubabu Sambana — Faculty Profile',
        subtitle: 'Assistant Professor, MBU · IPv16 Innovator · Education, Research & Contact',
        keywords: 'faculty professor bosubabu sambana mbu contact youtube patent ipv16',
        route: 'faculty',
      },
    ];

    MODULES.forEach((m) =>
      items.push({
        group: 'DS Module',
        icon: BookOpen,
        title: m.fullTitle,
        subtitle: m.desc,
        keywords: m.topics.join(' '),
        route: 'subjects/ds',
        meta: { tab: 'modules' },
      })
    );
    EXPERIMENTS.forEach((exp) =>
      items.push({
        group: 'DS Lab',
        icon: FlaskConical,
        title: exp.fullTitle,
        subtitle: exp.summary,
        keywords: exp.technologies.join(' '),
        route: `experiment/${exp.id}`,
      })
    );
    (ccData?.modules || []).forEach((m) =>
      items.push({
        group: 'CC Module',
        icon: Cloud,
        title: m.title,
        subtitle: m.desc,
        keywords: 'cloud computing',
        route: 'subjects/cc',
        meta: { tab: 'modules' },
      })
    );
    (ccData?.experiments || []).forEach((e) =>
      items.push({
        group: 'CC Lab',
        icon: Cloud,
        title: e.title,
        subtitle: e.desc,
        keywords: 'cloud computing',
        route: 'subjects/cc',
        meta: { tab: 'experiments' },
      })
    );
    TOOLS.forEach((t) =>
      items.push({
        group: 'Tools',
        icon: Wrench,
        title: t.name,
        subtitle: t.desc,
        keywords: t.category,
        route: 'subjects/ds',
        meta: { tab: 'tools' },
      })
    );
    CERTIFICATIONS.forEach((c) =>
      items.push({
        group: 'Certifications',
        icon: Award,
        title: c.title,
        subtitle: `${c.provider} • ${c.issueDate}`,
        keywords: c.track,
        route: 'certifications',
      })
    );
    PROJECTS.forEach((p) =>
      items.push({
        group: 'Projects',
        icon: FolderGit2,
        title: p.name,
        subtitle: p.desc,
        keywords: p.track,
        route: 'projects',
      })
    );
    HACKATHONS.forEach((h) =>
      items.push({
        group: 'Hackathons',
        icon: Trophy,
        title: h.title,
        subtitle: h.theme,
        keywords: h.domain,
        route: 'hackathons',
      })
    );
    SKILLS.forEach((s) =>
      items.push({
        group: 'Skills',
        icon: Sparkles,
        title: s.name,
        subtitle: s.desc,
        keywords: s.track,
        route: 'skills',
      })
    );
    INTERNSHIPS.forEach((i) =>
      items.push({
        group: 'Careers',
        icon: Briefcase,
        title: i.role,
        subtitle: `${i.status} • ${i.domain}`,
        keywords: i.domain,
        route: 'careers',
      })
    );
    JOB_ROLES.forEach((j) =>
      items.push({
        group: 'Careers',
        icon: Briefcase,
        title: j.title,
        subtitle: j.domain,
        keywords: j.level,
        route: 'careers',
      })
    );
    return items;
  }, [ccData]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return index.slice(0, 10);
    return index
      .filter(
        (item) =>
          item.title.toLowerCase().includes(q) ||
          item.subtitle.toLowerCase().includes(q) ||
          item.keywords.toLowerCase().includes(q) ||
          item.group.toLowerCase().includes(q)
      )
      .slice(0, 16);
  }, [index, query]);

  if (!open) return null;

  return createPortal(
    <div className="no-print fixed inset-0 z-[100] flex items-start justify-center pt-[10vh] px-4">
      <div className="fixed inset-0 bg-slate-950/50 backdrop-blur-[2px]" onClick={onClose} />
      <div className="relative z-10 w-full max-w-xl overflow-hidden rounded-2xl bg-white dark:bg-surface-dark border border-slate-200 dark:border-slate-800 shadow-elevated animate-view">
        <div className="flex items-center gap-3 border-b border-slate-200 dark:border-slate-800 px-4 py-3.5">
          <Search className="h-4 w-4 text-slate-400 shrink-0" />
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search subjects, modules, labs, certifications..."
            className="w-full bg-transparent text-sm text-ink dark:text-ink-dark placeholder:text-slate-400 focus:outline-none"
          />
          {query && (
            <button onClick={() => setQuery('')} className="text-slate-400 hover:text-ink p-1">
              <X className="h-4 w-4" />
            </button>
          )}
        </div>

        <div className="max-h-[55vh] overflow-y-auto p-2">
          {results.length === 0 ? (
            <div className="py-10 text-center text-xs text-ink-muted">
              No results for &ldquo;{query}&rdquo;.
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
                      className="flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left hover:bg-slate-100/80 dark:hover:bg-slate-800/70 transition-colors group"
                    >
                      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-accent-50 dark:bg-accent-900/40 text-accent-700 dark:text-accent-300">
                        <Icon className="h-4 w-4" />
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-semibold text-ink dark:text-ink-dark truncate">
                            {item.title}
                          </span>
                          <span className="shrink-0 rounded bg-slate-100 dark:bg-slate-800 px-1.5 py-0.5 font-mono text-[10px] text-ink-muted">
                            {item.group}
                          </span>
                        </div>
                        <p className="text-[11px] text-ink-muted truncate mt-0.5">
                          {item.subtitle}
                        </p>
                      </div>
                      <ArrowRight className="h-3.5 w-3.5 text-slate-300 group-hover:text-accent-700 shrink-0" />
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
