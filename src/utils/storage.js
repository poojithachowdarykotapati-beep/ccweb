import {
  CC_DEFAULT_MODULES,
  CC_DEFAULT_EXPERIMENTS,
  CC_DEFAULT_TOOLS,
  CC_DEFAULT_PROJECTS,
} from '../data/cloudComputingData';

const STORAGE_KEY = 'poojitha_library_ccweb_v7';
const LEGACY_KEYS = ['poojitha_library_ccweb_v6', 'poojitha_library_ccweb_v5', 'poojitha_library_ccweb_v4', 'poojitha_library_ccweb_v3'];

export const DEFAULT_CC_DATA = {
  modules: CC_DEFAULT_MODULES,
  experiments: CC_DEFAULT_EXPERIMENTS,
  tools: CC_DEFAULT_TOOLS,
  projects: CC_DEFAULT_PROJECTS,
};

function mergeOfficialDefaults(savedList, defaultList) {
  if (!Array.isArray(savedList) || savedList.length === 0) {
    return defaultList.map((item) => ({ ...item }));
  }
  const byId = new Map(savedList.map((it) => [it.id, it]));
  const merged = defaultList.map((def) => {
    const existing = byId.get(def.id);
    if (!existing) return { ...def };
    // Preserve user PDF attachments/edits while ensuring official metadata & newly preloaded PDFs exist
    byId.delete(def.id);
    return {
      ...def,
      ...existing,
      pdfUrl: existing.pdfUrl || def.pdfUrl || '',
      pdfFile: existing.pdfFile || def.pdfFile || '',
      flipbookUrl: existing.flipbookUrl || def.flipbookUrl || '',
      link: existing.link || def.link || '',
      subTasks: existing.subTasks || def.subTasks || [],
      topics: existing.topics || def.topics || [],
      outcomes: existing.outcomes || def.outcomes || [],
      linkedExperiments: def.linkedExperiments || [],
      terminalCode: existing.terminalCode || def.terminalCode || '',
    };
  });
  // Append any custom user-created entries
  byId.forEach((custom) => {
    if (!custom.isOfficial) {
      merged.push(custom);
    }
  });
  return merged;
}

function buildDefaultState() {
  return {
    theme: 'light',
    bookmarks: [],
    ccData: {
      modules: CC_DEFAULT_MODULES.map((m) => ({ ...m })),
      experiments: CC_DEFAULT_EXPERIMENTS.map((e) => ({ ...e })),
      tools: CC_DEFAULT_TOOLS.map((t) => ({ ...t })),
      projects: CC_DEFAULT_PROJECTS.map((p) => ({ ...p })),
    },
  };
}

export function loadLibraryState() {
  try {
    const currentRaw = localStorage.getItem(STORAGE_KEY);
    const raw = currentRaw || LEGACY_KEYS.map((k) => localStorage.getItem(k)).find(Boolean);
    if (!raw) {
      return buildDefaultState();
    }
    const parsed = JSON.parse(raw);
    const isLegacy = !currentRaw;
    const rawExps = Array.isArray(parsed.ccData?.experiments) ? parsed.ccData.experiments : [];
    const filteredExps = isLegacy
      ? rawExps.filter((e) => e.id === 'cc-exp-1' || !e.isOfficial)
      : rawExps;
    return {
      // Fresh default to Light Mode when migrating to v7; respect user toggle afterward
      theme: isLegacy ? 'light' : parsed.theme === 'dark' ? 'dark' : 'light',
      bookmarks: Array.isArray(parsed.bookmarks) ? parsed.bookmarks : [],
      ccData: {
        modules: mergeOfficialDefaults(parsed.ccData?.modules, CC_DEFAULT_MODULES),
        experiments: mergeOfficialDefaults(filteredExps, CC_DEFAULT_EXPERIMENTS),
        tools: mergeOfficialDefaults(parsed.ccData?.tools, CC_DEFAULT_TOOLS),
        projects: mergeOfficialDefaults(parsed.ccData?.projects, CC_DEFAULT_PROJECTS),
      },
    };
  } catch {
    return buildDefaultState();
  }
}

export function saveLibraryState(state) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // ignore quota errors
  }
}

export function resetCcDataToDefault() {
  return {
    modules: CC_DEFAULT_MODULES.map((m) => ({ ...m })),
    experiments: CC_DEFAULT_EXPERIMENTS.map((e) => ({ ...e })),
    tools: CC_DEFAULT_TOOLS.map((t) => ({ ...t })),
    projects: CC_DEFAULT_PROJECTS.map((p) => ({ ...p })),
  };
}
