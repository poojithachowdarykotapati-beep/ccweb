import React, { useEffect, useRef, useState } from 'react';
import {
  Play,
  RotateCcw,
  Copy,
  Check,
  Download,
  Upload,
  Terminal,
  Image as ImageIcon,
  FileText,
  Package,
  Loader2,
  Sparkles,
  CheckCircle2,
  XCircle,
} from 'lucide-react';
import {
  CORE_PACKAGES,
  POPULAR_PACKAGES,
  getInstalledPackages,
  installPackages,
  preloadPyodide,
  isPyodideReady,
  runPythonCode,
} from '../utils/pyodideEngine';
import PdfViewer from './PdfViewer';

const DEFAULT_STARTER = `import numpy as np
import pandas as pd
import matplotlib.pyplot as plt

# Load bundled dataset directly
df = pd.read_csv("students.csv")
print("Dataset shape:", df.shape)
print(df.head())

# Quick visualization
numeric = df.select_dtypes(include=[np.number])
if not numeric.empty:
    col = numeric.columns[0]
    plt.figure(figsize=(6, 3.6))
    plt.bar(range(len(df[col])), df[col], color="#6366f1", edgecolor="#38bdf8")
    plt.title(f"Distribution of {col}")
    plt.xlabel("Record Index")
    plt.ylabel(col)
    plt.tight_layout()
    plt.show()
`;

export default function AdvancedPythonCompiler({
  title = 'Advanced Python Compiler',
  subtitle = 'Python 3.12 • NumPy • Pandas • Matplotlib • SciPy • Scikit-Learn • SQLite • Auto-Pip',
  initialCode = DEFAULT_STARTER,
  downloadName = 'script.py',
  pdfMeta = null,
}) {
  const [code, setCode] = useState(initialCode);
  const [rightTab, setRightTab] = useState('console');
  const [running, setRunning] = useState(false);
  const [installingPkg, setInstallingPkg] = useState(false);
  const [showPkgDrawer, setShowPkgDrawer] = useState(false);
  const [pkgInput, setPkgInput] = useState('');
  const [installedList, setInstalledList] = useState(() => getInstalledPackages());
  const [pkgToast, setPkgToast] = useState('');
  const [status, setStatus] = useState(() =>
    isPyodideReady() ? 'Python Ready (Fast Mode)' : 'Warming up Python in background...'
  );
  const [output, setOutput] = useState(null);
  const [copied, setCopied] = useState(false);
  const [uploadedFiles, setUploadedFiles] = useState({});
  const fileRef = useRef(null);

  // Silently pre-warm Python on lab open so Run Code feels instant!
  useEffect(() => {
    preloadPyodide((msg) => {
      setStatus(msg);
      if (isPyodideReady()) setInstalledList(getInstalledPackages());
    });
  }, []);

  useEffect(() => {
    setCode(initialCode);
    setOutput(null);
    setStatus(isPyodideReady() ? 'Python Ready (Fast Mode)' : 'Warming up Python...');
  }, [initialCode]);

  const handleRun = async () => {
    setRunning(true);
    setRightTab('console');
    try {
      const res = await runPythonCode(code, {
        extraFiles: uploadedFiles,
        onStatus: setStatus,
      });
      setInstalledList(getInstalledPackages());
      setOutput(res);
      if (res.plots.length > 0 && !res.stdout.trim() && !res.error) {
        setRightTab('plots');
      }
      setStatus(res.error ? `Finished with error (${res.durationMs}ms)` : `Executed cleanly in ${res.durationMs}ms`);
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

  const handleInstall = async (pkgs) => {
    const cleaned = pkgs.map((p) => p.trim()).filter(Boolean);
    if (!cleaned.length) return;
    setInstallingPkg(true);
    setPkgToast('');
    try {
      const res = await installPackages(cleaned, setStatus);
      setInstalledList(getInstalledPackages());
      const ok = res.filter((r) => r.ok).map((r) => r.pkg);
      const bad = res.filter((r) => !r.ok).map((r) => r.pkg);
      if (bad.length) {
        setPkgToast(`Installed: ${ok.join(', ') || 'none'} • Unavailable: ${bad.join(', ')}`);
      } else {
        setPkgToast(`Ready: ${ok.join(', ')}`);
      }
    } catch (err) {
      setPkgToast(`Install failed: ${err?.message || err}`);
    } finally {
      setInstallingPkg(false);
      setPkgInput('');
    }
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      // ignore
    }
  };

  const handleDownload = () => {
    const blob = new Blob([code], { type: 'text/x-python' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = downloadName;
    a.click();
    URL.revokeObjectURL(url);
  };

  const lineCount = code.split('\n').length;

  return (
    <div className="space-y-4">
      {/* Compiler Header Bar */}
      <div className="clean-card p-3.5 flex flex-wrap items-center justify-between gap-3">
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <span className="inline-flex h-6 w-6 items-center justify-center rounded-md bg-gradient-to-br from-accent-800 to-foundation-500 text-[#FFFCF7]">
              <Terminal className="h-3.5 w-3.5" />
            </span>
            <h2 className="font-display text-sm font-bold text-ink dark:text-white truncate">
              {title}
            </h2>
          </div>
          <p className="text-[11px] font-mono text-ink-muted dark:text-slate-400 mt-0.5 truncate">
            {subtitle}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={() => setShowPkgDrawer((v) => !v)}
            className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition-colors ${
              showPkgDrawer
                ? 'border-accent-400 bg-accent-50 dark:bg-accent-950/60 text-accent-800 dark:text-accent-200'
                : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:border-accent-400'
            }`}
          >
            <Package className="h-3.5 w-3.5" />
            Packages ({installedList.length || CORE_PACKAGES.length})
          </button>

          <button
            onClick={handleRun}
            disabled={running}
            className="btn-aurora inline-flex items-center gap-1.5 rounded-lg px-4 py-1.5 text-xs font-semibold text-white disabled:opacity-60"
          >
            {running ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Play className="h-3.5 w-3.5 fill-current" />}
            {running ? 'Running...' : 'Run Code'}
          </button>
        </div>
      </div>

      {/* Expandable Package Manager */}
      {showPkgDrawer && (
        <div className="clean-card p-4 space-y-3 animate-view">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="text-xs font-semibold text-ink dark:text-white flex items-center gap-1.5">
              <Sparkles className="h-3.5 w-3.5 text-accent-700 dark:text-accent-400" />
              Python Package Manager (Auto-Micropip)
            </div>
            <button
              disabled={installingPkg}
              onClick={() =>
                handleInstall([
                  'seaborn',
                  'statsmodels',
                  'beautifulsoup4',
                  'openpyxl',
                  'requests',
                  'nltk',
                  'vaderSentiment',
                  'wordcloud',
                ])
              }
              className="rounded-lg bg-accent-700 dark:bg-accent-600 px-3 py-1.5 text-[11px] font-semibold text-white hover:bg-accent-800 disabled:opacity-60"
            >
              {installingPkg ? 'Installing...' : 'Install All DS Packages'}
            </button>
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleInstall(pkgInput.split(/[\s,]+/));
            }}
            className="flex flex-wrap gap-2"
          >
            <input
              value={pkgInput}
              onChange={(e) => setPkgInput(e.target.value)}
              placeholder="pip install package name (e.g., seaborn sympy plotly)"
              className="flex-1 min-w-[220px] rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-1.5 font-mono text-xs text-slate-900 dark:text-white focus:border-accent-500 focus:outline-none"
            />
            <button
              type="submit"
              disabled={installingPkg || !pkgInput.trim()}
              className="rounded-lg border border-accent-300 dark:border-accent-700 bg-accent-50 dark:bg-accent-950/60 px-3.5 py-1.5 text-xs font-semibold text-accent-800 dark:text-accent-200 disabled:opacity-50"
            >
              Install
            </button>
          </form>

          {pkgToast && (
            <div className="text-[11px] font-mono text-emerald-700 dark:text-emerald-300">
              {pkgToast}
            </div>
          )}

          <div className="flex flex-wrap gap-1.5">
            {CORE_PACKAGES.map((pkg) => (
              <span
                key={pkg}
                className="inline-flex items-center gap-1 rounded-full bg-emerald-500/15 border border-emerald-500/30 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-emerald-700 dark:text-emerald-300"
              >
                <CheckCircle2 className="h-3 w-3" /> {pkg}
              </span>
            ))}
            {POPULAR_PACKAGES.map((pkg) => {
              const isInstalled = installedList.includes(pkg);
              return (
                <button
                  key={pkg}
                  disabled={installingPkg || isInstalled}
                  onClick={() => handleInstall([pkg])}
                  className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-medium transition-colors ${
                    isInstalled
                      ? 'bg-emerald-500/15 border-emerald-500/30 text-emerald-700 dark:text-emerald-300'
                      : 'bg-white/60 dark:bg-white/5 border-emerald-200/70 dark:border-white/10 text-ink-secondary dark:text-slate-300 hover:border-emerald-400 hover:text-emerald-600 dark:hover:text-emerald-300'
                  }`}
                >
                  {isInstalled ? <CheckCircle2 className="h-3 w-3" /> : '+'} {pkg}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Split-Pane Editor + Output */}
      <div className="grid xl:grid-cols-12 gap-5 items-start">
        {/* Editor */}
        <div className="xl:col-span-7 clean-card overflow-hidden">
          <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-2.5 border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/70">
            <div className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-rose-400/80" />
              <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
              <span className="ml-2 font-mono text-[11px] text-ink-muted dark:text-slate-400">
                {downloadName} • {lineCount} lines
              </span>
            </div>

            <div className="flex items-center gap-1.5">
              <button
                onClick={handleCopy}
                className="rounded-md border border-emerald-200/70 dark:border-white/10 bg-white/80 dark:bg-white/5 px-2.5 py-1 text-[11px] font-medium inline-flex items-center gap-1 text-ink-secondary dark:text-slate-200 hover:border-emerald-400/50"
              >
                {copied ? <Check className="h-3 w-3 text-emerald-400" /> : <Copy className="h-3 w-3" />}
                {copied ? 'Copied' : 'Copy'}
              </button>
              <button
                onClick={() => setCode(initialCode)}
                className="rounded-md border border-emerald-200/70 dark:border-white/10 bg-white/80 dark:bg-white/5 px-2.5 py-1 text-[11px] font-medium inline-flex items-center gap-1 text-ink-secondary dark:text-slate-200 hover:border-emerald-400/50"
              >
                <RotateCcw className="h-3 w-3" /> Reset
              </button>
              <button
                onClick={handleDownload}
                className="rounded-md border border-emerald-200/70 dark:border-white/10 bg-white/80 dark:bg-white/5 px-2.5 py-1 text-[11px] font-medium inline-flex items-center gap-1 text-ink-secondary dark:text-slate-200 hover:border-emerald-400/50"
              >
                <Download className="h-3 w-3" /> .py
              </button>
            </div>
          </div>

          <div className="flex bg-slate-950 text-slate-100 min-h-[390px] max-h-[540px] overflow-auto">
            <div
              aria-hidden="true"
              className="select-none shrink-0 border-r border-slate-800 bg-slate-900 px-3 py-4 text-right font-mono text-[13px] text-slate-500 leading-[1.6]"
            >
              {Array.from({ length: lineCount }, (_, i) => (
                <div key={i}>{i + 1}</div>
              ))}
            </div>
            <textarea
              value={code}
              onChange={(e) => setCode(e.target.value)}
              onKeyDown={(e) => {
                if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
                  e.preventDefault();
                  handleRun();
                }
              }}
              spellCheck={false}
              className="code-editor-area flex-1 resize-none bg-transparent p-4 text-[13px] text-[#F5F7FB] leading-[1.6] focus:outline-none whitespace-pre overflow-x-auto"
              style={{ minHeight: Math.max(390, lineCount * 20.8 + 32) }}
            />
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-2 border-t border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/70 text-[11px]">
            <button
              onClick={() => fileRef.current?.click()}
              className="inline-flex items-center gap-1.5 font-medium text-slate-600 dark:text-slate-300 hover:text-accent-700 dark:hover:text-accent-400"
            >
              <Upload className="h-3 w-3" /> Upload Dataset (CSV/JSON/TXT)
            </button>
            <input
              ref={fileRef}
              type="file"
              accept=".csv,.json,.txt,.html"
              className="hidden"
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (!file) return;
                const r = new FileReader();
                r.onload = () => {
                  setUploadedFiles((prev) => ({ ...prev, [file.name]: String(r.result || '') }));
                  setStatus(`Mounted custom file: ${file.name}`);
                };
                r.readAsText(file);
              }}
            />
            <span className="font-mono text-ink-muted dark:text-[#B6C4DB]">{status}</span>
          </div>
        </div>

        {/* Console / Plots / Lab PDF */}
        <div className="xl:col-span-5 clean-card overflow-hidden">
          <div className="flex border-b border-slate-200 dark:border-slate-800 px-2 bg-slate-50 dark:bg-slate-900/70">
            {[
              { id: 'console', label: 'Console', icon: Terminal },
              {
                id: 'plots',
                label: `Plots${output?.plots?.length ? ` (${output.plots.length})` : ''}`,
                icon: ImageIcon,
              },
              ...(pdfMeta ? [{ id: 'pdf', label: 'Lab PDF', icon: FileText }] : []),
            ].map((t) => {
              const Icon = t.icon;
              const active = rightTab === t.id;
              return (
                <button
                  key={t.id}
                  onClick={() => setRightTab(t.id)}
                  className={`inline-flex items-center gap-1.5 px-3 py-3 text-xs font-semibold border-b-2 transition-colors ${
                    active
                      ? 'border-accent-700 text-accent-800 dark:border-accent-400 dark:text-accent-300'
                      : 'border-transparent text-ink-muted dark:text-slate-400 hover:text-ink dark:hover:text-white'
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" />
                  {t.label}
                </button>
              );
            })}
          </div>

          <div className="p-4 min-h-[390px] max-h-[540px] overflow-y-auto">
            {rightTab === 'console' && (
              <div className="space-y-3">
                {!output && !running && (
                  <div className="py-16 text-center space-y-2">
                    <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-xl bg-accent-50 dark:bg-accent-950/60 text-accent-700 dark:text-accent-300 border border-accent-200 dark:border-accent-800">
                      <Terminal className="h-5 w-5" />
                    </div>
                    <p className="text-sm font-semibold text-ink dark:text-white">
                      Compiler Ready
                    </p>
                    <p className="text-xs text-ink-muted dark:text-[#B6C4DB] max-w-xs mx-auto">
                      Click <strong className="text-slate-900 dark:text-white">Run Code</strong> or press <kbd className="font-mono text-[10px] px-1.5 py-0.5 rounded bg-slate-200 dark:bg-slate-700 text-slate-800 dark:text-slate-100">Ctrl+Enter</kbd>. Missing packages install automatically.
                    </p>
                  </div>
                )}

                {running && (
                  <div className="flex items-center gap-2.5 rounded-xl border border-accent-200 dark:border-accent-800 bg-accent-50 dark:bg-accent-950/50 p-3.5 text-xs text-accent-800 dark:text-accent-200">
                    <Loader2 className="h-4 w-4 animate-spin shrink-0" />
                    <span>{status}</span>
                  </div>
                )}

                {output && (
                  <>
                    <div className="flex items-center justify-between text-[11px] font-mono">
                      <span
                        className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 font-semibold ${
                          output.error
                            ? 'bg-rose-500/15 text-rose-600 dark:text-rose-300 border border-rose-500/30'
                            : 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border border-emerald-500/30'
                        }`}
                      >
                        {output.error ? <XCircle className="h-3 w-3" /> : <CheckCircle2 className="h-3 w-3" />}
                        {output.error ? 'ERROR' : 'EXIT 0'}
                      </span>
                      <span className="text-ink-muted dark:text-slate-400">{output.durationMs} ms</span>
                    </div>

                    {output.stdout && (
                      <pre className="rounded-xl bg-[#070B14] border border-white/10 text-emerald-200 p-4 font-mono text-xs leading-relaxed overflow-x-auto whitespace-pre">
                        {output.stdout}
                      </pre>
                    )}

                    {output.stderr && (
                      <pre className="rounded-xl bg-amber-950/70 border border-amber-500/30 text-amber-200 p-4 font-mono text-xs leading-relaxed overflow-x-auto whitespace-pre-wrap">
                        {output.stderr}
                      </pre>
                    )}

                    {output.error && (
                      <pre className="rounded-xl bg-rose-950/80 border border-rose-500/30 text-rose-100 p-4 font-mono text-xs leading-relaxed overflow-x-auto whitespace-pre-wrap">
                        {output.error}
                      </pre>
                    )}

                    {!output.stdout && !output.stderr && !output.error && output.plots.length === 0 && (
                      <div className="rounded-xl border border-white/10 bg-white/5 p-4 text-xs text-ink-muted dark:text-slate-400">
                        Executed cleanly with no console output.
                      </div>
                    )}

                    {output.plots.length > 0 && (
                      <button
                        onClick={() => setRightTab('plots')}
                        className="w-full rounded-xl border border-accent-300 dark:border-accent-700 bg-accent-50 dark:bg-accent-950/60 py-2 text-xs font-semibold text-accent-800 dark:text-accent-200 hover:bg-accent-100 dark:hover:bg-accent-900/50"
                      >
                        View {output.plots.length} generated chart{output.plots.length > 1 ? 's' : ''} →
                      </button>
                    )}
                  </>
                )}
              </div>
            )}

            {rightTab === 'plots' && (
              <div className="space-y-3">
                {output?.plots?.length ? (
                  output.plots.map((b64, i) => (
                    <div key={i} className="rounded-xl border border-white/15 bg-white p-2 shadow-card">
                      <img src={`data:image/png;base64,${b64}`} alt={`Plot ${i + 1}`} className="w-full h-auto rounded-lg" />
                    </div>
                  ))
                ) : (
                  <div className="py-16 text-center text-xs text-ink-muted dark:text-slate-400">
                    Run a Matplotlib or Seaborn script to render visual plots here.
                  </div>
                )}
              </div>
            )}

            {rightTab === 'pdf' && pdfMeta && (
              <PdfViewer
                url={pdfMeta.url}
                fileName={pdfMeta.fileName}
                title={pdfMeta.title}
                flipbookUrl={pdfMeta.flipbookUrl}
                initialHeight={400}
              />
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
