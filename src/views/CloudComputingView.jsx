import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Cloud,
  Plus,
  Trash2,
  Pencil,
  ExternalLink,
  Download,
  Upload,
  BookOpen,
  FlaskConical,
  Wrench,
  FolderGit2,
  ArrowLeftRight,
  ChevronDown,
  ChevronUp,
  FileText,
  BookOpenCheck,
  Search,
  CheckCircle2,
  Paperclip,
  Bookmark,
  RotateCcw,
  GraduationCap,
  HelpCircle,
  Copy,
  Check,
  FileUp,
  X,
} from 'lucide-react';
import Modal from '../components/Modal';
import PdfViewer from '../components/PdfViewer';
import ModuleVisual from '../components/ModuleVisual';
import ExperimentVisual from '../components/ExperimentVisual';
import { CC_COURSE_INFO, CC_VIVA_QUESTIONS } from '../data/cloudComputingData';
import { resetCcDataToDefault } from '../utils/storage';
import { savePdfBlob, getPdfBlob, deletePdfBlob, dataUrlToBlobUrl } from '../utils/pdfStore';

const TABS = [
  { id: 'modules', label: 'Modules', icon: BookOpen },
  { id: 'experiments', label: 'Experiments', icon: FlaskConical },
  { id: 'tools', label: 'Tools', icon: Wrench },
  { id: 'projects', label: 'Projects', icon: FolderGit2 },
  { id: 'info', label: 'CHO & Viva', icon: GraduationCap },
];

const EMPTY_FORM = {
  title: '',
  desc: '',
  category: '',
  link: '',
  pdfUrl: '',
  pdfFile: '',
  terminalCode: '',
  hasLocalPdf: false,
  pendingDataUrl: '',
};

function useResolvedPdfUrl(item) {
  const [resolved, setResolved] = useState(item?.pdfUrl || item?.link || '');

  useEffect(() => {
    let active = true;
    let blobUrl = null;
    if (item?.hasLocalPdf) {
      getPdfBlob(item.id).then((dataUrl) => {
        if (!active) return;
        if (dataUrl) {
          blobUrl = dataUrlToBlobUrl(dataUrl);
          setResolved(blobUrl);
        } else {
          setResolved(item?.pdfUrl || item?.link || '');
        }
      });
    } else {
      setResolved(item?.pdfUrl || item?.link || '');
    }
    return () => {
      active = false;
      if (blobUrl) URL.revokeObjectURL(blobUrl);
    };
  }, [item?.id, item?.hasLocalPdf, item?.pdfUrl, item?.link]);

  return resolved;
}

function InlineExperimentPdf({ item }) {
  const url = useResolvedPdfUrl(item);
  if (!url) return null;
  const isExternalNonPdf = /^https?:\/\//i.test(url) && !/\.pdf(\?|#|$)/i.test(url);
  if (isExternalNonPdf) {
    return (
      <div className="rounded-xl border border-slate-200 dark:border-slate-700 bg-white/80 dark:bg-slate-900/50 p-4 flex items-center justify-between gap-3">
        <span className="text-xs text-ink-secondary dark:text-ink-darkSecondary truncate">
          External Resource: {url}
        </span>
        <a
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 rounded-lg bg-accent-700 px-3 py-1.5 text-xs font-semibold text-white shrink-0"
        >
          Open <ExternalLink className="h-3.5 w-3.5" />
        </a>
      </div>
    );
  }
  return (
    <PdfViewer
      url={url}
      fileName={item.pdfFile || `${item.code || 'Lab'}.pdf`}
      title={item.title}
      flipbookUrl={!item.hasLocalPdf ? item.flipbookUrl : undefined}
      initialHeight={480}
    />
  );
}

function DownloadPdfBtn({ item }) {
  const url = useResolvedPdfUrl(item);
  if (!url) return null;
  return (
    <a
      href={url}
      download={item.pdfFile || `${item.title}.pdf`}
      className="inline-flex items-center gap-1 rounded-lg border border-slate-200 dark:border-slate-700 px-2.5 py-1.5 text-[11px] font-medium text-ink-secondary dark:text-ink-darkSecondary hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
    >
      <Download className="h-3.5 w-3.5" />
      Download
    </a>
  );
}

export default function CloudComputingView({
  ccData,
  onUpdateCcData,
  onNavigate,
  initialTab,
  bookmarks = [],
  onToggleBookmark,
}) {
  const [tab, setTab] = useState(initialTab || 'modules');
  const [openModuleId, setOpenModuleId] = useState('cc-mod-1');
  const [pdfModuleId, setPdfModuleId] = useState(null);
  const [pdfExpId, setPdfExpId] = useState('cc-exp-1');
  const [expQuery, setExpQuery] = useState('');
  const [expFilter, setExpFilter] = useState('all');
  const [copiedId, setCopiedId] = useState(null);
  const [vivaQuery, setVivaQuery] = useState('');
  const [openVivaIdx, setOpenVivaIdx] = useState(0);

  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [uploadError, setUploadError] = useState('');
  const importRef = useRef(null);
  const pdfFileInputRef = useRef(null);

  const items = ccData?.[tab] || [];

  const isBookmarked = (id) => bookmarks.includes(id);

  const toggleBm = (id) => {
    if (onToggleBookmark) onToggleBookmark(id);
  };

  const modulesReadyCount = (ccData?.modules || []).filter((m) => m.pdfUrl || m.hasLocalPdf || m.link).length;
  const ccExps = ccData?.experiments || [];
  const totalTargetExps = Math.max(10, ccExps.length);
  const completedExpsCount = ccExps.filter((e) => e.completed ?? Boolean(e.pdfUrl || e.hasLocalPdf)).length;
  const expCompletionPct = Math.round((completedExpsCount / totalTargetExps) * 100);
  const expsReadyCount = ccExps.filter((e) => e.pdfUrl || e.hasLocalPdf).length;

  const toggleExpCompleted = (exp) => {
    const currentlyDone = exp.completed ?? Boolean(exp.pdfUrl || exp.hasLocalPdf);
    onUpdateCcData({
      ...ccData,
      experiments: (ccData?.experiments || []).map((it) =>
        it.id === exp.id ? { ...it, completed: !currentlyDone } : it
      ),
    });
  };

  const filteredExperiments = useMemo(() => {
    const q = expQuery.trim().toLowerCase();
    return (ccData?.experiments || []).filter((e) => {
      const hasPdf = Boolean(e.pdfUrl || e.hasLocalPdf);
      if (expFilter === 'with-pdf' && !hasPdf) return false;
      if (expFilter === 'pending' && hasPdf) return false;
      if (!q) return true;
      return (
        (e.title || '').toLowerCase().includes(q) ||
        (e.desc || '').toLowerCase().includes(q) ||
        (e.category || '').toLowerCase().includes(q) ||
        (e.code || '').toLowerCase().includes(q)
      );
    });
  }, [ccData?.experiments, expQuery, expFilter]);

  const filteredViva = useMemo(() => {
    const q = vivaQuery.trim().toLowerCase();
    if (!q) return CC_VIVA_QUESTIONS;
    return CC_VIVA_QUESTIONS.filter(
      (v) => v.q.toLowerCase().includes(q) || v.a.toLowerCase().includes(q)
    );
  }, [vivaQuery]);

  const openAdd = () => {
    setEditingId(null);
    setUploadError('');
    setForm(EMPTY_FORM);
    setModalOpen(true);
  };

  const openEdit = (item) => {
    setEditingId(item.id);
    setUploadError('');
    setForm({
      title: item.title || '',
      desc: item.desc || '',
      category: item.category || '',
      link: item.link || '',
      pdfUrl: item.pdfUrl || '',
      pdfFile: item.pdfFile || '',
      terminalCode: item.terminalCode || (item.code && !String(item.code).startsWith('EXP ') ? item.code : ''),
      hasLocalPdf: Boolean(item.hasLocalPdf),
      pendingDataUrl: '',
    });
    setModalOpen(true);
  };

  const handleLocalPdfSelect = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadError('');
    if (file.type !== 'application/pdf' && !file.name.toLowerCase().endsWith('.pdf')) {
      setUploadError('Please choose a valid .pdf file.');
      return;
    }
    if (file.size > 15 * 1024 * 1024) {
      setUploadError('File exceeds 15 MB browser limit. Host externally and paste the URL instead.');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      setForm((prev) => ({
        ...prev,
        pdfFile: file.name,
        hasLocalPdf: true,
        pendingDataUrl: String(reader.result || ''),
        pdfUrl: '',
      }));
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  const handleSave = async (e) => {
    e.preventDefault();
    if (!form.title.trim()) return;
    const itemId = editingId || `${tab}-${Date.now()}`;

    if (form.pendingDataUrl) {
      try {
        await savePdfBlob(itemId, form.pendingDataUrl);
      } catch {
        setUploadError('Could not save PDF locally in this browser. Try pasting a PDF URL.');
        return;
      }
    }

    const updatedFields = {
      title: form.title.trim(),
      desc: form.desc,
      category: form.category,
      link: form.link || form.pdfUrl || '',
      pdfUrl: form.hasLocalPdf ? '' : form.pdfUrl || (form.link && form.link.toLowerCase().includes('.pdf') ? form.link : ''),
      pdfFile: form.pdfFile || (form.pdfUrl ? form.pdfUrl.split('/').pop() : ''),
      terminalCode: form.terminalCode,
      hasLocalPdf: form.hasLocalPdf,
    };

    const targetList = ccData?.[tab] || [];
    const nextList = editingId
      ? targetList.map((it) => (it.id === editingId ? { ...it, ...updatedFields } : it))
      : [
          ...targetList,
          {
            id: itemId,
            num: targetList.length + 1,
            code:
              tab === 'experiments'
                ? `EXP ${String(targetList.length + 1).padStart(2, '0')}`
                : tab === 'modules'
                ? `MODULE ${targetList.length + 1}`
                : undefined,
            ...updatedFields,
            createdAt: new Date().toISOString().slice(0, 10),
          },
        ];

    onUpdateCcData({ ...ccData, [tab]: nextList });
    if (tab === 'experiments' && (updatedFields.pdfUrl || updatedFields.hasLocalPdf)) {
      setPdfExpId(itemId);
    }
    setModalOpen(false);
  };

  const handleRemovePdf = async (item) => {
    if (item.hasLocalPdf) {
      await deletePdfBlob(item.id);
    }
    const targetList = ccData?.[tab] || [];
    onUpdateCcData({
      ...ccData,
      [tab]: targetList.map((it) =>
        it.id === item.id ? { ...it, pdfUrl: '', pdfFile: '', hasLocalPdf: false, link: '' } : it
      ),
    });
  };

  const handleDelete = async (id) => {
    await deletePdfBlob(id);
    onUpdateCcData({ ...ccData, [tab]: (ccData?.[tab] || []).filter((it) => it.id !== id) });
  };

  const handleExport = () => {
    const blob = new Blob([JSON.stringify(ccData, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `cloud-computing-data-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImport = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result || '{}'));
        onUpdateCcData({
          modules: Array.isArray(parsed.modules) ? parsed.modules : ccData.modules,
          experiments: Array.isArray(parsed.experiments) ? parsed.experiments : ccData.experiments,
          tools: Array.isArray(parsed.tools) ? parsed.tools : ccData.tools,
          projects: Array.isArray(parsed.projects) ? parsed.projects : ccData.projects,
        });
      } catch {
        // ignore invalid json
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  const handleReset = () => {
    if (window.confirm('Reset Cloud Computing modules and keep default Experiment 1?')) {
      onUpdateCcData(resetCcDataToDefault());
      setOpenModuleId('cc-mod-1');
      setPdfExpId('cc-exp-1');
    }
  };

  const copyCode = (id, text) => {
    navigator.clipboard?.writeText(text).catch(() => {});
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 1500);
  };

  const singularLabel =
    tab === 'modules' ? 'Module' : tab === 'experiments' ? 'Experiment' : tab === 'tools' ? 'Tool' : 'Project';

  const jumpToExperiment = (expId) => {
    setTab('experiments');
    setExpFilter('all');
    setExpQuery('');
    setPdfExpId(expId);
    setTimeout(() => {
      document.getElementById(`card-${expId}`)?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }, 80);
  };

  return (
    <div className="space-y-6 animate-view">
      {/* Executive Header Banner */}
      <section className="clean-card overflow-hidden">
        <div className="h-1.5 w-full bg-gradient-to-r from-accent-800 via-accent-600 to-[#C5A57E]" />
        <div className="p-5 sm:p-7 flex flex-col lg:flex-row lg:items-center justify-between gap-5">
          <div className="flex items-start gap-4 max-w-2xl">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-accent-800 to-accent-600 text-[#FFFCF7] shadow-sm ring-1 ring-[#E8D9C3]/60">
              <Cloud className="h-6 w-6" />
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2 text-[11px] font-mono">
                <span className="rounded-full bg-accent-50 dark:bg-accent-950/60 border border-accent-200/80 dark:border-accent-800/70 px-2.5 py-0.5 font-semibold text-accent-800 dark:text-accent-200">
                  {CC_COURSE_INFO.code}
                </span>
                <span className="text-slate-600 dark:text-slate-400">
                  {CC_COURSE_INFO.yearSem} • {CC_COURSE_INFO.credits.C} Credits • {CC_COURSE_INFO.contactHours}
                </span>
              </div>
              <h1 className="mt-1.5 font-display text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
                Cloud Computing
              </h1>
              <p className="mt-1 text-xs sm:text-sm text-slate-600 dark:text-slate-300">
                Instructor:{' '}
                <button
                  type="button"
                  onClick={() => onNavigate('faculty')}
                  className="font-semibold text-accent-700 dark:text-accent-400 hover:underline"
                >
                  {CC_COURSE_INFO.instructor}
                </button>{' '}
                ({CC_COURSE_INFO.email}) — 5 visual CHO modules, {completedExpsCount}/{totalTargetExps} lab experiments completed ({expCompletionPct}%), and Viva preparation.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <button
              onClick={() => onNavigate('subjects/ds')}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-surface-dark px-3 py-2 text-xs font-medium text-ink-secondary dark:text-ink-darkSecondary hover:bg-slate-50 dark:hover:bg-slate-800"
            >
              <ArrowLeftRight className="h-3.5 w-3.5" />
              Data Science
            </button>
            <button
              onClick={() => importRef.current?.click()}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-surface-dark px-2.5 py-2 text-xs font-medium text-ink-secondary dark:text-ink-darkSecondary hover:bg-slate-50 dark:hover:bg-slate-800"
              title="Import CC JSON"
            >
              <Upload className="h-3.5 w-3.5" />
              Import
            </button>
            <input ref={importRef} type="file" accept=".json" onChange={handleImport} className="hidden" />
            <button
              onClick={handleExport}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-surface-dark px-2.5 py-2 text-xs font-medium text-ink-secondary dark:text-ink-darkSecondary hover:bg-slate-50 dark:hover:bg-slate-800"
              title="Export CC JSON"
            >
              <Download className="h-3.5 w-3.5" />
              Export
            </button>
            <button
              onClick={handleReset}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-surface-dark px-2.5 py-2 text-xs font-medium text-ink-muted hover:text-ink dark:hover:bg-slate-800"
              title="Reset to official CHO defaults"
            >
              <RotateCcw className="h-3.5 w-3.5" />
            </button>
            {tab !== 'info' && (
              <button
                onClick={openAdd}
                className="btn-aurora inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-semibold text-white"
              >
                <Plus className="h-3.5 w-3.5" />
                Add {singularLabel}
              </button>
            )}
          </div>
        </div>

        {/* Mini KPI strip */}
        <div className="grid grid-cols-2 sm:grid-cols-4 border-t border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/60">
          {[
            { label: 'Module PDFs', value: `${modulesReadyCount}/${(ccData?.modules || []).length}`, sub: 'CHO 2025-26' },
            { label: 'Lab Progress', value: `${completedExpsCount}/${totalTargetExps} (${expCompletionPct}%)`, sub: `${totalTargetExps - completedExpsCount} remaining`, isProgress: true },
            { label: 'Cloud Tools', value: `${(ccData?.tools || []).length}`, sub: 'AWS, GCP, IBM' },
            { label: 'Viva Questions', value: `${CC_VIVA_QUESTIONS.length}`, sub: 'Modules 1-5' },
          ].map((stat, idx) => (
            <div
              key={stat.label}
              className={`px-5 py-3.5 ${idx !== 0 ? 'sm:border-l border-slate-200 dark:border-slate-800' : ''}`}
            >
              <div className="font-mono text-base font-bold text-slate-900 dark:text-white">{stat.value}</div>
              <div className="text-[11px] font-semibold text-slate-700 dark:text-slate-300">{stat.label}</div>
              {stat.isProgress ? (
                <div className="mt-1.5 h-1.5 w-full rounded-full bg-slate-200 dark:bg-slate-700 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-accent-700 via-accent-500 to-foundation-500 transition-all duration-500"
                    style={{ width: `${expCompletionPct}%` }}
                  />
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
        {TABS.map((t) => {
          const Icon = t.icon;
          const active = tab === t.id;
          const count = t.id === 'info' ? CC_VIVA_QUESTIONS.length : (ccData?.[t.id] || []).length;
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
              <span className="font-mono text-[10px] rounded bg-slate-100 dark:bg-slate-800 px-1.5 py-0.5">
                {count}
              </span>
            </button>
          );
        })}
      </div>

      {/* ================== MODULES TAB ================== */}
      {tab === 'modules' && (
        <div className="space-y-4">
          {(ccData?.modules || []).map((mod, idx) => {
            const isOpen = openModuleId === mod.id;
            const showPdf = pdfModuleId === mod.id;
            const linked = (ccData?.experiments || []).filter((e) => (mod.linkedExperiments || []).includes(e.id));
            const modNum = mod.num || idx + 1;

            return (
              <article key={mod.id} className="clean-card clean-card-hover overflow-hidden">
                <div className="flex flex-col md:flex-row">
                  {/* Bespoke attractive graphic visual */}
                  <button
                    type="button"
                    onClick={() => setOpenModuleId(isOpen ? null : mod.id)}
                    className="w-full md:w-56 lg:w-64 h-36 md:h-auto shrink-0 text-left focus:outline-none group"
                    aria-label={`Toggle ${mod.title}`}
                  >
                    <ModuleVisual
                      subject="cc"
                      num={modNum}
                      className="h-full w-full transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  </button>

                  <div className="flex-1 flex flex-col justify-between gap-4 p-5 min-w-0">
                    <button
                      onClick={() => setOpenModuleId(isOpen ? null : mod.id)}
                      className="text-left min-w-0 space-y-1.5"
                    >
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="rounded-md bg-accent-50 dark:bg-accent-950/60 border border-accent-200/80 dark:border-accent-800/70 px-2 py-0.5 font-mono text-[10.5px] font-bold uppercase tracking-wider text-accent-700 dark:text-accent-300">
                          {mod.code || `MODULE ${modNum}`}
                        </span>
                        {mod.category && (
                          <span className="rounded-md bg-slate-100 dark:bg-slate-800 px-2 py-0.5 font-mono text-[10.5px] font-medium text-slate-600 dark:text-slate-300">
                            {mod.category}
                          </span>
                        )}
                      </div>
                      <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white leading-snug">
                        {mod.title}
                      </h2>
                      <p className="text-xs sm:text-[13px] leading-relaxed text-slate-600 dark:text-slate-300 line-clamp-2">
                        {mod.desc}
                      </p>
                    </button>

                    <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-slate-100 dark:border-slate-800">
                      <span className="text-[11px] font-mono text-slate-500 dark:text-slate-400">
                        {(mod.topics || []).length} topics • PDF ready
                      </span>
                      <div className="flex flex-wrap items-center gap-1.5 shrink-0">
                        {onToggleBookmark && (
                          <button
                            onClick={() => toggleBm(mod.id)}
                            title={isBookmarked(mod.id) ? 'Remove bookmark' : 'Bookmark module'}
                            className={`rounded-lg border p-1.5 transition-colors ${
                              isBookmarked(mod.id)
                                ? 'border-amber-300 bg-amber-50 text-amber-600 dark:bg-amber-950/40 dark:border-amber-700 dark:text-amber-300'
                                : 'border-slate-200 dark:border-slate-700 text-slate-500 hover:text-slate-900 dark:hover:text-white'
                            }`}
                          >
                            <Bookmark className="h-3.5 w-3.5" fill={isBookmarked(mod.id) ? 'currentColor' : 'none'} />
                          </button>
                        )}
                        {mod.flipbookUrl && !mod.hasLocalPdf && (
                          <a
                            href={mod.flipbookUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 rounded-lg bg-accent-50 dark:bg-accent-950/60 border border-accent-200/80 dark:border-accent-800 px-2.5 py-1.5 text-[11px] font-semibold text-accent-700 dark:text-accent-300 hover:bg-accent-100 dark:hover:bg-accent-900/50"
                          >
                            <BookOpenCheck className="h-3.5 w-3.5" />
                            Flipbook
                          </a>
                        )}
                        {(mod.pdfUrl || mod.hasLocalPdf) && <DownloadPdfBtn item={mod} />}
                        <button
                          onClick={() => openEdit(mod)}
                          title="Edit / Upload PDF"
                          className="rounded-lg border border-slate-200 dark:border-slate-700 p-1.5 text-slate-500 hover:text-slate-900 dark:hover:text-white"
                        >
                          <Pencil className="h-3.5 w-3.5" />
                        </button>
                        {!mod.isOfficial && (
                          <button
                            onClick={() => handleDelete(mod.id)}
                            title="Delete"
                            className="rounded-lg border border-slate-200 dark:border-slate-700 p-1.5 text-slate-500 hover:text-rose-600"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        )}
                        <button
                          onClick={() => setOpenModuleId(isOpen ? null : mod.id)}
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
                    {Array.isArray(mod.topics) && mod.topics.length > 0 && (
                      <div>
                        <h4 className="text-[10.5px] font-semibold uppercase tracking-wider text-ink-muted mb-2">
                          Syllabus Topics
                        </h4>
                        <div className="flex flex-wrap gap-1.5">
                          {mod.topics.map((topic) => (
                            <span
                              key={topic}
                              className="rounded-md bg-white dark:bg-surface-dark border border-slate-200/80 dark:border-slate-700 px-2.5 py-1 text-[11px] font-medium text-ink-secondary dark:text-ink-darkSecondary"
                            >
                              {topic}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}

                    {Array.isArray(mod.outcomes) && mod.outcomes.length > 0 && (
                      <div>
                        <h4 className="text-[10.5px] font-semibold uppercase tracking-wider text-ink-muted mb-2">
                          Learning Outcomes
                        </h4>
                        <ul className="space-y-1.5">
                          {mod.outcomes.map((o) => (
                            <li key={o} className="flex items-start gap-2 text-xs text-ink-secondary dark:text-ink-darkSecondary">
                              <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500 shrink-0 mt-0.5" />
                              <span>{o}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    <div className="flex flex-wrap items-center gap-2">
                      {(mod.pdfUrl || mod.hasLocalPdf) ? (
                        <button
                          onClick={() => setPdfModuleId(showPdf ? null : mod.id)}
                          className="inline-flex items-center gap-1.5 rounded-lg bg-accent-700 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-accent-800"
                        >
                          <FileText className="h-3.5 w-3.5" />
                          {showPdf ? 'Hide PDF Reader' : `Read ${mod.pdfFile || 'Module PDF'}`}
                        </button>
                      ) : (
                        <button
                          onClick={() => openEdit(mod)}
                          className="inline-flex items-center gap-1.5 rounded-lg bg-accent-700 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-accent-800"
                        >
                          <Paperclip className="h-3.5 w-3.5" />
                          Attach Module PDF
                        </button>
                      )}

                      {linked.map((exp) => (
                        <button
                          key={exp.id}
                          onClick={() => jumpToExperiment(exp.id)}
                          className="inline-flex items-center gap-1 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-surface-dark px-2.5 py-1.5 text-xs font-medium text-ink dark:text-ink-dark hover:border-accent-500"
                        >
                          <FlaskConical className="h-3 w-3 text-accent-700 dark:text-accent-300" />
                          {exp.code || `Exp ${exp.num}`}
                        </button>
                      ))}
                    </div>

                    {showPdf && <InlineExperimentPdf item={mod} />}
                  </div>
                )}
              </article>
            );
          })}
        </div>
      )}

      {/* ================== EXPERIMENTS TAB ================== */}
      {tab === 'experiments' && (
        <div className="space-y-5">
          {/* Prominent 10-Experiment Progress & Percentage Card */}
          <section className="clean-card p-5 sm:p-6 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1">
                <div className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-accent-700 dark:text-accent-400">
                  <FlaskConical className="h-3.5 w-3.5" />
                  Cloud Computing Lab Progress
                </div>
                <h2 className="font-display text-lg sm:text-xl font-extrabold text-slate-900 dark:text-white">
                  {completedExpsCount} of {totalTargetExps} Experiments Completed
                </h2>
                <p className="text-xs text-slate-600 dark:text-slate-300">
                  {totalTargetExps - completedExpsCount === 0
                    ? 'All planned lab experiments are completed!'
                    : `${totalTargetExps - completedExpsCount} experiment${totalTargetExps - completedExpsCount === 1 ? '' : 's'} remaining. Click "Mark Complete" or add new experiments to update your percentage automatically.`}
                </p>
              </div>

              <div className="flex items-center gap-3 shrink-0">
                <div className="text-right">
                  <div className="font-display text-3xl sm:text-4xl font-extrabold text-accent-700 dark:text-accent-400 leading-none">
                    {expCompletionPct}%
                  </div>
                  <div className="text-[11px] font-semibold text-emerald-700 dark:text-emerald-400 mt-1">
                    Completed
                  </div>
                </div>
              </div>
            </div>

            {/* Smooth Progress Bar */}
            <div className="h-3 w-full rounded-full bg-foundation-200/80 dark:bg-slate-800 border border-foundation-300/70 dark:border-slate-700 overflow-hidden">
              <div
                className="h-full rounded-full bg-gradient-to-r from-accent-800 via-accent-500 to-foundation-500 transition-all duration-500"
                style={{ width: `${Math.max(expCompletionPct, completedExpsCount > 0 ? 4 : 0)}%` }}
              />
            </div>

            {/* 10-slot Visual Lab Tracker */}
            <div className="grid grid-cols-5 sm:grid-cols-10 gap-2">
              {Array.from({ length: totalTargetExps }, (_, i) => {
                const slotNum = i + 1;
                const expObj = ccExps.find((e, idx) => (e.num || idx + 1) === slotNum) || ccExps[i];
                const isDone = expObj ? (expObj.completed ?? Boolean(expObj.pdfUrl || expObj.hasLocalPdf)) : false;
                return (
                  <div
                    key={slotNum}
                    title={expObj ? `EXP ${String(slotNum).padStart(2, '0')}: ${expObj.title}` : `EXP ${String(slotNum).padStart(2, '0')}: Pending`}
                    className={`flex flex-col items-center justify-center rounded-xl border py-2 px-1 text-center transition-colors ${
                      isDone
                        ? 'bg-emerald-50 border-emerald-300 text-emerald-800 dark:bg-emerald-950/50 dark:border-emerald-700 dark:text-emerald-300'
                        : 'bg-slate-50 border-slate-200 text-slate-500 dark:bg-slate-800/50 dark:border-slate-700 dark:text-slate-400'
                    }`}
                  >
                    <span className="font-mono text-[11px] font-bold">
                      {String(slotNum).padStart(2, '0')}
                    </span>
                    <span className="text-[9px] font-semibold mt-0.5">
                      {isDone ? 'Done' : 'Pending'}
                    </span>
                  </div>
                );
              })}
            </div>
          </section>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="relative flex-1 max-w-sm">
              <Search className="h-4 w-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                value={expQuery}
                onChange={(e) => setExpQuery(e.target.value)}
                placeholder="Search CC experiments (VirtualBox, AWS, S3...)"
                className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-surface-dark pl-9 pr-3 py-2 text-xs focus:border-accent-500 focus:outline-none"
              />
            </div>

            <div className="flex flex-wrap gap-1.5">
              {[
                { id: 'all', label: `All (${(ccData?.experiments || []).length})` },
                { id: 'with-pdf', label: `With PDF (${expsReadyCount})` },
                { id: 'pending', label: `Attach PDF (${(ccData?.experiments || []).length - expsReadyCount})` },
              ].map((f) => (
                <button
                  key={f.id}
                  onClick={() => setExpFilter(f.id)}
                  className={`rounded-full border px-3 py-1 text-xs font-medium transition-colors ${
                    expFilter === f.id
                      ? 'bg-accent-50 border-accent-300 text-accent-800 dark:bg-accent-900/40 dark:border-accent-700 dark:text-accent-200'
                      : 'bg-white dark:bg-surface-dark border-slate-200 dark:border-slate-800 text-ink-secondary dark:text-ink-darkSecondary'
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-4">
            {filteredExperiments.map((exp, idx) => {
              const hasPdf = Boolean(exp.pdfUrl || exp.hasLocalPdf);
              const showPdf = pdfExpId === exp.id && hasPdf;

              return (
                <article
                  id={`card-${exp.id}`}
                  key={exp.id}
                  className={`clean-card overflow-hidden ${hasPdf ? 'border-emerald-300/70 dark:border-emerald-800/60' : ''}`}
                >
                  <div className="p-5 space-y-3.5">
                    <div className="flex flex-col md:flex-row md:items-start gap-4">
                      {/* Animated Experiment Visual */}
                      <div className="w-full md:w-56 h-28 md:h-[112px] shrink-0 rounded-xl overflow-hidden border border-slate-200/80 dark:border-slate-700 shadow-sm">
                        <ExperimentVisual subject="cc" num={exp.num || idx + 1} className="h-full w-full" />
                      </div>

                      <div className="flex-1 min-w-0 flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                        <div className="space-y-1.5 flex-1 min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="rounded-md bg-accent-50 dark:bg-accent-900/40 px-2 py-0.5 font-mono text-[10.5px] font-bold text-accent-800 dark:text-accent-200">
                            {exp.code || `EXP ${String(idx + 1).padStart(2, '0')}`}
                          </span>
                          {exp.category && (
                            <span className="rounded-md bg-slate-100 dark:bg-slate-800 px-2 py-0.5 font-mono text-[10px] text-ink-muted dark:text-ink-darkSecondary">
                              {exp.category}
                            </span>
                          )}
                          {hasPdf ? (
                            <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200 dark:border-emerald-800 px-2 py-0.5 text-[10px] font-semibold text-emerald-700 dark:text-emerald-300">
                              <CheckCircle2 className="h-3 w-3" />
                              PDF Attached
                            </span>
                          ) : (
                            <span className="rounded-full bg-slate-100 dark:bg-slate-800 px-2 py-0.5 text-[10px] font-medium text-ink-muted">
                              PDF Pending
                            </span>
                          )}
                        </div>
                        <h3 className="font-display text-base font-bold text-ink dark:text-ink-dark">
                          {exp.title}
                        </h3>
                        <p className="text-xs leading-relaxed text-ink-secondary dark:text-ink-darkSecondary">
                          {exp.desc}
                        </p>
                      </div>

                      <div className="flex items-center gap-1 shrink-0">
                        {onToggleBookmark && (
                          <button
                            onClick={() => toggleBm(exp.id)}
                            title="Bookmark experiment"
                            className={`rounded-lg p-1.5 transition-colors ${
                              isBookmarked(exp.id)
                                ? 'bg-amber-50 text-amber-600 dark:bg-amber-950/40 dark:text-amber-300'
                                : 'text-slate-400 hover:bg-slate-100 hover:text-ink dark:hover:bg-slate-800'
                            }`}
                          >
                            <Bookmark className="h-3.5 w-3.5" fill={isBookmarked(exp.id) ? 'currentColor' : 'none'} />
                          </button>
                        )}
                        <button
                          onClick={() => openEdit(exp)}
                          title="Edit or Upload PDF"
                          className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-ink dark:hover:bg-slate-800"
                        >
                          <Pencil className="h-3.5 w-3.5" />
                        </button>
                        {!exp.isOfficial && (
                          <button
                            onClick={() => handleDelete(exp.id)}
                            title="Delete"
                            className="rounded-lg p-1.5 text-slate-400 hover:bg-rose-50 hover:text-rose-600 dark:hover:bg-rose-950/40"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        )}
                      </div>
                    </div>
                    </div>

                    {Array.isArray(exp.subTasks) && exp.subTasks.length > 0 && (
                      <ul className="grid sm:grid-cols-2 gap-1.5">
                        {exp.subTasks.map((st) => (
                          <li
                            key={st}
                            className="flex items-start gap-2 rounded-lg bg-slate-50/90 dark:bg-slate-800/50 border border-slate-200/60 dark:border-slate-700/50 px-3 py-1.5 text-[11px] text-ink-secondary dark:text-ink-darkSecondary"
                          >
                            <span className="h-1.5 w-1.5 rounded-full bg-accent-500 mt-1.5 shrink-0" />
                            <span>{st}</span>
                          </li>
                        ))}
                      </ul>
                    )}

                    {(() => {
                      const snippet = exp.terminalCode || (exp.code && !String(exp.code).startsWith('EXP ') ? exp.code : '');
                      if (!snippet) return null;
                      return (
                        <div className="relative rounded-xl bg-slate-950 border border-slate-800 text-slate-100 p-3.5 overflow-x-auto">
                          <button
                            onClick={() => copyCode(exp.id, snippet)}
                            className="absolute right-2.5 top-2.5 inline-flex items-center gap-1 rounded-md bg-slate-800 border border-slate-700 px-2 py-1 text-[10px] font-medium text-slate-200 hover:bg-slate-700"
                          >
                            {copiedId === exp.id ? <Check className="h-3 w-3 text-emerald-400" /> : <Copy className="h-3 w-3" />}
                            {copiedId === exp.id ? 'Copied' : 'Copy'}
                          </button>
                          <pre className="font-mono text-[11px] pr-16 leading-relaxed">{snippet}</pre>
                        </div>
                      );
                    })()}

                    {/* PDF Action Bar */}
                    <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-100 dark:border-slate-800/80">
                      <div className="flex flex-wrap items-center gap-2">
                        <button
                          type="button"
                          onClick={() => toggleExpCompleted(exp)}
                          className={`inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-[11px] font-semibold border transition-colors ${
                            exp.completed ?? hasPdf
                              ? 'bg-emerald-50 border-emerald-300 text-emerald-700 dark:bg-emerald-950/50 dark:border-emerald-700 dark:text-emerald-300'
                              : 'bg-white border-slate-300 text-slate-700 hover:border-emerald-400 dark:bg-slate-800 dark:border-slate-600 dark:text-slate-200'
                          }`}
                        >
                          <CheckCircle2 className="h-3.5 w-3.5" />
                          {exp.completed ?? hasPdf ? 'Completed' : 'Mark Complete'}
                        </button>
                      {hasPdf ? (
                        <>
                          <button
                            onClick={() => setPdfExpId(showPdf ? null : exp.id)}
                            className="inline-flex items-center gap-1.5 rounded-lg bg-accent-700 px-3 py-1.5 text-xs font-semibold text-white hover:bg-accent-800"
                          >
                            <FileText className="h-3.5 w-3.5" />
                            {showPdf ? 'Hide PDF' : `View ${exp.pdfFile || 'PDF'}`}
                          </button>
                          {exp.flipbookUrl && !exp.hasLocalPdf && (
                            <a
                              href={exp.flipbookUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 rounded-lg bg-accent-50 dark:bg-accent-900/40 px-2.5 py-1.5 text-[11px] font-semibold text-accent-800 dark:text-accent-200 hover:bg-accent-100"
                            >
                              <BookOpenCheck className="h-3.5 w-3.5" />
                              3D Flipbook
                            </a>
                          )}
                          <DownloadPdfBtn item={exp} />
                          <button
                            onClick={() => openEdit(exp)}
                            className="inline-flex items-center gap-1 rounded-lg border border-slate-200 dark:border-slate-700 px-2.5 py-1.5 text-[11px] font-medium text-ink-secondary dark:text-ink-darkSecondary hover:bg-slate-50 dark:hover:bg-slate-800"
                          >
                            <FileUp className="h-3.5 w-3.5" />
                            Replace PDF
                          </button>
                        </>
                      ) : (
                        <button
                          onClick={() => openEdit(exp)}
                          className="inline-flex items-center gap-1.5 rounded-lg border border-dashed border-accent-300 dark:border-accent-700 bg-accent-50/70 dark:bg-accent-950/40 px-3.5 py-1.5 text-xs font-semibold text-accent-800 dark:text-accent-200 hover:bg-accent-100 dark:hover:bg-accent-900/50"
                        >
                          <Paperclip className="h-3.5 w-3.5" />
                          Attach / Upload Experiment PDF
                        </button>
                      )}
                      </div>
                    </div>

                    {showPdf && <InlineExperimentPdf item={exp} />}
                  </div>
                </article>
              );
            })}

            {/* Friendly Add Next Experiment card */}
            <button
              type="button"
              onClick={openAdd}
              className="w-full clean-card clean-card-hover border-dashed border-accent-300 dark:border-accent-700 p-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-left group"
            >
              <div className="flex items-center gap-4">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-accent-50 dark:bg-accent-950/60 border border-accent-200 dark:border-accent-800 text-accent-700 dark:text-accent-300">
                  <Plus className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-display text-sm sm:text-base font-bold text-ink dark:text-ink-dark group-hover:text-accent-600 dark:group-hover:text-accent-300 transition-colors">
                    Add Experiment {String((ccData?.experiments || []).length + 1).padStart(2, '0')}
                  </h3>
                  <p className="text-xs text-ink-muted dark:text-ink-darkSecondary mt-0.5">
                    Add your next Cloud Computing lab with title, description, commands, and PDF upload.
                  </p>
                </div>
              </div>
              <span className="btn-aurora inline-flex items-center gap-1.5 rounded-lg px-4 py-2 text-xs font-semibold text-white shrink-0">
                <Plus className="h-3.5 w-3.5" />
                Add Experiment
              </span>
            </button>
          </div>
        </div>
      )}

      {/* ================== TOOLS TAB ================== */}
      {tab === 'tools' && (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {(ccData?.tools || []).map((item) => (
            <article key={item.id} className="clean-card clean-card-hover p-5 flex flex-col justify-between gap-4">
              <div className="space-y-2">
                <div className="flex items-start justify-between gap-2">
                  <span className="rounded bg-accent-50 dark:bg-accent-900/40 px-2 py-0.5 font-mono text-[10px] font-semibold text-accent-800 dark:text-accent-200">
                    {item.category || 'Cloud Tool'}
                  </span>
                  <div className="flex items-center gap-1 shrink-0">
                    <button onClick={() => openEdit(item)} className="rounded-lg p-1 text-slate-400 hover:text-ink">
                      <Pencil className="h-3.5 w-3.5" />
                    </button>
                    <button onClick={() => handleDelete(item.id)} className="rounded-lg p-1 text-slate-400 hover:text-rose-500">
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
                <h3 className="font-display text-base font-bold text-ink dark:text-ink-dark">{item.title || item.name}</h3>
                <p className="text-xs leading-relaxed text-ink-secondary dark:text-ink-darkSecondary">{item.desc}</p>
              </div>
              {item.link && (
                <a
                  href={item.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-semibold text-accent-700 dark:text-accent-300 hover:underline w-fit"
                >
                  Open Platform <ExternalLink className="h-3 w-3" />
                </a>
              )}
            </article>
          ))}
        </div>
      )}

      {/* ================== PROJECTS TAB ================== */}
      {tab === 'projects' && (
        <div className="grid md:grid-cols-2 gap-4">
          {(ccData?.projects || []).map((item) => (
            <article key={item.id} className="clean-card clean-card-hover p-5 flex flex-col justify-between gap-4">
              <div className="space-y-2">
                <div className="flex items-start justify-between gap-2">
                  <span className="rounded bg-accent-50 dark:bg-accent-900/40 px-2 py-0.5 font-mono text-[10px] font-semibold text-accent-800 dark:text-accent-200">
                    {item.category || 'Cloud Project'}
                  </span>
                  <div className="flex items-center gap-1 shrink-0">
                    <button onClick={() => openEdit(item)} className="rounded-lg p-1 text-slate-400 hover:text-ink">
                      <Pencil className="h-3.5 w-3.5" />
                    </button>
                    <button onClick={() => handleDelete(item.id)} className="rounded-lg p-1 text-slate-400 hover:text-rose-500">
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
                <h3 className="font-display text-base font-bold text-ink dark:text-ink-dark">{item.title}</h3>
                <p className="text-xs leading-relaxed text-ink-secondary dark:text-ink-darkSecondary">{item.desc}</p>
              </div>
              {item.link && (
                <a
                  href={item.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-semibold text-accent-700 dark:text-accent-300 hover:underline w-fit"
                >
                  Open Resource <ExternalLink className="h-3 w-3" />
                </a>
              )}
            </article>
          ))}
        </div>
      )}

      {/* ================== CHO & VIVA TAB ================== */}
      {tab === 'info' && (
        <div className="space-y-6">
          {/* Course Details + Outcomes */}
          <div className="grid lg:grid-cols-2 gap-5">
            <section className="clean-card p-6 space-y-4">
              <h2 className="font-display text-lg font-bold text-ink dark:text-ink-dark flex items-center gap-2">
                <GraduationCap className="h-5 w-5 text-accent-700 dark:text-accent-300" />
                Course Hand Out Summary
              </h2>
              <p className="text-xs leading-relaxed text-ink-secondary dark:text-ink-darkSecondary">
                {CC_COURSE_INFO.description}
              </p>
              <div className="grid grid-cols-2 gap-2.5 text-xs">
                {[
                  ['Course Code', CC_COURSE_INFO.code],
                  ['Credits (L-T-P-S-C)', `${CC_COURSE_INFO.credits.L}-${CC_COURSE_INFO.credits.T}-${CC_COURSE_INFO.credits.P}-${CC_COURSE_INFO.credits.S}-${CC_COURSE_INFO.credits.C}`],
                  ['Semester', CC_COURSE_INFO.yearSem],
                  ['Academic Year', CC_COURSE_INFO.academicYear],
                  ['Instructor', CC_COURSE_INFO.instructor],
                  ['Email', CC_COURSE_INFO.email],
                ].map(([k, v]) => (
                  <div key={k} className="rounded-lg bg-slate-50 dark:bg-slate-800/60 border border-slate-200/70 dark:border-slate-700/60 px-3 py-2">
                    <div className="text-[10px] font-semibold uppercase tracking-wider text-ink-muted">{k}</div>
                    <div className="font-mono text-[11px] font-semibold text-ink dark:text-ink-dark mt-0.5 truncate">{v}</div>
                  </div>
                ))}
              </div>
            </section>

            <section className="clean-card p-6 space-y-3">
              <h2 className="font-display text-lg font-bold text-ink dark:text-ink-dark">
                Course Evaluation (100 Marks)
              </h2>
              <div className="overflow-x-auto">
                <table className="console-table">
                  <thead>
                    <tr className="text-ink dark:text-ink-dark">
                      <th>Evaluation</th>
                      <th>Syllabus</th>
                      <th>Duration</th>
                      <th>Max</th>
                    </tr>
                  </thead>
                  <tbody className="text-ink-secondary dark:text-ink-darkSecondary">
                    {CC_COURSE_INFO.evaluation.map((row) => (
                      <tr key={row.type}>
                        <td className="font-semibold text-ink dark:text-ink-dark">{row.type}</td>
                        <td>{row.syllabus}</td>
                        <td>{row.duration}</td>
                        <td className="font-bold text-accent-700 dark:text-accent-300">{row.maxMarks}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="text-[10.5px] text-ink-muted">
                * For 30 internal marks: 80% of better CIAT + 20% of the other, rounded up to higher integer.
              </p>
            </section>
          </div>

          {/* Course Outcomes */}
          <section className="clean-card p-6 space-y-3">
            <h2 className="font-display text-base font-bold text-ink dark:text-ink-dark">Course Outcomes (CO1 – CO6)</h2>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
              {CC_COURSE_INFO.courseOutcomes.map((co) => (
                <div key={co.id} className="rounded-xl bg-slate-50/80 dark:bg-slate-800/50 border border-slate-200/70 dark:border-slate-700/60 p-3.5">
                  <span className="font-mono text-[10px] font-bold text-accent-700 dark:text-accent-300">{co.id}</span>
                  <p className="mt-1 text-xs text-ink-secondary dark:text-ink-darkSecondary leading-relaxed">{co.text}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Books & Links */}
          <div className="grid md:grid-cols-2 gap-5">
            <section className="clean-card p-6 space-y-3">
              <h3 className="font-display text-base font-bold text-ink dark:text-ink-dark">Textbooks &amp; References</h3>
              <ul className="space-y-2 text-xs text-ink-secondary dark:text-ink-darkSecondary">
                {CC_COURSE_INFO.textbooks.map((b) => (
                  <li key={b} className="rounded-lg bg-slate-50 dark:bg-slate-800/50 px-3 py-2 border border-slate-200/60 dark:border-slate-700/50">
                    <span className="font-mono text-[10px] font-bold text-accent-700 dark:text-accent-300 mr-1.5">TB</span>{b}
                  </li>
                ))}
                {CC_COURSE_INFO.referenceBooks.map((b) => (
                  <li key={b} className="rounded-lg bg-slate-50 dark:bg-slate-800/50 px-3 py-2 border border-slate-200/60 dark:border-slate-700/50">
                    <span className="font-mono text-[10px] font-bold text-teal-600 dark:text-teal-300 mr-1.5">RB</span>{b}
                  </li>
                ))}
              </ul>
            </section>

            <section className="clean-card p-6 space-y-3">
              <h3 className="font-display text-base font-bold text-ink dark:text-ink-dark">Video Lectures &amp; Web Resources</h3>
              <div className="space-y-1.5">
                {[...CC_COURSE_INFO.videoLectures, ...CC_COURSE_INFO.webResources].map((res) => (
                  <a
                    key={res.url + res.label}
                    href={res.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between gap-2 rounded-lg border border-slate-200/70 dark:border-slate-700/60 bg-white/60 dark:bg-slate-800/40 px-3 py-2 text-xs text-ink dark:text-ink-dark hover:border-accent-400 transition-colors"
                  >
                    <span className="truncate">{res.label}</span>
                    <ExternalLink className="h-3.5 w-3.5 text-accent-600 dark:text-accent-300 shrink-0" />
                  </a>
                ))}
              </div>
            </section>
          </div>

          {/* Searchable Viva Practice */}
          <section className="clean-card p-6 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h2 className="font-display text-lg font-bold text-ink dark:text-ink-dark flex items-center gap-2">
                  <HelpCircle className="h-5 w-5 text-accent-700 dark:text-accent-300" />
                  Viva &amp; Exam Practice ({filteredViva.length} Questions)
                </h2>
                <p className="text-xs text-ink-muted mt-0.5">Quick revision covering Modules 1–5 and Lab Experiments 1–12.</p>
              </div>
              <div className="relative w-full sm:w-64">
                <Search className="h-3.5 w-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  value={vivaQuery}
                  onChange={(e) => setVivaQuery(e.target.value)}
                  placeholder="Filter viva topics (EC2, SAML...)"
                  className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-surface-dark pl-8 pr-3 py-1.5 text-xs focus:border-accent-500 focus:outline-none"
                />
              </div>
            </div>

            <div className="space-y-2">
              {filteredViva.map((item, idx) => {
                const open = openVivaIdx === idx;
                return (
                  <div key={item.q} className="rounded-xl border border-slate-200/80 dark:border-slate-800 overflow-hidden bg-white/70 dark:bg-slate-900/40">
                    <button
                      onClick={() => setOpenVivaIdx(open ? -1 : idx)}
                      className="flex w-full items-center justify-between gap-3 px-4 py-3 text-left"
                    >
                      <span className="flex items-center gap-2.5 text-xs font-semibold text-ink dark:text-ink-dark">
                        <span className="font-mono text-[10px] rounded bg-accent-50 dark:bg-accent-900/40 px-1.5 py-0.5 text-accent-700 dark:text-accent-300">
                          Q{String(idx + 1).padStart(2, '0')}
                        </span>
                        {item.q}
                      </span>
                      {open ? <ChevronUp className="h-4 w-4 text-ink-muted shrink-0" /> : <ChevronDown className="h-4 w-4 text-ink-muted shrink-0" />}
                    </button>
                    {open && (
                      <div className="border-t border-slate-100 dark:border-slate-800 px-4 py-3 text-xs leading-relaxed text-ink-secondary dark:text-ink-darkSecondary bg-slate-50/70 dark:bg-slate-800/30">
                        {item.a}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </section>
        </div>
      )}

      {/* ================== ADD / EDIT / ATTACH PDF MODAL ================== */}
      <Modal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editingId ? `Edit ${singularLabel} & PDF` : `Add ${singularLabel}`}
        subtitle="Upload a local PDF (stored in browser IndexedDB) or paste an external PDF/GitHub URL."
        footer={
          <>
            <button
              type="button"
              onClick={() => setModalOpen(false)}
              className="rounded-lg border border-slate-200 dark:border-slate-700 px-3.5 py-2 text-xs font-medium text-ink-secondary"
            >
              Cancel
            </button>
            <button
              type="submit"
              form="cc-item-form"
              className="btn-aurora rounded-lg px-4 py-2 text-xs font-semibold text-white"
            >
              {editingId ? 'Save Changes' : `Add ${singularLabel}`}
            </button>
          </>
        }
      >
        <form id="cc-item-form" onSubmit={handleSave} className="space-y-4">
          <label className="block space-y-1.5">
            <span className="text-xs font-semibold text-ink dark:text-ink-dark">Title *</span>
            <input
              required
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-surface-dark px-3 py-2 text-xs focus:border-accent-500 focus:outline-none"
            />
          </label>

          <label className="block space-y-1.5">
            <span className="text-xs font-semibold text-ink dark:text-ink-dark">Tag / Category</span>
            <input
              value={form.category}
              onChange={(e) => setForm({ ...form, category: e.target.value })}
              placeholder="e.g., AWS • EC2, IaaS • VirtualBox, CO1"
              className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-surface-dark px-3 py-2 text-xs focus:border-accent-500 focus:outline-none"
            />
          </label>

          <label className="block space-y-1.5">
            <span className="text-xs font-semibold text-ink dark:text-ink-dark">Description</span>
            <textarea
              rows={3}
              value={form.desc}
              onChange={(e) => setForm({ ...form, desc: e.target.value })}
              className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-surface-dark px-3 py-2 text-xs focus:border-accent-500 focus:outline-none"
            />
          </label>

          {(tab === 'modules' || tab === 'experiments') && (
            <div className="rounded-xl border border-dashed border-accent-300 dark:border-accent-700 bg-accent-50/50 dark:bg-accent-950/30 p-4 space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-semibold text-ink dark:text-ink-dark flex items-center gap-1.5">
                  <FileUp className="h-4 w-4 text-accent-700 dark:text-accent-300" />
                  Attach PDF File (Saved locally in browser)
                </span>
                <button
                  type="button"
                  onClick={() => pdfFileInputRef.current?.click()}
                  className="rounded-lg bg-accent-700 px-3 py-1.5 text-[11px] font-semibold text-white hover:bg-accent-800"
                >
                  Choose PDF
                </button>
                <input
                  ref={pdfFileInputRef}
                  type="file"
                  accept="application/pdf,.pdf"
                  onChange={handleLocalPdfSelect}
                  className="hidden"
                />
              </div>

              {form.pdfFile && (
                <div className="flex items-center justify-between gap-2 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 px-3 py-1.5 text-[11px]">
                  <span className="font-mono truncate text-emerald-700 dark:text-emerald-300">
                    ✓ {form.pdfFile} {form.pendingDataUrl ? '(ready to save)' : ''}
                  </span>
                  <button
                    type="button"
                    onClick={() => setForm({ ...form, pdfFile: '', pdfUrl: '', hasLocalPdf: false, pendingDataUrl: '' })}
                    className="text-slate-400 hover:text-rose-500"
                    title="Clear attached PDF"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                </div>
              )}

              {uploadError && <p className="text-[11px] text-rose-500">{uploadError}</p>}
              <p className="text-[10.5px] text-ink-muted">
                Tip: Uploaded PDFs persist locally on this device (max 15 MB each). For sharing publicly with classmates, commit the PDF to GitHub and paste its URL below.
              </p>
            </div>
          )}

          <label className="block space-y-1.5">
            <span className="text-xs font-semibold text-ink dark:text-ink-dark">PDF / GitHub / Resource URL (Optional)</span>
            <input
              value={form.pdfUrl || form.link}
              onChange={(e) =>
                setForm({
                  ...form,
                  link: e.target.value,
                  pdfUrl: e.target.value,
                  hasLocalPdf: false,
                  pendingDataUrl: '',
                  pdfFile: e.target.value ? e.target.value.split('/').pop() : form.pdfFile,
                })
              }
              placeholder="https://... or ./cc/CC_Experiment2.pdf"
              className="w-full rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-surface-dark px-3 py-2 text-xs focus:border-accent-500 focus:outline-none"
            />
          </label>

          {tab === 'experiments' && (
            <label className="block space-y-1.5">
              <span className="text-xs font-semibold text-ink dark:text-ink-dark">Commands / Starter Code (Optional)</span>
              <textarea
                rows={4}
                value={form.terminalCode}
                onChange={(e) => setForm({ ...form, terminalCode: e.target.value })}
                placeholder="aws s3 mb s3://my-bookstore-bucket"
                className="w-full rounded-lg border border-slate-700 bg-slate-950 text-slate-100 px-3 py-2 font-mono text-xs focus:border-accent-500 focus:outline-none"
              />
            </label>
          )}
        </form>
      </Modal>
    </div>
  );
}
