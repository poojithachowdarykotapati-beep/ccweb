const STORAGE_KEY = 'poojitha_library_ccweb_v2';

export const DEFAULT_CC_DATA = {
  modules: [],
  experiments: [],
  tools: [],
  projects: [],
};

export function loadLibraryState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return {
        theme: 'light',
        ccData: { ...DEFAULT_CC_DATA },
      };
    }
    const parsed = JSON.parse(raw);
    return {
      theme: parsed.theme === 'dark' ? 'dark' : 'light',
      ccData: {
        modules: Array.isArray(parsed.ccData?.modules) ? parsed.ccData.modules : [],
        experiments: Array.isArray(parsed.ccData?.experiments) ? parsed.ccData.experiments : [],
        tools: Array.isArray(parsed.ccData?.tools) ? parsed.ccData.tools : [],
        projects: Array.isArray(parsed.ccData?.projects) ? parsed.ccData.projects : [],
      },
    };
  } catch {
    return {
      theme: 'light',
      ccData: { ...DEFAULT_CC_DATA },
    };
  }
}

export function saveLibraryState(state) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // ignore quota errors
  }
}
