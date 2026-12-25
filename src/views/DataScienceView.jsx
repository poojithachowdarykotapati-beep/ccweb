import React, { useMemo, useState } from 'react';
import {
  Database,
  BookOpen,
  FlaskConical,
  Wrench,
  Terminal,
  ArrowLeftRight,
  ArrowLeft,
  ChevronDown,
  ChevronUp,
  Download,
  BookOpenCheck,
  ExternalLink,
  Search,
  Play,
  Loader2,
  FileText,
  Table2,
} from 'lucide-react';
import { MODULES, EXPERIMENTS, TOOLS, DATASETS } from '../data/libraryData';
import { runSqlQuery } from '../utils/pyodideEngine';
import PdfViewer from '../components/PdfViewer';
import AdvancedPythonCompiler from '../components/AdvancedPythonCompiler';
import ModuleVisual from '../components/ModuleVisual';
import ExperimentVisual from '../components/ExperimentVisual';
import { FACULTY_PROFILE } from '../data/facultyData';

const SQL_PRESETS = [
  { label: 'All Students', sql: 'SELECT * FROM students LIMIT 15;' },
  {
    label: 'Mall Customer Summary',
    sql: 'SELECT Gender, COUNT(*) AS Count, ROUND(AVG(Annual_Income__k$_), 1) AS Avg_Income, ROUND(AVG(Spending_Score__1_100_), 1) AS Avg_Spend FROM mall_customers GROUP BY Gender;',
  },
  { label: 'Iris Sample', sql: 'SELECT * FROM iris LIMIT 12;' },
  { label: 'Product Reviews', sql: 'SELECT * FROM product_reviews LIMIT 10;' },
];

function parseCsvPreview(csvText) {
  const lines = csvText.trim().split(/\r?\n/).slice(0, 31);
  if (!lines.length) return { headers: [], rows: [] };
  const parseLine = (line) => {
    const out = [];
    let cur = '';
    let inQuotes = false;
    for (let i = 0; i < line.length; i++) {
      const ch = line[i];
      if (ch === '"') inQuotes = !inQuotes;
      else if (ch === ',' && !inQuotes) {
        out.push(cur.trim());
        cur = '';
      } else cur += ch;
    }
    out.push(cur.trim());
    return out;
  };
  return { headers: parseLine(lines[0]), rows: lines.slice(1).map(parseLine) };
}

export default function DataScienceView({
  initialTab,
  selectedExpId,
  onNavigate,
}) {
  const [tab, setTab] = useState(initialTab || 'modules');

  if (selectedExpId) {
    const exp = EXPERIMENTS.find((e) => e.id === Number(selectedExpId));
    if (exp) {
      return (
        <ExperimentLab
          key={exp.id}
          exp={exp}
          onBack={() => {
            setTab('experiments');
            onNavigate('subjects/ds', { tab: 'experiments' });
          }}
        />
      );
    }
  }

  return (
    <div className="space-y-6 animate-view">
      {/* Executive Header Banner (Matching Cloud Computing) */}
      <section className="clean-card overflow-hidden">
        <div className="h-1.5 w-full bg-gradient-to-r from-accent-800 via-accent-600 to-[#C5A57E]" />
        <div className="p-5 sm:p-7 flex flex-col lg:flex-row lg:items-center justify-between gap-5">
          <div className="flex items-start gap-4 max-w-2xl">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-accent-800 to-accent-600 text-[#FFFCF7] shadow-sm ring-1 ring-[#E8D9C3]/60">
              <Database className="h-6 w-6" />
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2 text-[11px] font-mono">
                <span className="rounded-full bg-accent-50 dark:bg-accent-950/60 border border-accent-200/80 dark:border-accent-800/70 px-2.5 py-0.5 font-semibold text-accent-800 dark:text-accent-200">
                  B.Tech · CSE (DS)
                </span>
                <span className="text-slate-600 dark:text-slate-400">
                  Mohan Babu University • Interactive Python &amp; SQL Lab
                </span>
              </div>
              <h1 className="mt-1.5 font-display text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
                Data Science
              </h1>
              <p className="mt-1 text-xs sm:text-sm text-slate-600 dark:text-slate-300">
                Instructor:{' '}
                <button
                  type="button"
                  onClick={() => onNavigate('faculty')}
                  className="font-semibold text-accent-700 dark:text-emerald-300 hover:underline"
                >
                  {FACULTY_PROFILE.name}
                </button>{' '}
                — {MODULES.length} animated visual modules, {EXPERIMENTS.length}/{EXPERIMENTS.length} runnable Python experiments (100%), {TOOLS.length} tools &amp; {DATASETS.length} datasets.
              </p>
            </div>
          </div>

          <button
            onClick={() => onNavigate('subjects/cc')}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-white dark:bg-surface-dark px-3.5 py-2 text-xs font-semibold text-ink dark:text-ink-dark hover:border-accent-500 transition-colors w-fit shrink-0"
          >
            <ArrowLeftRight className="h-3.5 w-3.5 text-accent-700 dark:text-emerald-300" />
            Switch to Cloud Computing
          </button>
        </div>

        {/* Mini KPI Strip matching Cloud Computing */}
        <div className="grid grid-cols-2 sm:grid-cols-4 border-t border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/60">
          {[
            { label: 'Module PDFs', value: `${MODULES.length}/${MODULES.length}`, sub: '3D Flipbooks ready' },
            { label: 'Lab Progress', value: `${EXPERIMENTS.length}/${EXPERIMENTS.length} (100%)`, sub: 'All labs runnable', isProgress: true },
            { label: 'Python Tools', value: `${TOOLS.length}`, sub: 'NumPy, Pandas, SKL' },
            { label: 'Sample Datasets', value: `${DATASETS.length}`, sub: 'CSV, Excel, JSON' },
          ].map((stat, idx) => (
            <div
              key={stat.label}
              className={`px-5 py-3.5 ${idx !== 0 ? 'sm:border-l border-slate-200 dark:border-slate-800' : ''}`}
            >
              <div className="font-mono text-base font-bold text-slate-900 dark:text-white">{stat.value}</div>
              <div className="text-[11px] font-semibold text-slate-700 dark:text-slate-300">{stat.label}</div>
              {stat.isProgress ? (
                <div className="mt-1.5 h-1.5 w-full rounded-full bg-foundation-200/80 dark:bg-slate-700 overflow-hidden">
                  <div className="h-full w-full rounded-full bg-gradient-to-r from-accent-700 via-accent-500 to-foundation-500" />
                </div>
              ) : (
                <div className="text-[10.5px] text-slate-500 dark:text-slate-400">{stat.sub}</div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Tabs */}
      <div className="flex items-center gap-1 border-b border-slate-200 dark:border-slate-800 overflow-x-auto">
        {[
          { id: 'modules', label: `Modules (${MODULES.length})`, icon: BookOpen },
          { id: 'experiments', label: `Experiments (${EXPERIMENTS.length})`, icon: FlaskConical },
          { id: 'tools', label: 'Tools & Datasets', icon: Wrench },
          { id: 'sql', label: 'SQL Studio', icon: Terminal },
        ].map((t) => {
          const Icon = t.icon;
          const active = tab === t.id;
          return (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              className={`inline-flex items-center gap-2 px-4 py-3 text-xs font-semibold border-b-2 whitespace-nowrap transition-colors ${
                active
                  ? 'border-accent-700 text-accent-800 dark:border-accent-300 dark:text-accent-200'
                  : 'border-transparent text-ink-muted hover:text-ink dark:hover:text-ink-dark'
              }`}
            >
              <Icon className="h-3.5 w-3.5" />
              {t.label}
            </button>
          );
        })}
      </div>

      {tab === 'modules' && (
        <ModulesTab onOpenExp={(id) => onNavigate(`experiment/${id}`)} />
      )}
      {tab === 'experiments' && (
        <ExperimentsTab onOpenExp={(id) => onNavigate(`experiment/${id}`)} />
      )}
      {tab === 'tools' && <ToolsAndDatasetsTab />}
      {tab === 'sql' && <SqlStudioTab />}
    </div>
  );
}

/* ---------- MODULES WITH ATTRACTIVE VISUAL ARTWORK ---------- */
function ModulesTab({ onOpenExp }) {
  const [openId, setOpenId] = useState(1);
  const [viewPdfId, setViewPdfId] = useState(null);

  return (
    <div className="space-y-4">
      {MODULES.map((mod) => {
        const isOpen = openId === mod.id;
        const showPdf = viewPdfId === mod.id;
        const linked = EXPERIMENTS.filter((e) => mod.linkedExperiments.includes(e.id));

        return (
          <article key={mod.id} className="clean-card clean-card-hover overflow-hidden">
            <div className="flex flex-col md:flex-row">
              <button
                type="button"
                onClick={() => setOpenId(isOpen ? null : mod.id)}
                className="w-full md:w-56 lg:w-64 h-36 md:h-auto shrink-0 text-left focus:outline-none group"
                aria-label={`Toggle ${mod.title}`}
              >
                <ModuleVisual
                  subject="ds"
                  num={mod.id}
                  className="h-full w-full transition-transform duration-300 group-hover:scale-[1.03]"
                />
              </button>

              <div className="flex-1 flex flex-col justify-between gap-4 p-5 min-w-0">
                <button
                  onClick={() => setOpenId(isOpen ? null : mod.id)}
                  className="text-left min-w-0 space-y-1.5"
                >
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-md bg-accent-50 dark:bg-accent-950/60 border border-accent-200/80 dark:border-accent-800/70 px-2 py-0.5 font-mono text-[10.5px] font-bold text-accent-700 dark:text-accent-300">
                      {mod.code || `UNIT ${mod.id}`}
                    </span>
                    <span className="rounded-md bg-slate-100 dark:bg-slate-800 px-2 py-0.5 font-mono text-[10.5px] font-medium text-slate-600 dark:text-slate-300">
                      {mod.hours} Hours
                    </span>
                  </div>
                  <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white leading-snug">
                    {mod.title}
                  </h2>
                  <p className="text-xs sm:text-[13px] text-slate-600 dark:text-slate-300 leading-relaxed">
                    {mod.desc}
                  </p>
                </button>

                <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-slate-100 dark:border-slate-800">
                  <span className="text-[11px] font-mono text-slate-500 dark:text-slate-400">
                    {mod.topics.length} topics • {linked.length} linked labs
                  </span>
                  <div className="flex items-center gap-2 shrink-0">
                    <a
                      href={mod.flipbookUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg bg-accent-50 dark:bg-accent-950/60 border border-accent-200/80 dark:border-accent-800 px-2.5 py-1.5 text-[11px] font-semibold text-accent-700 dark:text-accent-300 hover:bg-accent-100"
                    >
                      <BookOpenCheck className="h-3.5 w-3.5" />
                      Flipbook
                    </a>
                    <a
                      href={mod.pdfUrl}
                      download={mod.pdfFile}
                      className="inline-flex items-center gap-1 rounded-lg border border-slate-200 dark:border-slate-700 px-2.5 py-1.5 text-[11px] font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800"
                    >
                      <Download className="h-3.5 w-3.5" />
                      PDF
                    </a>
                    <button
                      onClick={() => setOpenId(isOpen ? null : mod.id)}
                      className="inline-flex items-center gap-1 rounded-lg border border-slate-200 dark:border-slate-700 px-2 py-1.5 text-[11px] font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800"
                    >
                      {isOpen ? 'Hide' : 'Details'}
                      {isOpen ? <ChevronUp className="h-3.5 w-3.5" /> : <ChevronDown className="h-3.5 w-3.5" />}
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {isOpen && (
              <div className="border-t border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/30 p-5 space-y-5">
                <div className="flex flex-wrap gap-1.5">
                  {mod.topics.map((t) => (
                    <span
                      key={t}
                      className="rounded-md bg-white dark:bg-surface-dark border border-slate-200/80 dark:border-slate-700 px-2.5 py-1 text-[11px] font-medium text-ink-secondary dark:text-ink-darkSecondary"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <button
                    onClick={() => setViewPdfId(showPdf ? null : mod.id)}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-accent-700 px-3 py-1.5 text-xs font-semibold text-white hover:bg-accent-800"
                  >
                    <FileText className="h-3.5 w-3.5" />
                    {showPdf ? 'Hide PDF Reader' : `Read ${mod.pdfFile}`}
                  </button>
                  {linked.map((exp) => (
                    <button
                      key={exp.id}
                      onClick={() => onOpenExp(exp.id)}
                      className="inline-flex items-center gap-1 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-surface-dark px-2.5 py-1.5 text-xs font-medium text-ink dark:text-ink-dark hover:border-accent-500"
                    >
                      <FlaskConical className="h-3 w-3 text-accent-700 dark:text-accent-300" />
                      {exp.code}
                    </button>
                  ))}
                </div>

                {showPdf && (
                  <PdfViewer
                    url={mod.pdfUrl}
                    fileName={mod.pdfFile}
                    title={mod.fullTitle}
                    flipbookUrl={mod.flipbookUrl}
                    initialHeight={460}
                  />
                )}
              </div>
            )}
          </article>
        );
      })}
    </div>
  );
}

/* ---------- EXPERIMENTS CATALOG (matching CC Progress Tracker + Animated Visuals) ---------- */
function ExperimentsTab({ onOpenExp }) {
  const [query, setQuery] = useState('');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return EXPERIMENTS;
    return EXPERIMENTS.filter(
      (e) =>
        e.title.toLowerCase().includes(q) ||
        e.summary.toLowerCase().includes(q) ||
        e.technologies.some((t) => t.toLowerCase().includes(q))
    );
  }, [query]);

  return (
    <div className="space-y-5">
      {/* Progress & Percentage Card matching Cloud Computing */}
      <section className="clean-card p-5 sm:p-6 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-accent-700 dark:text-emerald-300">
              <FlaskConical className="h-3.5 w-3.5" />
              Data Science Lab Progress
            </div>
            <h2 className="font-display text-lg sm:text-xl font-extrabold text-slate-900 dark:text-white">
              {EXPERIMENTS.length} of {EXPERIMENTS.length} Experiments Completed
            </h2>
            <p className="text-xs text-slate-600 dark:text-slate-300">
              Every experiment includes interactive runnable Python code, PDF lab manual, and 3D Flipbook.
            </p>
          </div>
          <div className="text-right shrink-0">
            <div className="font-display text-3xl sm:text-4xl font-extrabold text-accent-700 dark:text-emerald-300 leading-none">
              100%
            </div>
            <div className="text-[11px] font-semibold text-accent-700 dark:text-emerald-400 mt-1">
              Completed
            </div>
          </div>
        </div>

        <div className="h-3 w-full rounded-full bg-foundation-200/80 dark:bg-slate-800 border border-foundation-300/70 dark:border-slate-700 overflow-hidden">
          <div className="h-full w-full rounded-full bg-gradient-to-r from-accent-800 via-accent-500 to-foundation-500" />
        </div>

        <div className="grid grid-cols-5 sm:grid-cols-10 gap-2">
          {EXPERIMENTS.map((e) => (
            <button
              key={e.id}
              type="button"
              onClick={() => onOpenExp(e.id)}
              title={`${e.code}: ${e.title}`}
              className="flex flex-col items-center justify-center rounded-xl border border-accent-300 bg-accent-50 text-accent-800 hover:bg-accent-100 dark:bg-accent-950/60 dark:border-accent-700 dark:text-emerald-300 py-2 px-1 transition-colors"
            >
              <span className="font-mono text-[11px] font-bold">{String(e.id).padStart(2, '0')}</span>
              <span className="text-[9px] font-semibold mt-0.5">Done</span>
            </button>
          ))}
        </div>
      </section>

      <div className="relative max-w-sm">
        <Search className="h-4 w-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search experiments..."
          className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-surface-dark pl-9 pr-3 py-2 text-xs focus:border-accent-500 focus:outline-none"
        />
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        {filtered.map((exp) => (
          <article key={exp.id} className="clean-card clean-card-hover overflow-hidden flex flex-col justify-between">
            <div>
              <button
                type="button"
                onClick={() => onOpenExp(exp.id)}
                className="w-full h-28 block overflow-hidden group text-left"
                aria-label={`Open ${exp.title}`}
              >
                <ExperimentVisual
                  subject="ds"
                  num={exp.id}
                  className="h-full w-full transition-transform duration-300 group-hover:scale-[1.03]"
                />
              </button>
              <div className="p-5 space-y-2.5">
                <div className="flex items-center justify-between text-[11px] font-mono">
                  <span className="font-bold text-accent-800 dark:text-emerald-300 bg-accent-50 dark:bg-accent-950/60 border border-accent-200/80 dark:border-accent-800 px-2 py-0.5 rounded">
                    {exp.code}
                  </span>
                  <span className="text-ink-muted">{exp.subExperiments.length} programs</span>
                </div>
                <h3 className="font-display text-base font-bold text-ink dark:text-ink-dark">
                  {exp.title}
                </h3>
                <p className="text-xs leading-relaxed text-ink-secondary dark:text-ink-darkSecondary line-clamp-2">
                  {exp.summary}
                </p>
                <div className="flex flex-wrap gap-1.5 pt-0.5">
                  {exp.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded bg-slate-100 dark:bg-slate-800 px-2 py-0.5 font-mono text-[10px] text-ink-secondary dark:text-ink-darkSecondary"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2 px-5 py-3.5 border-t border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/30">
              <button
                onClick={() => onOpenExp(exp.id)}
                className="btn-aurora inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold text-white"
              >
                <Terminal className="h-3.5 w-3.5" />
                Open Lab
              </button>
              <a
                href={exp.flipbookUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 px-2.5 py-1.5 text-xs font-medium text-ink-secondary dark:text-ink-darkSecondary hover:border-accent-400"
              >
                <BookOpenCheck className="h-3.5 w-3.5" />
                Flipbook
              </a>
              <a
                href={exp.pdfUrl}
                download={exp.pdfFile}
                className="inline-flex items-center gap-1 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 px-2.5 py-1.5 text-xs font-medium text-ink-secondary dark:text-ink-darkSecondary hover:border-accent-400"
              >
                <Download className="h-3.5 w-3.5" />
                PDF
              </a>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}

/* ---------- INTERACTIVE PYTHON LAB ---------- */
function ExperimentLab({ exp, onBack }) {
  const [activePart, setActivePart] = useState(exp.subExperiments[0]);

  return (
    <div className="space-y-5 animate-view">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="space-y-1">
          <button
            onClick={onBack}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600 dark:text-slate-400 hover:text-accent-700 dark:hover:text-accent-400"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to Data Science Experiments
          </button>
          <h1 className="font-display text-xl sm:text-2xl font-bold text-ink dark:text-white">
            <span className="font-mono text-accent-700 dark:text-accent-400 mr-2">{exp.code}</span>
            {exp.title}
          </h1>
        </div>

        <div className="flex items-center gap-2">
          <a
            href={exp.flipbookUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 px-3 py-1.5 text-xs font-medium text-slate-700 dark:text-slate-200 hover:border-accent-400"
          >
            <BookOpenCheck className="h-3.5 w-3.5 text-accent-700 dark:text-accent-400" />
            Flipbook
          </a>
          <a
            href={exp.pdfUrl}
            download={exp.pdfFile}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 px-3 py-1.5 text-xs font-medium text-slate-700 dark:text-slate-200 hover:border-accent-400"
          >
            <Download className="h-3.5 w-3.5" />
            {exp.pdfFile}
          </a>
        </div>
      </div>

      {/* Sub-lab selector pills */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
        {exp.subExperiments.map((sub) => (
          <button
            key={sub.id}
            onClick={() => setActivePart(sub)}
            className={`rounded-lg px-3 py-1.5 font-mono text-xs font-medium whitespace-nowrap transition-all border ${
              sub.id === activePart.id
                ? 'btn-aurora border-transparent text-white'
                : 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:border-accent-400'
            }`}
          >
            {sub.code}
          </button>
        ))}
      </div>

      <AdvancedPythonCompiler
        title={activePart.fullName}
        subtitle="Python 3.12 • All DS Packages Auto-Installed • Matplotlib Plots • Datasets Mounted"
        initialCode={activePart.codeContent}
        downloadName={`${activePart.code.replace(/[^a-zA-Z0-9_-]/g, '_')}.py`}
        pdfMeta={{
          url: exp.pdfUrl,
          fileName: exp.pdfFile,
          title: exp.fullTitle,
          flipbookUrl: exp.flipbookUrl,
        }}
      />
    </div>
  );
}

/* ---------- TOOLS & DATASETS ---------- */
function ToolsAndDatasetsTab() {
  const [selectedDs, setSelectedDs] = useState(DATASETS[0].name);
  const activeDs = DATASETS.find((d) => d.name === selectedDs) || DATASETS[0];
  const parsed = useMemo(() => (activeDs.type === 'CSV' ? parseCsvPreview(activeDs.content) : null), [activeDs]);

  const downloadDs = (ds) => {
    const blob = new Blob([ds.content], { type: ds.type === 'HTML' ? 'text/html' : 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = ds.name;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-8">
      <section className="space-y-3">
        <h2 className="font-display text-base font-bold text-ink dark:text-ink-dark">
          Python Libraries &amp; Ecosystem
        </h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-3">
          {TOOLS.map((t) => (
            <a
              key={t.id}
              href={t.github}
              target="_blank"
              rel="noopener noreferrer"
              className="clean-card clean-card-hover p-4 flex flex-col justify-between gap-2 group"
            >
              <div>
                <div className="font-display text-sm font-bold text-ink dark:text-ink-dark group-hover:text-accent-700 dark:group-hover:text-accent-300">
                  {t.name}
                </div>
                <div className="text-[10px] font-mono text-ink-muted mt-0.5">{t.category}</div>
              </div>
              <div className="text-[11px] text-accent-700 dark:text-accent-300 inline-flex items-center gap-1">
                GitHub <ExternalLink className="h-3 w-3" />
              </div>
            </a>
          ))}
        </div>
      </section>

      <section className="space-y-3">
        <h2 className="font-display text-base font-bold text-ink dark:text-ink-dark">
          Sample Datasets
        </h2>
        <div className="grid md:grid-cols-12 gap-4 items-start">
          <div className="md:col-span-4 space-y-2">
            {DATASETS.map((ds) => (
              <button
                key={ds.name}
                onClick={() => setSelectedDs(ds.name)}
                className={`w-full rounded-xl border p-3 text-left transition-colors ${
                  ds.name === activeDs.name
                    ? 'bg-accent-50 border-accent-300 dark:bg-accent-900/30 dark:border-accent-700'
                    : 'bg-white dark:bg-surface-dark border-slate-200 dark:border-slate-800 hover:border-slate-300'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-semibold text-ink dark:text-ink-dark">{ds.name}</span>
                  <span className="font-mono text-[10px] text-ink-muted">{ds.type}</span>
                </div>
              </button>
            ))}
          </div>

          <div className="md:col-span-8 clean-card overflow-hidden">
            <div className="flex items-center justify-between px-4 py-3 border-b border-slate-200 dark:border-slate-800">
              <span className="font-mono text-xs font-bold text-ink dark:text-ink-dark">{activeDs.name}</span>
              <button
                onClick={() => downloadDs(activeDs)}
                className="inline-flex items-center gap-1 rounded-lg bg-accent-700 px-3 py-1.5 text-[11px] font-semibold text-white hover:bg-accent-800"
              >
                <Download className="h-3 w-3" /> Download
              </button>
            </div>
            {parsed ? (
              <div className="overflow-x-auto max-h-[360px]">
                <table className="console-table">
                  <thead className="bg-slate-50 dark:bg-slate-800/70 sticky top-0">
                    <tr>{parsed.headers.map((h) => <th key={h}>{h}</th>)}</tr>
                  </thead>
                  <tbody>
                    {parsed.rows.map((r, i) => (
                      <tr key={i}>{r.map((c, j) => <td key={j} className="text-ink-secondary dark:text-ink-darkSecondary">{c}</td>)}</tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <pre className="p-4 bg-[#0D1117] text-slate-100 font-mono text-xs overflow-auto max-h-[360px]">
                {activeDs.content}
              </pre>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}

/* ---------- SQL STUDIO ---------- */
function SqlStudioTab() {
  const [sql, setSql] = useState(SQL_PRESETS[0].sql);
  const [running, setRunning] = useState(false);
  const [status, setStatus] = useState('');
  const [result, setResult] = useState(null);

  const execute = async (override) => {
    const q = override ?? sql;
    if (override) setSql(override);
    setRunning(true);
    try {
      const res = await runSqlQuery(q, setStatus);
      setResult(res);
      setStatus(`${res.durationMs}ms`);
    } catch (err) {
      setResult({ columns: [], rows: [], tables: [], error: err?.message || String(err) });
      setStatus('Error');
    } finally {
      setRunning(false);
    }
  };

  return (
    <div className="grid xl:grid-cols-12 gap-5 items-start">
      <div className="xl:col-span-8 space-y-4">
        <div className="clean-card overflow-hidden">
          <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-3 border-b border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-900/50">
            <span className="text-xs font-semibold">SQLite3 Query Console</span>
            <button
              onClick={() => execute()}
              disabled={running}
              className="inline-flex items-center gap-1.5 rounded-lg bg-accent-700 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-accent-800 disabled:opacity-60"
            >
              {running ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Play className="h-3.5 w-3.5 fill-current" />}
              Run Query
            </button>
          </div>
          <div className="flex flex-wrap gap-1.5 px-4 py-2 border-b border-slate-100 dark:border-slate-800">
            {SQL_PRESETS.map((p) => (
              <button
                key={p.label}
                onClick={() => execute(p.sql)}
                className="rounded-md bg-slate-100 dark:bg-slate-800 px-2.5 py-1 text-[11px] font-medium hover:bg-accent-50 hover:text-accent-800 dark:hover:bg-accent-900/40"
              >
                {p.label}
              </button>
            ))}
          </div>
          <textarea
            value={sql}
            onChange={(e) => setSql(e.target.value)}
            rows={4}
            spellCheck={false}
            className="code-editor-area w-full bg-[#0D1117] text-emerald-200 p-4 text-xs focus:outline-none resize-y"
          />
          <div className="px-4 py-2 border-t border-slate-200 dark:border-slate-800 text-[11px] font-mono text-ink-muted flex justify-between">
            <span>SQLite3 (Pyodide)</span>
            <span>{status || 'Ready'}</span>
          </div>
        </div>

        <div className="clean-card overflow-x-auto max-h-[360px]">
          {!result && <div className="py-12 text-center text-xs text-ink-muted">Run a query to view results.</div>}
          {result?.error && <div className="p-4 text-xs font-mono text-rose-600">{result.error}</div>}
          {result && !result.error && result.columns.length > 0 && (
            <table className="console-table">
              <thead className="bg-slate-50 dark:bg-slate-800/70 sticky top-0">
                <tr>{result.columns.map((c) => <th key={c}>{c}</th>)}</tr>
              </thead>
              <tbody>
                {result.rows.map((r, i) => (
                  <tr key={i}>{r.map((c, j) => <td key={j} className="text-ink-secondary dark:text-ink-darkSecondary">{c}</td>)}</tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>

      <div className="xl:col-span-4 clean-card p-5 space-y-3">
        <div className="flex items-center gap-2 text-sm font-bold">
          <Table2 className="h-4 w-4 text-accent-700 dark:text-accent-300" />
          Available Tables
        </div>
        <ul className="space-y-1.5 font-mono text-xs text-accent-700 dark:text-accent-300">
          <li>• students</li>
          <li>• iris</li>
          <li>• mall_customers</li>
          <li>• product_reviews</li>
          <li>• sample_data</li>
        </ul>
      </div>
    </div>
  );
}
