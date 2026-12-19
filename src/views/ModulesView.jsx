import React, { useMemo, useState } from 'react';
import {
  Search,
  ChevronDown,
  ChevronUp,
  Copy,
  Check,
  BookOpenCheck,
  Download,
  FlaskConical,
  ExternalLink,
  Clock,
  FileText,
} from 'lucide-react';
import { MODULES, EXPERIMENTS } from '../data/libraryData';
import PdfViewer from '../components/PdfViewer';

export default function ModulesView({ initialModuleId, onNavigate }) {
  const [query, setQuery] = useState('');
  const [expandedIds, setExpandedIds] = useState(() =>
    initialModuleId ? [initialModuleId] : [1]
  );
  const [copiedId, setCopiedId] = useState(null);
  const [activeTabByMod, setActiveTabByMod] = useState({});

  const totalHours = MODULES.reduce((sum, m) => sum + m.hours, 0);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return MODULES;
    return MODULES.filter(
      (m) =>
        m.title.toLowerCase().includes(q) ||
        m.desc.toLowerCase().includes(q) ||
        m.topics.some((t) => t.toLowerCase().includes(q)) ||
        m.outcomes.some((o) => o.toLowerCase().includes(q))
    );
  }, [query]);

  const toggleExpand = (id) => {
    setExpandedIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const allExpanded = filtered.length > 0 && filtered.every((m) => expandedIds.includes(m.id));

  const copySyllabus = async (text, key) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(key);
      setTimeout(() => setCopiedId(null), 1800);
    } catch {
      // Ignore clipboard failures
    }
  };

  const handleCopyAll = () => {
    const full = MODULES.map(
      (m) =>
        `${m.code} — ${m.title} (${m.hours} hrs)\n${m.desc}\nTopics: ${m.topics.join(', ')}\nOutcomes:\n- ${m.outcomes.join('\n- ')}`
    ).join('\n\n');
    copySyllabus(full, 'all');
  };

  return (
    <div className="space-y-6 animate-view">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-accent-700 dark:text-accent-200 font-semibold">
            Data Science Curriculum • {totalHours} Instructional Hours
          </p>
          <h1 className="mt-1 font-display text-2xl sm:text-3xl font-bold text-ink dark:text-ink-dark">
            Course Syllabus Modules
          </h1>
          <p className="mt-1.5 text-sm text-ink-secondary dark:text-ink-darkSecondary max-w-2xl">
            Five structured units combining lecture note PDFs, interactive 3D flipbooks, learning outcomes, and direct links to hands-on lab experiments.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={handleCopyAll}
            className="inline-flex items-center gap-1.5 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-surface-dark px-3 py-2 text-xs font-medium text-ink-secondary dark:text-ink-darkSecondary hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
          >
            {copiedId === 'all' ? (
              <Check className="h-3.5 w-3.5 text-emerald-600" />
            ) : (
              <Copy className="h-3.5 w-3.5" />
            )}
            {copiedId === 'all' ? 'Copied Syllabus' : 'Copy Full Syllabus'}
          </button>
          <button
            onClick={() => onNavigate('experiments')}
            className="inline-flex items-center gap-1.5 rounded-lg bg-accent-700 px-3 py-2 text-xs font-semibold text-white hover:bg-accent-800 transition-colors"
          >
            <FlaskConical className="h-3.5 w-3.5" />
            Lab Practicals
          </button>
        </div>
      </div>

      {/* Controls Bar */}
      <div className="editorial-card p-4 flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div className="relative flex-1 max-w-md">
          <Search className="h-4 w-4 text-ink-muted absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter modules by topic, keyword, or outcome..."
            className="w-full rounded-lg border border-gray-200 dark:border-gray-700 bg-surface-muted/50 dark:bg-surface-darkMuted/50 pl-9 pr-3 py-2 text-xs text-ink dark:text-ink-dark placeholder:text-ink-muted focus:border-accent-500 focus:outline-none"
          />
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {MODULES.map((m) => (
            <button
              key={m.id}
              onClick={() => {
                if (!expandedIds.includes(m.id)) toggleExpand(m.id);
                document.getElementById(`module-${m.id}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
              }}
              className={`rounded-md px-2.5 py-1.5 font-mono text-[11px] font-medium transition-colors ${
                expandedIds.includes(m.id)
                  ? 'bg-accent-50 text-accent-800 dark:bg-accent-900/40 dark:text-accent-200'
                  : 'bg-gray-100 text-ink-secondary hover:bg-gray-200 dark:bg-gray-800 dark:text-gray-300 dark:hover:bg-gray-700'
              }`}
            >
              M{m.id}
            </button>
          ))}
          <button
            onClick={() =>
              setExpandedIds(allExpanded ? [] : filtered.map((m) => m.id))
            }
            className="ml-1 rounded-md border border-gray-200 dark:border-gray-700 px-2.5 py-1.5 text-[11px] font-medium text-ink-secondary dark:text-ink-darkSecondary hover:bg-gray-50 dark:hover:bg-gray-800"
          >
            {allExpanded ? 'Collapse All' : 'Expand All'}
          </button>
        </div>
      </div>

      {/* Accordion Units */}
      <div className="space-y-4">
        {filtered.map((mod) => {
          const isOpen = expandedIds.includes(mod.id);
          const tab = activeTabByMod[mod.id] || 'overview';
          const linked = EXPERIMENTS.filter((e) => mod.linkedExperiments.includes(e.id));

          return (
            <article
              key={mod.id}
              id={`module-${mod.id}`}
              className="editorial-card overflow-hidden scroll-mt-24"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-5 sm:p-6">
                <button
                  onClick={() => toggleExpand(mod.id)}
                  className="flex items-start gap-4 text-left flex-1 min-w-0"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-accent-50 dark:bg-accent-900/40 border border-accent-200/60 dark:border-accent-800/50 font-mono text-xs font-bold text-accent-800 dark:text-accent-200">
                    0{mod.id}
                  </div>
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2 text-[11px] font-mono text-ink-muted dark:text-ink-darkSecondary">
                      <span className="font-semibold text-accent-700 dark:text-accent-200">
                        {mod.code}
                      </span>
                      <span>•</span>
                      <span className="inline-flex items-center gap-1">
                        <Clock className="h-3 w-3" /> {mod.hours} hrs
                      </span>
                      <span>•</span>
                      <span>{mod.pdfFile}</span>
                    </div>
                    <h2 className="mt-1 font-display text-lg font-bold text-ink dark:text-ink-dark">
                      {mod.title}
                    </h2>
                    <p className="mt-1 text-xs sm:text-[13px] text-ink-secondary dark:text-ink-darkSecondary">
                      {mod.desc}
                    </p>
                  </div>
                </button>

                <div className="flex items-center gap-2 shrink-0 pl-15 sm:pl-0">
                  <a
                    href={mod.flipbookUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hidden sm:inline-flex items-center gap-1.5 rounded-lg bg-accent-50 dark:bg-accent-900/40 px-2.5 py-1.5 text-[11px] font-semibold text-accent-800 dark:text-accent-200 hover:bg-accent-100 dark:hover:bg-accent-900/70 transition-colors"
                  >
                    <BookOpenCheck className="h-3.5 w-3.5" />
                    Flipbook
                  </a>
                  <button
                    onClick={() =>
                      copySyllabus(
                        `${mod.code}: ${mod.title}\n${mod.desc}\nTopics: ${mod.topics.join(', ')}\nOutcomes:\n- ${mod.outcomes.join('\n- ')}`,
                        `mod-${mod.id}`
                      )
                    }
                    title="Copy module syllabus"
                    className="rounded-lg border border-gray-200 dark:border-gray-700 p-2 text-ink-muted hover:text-ink dark:hover:text-ink-dark hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
                  >
                    {copiedId === `mod-${mod.id}` ? (
                      <Check className="h-4 w-4 text-emerald-600" />
                    ) : (
                      <Copy className="h-4 w-4" />
                    )}
                  </button>
                  <button
                    onClick={() => toggleExpand(mod.id)}
                    aria-label={isOpen ? 'Collapse module' : 'Expand module'}
                    className="rounded-lg border border-gray-200 dark:border-gray-700 p-2 text-ink-muted hover:text-ink dark:hover:text-ink-dark hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
                  >
                    {isOpen ? (
                      <ChevronUp className="h-4 w-4" />
                    ) : (
                      <ChevronDown className="h-4 w-4" />
                    )}
                  </button>
                </div>
              </div>

              {isOpen && (
                <div className="border-t border-gray-200/80 dark:border-gray-800/80 bg-surface-muted/25 dark:bg-surface-darkMuted/25">
                  {/* Inner Tabs */}
                  <div className="flex items-center gap-1 border-b border-gray-200/80 dark:border-gray-800/80 px-5 sm:px-6 overflow-x-auto">
                    {[
                      { id: 'overview', label: 'Syllabus & Outcomes' },
                      { id: 'pdf', label: 'Lecture Notes PDF' },
                      { id: 'labs', label: `Linked Labs (${linked.length})` },
                    ].map((t) => (
                      <button
                        key={t.id}
                        onClick={() =>
                          setActiveTabByMod((prev) => ({ ...prev, [mod.id]: t.id }))
                        }
                        className={`px-3.5 py-3 text-xs font-semibold border-b-2 transition-colors whitespace-nowrap ${
                          tab === t.id
                            ? 'border-accent-700 text-accent-800 dark:border-accent-300 dark:text-accent-200'
                            : 'border-transparent text-ink-muted hover:text-ink dark:text-ink-darkSecondary dark:hover:text-ink-dark'
                        }`}
                      >
                        {t.label}
                      </button>
                    ))}
                  </div>

                  <div className="p-5 sm:p-6">
                    {tab === 'overview' && (
                      <div className="grid lg:grid-cols-2 gap-6">
                        <div>
                          <h3 className="text-xs font-semibold uppercase tracking-wider text-ink-muted dark:text-ink-darkSecondary mb-3">
                            Key Concepts &amp; Topics
                          </h3>
                          <div className="flex flex-wrap gap-2">
                            {mod.topics.map((topic) => (
                              <button
                                key={topic}
                                onClick={() => setQuery(topic)}
                                className="rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-surface-dark px-3 py-1.5 text-xs font-medium text-ink dark:text-ink-dark hover:border-accent-500 transition-colors"
                              >
                                {topic}
                              </button>
                            ))}
                          </div>

                          <div className="mt-5 flex flex-wrap gap-2.5">
                            <a
                              href={mod.pdfUrl}
                              download={mod.pdfFile}
                              className="inline-flex items-center gap-1.5 rounded-lg bg-accent-700 px-3 py-2 text-xs font-semibold text-white hover:bg-accent-800 transition-colors"
                            >
                              <Download className="h-3.5 w-3.5" />
                              Download {mod.pdfFile}
                            </a>
                            <button
                              onClick={() =>
                                setActiveTabByMod((prev) => ({ ...prev, [mod.id]: 'pdf' }))
                              }
                              className="inline-flex items-center gap-1.5 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-surface-dark px-3 py-2 text-xs font-medium text-ink dark:text-ink-dark hover:bg-gray-50 dark:hover:bg-gray-800"
                            >
                              <FileText className="h-3.5 w-3.5" />
                              Read Inline PDF
                            </button>
                            <a
                              href={mod.github}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-surface-dark px-3 py-2 text-xs font-medium text-ink-secondary dark:text-ink-darkSecondary hover:bg-gray-50 dark:hover:bg-gray-800"
                            >
                              Repository
                              <ExternalLink className="h-3.5 w-3.5" />
                            </a>
                          </div>
                        </div>

                        <div>
                          <h3 className="text-xs font-semibold uppercase tracking-wider text-ink-muted dark:text-ink-darkSecondary mb-3">
                            Learning Outcomes
                          </h3>
                          <ul className="space-y-2.5">
                            {mod.outcomes.map((o, i) => (
                              <li key={i} className="flex items-start gap-2.5 text-[13px] text-ink-secondary dark:text-ink-darkSecondary">
                                <span className="mt-1 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-emerald-100 dark:bg-emerald-950/70 text-emerald-700 dark:text-emerald-300 font-mono text-[10px] font-bold">
                                  {i + 1}
                                </span>
                                <span>{o}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    )}

                    {tab === 'pdf' && (
                      <PdfViewer
                        url={mod.pdfUrl}
                        fileName={mod.pdfFile}
                        title={mod.fullTitle}
                        flipbookUrl={mod.flipbookUrl}
                        initialHeight={480}
                      />
                    )}

                    {tab === 'labs' && (
                      <div className="grid sm:grid-cols-2 gap-3">
                        {linked.map((exp) => (
                          <button
                            key={exp.id}
                            onClick={() => onNavigate(`experiment/${exp.id}`)}
                            className="rounded-xl border border-gray-200 dark:border-gray-700/80 bg-white dark:bg-surface-dark p-4 text-left hover:border-accent-500 transition-colors group"
                          >
                            <div className="flex items-center justify-between text-[11px] font-mono text-accent-700 dark:text-accent-200">
                              <span className="font-semibold">{exp.code}</span>
                              <span className="text-ink-muted">{exp.subExperiments.length} parts</span>
                            </div>
                            <div className="mt-1 font-display text-sm font-bold text-ink dark:text-ink-dark group-hover:text-accent-700 dark:group-hover:text-accent-200">
                              {exp.title}
                            </div>
                            <p className="mt-1 text-xs text-ink-secondary dark:text-ink-darkSecondary line-clamp-2">
                              {exp.summary}
                            </p>
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              )}
            </article>
          );
        })}
      </div>

      {/* Instructional Hours Distribution */}
      <section className="editorial-card p-6 space-y-4">
        <div className="flex items-center justify-between gap-4">
          <div>
            <h2 className="font-display text-base font-bold text-ink dark:text-ink-dark">
              Instructional Periods Distribution
            </h2>
            <p className="text-xs text-ink-muted dark:text-ink-darkSecondary mt-0.5">
              Balanced syllabus pacing across {MODULES.length} modules ({totalHours} total lecture hours).
            </p>
          </div>
        </div>
        <div className="space-y-3">
          {MODULES.map((m) => {
            const pct = Math.round((m.hours / totalHours) * 100);
            return (
              <div key={m.id} className="space-y-1">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-medium text-ink dark:text-ink-dark truncate pr-4">
                    <span className="font-mono text-accent-700 dark:text-accent-200 mr-2">
                      {m.code}
                    </span>
                    {m.title}
                  </span>
                  <span className="font-mono text-[11px] text-ink-muted dark:text-ink-darkSecondary shrink-0">
                    {m.hours} hrs ({pct}%)
                  </span>
                </div>
                <div className="h-2 w-full rounded-full bg-gray-100 dark:bg-gray-800 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-accent-700 dark:bg-accent-500"
                    style={{ width: `${pct}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
