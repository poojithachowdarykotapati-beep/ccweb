import React, { useMemo, useState } from 'react';
import {
  Sparkles,
  ArrowUpRight,
  CheckCircle2,
  ExternalLink,
  Search,
  Compass,
  Lightbulb,
  BookOpen,
} from 'lucide-react';
import { SKILLS } from '../data/libraryData';
import Modal from '../components/Modal';

const SKILL_GUIDES = {
  'sk-cc': {
    roadmap: [
      'Beginner: Cloud basics (NIST, IaaS/PaaS/SaaS, VirtualBox VMs, Linux CLI)',
      'Intermediate: AWS VPC, EC2, S3, EBS, IAM, CloudFront & DynamoDB',
      'Advanced: Serverless (Lambda), Docker, Kubernetes, CI/CD & Terraform',
    ],
    tip: 'Master hands-on labs (EC2 static app, S3 website, Lambda S3 trigger) — interviewers ask architecture trade-offs, not just definitions.',
    resources: [
      { label: 'AWS Skill Builder', url: 'https://skillbuilder.aws/' },
      { label: 'Google Cloud Skills Boost', url: 'https://www.cloudskillsboost.google/' },
      { label: 'Microsoft Learn – Azure', url: 'https://learn.microsoft.com/training/azure/' },
    ],
  },
  'sk-ds': {
    roadmap: [
      'Beginner: Python syntax, NumPy arrays, Pandas DataFrames & CSV/Excel ingestion',
      'Intermediate: Data cleaning, Matplotlib/Seaborn storytelling & EDA',
      'Advanced: Scikit-Learn ML models, clustering, NLP sentiment & model APIs',
    ],
    tip: 'Always explain business impact first, then data cleaning choices, evaluation metric, and finally the model.',
    resources: [
      { label: 'Kaggle Learn', url: 'https://www.kaggle.com/learn' },
      { label: 'Scikit-Learn User Guide', url: 'https://scikit-learn.org/stable/user_guide.html' },
    ],
  },
  'sk-git': {
    roadmap: [
      'Beginner: init, add, commit, status, log, clone & push',
      'Intermediate: Branching, merging, pull requests & resolving merge conflicts',
      'Advanced: Rebasing, GitHub Actions CI/CD & GitHub Pages automated deploys',
    ],
    tip: 'Write crisp, descriptive commit messages and practice resolving a deliberate merge conflict.',
    resources: [
      { label: 'Learn Git Branching (Interactive)', url: 'https://learngitbranching.js.org/' },
      { label: 'GitHub Skills', url: 'https://skills.github.com/' },
    ],
  },
};

function getGuideForSkill(sk) {
  if (SKILL_GUIDES[sk.id]) return SKILL_GUIDES[sk.id];
  const n = (sk.name || '').toLowerCase();
  if (n.includes('python')) {
    return {
      roadmap: ['Basics: variables, loops, functions, OOP', 'Core: collections, list comprehensions, file I/O, exceptions', 'Applied: Pandas, NumPy, FastAPI & automation scripts'],
      tip: 'Be ready to write clean Pythonic solutions without nested loops using dicts, sets, and comprehensions.',
      resources: [{ label: 'Real Python Tutorials', url: 'https://realpython.com/' }, { label: 'LeetCode Python', url: 'https://leetcode.com/' }],
    };
  }
  if (n.includes('java')) {
    return {
      roadmap: ['Basics: JVM/JDK, syntax, arrays & control flow', 'Core: OOP pillars, Collections Framework, Exceptions & Streams', 'Applied: Spring Boot REST APIs & multithreading'],
      tip: 'Review HashMap internals, equals()/hashCode(), interface vs abstract class, and exception hierarchy.',
      resources: [{ label: 'Oracle Java Tutorials', url: 'https://dev.java/learn/' }],
    };
  }
  if (n.includes('sql')) {
    return {
      roadmap: ['Basics: SELECT, WHERE, GROUP BY, HAVING, ORDER BY', 'Intermediate: INNER/LEFT/SELF JOINs, subqueries & normalization', 'Advanced: CTEs, Window functions (RANK, LAG) & indexing'],
      tip: 'Practice 20–30 real SQL aggregation and window-function problems before any Data or Backend interview.',
      resources: [{ label: 'SQLBolt Interactive', url: 'https://sqlbolt.com/' }],
    };
  }
  if (n.includes('dsa') || n.includes('algorithm')) {
    return {
      roadmap: ['Basics: Arrays, Strings, Hashing & Two Pointers', 'Intermediate: Stacks, Queues, Linked Lists, Trees & Binary Search', 'Advanced: Graphs (BFS/DFS), Greedy & Dynamic Programming'],
      tip: 'Always state brute-force approach + time/space complexity first before optimizing.',
      resources: [{ label: 'NeetCode Roadmap', url: 'https://neetcode.io/roadmap' }, { label: 'LeetCode', url: 'https://leetcode.com/' }],
    };
  }
  return {
    roadmap: ['Foundation: syntax, core concepts & memory/execution model', 'Practice: solve structured coding & debugging exercises', 'Build: apply in a mini-project and publish on GitHub'],
    tip: 'Pair theoretical reading with small working programs you can explain line by line in interviews.',
    resources: [{ label: 'roadmap.sh Developer Guides', url: 'https://roadmap.sh/' }],
  };
}

export default function SkillsView({ onNavigate }) {
  const [track, setTrack] = useState('All');
  const [query, setQuery] = useState('');
  const [selected, setSelected] = useState(null);

  const tracks = ['All', ...Array.from(new Set(SKILLS.map((s) => s.track)))];
  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return SKILLS.filter((s) => {
      if (track !== 'All' && s.track !== track) return false;
      if (!q) return true;
      return (
        s.name.toLowerCase().includes(q) ||
        s.desc.toLowerCase().includes(q) ||
        (s.topics || []).some((t) => t.toLowerCase().includes(q)) ||
        (s.tools || []).some((t) => t.name.toLowerCase().includes(q))
      );
    });
  }, [track, query]);

  const guide = selected ? getGuideForSkill(selected) : null;

  return (
    <div className="space-y-6 animate-view">
      <div>
        <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-accent-700 dark:text-accent-200 font-semibold">
          Core Competencies
        </p>
        <h1 className="mt-1 font-display text-2xl sm:text-3xl font-bold text-ink dark:text-ink-dark">
          Technical Skills Matrix
        </h1>
        <p className="mt-1.5 text-sm text-ink-secondary dark:text-ink-darkSecondary max-w-2xl">
          Click any skill card to view its detailed syllabus topics, tools ecosystem, learning roadmap, interview tips, and free practice resources.
        </p>
      </div>

      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div className="relative max-w-xs w-full">
          <Search className="h-3.5 w-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search skills, tools or topics..."
            className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-surface-dark pl-8 pr-3 py-1.5 text-xs focus:border-accent-500 focus:outline-none"
          />
        </div>
        <div className="flex flex-wrap gap-1.5">
          {tracks.map((t) => (
            <button
              key={t}
              onClick={() => setTrack(t)}
              className={`rounded-full border px-3 py-1 text-xs font-medium transition-colors ${
                track === t
                  ? 'bg-accent-50 border-accent-300 text-accent-800 dark:bg-accent-900/40 dark:border-accent-700 dark:text-accent-200'
                  : 'bg-white dark:bg-surface-dark border-gray-200 dark:border-gray-800 text-ink-secondary dark:text-ink-darkSecondary'
              }`}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map((sk) => (
          <button
            key={sk.id}
            onClick={() => setSelected(sk)}
            className="editorial-card editorial-card-hover p-5 text-left flex flex-col justify-between gap-4 group"
          >
            <div>
              <div className="flex items-center justify-between gap-2 mb-3">
                <span className="rounded-md bg-accent-50 dark:bg-accent-900/40 px-2 py-0.5 font-mono text-[10px] font-semibold text-accent-800 dark:text-accent-200">
                  {sk.track}
                </span>
                <span className="font-mono text-[10px] font-medium text-ink-muted dark:text-ink-darkSecondary">
                  {sk.level}
                </span>
              </div>
              <h2 className="font-display text-base font-bold text-ink dark:text-ink-dark group-hover:text-accent-700 dark:group-hover:text-accent-200 transition-colors">
                {sk.name}
              </h2>
              <p className="mt-1.5 text-xs leading-relaxed text-ink-secondary dark:text-ink-darkSecondary">
                {sk.desc}
              </p>
            </div>

            <div className="flex items-center justify-between pt-3 border-t border-gray-100 dark:border-gray-800 text-xs">
              <span className="text-ink-muted dark:text-ink-darkSecondary inline-flex items-center gap-1">
                <Sparkles className="h-3.5 w-3.5" />
                {sk.topics.length} topics • {sk.tools.length} tools
              </span>
              <ArrowUpRight className="h-4 w-4 text-gray-300 group-hover:text-accent-700 dark:text-gray-700 dark:group-hover:text-accent-200" />
            </div>
          </button>
        ))}
      </div>

      <Modal
        open={Boolean(selected)}
        onClose={() => setSelected(null)}
        title={selected?.name || ''}
        subtitle={selected ? `${selected.track} • ${selected.level}` : ''}
      >
        {selected && guide && (
          <div className="space-y-5 text-[13px]">
            <p className="leading-relaxed text-ink-secondary dark:text-ink-darkSecondary">
              {selected.fullDescription}
            </p>

            <div>
              <h4 className="text-[11px] font-semibold uppercase tracking-wider text-ink-muted mb-2">
                Core Topics
              </h4>
              <div className="grid sm:grid-cols-2 gap-2">
                {selected.topics.map((t) => (
                  <div
                    key={t}
                    className="flex items-center gap-2 rounded-lg bg-surface-muted/60 dark:bg-surface-darkMuted px-3 py-2 text-xs text-ink dark:text-ink-dark"
                  >
                    <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600 shrink-0" />
                    <span>{t}</span>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h4 className="text-[11px] font-semibold uppercase tracking-wider text-ink-muted mb-2 flex items-center gap-1.5">
                <Compass className="h-3.5 w-3.5" /> Learning Roadmap
              </h4>
              <ol className="space-y-1.5">
                {guide.roadmap.map((step, i) => (
                  <li key={step} className="flex items-start gap-2.5 text-xs text-ink-secondary dark:text-ink-darkSecondary">
                    <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-accent-100 dark:bg-accent-900/50 font-mono text-[10px] font-bold text-accent-800 dark:text-accent-200">
                      {i + 1}
                    </span>
                    <span className="pt-0.5">{step}</span>
                  </li>
                ))}
              </ol>
            </div>

            <div className="rounded-xl border border-amber-200/80 dark:border-amber-800/60 bg-amber-50/60 dark:bg-amber-950/25 p-3.5 flex items-start gap-2.5">
              <Lightbulb className="h-4 w-4 text-amber-600 dark:text-amber-300 shrink-0 mt-0.5" />
              <div className="text-xs leading-relaxed text-amber-900 dark:text-amber-200">
                <span className="font-semibold">Interview Tip: </span>
                {guide.tip}
              </div>
            </div>

            <div>
              <h4 className="text-[11px] font-semibold uppercase tracking-wider text-ink-muted mb-2">
                Tools &amp; Ecosystem
              </h4>
              <div className="space-y-2">
                {selected.tools.map((tool) => (
                  <div
                    key={tool.name}
                    className="rounded-lg border border-gray-200 dark:border-gray-800 px-3.5 py-2.5"
                  >
                    <div className="font-mono text-xs font-bold text-ink dark:text-ink-dark">
                      {tool.name}
                    </div>
                    <div className="text-xs text-ink-muted dark:text-ink-darkSecondary mt-0.5">
                      {tool.role}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h4 className="text-[11px] font-semibold uppercase tracking-wider text-ink-muted mb-2">
                Applied In
              </h4>
              <div className="flex flex-wrap gap-1.5">
                {selected.appliedIn.map((a) => (
                  <span
                    key={a}
                    className="rounded-md bg-accent-50 dark:bg-accent-900/40 px-2.5 py-1 text-xs font-medium text-accent-800 dark:text-accent-200"
                  >
                    {a}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-100 dark:border-slate-800">
              <div className="flex flex-wrap gap-2">
                {guide.resources.map((res) => (
                  <a
                    key={res.url}
                    href={res.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 rounded-lg border border-slate-200 dark:border-slate-700 px-2.5 py-1.5 text-[11px] font-medium text-ink dark:text-ink-dark hover:border-accent-400"
                  >
                    <BookOpen className="h-3 w-3 text-accent-600" />
                    {res.label}
                    <ExternalLink className="h-3 w-3 text-ink-muted" />
                  </a>
                ))}
              </div>

              {selected.subjectTarget && onNavigate && (
                <button
                  onClick={() => {
                    const target = selected.subjectTarget === 'cc' ? 'subjects/cc' : 'subjects/ds';
                    setSelected(null);
                    onNavigate(target);
                  }}
                  className="btn-aurora rounded-lg px-3 py-1.5 text-xs font-semibold text-white"
                >
                  Open {selected.subjectTarget === 'cc' ? 'Cloud Computing' : 'Data Science'} →
                </button>
              )}
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
