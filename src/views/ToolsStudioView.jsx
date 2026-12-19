import React, { useMemo, useState } from 'react';
import {
  Wrench,
  Database,
  FileSpreadsheet,
  ExternalLink,
  Play,
  Loader2,
  Download,
  Search,
  Table2,
  Terminal,
} from 'lucide-react';
import { TOOLS, DATASETS } from '../data/libraryData';
import { runSqlQuery } from '../utils/pyodideEngine';

const SQL_PRESETS = [
  {
    label: 'All Students',
    sql: 'SELECT * FROM students LIMIT 15;',
  },
  {
    label: 'High Scorers (> 80)',
    sql: 'SELECT * FROM students ORDER BY 1 LIMIT 10;',
  },
  {
    label: 'Mall Customer Segments',
    sql: 'SELECT Gender, COUNT(*) AS Count, ROUND(AVG(Annual_Income__k$_), 1) AS Avg_Income, ROUND(AVG(Spending_Score__1_100_), 1) AS Avg_Spend FROM mall_customers GROUP BY Gender;',
  },
  {
    label: 'Top Iris Records',
    sql: 'SELECT * FROM iris LIMIT 12;',
  },
  {
    label: 'Product Reviews',
    sql: 'SELECT * FROM product_reviews LIMIT 10;',
  },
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
      if (ch === '"') {
        inQuotes = !inQuotes;
      } else if (ch === ',' && !inQuotes) {
        out.push(cur.trim());
        cur = '';
      } else {
        cur += ch;
      }
    }
    out.push(cur.trim());
    return out;
  };
  return {
    headers: parseLine(lines[0]),
    rows: lines.slice(1).map(parseLine),
  };
}

export default function ToolsStudioView({ onNavigate }) {
  const [tab, setTab] = useState('directory');
  const [toolFilter, setToolFilter] = useState('All');

  // SQL Studio state
  const [sql, setSql] = useState(SQL_PRESETS[0].sql);
  const [sqlRunning, setSqlRunning] = useState(false);
  const [sqlStatus, setSqlStatus] = useState('');
  const [sqlResult, setSqlResult] = useState(null);

  // Dataset Explorer state
  const [selectedDsName, setSelectedDsName] = useState(DATASETS[0].name);
  const [dsSearch, setDsSearch] = useState('');

  const categories = ['All', ...Array.from(new Set(TOOLS.map((t) => t.category)))];
  const filteredTools =
    toolFilter === 'All' ? TOOLS : TOOLS.filter((t) => t.category === toolFilter);

  const activeDs = DATASETS.find((d) => d.name === selectedDsName) || DATASETS[0];
  const parsedDs = useMemo(() => {
    if (activeDs.type !== 'CSV') return null;
    const base = parseCsvPreview(activeDs.content || '');
    const q = dsSearch.trim().toLowerCase();
    if (!q) return base;
    return {
      headers: base.headers,
      rows: base.rows.filter((r) => r.some((c) => c.toLowerCase().includes(q))),
    };
  }, [activeDs, dsSearch]);

  const handleRunSql = async (queryOverride) => {
    const targetSql = queryOverride ?? sql;
    if (queryOverride) setSql(queryOverride);
    setSqlRunning(true);
    try {
      const res = await runSqlQuery(targetSql, setSqlStatus);
      setSqlResult(res);
      setSqlStatus(`Executed in ${res.durationMs}ms`);
    } catch (err) {
      setSqlResult({
        columns: [],
        rows: [],
        tables: [],
        error: err?.message || String(err),
        durationMs: 0,
      });
      setSqlStatus('Error');
    } finally {
      setSqlRunning(false);
    }
  };

  const downloadDataset = (ds) => {
    const blob = new Blob([ds.content], {
      type: ds.type === 'HTML' ? 'text/html' : 'text/csv',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = ds.name;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6 animate-view">
      <div>
        <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-accent-700 dark:text-accent-200 font-semibold">
          Ecosystem &amp; Interactive Sandboxes
        </p>
        <h1 className="mt-1 font-display text-2xl sm:text-3xl font-bold text-ink dark:text-ink-dark">
          Tools &amp; SQL Studio
        </h1>
        <p className="mt-1.5 text-sm text-ink-secondary dark:text-ink-darkSecondary max-w-2xl">
          Explore the core Python data science toolchain, query preloaded laboratory tables in SQLite3, or inspect and download bundled datasets.
        </p>
      </div>

      {/* Sub-Tabs */}
      <div className="flex flex-wrap items-center gap-2 border-b border-gray-200 dark:border-gray-800 pb-3">
        {[
          { id: 'directory', label: `Toolchain Directory (${TOOLS.length})`, icon: Wrench },
          { id: 'sql', label: 'Interactive SQL Studio', icon: Database },
          { id: 'datasets', label: `Dataset Explorer (${DATASETS.length})`, icon: FileSpreadsheet },
        ].map((t) => {
          const Icon = t.icon;
          const active = tab === t.id;
          return (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              className={`inline-flex items-center gap-2 rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors ${
                active
                  ? 'bg-accent-700 text-white'
                  : 'bg-white dark:bg-surface-dark border border-gray-200 dark:border-gray-800 text-ink-secondary dark:text-ink-darkSecondary hover:bg-gray-50 dark:hover:bg-gray-800'
              }`}
            >
              <Icon className="h-3.5 w-3.5" />
              {t.label}
            </button>
          );
        })}
      </div>

      {/* Tab 1: Toolchain Directory */}
      {tab === 'directory' && (
        <div className="space-y-4">
          <div className="flex flex-wrap gap-1.5">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setToolFilter(cat)}
                className={`rounded-full px-3 py-1 text-xs font-medium transition-colors border ${
                  toolFilter === cat
                    ? 'bg-accent-50 border-accent-300 text-accent-800 dark:bg-accent-900/40 dark:border-accent-700 dark:text-accent-200'
                    : 'bg-white dark:bg-surface-dark border-gray-200 dark:border-gray-800 text-ink-secondary dark:text-ink-darkSecondary hover:border-gray-300'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredTools.map((tool) => (
              <article
                key={tool.id}
                className="editorial-card editorial-card-hover p-5 flex flex-col justify-between gap-4"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="rounded-md bg-accent-50 dark:bg-accent-900/40 px-2 py-0.5 font-mono text-[10px] font-semibold text-accent-800 dark:text-accent-200">
                      {tool.category}
                    </span>
                    <Wrench className="h-4 w-4 text-ink-muted" />
                  </div>
                  <h3 className="font-display text-base font-bold text-ink dark:text-ink-dark">
                    {tool.name}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-ink-secondary dark:text-ink-darkSecondary">
                    {tool.desc}
                  </p>
                </div>

                <div className="flex items-center justify-between pt-3 border-t border-gray-100 dark:border-gray-800">
                  <button
                    onClick={() => onNavigate('experiments')}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-accent-700 dark:text-accent-200 hover:underline"
                  >
                    <Terminal className="h-3.5 w-3.5" />
                    Practice in Lab
                  </button>
                  <a
                    href={tool.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs text-ink-muted hover:text-ink dark:hover:text-ink-dark"
                  >
                    GitHub <ExternalLink className="h-3 w-3" />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      )}

      {/* Tab 2: Interactive SQL Studio */}
      {tab === 'sql' && (
        <div className="grid xl:grid-cols-12 gap-5 items-start">
          <div className="xl:col-span-8 space-y-4">
            <div className="editorial-card overflow-hidden">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-gray-200 dark:border-gray-800 px-4 py-3 bg-surface-muted/40 dark:bg-surface-darkMuted/40">
                <div className="text-xs font-bold text-ink dark:text-ink-dark">
                  In-Browser SQLite3 Query Editor
                </div>
                <button
                  onClick={() => handleRunSql()}
                  disabled={sqlRunning}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-emerald-700 disabled:opacity-60 transition-colors"
                >
                  {sqlRunning ? (
                    <Loader2 className="h-3.5 w-3.5 animate-spin" />
                  ) : (
                    <Play className="h-3.5 w-3.5 fill-current" />
                  )}
                  Execute Query
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-1.5 px-4 py-2.5 border-b border-gray-100 dark:border-gray-800/80 bg-white dark:bg-surface-dark">
                <span className="text-[11px] text-ink-muted mr-1">Presets:</span>
                {SQL_PRESETS.map((p) => (
                  <button
                    key={p.label}
                    onClick={() => handleRunSql(p.sql)}
                    className="rounded-md bg-surface-muted dark:bg-surface-darkMuted px-2.5 py-1 text-[11px] font-medium text-ink-secondary dark:text-ink-darkSecondary hover:bg-accent-50 hover:text-accent-800 dark:hover:bg-accent-900/40 dark:hover:text-accent-200 transition-colors"
                  >
                    {p.label}
                  </button>
                ))}
              </div>

              <textarea
                value={sql}
                onChange={(e) => setSql(e.target.value)}
                rows={5}
                spellCheck={false}
                className="code-editor-area w-full bg-[#0F1219] text-emerald-100 p-4 text-xs leading-relaxed focus:outline-none resize-y"
              />

              <div className="flex items-center justify-between px-4 py-2 border-t border-gray-200 dark:border-gray-800 bg-surface-muted/40 dark:bg-surface-darkMuted/40 text-[11px] font-mono text-ink-muted">
                <span>SQLite3 (via Pyodide WASM)</span>
                <span>{sqlStatus || 'Click Execute Query to load tables'}</span>
              </div>
            </div>

            {/* Results */}
            <div className="editorial-card overflow-hidden">
              <div className="px-4 py-3 border-b border-gray-200 dark:border-gray-800 flex items-center justify-between">
                <span className="text-xs font-bold text-ink dark:text-ink-dark">Query Results</span>
                {sqlResult && !sqlResult.error && (
                  <span className="font-mono text-[11px] text-ink-muted">
                    {sqlResult.rows.length} rows × {sqlResult.columns.length} cols
                  </span>
                )}
              </div>

              <div className="overflow-x-auto max-h-[380px]">
                {!sqlResult && (
                  <div className="py-12 text-center text-xs text-ink-muted">
                    Choose a preset query or write your own SQL statement above and click Execute Query.
                  </div>
                )}

                {sqlResult?.error && (
                  <div className="p-4 text-xs font-mono text-rose-700 dark:text-rose-300 bg-rose-50 dark:bg-rose-950/30">
                    SQL Error: {sqlResult.error}
                  </div>
                )}

                {sqlResult && !sqlResult.error && sqlResult.columns.length > 0 && (
                  <table className="console-table text-ink dark:text-ink-dark">
                    <thead className="bg-surface-muted/60 dark:bg-surface-darkMuted/60 sticky top-0">
                      <tr>
                        {sqlResult.columns.map((c) => (
                          <th key={c}>{c}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {sqlResult.rows.map((r, rIdx) => (
                        <tr key={rIdx} className="hover:bg-surface-muted/30 dark:hover:bg-surface-darkMuted/30">
                          {r.map((cell, cIdx) => (
                            <td key={cIdx} className="text-ink-secondary dark:text-ink-darkSecondary">
                              {cell}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                )}
              </div>
            </div>
          </div>

          {/* Schema Sidebar */}
          <div className="xl:col-span-4 editorial-card p-5 space-y-4">
            <div className="flex items-center gap-2">
              <Table2 className="h-4 w-4 text-accent-700 dark:text-accent-200" />
              <h2 className="font-display text-sm font-bold text-ink dark:text-ink-dark">
                Loaded Table Schemas
              </h2>
            </div>

            {sqlResult?.tables?.length ? (
              <div className="space-y-3">
                {sqlResult.tables.map((t) => (
                  <div key={t.name} className="rounded-lg border border-gray-200 dark:border-gray-800 p-3">
                    <div className="flex items-center justify-between mb-2">
                      <span className="font-mono text-xs font-bold text-accent-700 dark:text-accent-200">
                        {t.name}
                      </span>
                      <span className="font-mono text-[10px] text-ink-muted">
                        {t.count} rows
                      </span>
                    </div>
                    <div className="space-y-1">
                      {t.columns.map((col) => (
                        <div key={col.name} className="flex items-center justify-between text-[11px] font-mono">
                          <span className="text-ink-secondary dark:text-ink-darkSecondary truncate">
                            {col.name}
                          </span>
                          <span className="text-ink-muted shrink-0 ml-2">{col.type}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="space-y-2 text-xs text-ink-secondary dark:text-ink-darkSecondary">
                <p>Tables automatically mounted on first query execution:</p>
                <ul className="space-y-1 font-mono text-[11px] text-accent-700 dark:text-accent-200">
                  <li>• students (from students.csv)</li>
                  <li>• iris (from iris.csv)</li>
                  <li>• mall_customers (from Mall_Customers.csv)</li>
                  <li>• product_reviews (from product_reviews.csv)</li>
                  <li>• sample_data (from data.csv)</li>
                </ul>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Tab 3: Dataset Explorer */}
      {tab === 'datasets' && (
        <div className="grid md:grid-cols-12 gap-5 items-start">
          <div className="md:col-span-4 space-y-2">
            {DATASETS.map((ds) => {
              const active = ds.name === activeDs.name;
              return (
                <button
                  key={ds.name}
                  onClick={() => {
                    setSelectedDsName(ds.name);
                    setDsSearch('');
                  }}
                  className={`w-full rounded-xl border p-3 text-left transition-[border-color,box-shadow] ${
                    active
                      ? 'bg-accent-50 border-accent-300 dark:bg-accent-900/30 dark:border-accent-700'
                      : 'bg-white dark:bg-surface-dark border-gray-200/80 dark:border-gray-800 hover:border-gray-300 dark:hover:border-gray-700'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-xs font-bold text-ink dark:text-ink-dark truncate">
                      {ds.name}
                    </span>
                    <span className="rounded bg-gray-100 dark:bg-gray-800 px-1.5 py-0.5 font-mono text-[10px] text-ink-muted shrink-0">
                      {ds.type}
                    </span>
                  </div>
                  <p className="mt-1 text-[11px] text-ink-secondary dark:text-ink-darkSecondary line-clamp-1">
                    {ds.desc}
                  </p>
                </button>
              );
            })}
          </div>

          <div className="md:col-span-8 editorial-card overflow-hidden">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-gray-200 dark:border-gray-800 px-5 py-3.5">
              <div>
                <h2 className="font-mono text-sm font-bold text-ink dark:text-ink-dark">
                  {activeDs.name}
                </h2>
                <p className="text-xs text-ink-muted dark:text-ink-darkSecondary mt-0.5">
                  {activeDs.desc}
                </p>
              </div>
              <button
                onClick={() => downloadDataset(activeDs)}
                className="inline-flex items-center gap-1.5 rounded-lg bg-accent-700 px-3 py-2 text-xs font-semibold text-white hover:bg-accent-800 transition-colors"
              >
                <Download className="h-3.5 w-3.5" />
                Download
              </button>
            </div>

            {activeDs.type === 'CSV' && parsedDs ? (
              <>
                <div className="px-5 py-3 border-b border-gray-100 dark:border-gray-800/80 flex items-center justify-between gap-3 bg-surface-muted/30 dark:bg-surface-darkMuted/30">
                  <div className="relative flex-1 max-w-xs">
                    <Search className="h-3.5 w-3.5 text-ink-muted absolute left-2.5 top-1/2 -translate-y-1/2" />
                    <input
                      value={dsSearch}
                      onChange={(e) => setDsSearch(e.target.value)}
                      placeholder="Filter rows..."
                      className="w-full rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-surface-dark pl-8 pr-3 py-1.5 text-xs focus:outline-none focus:border-accent-500"
                    />
                  </div>
                  <span className="font-mono text-[11px] text-ink-muted">
                    Previewing up to {parsedDs.rows.length} rows
                  </span>
                </div>
                <div className="overflow-x-auto max-h-[420px]">
                  <table className="console-table text-ink dark:text-ink-dark">
                    <thead className="bg-surface-muted/60 dark:bg-surface-darkMuted/60 sticky top-0">
                      <tr>
                        {parsedDs.headers.map((h) => (
                          <th key={h}>{h}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {parsedDs.rows.map((row, idx) => (
                        <tr key={idx} className="hover:bg-surface-muted/30 dark:hover:bg-surface-darkMuted/30">
                          {row.map((cell, ci) => (
                            <td key={ci} className="text-ink-secondary dark:text-ink-darkSecondary">
                              {cell}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </>
            ) : (
              <pre className="p-5 bg-[#0F1219] text-gray-100 font-mono text-xs overflow-auto max-h-[460px] whitespace-pre-wrap">
                {activeDs.content}
              </pre>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
