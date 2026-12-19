const STORAGE_KEY = 'ccweb_workspace_state_v1';

export const DEFAULT_SETTINGS = {
  theme: 'light',
  fontSize: 13,
  tabSize: 4,
  lineNumbers: true,
  wordWrap: false,
};

export function loadWorkspaceState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return {
        completedParts: [],
        settings: DEFAULT_SETTINGS,
        codeDrafts: {},
      };
    }
    const parsed = JSON.parse(raw);
    return {
      completedParts: Array.isArray(parsed.completedParts) ? parsed.completedParts : [],
      settings: { ...DEFAULT_SETTINGS, ...(parsed.settings || {}) },
      codeDrafts: parsed.codeDrafts && typeof parsed.codeDrafts === 'object' ? parsed.codeDrafts : {},
    };
  } catch {
    return {
      completedParts: [],
      settings: DEFAULT_SETTINGS,
      codeDrafts: {},
    };
  }
}

export function saveWorkspaceState(state) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota errors gracefully
  }
}
