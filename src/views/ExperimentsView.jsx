import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Search,
  LayoutGrid,
  List,
  Play,
  RotateCcw,
  Copy,
  Check,
  Download,
  BookOpenCheck,
  ExternalLink,
  CheckCircle2,
  Circle,
  ArrowLeft,
  ArrowRight,
  Clock,
  Upload,
  Terminal,
  Image as ImageIcon,
  FileText,
  Info,
  AlertTriangle,
  Loader2,
  Package,
} from 'lucide-react';
import { EXPERIMENTS, DATASETS, TOTAL_SUB_EXPERIMENTS } from '../data/libraryData';
import { runPythonCode } from '../utils/pyodideEngine';
import PdfViewer from '../components/PdfViewer';

const DIFFICULTIES = ['All', 'Beginner', 'Intermediate', 'Advanced'];
const CATEGORIES = ['All', ...Array.from(new Set(EXPERIMENTS.map((e) => e.category)))];

function difficultyBadge(diff) {
  if (diff === 'Beginner') {
    return 'bg-emerald-50 text-emerald-700 border-emerald-200/80 dark:bg-emerald-950/50 dark:text-emerald-300 dark:border-emerald-800/60';
  }
  if (diff === 'Intermediate') {
    return 'bg-amberwarm-50 text-amberwarm-700 border-amber-200/80 dark:bg-amber-950/40 dark:text-amber-300 dark:border-amber-800/60';
  }
  return 'bg-rose-50 text-rose-700 border-rose-200/80 dark:bg-rose-950/50 dark:text-rose-300 dark:border-rose-800/60';
}

export default function ExperimentsView({
  selectedExpId,
  initialPartId,
  completedParts,
  onToggleComplete,
  codeDrafts,
  onSaveDraft,
  settings,
  onNavigate,
}) {
  if (selectedExpId) {
    const exp = EXPERIMENTS.find((e) => e.id === Number(selectedExpId));
    if (exp) {
      return (
        <ExperimentWorkbench
          exp={exp}
          initialPartId={initialPartId}
          completedParts={completedParts}
          onToggleComplete={onToggleComplete}
          codeDrafts={codeDrafts}
          onSaveDraft={onSaveDraft}
          settings={settings}
          onBack={() => onNavigate('experiments')}
          onNavigate={onNavigate}
        />
      );
    }
  }

  return (
    <ExperimentCatalog
      completedParts={completedParts}
      onOpenExp={(id) => onNavigate(`experiment/${id}`)}
    />
  );
}

function ExperimentCatalog({ completedParts, onOpenExp }) {
  const [query, setQuery] = useState('');
  const [difficulty, setDifficulty] = useState('All');
  const [category, setCategory] = useState('All');
  const [viewMode, setViewMode] = useState('grid');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return EXPERIMENTS.filter((e) => {
      if (difficulty !== 'All' && e.difficulty !== difficulty) return false;
      if (category !== 'All' && e.category !== category) return false;
      if (!q) return true;
      return (
        e.title.toLowerCase().includes(q) ||
        e.summary.toLowerCase().includes(q) ||
        e.technologies.some((t) => t.toLowerCase().includes(q)) ||
        e.subExperiments.some((s) => s.fullName.toLowerCase().includes(q))
      );
    });
  }, [query, difficulty, category]);

  return (
    <div className="space-y-6 animate-view">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-accent-700 dark:text-accent-200 font-semibold">
            Interactive Practicals • Pyodide Python 3.12
          </p>
          <h1 className="mt-1 font-display text-2xl sm:text-3xl font-bold text-ink dark:text-ink-dark">
            Data Science Lab Experiments
          </h1>
          <p className="mt-1.5 text-sm text-ink-secondary dark:text-ink-darkSecondary max-w-2xl">
            Ten complete laboratory experiments covering {TOTAL_SUB_EXPERIMENTS} runnable Python sub-experiments, official PDF lab records, and interactive 3D flipbooks.
          </p>
        </div>

        <div className="inline-flex items-center gap-2 rounded-xl border border-gray-200 dark:border-gray-800 bg-white dark:bg-surface-dark px-4 py-2.5 text-xs">
          <CheckCircle2 className="h-4 w-4 text-emerald-600" />
          <span className="font-medium text-ink-secondary dark:text-ink-darkSecondary">
            Completed:
          </span>
          <span className="font-mono font-bold text-ink dark:text-ink-dark">
            {completedParts.length}/{TOTAL_SUB_EXPERIMENTS}
          </span>
        </div>
      </div>

      {/* Filters */}
      <div className="editorial-card p-4 flex flex-col lg:flex-row lg:items-center justify-between gap-3">
        <div className="relative flex-1 max-w-md">
          <Search className="h-4 w-4 text-ink-muted absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search experiments, libraries, or sub-lab topics..."
            className="w-full rounded-lg border border-gray-200 dark:border-gray-700 bg-surface-muted/50 dark:bg-surface-darkMuted/50 pl-9 pr-3 py-2 text-xs text-ink dark:text-ink-dark placeholder:text-ink-muted focus:border-accent-500 focus:outline-none"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-surface-dark px-3 py-2 text-xs text-ink dark:text-ink-dark focus:border-accent-500 focus:outline-none"
          >
            {CATEGORIES.map((c) => (
              <option key={c} value={c}>
                {c === 'All' ? 'All Categories' : c}
              </option>
            ))}
          </select>

          <select
            value={difficulty}
            onChange={(e) => setDifficulty(e.target.value)}
            className="rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-surface-dark px-3 py-2 text-xs text-ink dark:text-ink-dark focus:border-accent-500 focus:outline-none"
          >
            {DIFFICULTIES.map((d) => (
              <option key={d} value={d}>
                {d === 'All' ? 'All Levels' : d}
              </option>
            ))}
          </select>

          <div className="inline-flex rounded-lg border border-gray-200 dark:border-gray-700 p-0.5 bg-surface-muted/50 dark:bg-surface-darkMuted/50">
            <button
              onClick={() => setViewMode('grid')}
              aria-label="Grid view"
              className={`rounded-md p-1.5 ${
                viewMode === 'grid'
                  ? 'bg-white dark:bg-surface-dark text-ink dark:text-ink-dark shadow-sm'
                  : 'text-ink-muted'
              }`}
            >
              <LayoutGrid className="h-3.5 w-3.5" />
            </button>
            <button
              onClick={() => setViewMode('list')}
              aria-label="List view"
              className={`rounded-md p-1.5 ${
                viewMode === 'list'
                  ? 'bg-white dark:bg-surface-dark text-ink dark:text-ink-dark shadow-sm'
                  : 'text-ink-muted'
              }`}
            >
              <List className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* Cards / Rows */}
      {filtered.length === 0 ? (
        <div className="editorial-card py-16 text-center text-sm text-ink-muted">
          No experiments match your current filter.
        </div>
      ) : viewMode === 'grid' ? (
        <div className="grid md:grid-cols-2 gap-4">
          {filtered.map((exp) => {
            const done = exp.subExperiments.filter((s) => completedParts.includes(s.id)).length;
            const total = exp.subExperiments.length;
            const pct = Math.round((done / total) * 100);
            return (
              <article
                key={exp.id}
                className="editorial-card editorial-card-hover p-5 sm:p-6 flex flex-col justify-between gap-5"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-xs font-bold text-accent-700 dark:text-accent-200 bg-accent-50 dark:bg-accent-900/40 px-2 py-0.5 rounded">
                        {exp.code}
                      </span>
                      <span className={`rounded-full border px-2.5 py-0.5 text-[10px] font-semibold ${difficultyBadge(exp.difficulty)}`}>
                        {exp.difficulty}
                      </span>
                    </div>
                    <span className="inline-flex items-center gap-1 text-[11px] text-ink-muted dark:text-ink-darkSecondary">
                      <Clock className="h-3 w-3" /> {exp.duration}
                    </span>
                  </div>

                  <h2 className="font-display text-lg font-bold text-ink dark:text-ink-dark">
                    {exp.title}
                  </h2>
                  <p className="mt-1.5 text-[13px] leading-relaxed text-ink-secondary dark:text-ink-darkSecondary">
                    {exp.summary}
                  </p>

                  <div className="mt-3.5 flex flex-wrap gap-1.5">
                    {exp.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md bg-surface-muted dark:bg-surface-darkMuted px-2 py-0.5 font-mono text-[10px] text-ink-secondary dark:text-ink-darkSecondary"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="space-y-3 pt-3 border-t border-gray-100 dark:border-gray-800">
                  <div className="flex items-center justify-between text-[11px]">
                    <span className="text-ink-muted dark:text-ink-darkSecondary">
                      {exp.category} • {total} Sub-Experiments
                    </span>
                    <span className="font-mono font-medium text-ink dark:text-ink-dark">
                      {done}/{total} done
                    </span>
                  </div>
                  <div className="h-1.5 w-full rounded-full bg-gray-100 dark:bg-gray-800 overflow-hidden">
                    <div
                      className="h-full rounded-full bg-emerald-600 transition-all duration-300"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                  <div className="flex flex-wrap items-center gap-2 pt-1">
                    <button
                      onClick={() => onOpenExp(exp.id)}
                      className="inline-flex items-center gap-1.5 rounded-lg bg-accent-700 px-3.5 py-2 text-xs font-semibold text-white hover:bg-accent-800 transition-colors"
                    >
                      <Terminal className="h-3.5 w-3.5" />
                      Open Workbench
                    </button>
                    <a
                      href={exp.flipbookUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg border border-gray-200 dark:border-gray-700 px-3 py-2 text-xs font-medium text-ink-secondary dark:text-ink-darkSecondary hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
                    >
                      <BookOpenCheck className="h-3.5 w-3.5" />
                      Flipbook
                    </a>
                    <a
                      href={exp.pdfUrl}
                      download={exp.pdfFile}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-gray-200 dark:border-gray-700 px-3 py-2 text-xs font-medium text-ink-secondary dark:text-ink-darkSecondary hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
                    >
                      <Download className="h-3.5 w-3.5" />
                      PDF
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      ) : (
        <div className="editorial-card overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-gray-200 dark:border-gray-800 text-[11px] font-semibold uppercase tracking-wider text-ink-muted dark:text-ink-darkSecondary bg-surface-muted/40 dark:bg-surface-darkMuted/40">
                <th className="py-3 px-4">Lab</th>
                <th className="py-3 px-4">Category</th>
                <th className="py-3 px-4">Level</th>
                <th className="py-3 px-4">Progress</th>
                <th className="py-3 px-4 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 dark:divide-gray-800/80 text-sm">
              {filtered.map((exp) => {
                const done = exp.subExperiments.filter((s) => completedParts.includes(s.id)).length;
                return (
                  <tr key={exp.id} className="hover:bg-surface-muted/30 dark:hover:bg-surface-darkMuted/30">
                    <td className="py-3.5 px-4">
                      <div className="flex items-center gap-3">
                        <span className="font-mono text-xs font-bold text-accent-700 dark:text-accent-200">
                          {exp.code}
                        </span>
                        <span className="font-medium text-ink dark:text-ink-dark">{exp.title}</span>
                      </div>
                    </td>
                    <td className="py-3.5 px-4 text-xs text-ink-secondary dark:text-ink-darkSecondary">
                      {exp.category}
                    </td>
                    <td className="py-3.5 px-4">
                      <span className={`rounded-full border px-2 py-0.5 text-[10px] font-semibold ${difficultyBadge(exp.difficulty)}`}>
                        {exp.difficulty}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 font-mono text-xs text-ink-secondary dark:text-ink-darkSecondary">
                      {done}/{exp.subExperiments.length}
                    </td>
                    <td className="py-3.5 px-4 text-right">
                      <button
                        onClick={() => onOpenExp(exp.id)}
                        className="inline-flex items-center gap-1 rounded-lg bg-accent-700 px-3 py-1.5 text-xs font-semibold text-white hover:bg-accent-800"
                      >
                        Open
                        <ArrowRight className="h-3 w-3" />
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

function ExperimentWorkbench({
  exp,
  initialPartId,
  completedParts,
  onToggleComplete,
  codeDrafts,
  onSaveDraft,
  settings,
  onBack,
  onNavigate,
}) {
  const defaultPart =
    exp.subExperiments.find((s) => s.id === initialPartId) || exp.subExperiments[0];
  const [activePartId, setActivePartId] = useState(defaultPart.id);
  const [code, setCode] = useState(
    codeDrafts[defaultPart.id] ?? defaultPart.codeContent
  );
  const [rightTab, setRightTab] = useState('console');
  const [status, setStatus] = useState('');
  const [running, setRunning] = useState(false);
  const [output, setOutput] = useState(null);
  const [copied, setCopied] = useState(false);
  const [extraPkg, setExtraPkg] = useState('');
  const [uploadedFiles, setUploadedFiles] = useState({});
  const fileInputRef = useRef(null);

  const partIndex = exp.subExperiments.findIndex((s) => s.id === activePartId);
  const activePart = exp.subExperiments[partIndex] || exp.subExperiments[0];
  const isCompleted = completedParts.includes(activePart.id);
  const doneInExp = exp.subExperiments.filter((s) => completedParts.includes(s.id)).length;

  useEffect(() => {
    const next = exp.subExperiments.find((s) => s.id === initialPartId) || exp.subExperiments[0];
    setActivePartId(next.id);
    setCode(codeDrafts[next.id] ?? next.codeContent);
    setOutput(null);
    setStatus('');
  }, [exp.id, initialPartId]);

  const selectPart = (part) => {
    setActivePartId(part.id);
    setCode(codeDrafts[part.id] ?? part.codeContent);
    setOutput(null);
    setStatus('');
  };

  const handleCodeChange = (val) => {
    setCode(val);
    onSaveDraft(activePart.id, val);
  };

  const handleReset = () => {
    setCode(activePart.codeContent);
    onSaveDraft(activePart.id, activePart.codeContent);
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      // ignore
    }
  };

  const handleDownloadPy = () => {
    const blob = new Blob([code], { type: 'text/x-python' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${activePart.code.replace(/[^a-zA-Z0-9_-]/g, '_')}.py`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleFileUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      setUploadedFiles((prev) => ({ ...prev, [file.name]: String(reader.result || '') }));
      setStatus(`Mounted custom file: ${file.name}`);
    };
    reader.readAsText(file);
  };

  const handleRun = async () => {
    setRunning(true);
    setRightTab('console');
    try {
      const extraPackages = extraPkg
        .split(/[\s,]+/)
        .map((p) => p.trim())
        .filter(Boolean);
      const res = await runPythonCode(code, {
        extraFiles: uploadedFiles,
        extraPackages,
        onStatus: setStatus,
      });
      setOutput(res);
      if (res.plots.length > 0 && !res.stdout.trim() && !res.error) {
        setRightTab('plots');
      }
      setStatus(`Finished in ${res.durationMs}ms`);
    } catch (err) {
      setOutput({
        stdout: '',
        stderr: '',
        error: err?.message || String(err),
        plots: [],
        durationMs: 0,
      });
      setStatus('Runtime error');
    } finally {
      setRunning(false);
    }
  };

  const lineCount = code.split('\n').length;
  const nextPart = exp.subExperiments[partIndex + 1];
  const prevExp = EXPERIMENTS.find((e) => e.id === exp.id - 1);
  const nextExp = EXPERIMENTS.find((e) => e.id === exp.id + 1);

  return (
    <div className="space-y-5 animate-view">
      {/* Breadcrumb & Experiment Header */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="space-y-1.5">
          <button
            onClick={onBack}
            className="inline-flex items-center gap-1.5 text-xs font-medium text-ink-muted hover:text-accent-700 dark:hover:text-accent-200 transition-colors"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            All Lab Experiments
          </button>
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="font-mono text-xs font-bold text-accent-700 dark:text-accent-200 bg-accent-50 dark:bg-accent-900/40 px-2 py-0.5 rounded">
              {exp.code}
            </span>
            <h1 className="font-display text-xl sm:text-2xl font-bold text-ink dark:text-ink-dark">
              {exp.title}
            </h1>
            <span className={`rounded-full border px-2.5 py-0.5 text-[10px] font-semibold ${difficultyBadge(exp.difficulty)}`}>
              {exp.difficulty}
            </span>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <a
            href={exp.flipbookUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-surface-dark px-3 py-2 text-xs font-medium text-ink dark:text-ink-dark hover:bg-gray-50 dark:hover:bg-gray-800"
          >
            <BookOpenCheck className="h-3.5 w-3.5 text-accent-700 dark:text-accent-200" />
            3D Flipbook
          </a>
          <a
            href={exp.pdfUrl}
            download={exp.pdfFile}
            className="inline-flex items-center gap-1.5 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-surface-dark px-3 py-2 text-xs font-medium text-ink dark:text-ink-dark hover:bg-gray-50 dark:hover:bg-gray-800"
          >
            <Download className="h-3.5 w-3.5" />
            {exp.pdfFile}
          </a>
          <a
            href={exp.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-surface-dark px-3 py-2 text-xs font-medium text-ink-secondary dark:text-ink-darkSecondary hover:bg-gray-50 dark:hover:bg-gray-800"
          >
            Repo <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>

      {/* Sub-Experiment Switcher Strip */}
      <div className="editorial-card p-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0">
          {exp.subExperiments.map((sub) => {
            const active = sub.id === activePart.id;
            const done = completedParts.includes(sub.id);
            return (
              <button
                key={sub.id}
                onClick={() => selectPart(sub)}
                className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-medium whitespace-nowrap transition-colors border ${
                  active
                    ? 'bg-accent-700 border-accent-700 text-white'
                    : done
                    ? 'bg-emerald-50 border-emerald-200/80 text-emerald-800 dark:bg-emerald-950/40 dark:border-emerald-800/60 dark:text-emerald-300'
                    : 'bg-surface-muted/70 border-transparent text-ink-secondary dark:bg-surface-darkMuted dark:text-ink-darkSecondary hover:border-gray-300 dark:hover:border-gray-700'
                }`}
              >
                {done ? (
                  <CheckCircle2 className="h-3.5 w-3.5 shrink-0" />
                ) : (
                  <Circle className="h-3 w-3 opacity-50 shrink-0" />
                )}
                <span className="font-mono">{sub.code}</span>
              </button>
            );
          })}
        </div>

        <div className="flex items-center gap-2 shrink-0 text-xs font-mono text-ink-muted dark:text-ink-darkSecondary">
          <span>
            {doneInExp}/{exp.subExperiments.length} Done
          </span>
        </div>
      </div>

      {/* Main Split-Pane Workbench */}
      <div className="grid xl:grid-cols-12 gap-5 items-start">
        {/* Left: Python Code Editor */}
        <div className="xl:col-span-7 editorial-card overflow-hidden">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-gray-200 dark:border-gray-800 px-4 py-3 bg-surface-muted/40 dark:bg-surface-darkMuted/40">
            <div className="min-w-0">
              <div className="text-xs font-bold text-ink dark:text-ink-dark truncate">
                {activePart.fullName}
              </div>
              <div className="text-[10px] font-mono text-ink-muted dark:text-ink-darkSecondary mt-0.5">
                Python 3.12 (Pyodide) • {lineCount} lines
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              <button
                onClick={handleCopy}
                title="Copy code"
                className="inline-flex items-center gap-1 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-surface-dark px-2.5 py-1.5 text-[11px] font-medium text-ink-secondary dark:text-ink-darkSecondary hover:bg-gray-50 dark:hover:bg-gray-800"
              >
                {copied ? <Check className="h-3.5 w-3.5 text-emerald-600" /> : <Copy className="h-3.5 w-3.5" />}
                {copied ? 'Copied' : 'Copy'}
              </button>
              <button
                onClick={handleReset}
                title="Reset to starter code"
                className="inline-flex items-center gap-1 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-surface-dark px-2.5 py-1.5 text-[11px] font-medium text-ink-secondary dark:text-ink-darkSecondary hover:bg-gray-50 dark:hover:bg-gray-800"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Reset
              </button>
              <button
                onClick={handleDownloadPy}
                title="Download .py file"
                className="inline-flex items-center gap-1 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-surface-dark px-2.5 py-1.5 text-[11px] font-medium text-ink-secondary dark:text-ink-darkSecondary hover:bg-gray-50 dark:hover:bg-gray-800"
              >
                <Download className="h-3.5 w-3.5" />
                .py
              </button>
              <button
                onClick={handleRun}
                disabled={running}
                className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-emerald-700 disabled:opacity-60 transition-colors shadow-sm"
              >
                {running ? (
                  <Loader2 className="h-3.5 w-3.5 animate-spin" />
                ) : (
                  <Play className="h-3.5 w-3.5 fill-current" />
                )}
                {running ? 'Running...' : 'Run Code'}
              </button>
            </div>
          </div>

          {/* Code Textarea with optional Line Numbers */}
          <div className="relative flex bg-[#0F1219] text-gray-100 min-h-[380px] max-h-[540px] overflow-auto">
            {settings.lineNumbers && (
              <div
                aria-hidden="true"
                className="select-none shrink-0 border-r border-gray-800 bg-[#0B0D13] px-3 py-4 text-right font-mono text-gray-500 leading-[1.6]"
                style={{ fontSize: settings.fontSize }}
              >
                {Array.from({ length: lineCount }, (_, i) => (
                  <div key={i}>{i + 1}</div>
                ))}
              </div>
            )}
            <textarea
              value={code}
              onChange={(e) => handleCodeChange(e.target.value)}
              spellCheck={false}
              className={`code-editor-area flex-1 resize-none bg-transparent p-4 text-gray-100 leading-[1.6] focus:outline-none ${
                settings.wordWrap ? 'whitespace-pre-wrap' : 'whitespace-pre overflow-x-auto'
              }`}
              style={{
                fontSize: settings.fontSize,
                tabSize: settings.tabSize,
                minHeight: Math.max(380, lineCount * settings.fontSize * 1.6 + 32),
              }}
            />
          </div>

          {/* Runtime Toolkit Footer */}
          <div className="flex flex-wrap items-center justify-between gap-2 border-t border-gray-200 dark:border-gray-800 px-4 py-2.5 bg-surface-muted/40 dark:bg-surface-darkMuted/40">
            <div className="flex flex-wrap items-center gap-2">
              <button
                onClick={() => fileInputRef.current?.click()}
                className="inline-flex items-center gap-1.5 rounded-md border border-gray-200 dark:border-gray-700 bg-white dark:bg-surface-dark px-2.5 py-1 text-[11px] font-medium text-ink-secondary dark:text-ink-darkSecondary hover:bg-gray-50 dark:hover:bg-gray-800"
              >
                <Upload className="h-3 w-3" />
                Upload CSV
              </button>
              <input
                ref={fileInputRef}
                type="file"
                accept=".csv,.json,.txt,.html"
                onChange={handleFileUpload}
                className="hidden"
              />

              <div className="inline-flex items-center gap-1.5 rounded-md border border-gray-200 dark:border-gray-700 bg-white dark:bg-surface-dark px-2 py-1">
                <Package className="h-3 w-3 text-ink-muted" />
                <input
                  value={extraPkg}
                  onChange={(e) => setExtraPkg(e.target.value)}
                  placeholder="Extra pip pkg (optional)"
                  className="w-36 bg-transparent text-[11px] text-ink dark:text-ink-dark placeholder:text-ink-muted focus:outline-none"
                />
              </div>
            </div>

            <div className="text-[11px] font-mono text-ink-muted dark:text-ink-darkSecondary">
              {status || 'Ready to run'}
            </div>
          </div>
        </div>

        {/* Right: Console / Plots / Guide / Lab PDF */}
        <div className="xl:col-span-5 editorial-card overflow-hidden">
          <div className="flex items-center border-b border-gray-200 dark:border-gray-800 px-2 bg-surface-muted/40 dark:bg-surface-darkMuted/40 overflow-x-auto">
            {[
              { id: 'console', label: 'Console', icon: Terminal },
              {
                id: 'plots',
                label: `Plots${output?.plots?.length ? ` (${output.plots.length})` : ''}`,
                icon: ImageIcon,
              },
              { id: 'guide', label: 'Guide', icon: Info },
              { id: 'pdf', label: 'Lab PDF', icon: FileText },
            ].map((t) => {
              const Icon = t.icon;
              return (
                <button
                  key={t.id}
                  onClick={() => setRightTab(t.id)}
                  className={`inline-flex items-center gap-1.5 px-3 py-3 text-xs font-semibold border-b-2 whitespace-nowrap transition-colors ${
                    rightTab === t.id
                      ? 'border-accent-700 text-accent-800 dark:border-accent-300 dark:text-accent-200'
                      : 'border-transparent text-ink-muted hover:text-ink dark:text-ink-darkSecondary dark:hover:text-ink-dark'
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" />
                  {t.label}
                </button>
              );
            })}
          </div>

          <div className="p-4 min-h-[380px] max-h-[540px] overflow-y-auto">
            {rightTab === 'console' && (
              <div className="space-y-3">
                {!output && !running && (
                  <div className="flex flex-col items-center justify-center py-16 text-center">
                    <div className="h-11 w-11 rounded-xl bg-surface-muted dark:bg-surface-darkMuted flex items-center justify-center text-ink-muted mb-3">
                      <Terminal className="h-5 w-5" />
                    </div>
                    <p className="text-sm font-medium text-ink dark:text-ink-dark">
                      Output Console Ready
                    </p>
                    <p className="text-xs text-ink-muted dark:text-ink-darkSecondary mt-1 max-w-xs">
                      Click <strong className="text-emerald-600">Run Code</strong> to execute this Python script inside the browser via Pyodide WebAssembly.
                    </p>
                  </div>
                )}

                {running && (
                  <div className="flex items-center gap-2.5 rounded-lg border border-accent-200/60 dark:border-accent-800/50 bg-accent-50/70 dark:bg-accent-950/30 p-3.5 text-xs text-accent-800 dark:text-accent-200">
                    <Loader2 className="h-4 w-4 animate-spin shrink-0" />
                    <span>{status || 'Initializing runtime...'}</span>
                  </div>
                )}

                {output && (
                  <>
                    <div className="flex items-center justify-between text-[11px] font-mono">
                      <span
                        className={`rounded-full px-2 py-0.5 font-semibold ${
                          output.error
                            ? 'bg-rose-100 text-rose-700 dark:bg-rose-950/60 dark:text-rose-300'
                            : 'bg-emerald-100 text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300'
                        }`}
                      >
                        {output.error ? 'EXIT 1' : 'EXIT 0'}
                      </span>
                      <span className="text-ink-muted">{output.durationMs} ms</span>
                    </div>

                    {output.stdout && (
                      <pre className="rounded-xl bg-[#0F1219] text-emerald-100 p-4 font-mono text-xs leading-relaxed overflow-x-auto whitespace-pre">
                        {output.stdout}
                      </pre>
                    )}

                    {output.stderr && (
                      <pre className="rounded-xl bg-amber-950/80 text-amber-200 p-4 font-mono text-xs leading-relaxed overflow-x-auto whitespace-pre-wrap">
                        {output.stderr}
                      </pre>
                    )}

                    {output.error && (
                      <pre className="rounded-xl bg-rose-950/90 text-rose-100 p-4 font-mono text-xs leading-relaxed overflow-x-auto whitespace-pre-wrap">
                        {output.error}
                      </pre>
                    )}

                    {!output.stdout && !output.stderr && !output.error && output.plots.length === 0 && (
                      <div className="rounded-lg border border-gray-200 dark:border-gray-700 p-4 text-xs text-ink-muted">
                        Program executed cleanly with no printed output.
                      </div>
                    )}

                    {output.plots.length > 0 && (
                      <button
                        onClick={() => setRightTab('plots')}
                        className="w-full rounded-lg border border-accent-200 dark:border-accent-800 bg-accent-50 dark:bg-accent-950/40 px-3 py-2 text-xs font-semibold text-accent-800 dark:text-accent-200 hover:bg-accent-100 transition-colors"
                      >
                        View {output.plots.length} generated chart{output.plots.length > 1 ? 's' : ''} →
                      </button>
                    )}
                  </>
                )}
              </div>
            )}

            {rightTab === 'plots' && (
              <div className="space-y-4">
                {output?.plots?.length ? (
                  output.plots.map((b64, i) => (
                    <div key={i} className="rounded-xl border border-gray-200 dark:border-gray-700 overflow-hidden bg-white p-2">
                      <img
                        src={`data:image/png;base64,${b64}`}
                        alt={`Matplotlib plot ${i + 1}`}
                        className="w-full h-auto rounded-lg"
                      />
                    </div>
                  ))
                ) : (
                  <div className="py-16 text-center text-xs text-ink-muted">
                    No visual plots generated yet. Run a script using Matplotlib or Seaborn to render charts here.
                  </div>
                )}
              </div>
            )}

            {rightTab === 'guide' && (
              <div className="space-y-5 text-[13px]">
                <div>
                  <h3 className="text-[11px] font-semibold uppercase tracking-wider text-ink-muted mb-1.5">
                    About This Experiment
                  </h3>
                  <p className="text-ink-secondary dark:text-ink-darkSecondary leading-relaxed">
                    {exp.summary}
                  </p>
                </div>

                <div>
                  <h3 className="text-[11px] font-semibold uppercase tracking-wider text-ink-muted mb-2">
                    Learning Objectives
                  </h3>
                  <ul className="space-y-1.5">
                    {exp.objectives.map((obj, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-xs text-ink-secondary dark:text-ink-darkSecondary">
                        <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600 shrink-0 mt-0.5" />
                        <span>{obj}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h3 className="text-[11px] font-semibold uppercase tracking-wider text-ink-muted mb-2 flex items-center gap-1.5">
                    <AlertTriangle className="h-3.5 w-3.5 text-amberwarm-600" />
                    Watch Out
                  </h3>
                  <ul className="space-y-1.5">
                    {exp.pitfalls.map((pit, idx) => (
                      <li
                        key={idx}
                        className="rounded-lg bg-amberwarm-50 dark:bg-amber-950/30 border border-amber-200/70 dark:border-amber-800/40 px-3 py-2 text-xs text-amberwarm-700 dark:text-amber-300"
                      >
                        {pit}
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h3 className="text-[11px] font-semibold uppercase tracking-wider text-ink-muted mb-2">
                    Pre-Mounted Datasets
                  </h3>
                  <div className="flex flex-wrap gap-1.5">
                    {DATASETS.filter((d) => exp.datasets.includes(d.name)).map((ds) => (
                      <span
                        key={ds.name}
                        className="rounded-md border border-gray-200 dark:border-gray-700 bg-surface-muted/60 dark:bg-surface-darkMuted px-2.5 py-1 font-mono text-[11px] text-ink dark:text-ink-dark"
                      >
                        {ds.name}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {rightTab === 'pdf' && (
              <PdfViewer
                url={exp.pdfUrl}
                fileName={exp.pdfFile}
                title={exp.fullTitle}
                flipbookUrl={exp.flipbookUrl}
                initialHeight={420}
              />
            )}
          </div>
        </div>
      </div>

      {/* Progression Footer */}
      <div className="editorial-card p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <button
            onClick={() => onToggleComplete(activePart.id)}
            className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-xs font-semibold transition-colors ${
              isCompleted
                ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300'
                : 'bg-accent-700 text-white hover:bg-accent-800'
            }`}
          >
            <CheckCircle2 className="h-4 w-4" />
            {isCompleted ? 'Completed (Click to undo)' : 'Mark Part Complete'}
          </button>

          {nextPart && (
            <button
              onClick={() => selectPart(nextPart)}
              className="inline-flex items-center gap-1.5 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-surface-dark px-3.5 py-2 text-xs font-medium text-ink dark:text-ink-dark hover:bg-gray-50 dark:hover:bg-gray-800"
            >
              Next: {nextPart.code}
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          )}
        </div>

        <div className="flex items-center gap-2 text-xs">
          {prevExp && (
            <button
              onClick={() => onNavigate(`experiment/${prevExp.id}`)}
              className="rounded-lg px-2.5 py-1.5 text-ink-muted hover:text-ink dark:hover:text-ink-dark hover:bg-gray-100 dark:hover:bg-gray-800"
            >
              ← {prevExp.code}
            </button>
          )}
          {nextExp && (
            <button
              onClick={() => onNavigate(`experiment/${nextExp.id}`)}
              className="rounded-lg px-2.5 py-1.5 font-medium text-accent-700 dark:text-accent-200 hover:bg-accent-50 dark:hover:bg-accent-950/40"
            >
              {nextExp.code} →
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
