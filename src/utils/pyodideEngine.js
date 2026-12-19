import { DATASETS } from '../data/libraryData';

let pyodidePromise = null;
let pyodideInstance = null;
const installedPackages = new Set();

export const CORE_PACKAGES = [
  'numpy',
  'pandas',
  'matplotlib',
  'scipy',
  'scikit-learn',
  'sqlite3',
  'micropip',
];

export const POPULAR_PACKAGES = [
  'seaborn',
  'statsmodels',
  'beautifulsoup4',
  'openpyxl',
  'requests',
  'pyodide-http',
  'nltk',
  'vaderSentiment',
  'wordcloud',
  'lxml',
  'sympy',
  'networkx',
  'pillow',
  'html5lib',
];

// Map Python import module names -> pip/Pyodide package names
const IMPORT_TO_PACKAGE = {
  bs4: 'beautifulsoup4',
  sklearn: 'scikit-learn',
  cv2: 'opencv-python',
  PIL: 'pillow',
  yaml: 'pyyaml',
  dateutil: 'python-dateutil',
  vaderSentiment: 'vaderSentiment',
  wordcloud: 'wordcloud',
  openpyxl: 'openpyxl',
  xlrd: 'xlrd',
  lxml: 'lxml',
  html5lib: 'html5lib',
  seaborn: 'seaborn',
  sns: 'seaborn',
  statsmodels: 'statsmodels',
  scipy: 'scipy',
  nltk: 'nltk',
  requests: 'requests',
  sympy: 'sympy',
  networkx: 'networkx',
  plotly: 'plotly',
  pyodide_http: 'pyodide-http',
};

const BINARY_PUBLIC_FILES = [
  { vfsName: 'Students.xlsx', url: './datasets/Students.xlsx' },
  { vfsName: 'College-data.xlsx', url: './datasets/College-data.xlsx' },
  { vfsName: 'students.json', url: './datasets/students.json' },
  { vfsName: 'iris_output.csv', url: './datasets/iris_output.csv' },
  { vfsName: 'Mall_Customers.csv', url: './datasets/Mall_Customers.csv' },
  { vfsName: 'marketing_campaign.csv', url: './datasets/marketing_campaign.csv' },
  { vfsName: 'product_reviews.csv', url: './datasets/product_reviews.csv' },
  { vfsName: 'reviews.html', url: './datasets/reviews.html' },
];

export function getInstalledPackages() {
  return [...installedPackages].sort();
}

function loadScript(src) {
  return new Promise((resolve, reject) => {
    const existing = document.querySelector(`script[src="${src}"]`);
    if (existing) {
      if (window.loadPyodide) resolve();
      else {
        existing.addEventListener('load', resolve, { once: true });
        existing.addEventListener('error', () => reject(new Error('Failed to load Pyodide CDN script.')), { once: true });
      }
      return;
    }
    const script = document.createElement('script');
    script.src = src;
    script.async = true;
    script.onload = resolve;
    script.onerror = () => reject(new Error('Failed to load Python runtime (Pyodide CDN). Check your internet connection.'));
    document.head.appendChild(script);
  });
}

async function mountBundledDatasets(py) {
  // Mount inline text datasets
  for (const ds of DATASETS) {
    if (ds.content) {
      try {
        py.FS.writeFile(ds.name, ds.content);
      } catch {
        // ignore
      }
    }
  }
  // Mount binary & static files (.xlsx, .json, .csv, .html) from ./datasets/
  await Promise.all(
    BINARY_PUBLIC_FILES.map(async ({ vfsName, url }) => {
      try {
        const res = await fetch(url);
        if (!res.ok) return;
        const buf = await res.arrayBuffer();
        py.FS.writeFile(vfsName, new Uint8Array(buf));
      } catch {
        // ignore individual fetch misses
      }
    })
  );
}

async function installBrowserPatches(py) {
  // Patch Pyodide urllib/requests via pyodide_http if available AND patch pandas read_csv/read_json
  // to gracefully fetch URLs through Pyodide open_url with local fallback for lab datasets!
  await py.runPythonAsync(`
import warnings
warnings.filterwarnings('ignore')

import os, io, json
try:
    import pyodide_http
    pyodide_http.patch_all()
except Exception:
    pass

try:
    import pandas as _pd
    from pyodide.http import open_url as _open_url

    _orig_read_csv = _pd.read_csv
    _orig_read_json = _pd.read_json

    _LOCAL_URL_MAP = {
        'iris.csv': 'iris.csv',
        'Mall_Customers.csv': 'Mall_Customers.csv',
        'marketing_campaign.csv': 'marketing_campaign.csv',
        'product_reviews.csv': 'product_reviews.csv',
        'students.json': 'students.json',
    }

    def _smart_read_csv(filepath_or_buffer, *args, **kwargs):
        if isinstance(filepath_or_buffer, str) and filepath_or_buffer.startswith(('http://', 'https://')):
            for key, local_file in _LOCAL_URL_MAP.items():
                if key.lower() in filepath_or_buffer.lower() and os.path.exists(local_file):
                    return _orig_read_csv(local_file, *args, **kwargs)
            return _orig_read_csv(_open_url(filepath_or_buffer), *args, **kwargs)
        return _orig_read_csv(filepath_or_buffer, *args, **kwargs)

    def _smart_read_json(path_or_buf, *args, **kwargs):
        if isinstance(path_or_buf, str) and path_or_buf.startswith(('http://', 'https://')):
            try:
                return _orig_read_json(_open_url(path_or_buf), *args, **kwargs)
            except Exception:
                if 'jsonplaceholder.typicode.com/users' in path_or_buf:
                    print("[Info] Using offline sample users JSON (remote fetch blocked).")
                    sample_users = [
                        {"id": 1, "name": "Leanne Graham", "username": "Bret", "email": "Sincere@april.biz", "city": "Gwenborough"},
                        {"id": 2, "name": "Ervin Howell", "username": "Antonette", "email": "Shanna@melissa.tv", "city": "Wisokyburgh"},
                        {"id": 3, "name": "Clementine Bauch", "username": "Samantha", "email": "Nathan@yesenia.net", "city": "McKenziehaven"},
                        {"id": 4, "name": "Patricia Lebsack", "username": "Karianne", "email": "Julianne.OConner@kory.org", "city": "South Elvis"},
                        {"id": 5, "name": "Chelsey Dietrich", "username": "Kamren", "email": "Lucio_Hettinger@annie.ca", "city": "Roscoeview"},
                    ]
                    return _pd.DataFrame(sample_users)
                raise
        return _orig_read_json(path_or_buf, *args, **kwargs)

    _pd.read_csv = _smart_read_csv
    _pd.read_json = _smart_read_json
except Exception:
    pass

# Provide safe interactive input() fallback inside WASM browser
import builtins
def _safe_input(prompt=""):
    print(f"{prompt}[auto-input unavailable in browser]")
    return ""
builtins.input = _safe_input
`);
}

export async function ensurePyodide(onStatus) {
  if (pyodideInstance) return pyodideInstance;
  if (pyodidePromise) return pyodidePromise;

  pyodidePromise = (async () => {
    onStatus?.('Loading Python 3.12 WebAssembly engine...');
    await loadScript('https://cdn.jsdelivr.net/pyodide/v0.26.4/full/pyodide.js');
    const py = await window.loadPyodide({
      indexURL: 'https://cdn.jsdelivr.net/pyodide/v0.26.4/full/',
    });

    onStatus?.('Loading core packages (NumPy, Pandas, Matplotlib, SciPy, Scikit-Learn, SQLite)...');
    await py.loadPackage(CORE_PACKAGES);
    CORE_PACKAGES.forEach((p) => installedPackages.add(p));

    // Also install pyodide-http silently for requests/urllib browser support
    try {
      const micropip = py.pyimport('micropip');
      await micropip.install('pyodide-http');
      installedPackages.add('pyodide-http');
    } catch {
      // non-fatal
    }

    onStatus?.('Mounting lab datasets (CSV, JSON, XLSX, HTML)...');
    await mountBundledDatasets(py);
    await installBrowserPatches(py);

    pyodideInstance = py;
    onStatus?.('Python 3.12 Ready');
    return py;
  })();

  try {
    return await pyodidePromise;
  } catch (err) {
    pyodidePromise = null;
    throw err;
  }
}

export async function installPackages(pkgList, onStatus) {
  const py = await ensurePyodide(onStatus);
  const micropip = py.pyimport('micropip');
  const results = [];

  for (const rawPkg of pkgList) {
    const pkg = rawPkg.trim();
    if (!pkg) continue;
    if (installedPackages.has(pkg)) {
      results.push({ pkg, ok: true, cached: true });
      continue;
    }
    onStatus?.(`Installing ${pkg}...`);
    try {
      await py.loadPackage(pkg);
      installedPackages.add(pkg);
      results.push({ pkg, ok: true });
    } catch {
      try {
        await micropip.install(pkg);
        installedPackages.add(pkg);
        results.push({ pkg, ok: true });
      } catch (err) {
        results.push({ pkg, ok: false, error: err?.message || String(err) });
      }
    }
  }

  // Re-patch requests if requests/pyodide-http was just installed
  if (results.some((r) => r.ok && (r.pkg === 'requests' || r.pkg === 'pyodide-http'))) {
    try {
      await py.runPythonAsync(`
try:
    import pyodide_http
    pyodide_http.patch_all()
except Exception:
    pass
`);
    } catch {
      // ignore
    }
  }

  onStatus?.('Ready');
  return results;
}

function detectPackagesFromCode(code) {
  const needed = new Set();
  for (const line of code.split('\n')) {
    const m = line.match(/^\s*(?:import|from)\s+([a-zA-Z0-9_]+)/);
    if (m) {
      const mod = m[1];
      if (IMPORT_TO_PACKAGE[mod]) needed.add(IMPORT_TO_PACKAGE[mod]);
    }
  }
  if (/read_excel|to_excel/i.test(code)) needed.add('openpyxl');
  return [...needed].filter((p) => !installedPackages.has(p));
}

export async function runPythonCode(code, { extraFiles = {}, extraPackages = [], onStatus } = {}) {
  const start = performance.now();
  const py = await ensurePyodide(onStatus);

  // Write any uploaded/custom files into VFS
  for (const [filename, content] of Object.entries(extraFiles)) {
    py.FS.writeFile(filename, content);
  }

  // Auto-detect + explicit packages
  const autoNeeded = detectPackagesFromCode(code);
  const allToInstall = [...new Set([...extraPackages.filter(Boolean), ...autoNeeded])];
  if (allToInstall.length > 0) {
    await installPackages(allToInstall, onStatus);
  }

  onStatus?.('Executing Python script...');
  py.globals.set('__user_code__', code);

  const wrapper = `
import sys, io, base64, traceback, warnings
warnings.filterwarnings('ignore')

import matplotlib
matplotlib.use('Agg')
import matplotlib.pyplot as plt

_stdout = io.StringIO()
_stderr = io.StringIO()
_old_out, _old_err = sys.stdout, sys.stderr
sys.stdout, sys.stderr = _stdout, _stderr
plt.close('all')
_error = None
_plots = []

try:
    _ns = {'__name__': '__main__'}
    exec(__user_code__, _ns)
    for num in plt.get_fignums():
        fig = plt.figure(num)
        buf = io.BytesIO()
        fig.savefig(buf, format='png', dpi=140, bbox_inches='tight', facecolor='white')
        buf.seek(0)
        _plots.append(base64.b64encode(buf.read()).decode('ascii'))
    plt.close('all')
except Exception:
    _error = traceback.format_exc()
finally:
    sys.stdout, sys.stderr = _old_out, _old_err

{
    'stdout': _stdout.getvalue(),
    'stderr': _stderr.getvalue(),
    'error': _error,
    'plots': _plots,
}
`;

  const resProxy = await py.runPythonAsync(wrapper);
  const result = resProxy.toJs({ dict_converter: Object.fromEntries });
  resProxy.destroy?.();

  return {
    stdout: result.stdout || '',
    stderr: result.stderr || '',
    error: result.error || null,
    plots: Array.isArray(result.plots) ? result.plots : [],
    durationMs: Math.round(performance.now() - start),
    installedNow: allToInstall,
  };
}

export async function runSqlQuery(sql, onStatus) {
  const start = performance.now();
  const py = await ensurePyodide(onStatus);
  py.globals.set('__user_sql__', sql);

  const script = `
import sqlite3, csv, json

_conn = sqlite3.connect(':memory:')
_cur = _conn.cursor()

def _load_csv(table_name, filename):
    with open(filename, 'r', encoding='utf-8') as f:
        reader = csv.reader(f)
        rows = list(reader)
    if not rows:
        return
    headers = [h.strip().replace(' ', '_').replace('-', '_') for h in rows[0]]
    types = []
    sample_rows = rows[1:]
    for idx in range(len(headers)):
        is_num = True
        is_int = True
        for r in sample_rows[:25]:
            if idx >= len(r) or r[idx].strip() == '':
                continue
            val = r[idx].strip()
            try:
                float(val)
                if '.' in val:
                    is_int = False
            except ValueError:
                is_num = False
                is_int = False
                break
        types.append('INTEGER' if (is_num and is_int) else ('REAL' if is_num else 'TEXT'))
    col_defs = ', '.join(f'"{h}" {t}' for h, t in zip(headers, types))
    _cur.execute(f'CREATE TABLE IF NOT EXISTS "{table_name}" ({col_defs})')
    placeholders = ', '.join(['?'] * len(headers))
    for r in sample_rows:
        if len(r) < len(headers):
            r = r + [''] * (len(headers) - len(r))
        converted = []
        for idx, val in enumerate(r[:len(headers)]):
            v = val.strip()
            if v == '':
                converted.append(None)
            elif types[idx] == 'INTEGER':
                try: converted.append(int(float(v)))
                except: converted.append(None)
            elif types[idx] == 'REAL':
                try: converted.append(float(v))
                except: converted.append(None)
            else:
                converted.append(v)
        _cur.execute(f'INSERT INTO "{table_name}" VALUES ({placeholders})', converted)

for tbl, fn in [
    ('students', 'students.csv'),
    ('iris', 'iris.csv'),
    ('mall_customers', 'Mall_Customers.csv'),
    ('product_reviews', 'product_reviews.csv'),
    ('sample_data', 'data.csv'),
]:
    try:
        _load_csv(tbl, fn)
    except Exception:
        pass
_conn.commit()

_out = {'columns': [], 'rows': [], 'error': None, 'tables': []}
try:
    _cur.execute("SELECT name FROM sqlite_master WHERE type='table' ORDER BY name")
    for (tname,) in _cur.fetchall():
        _cur.execute(f'PRAGMA table_info("{tname}")')
        cols = [{'name': c[1], 'type': c[2]} for c in _cur.fetchall()]
        _cur.execute(f'SELECT COUNT(*) FROM "{tname}"')
        cnt = _cur.fetchone()[0]
        _out['tables'].append({'name': tname, 'columns': cols, 'count': cnt})

    _sql = __user_sql__.strip()
    if _sql:
        _cur.execute(_sql)
        if _cur.description:
            _out['columns'] = [d[0] for d in _cur.description]
            _out['rows'] = [[str(x) if x is not None else 'NULL' for x in row] for row in _cur.fetchall()[:200]]
        else:
            _conn.commit()
            _out['message'] = f"Query executed. Rows affected: {_cur.rowcount}"
except Exception as e:
    _out['error'] = str(e)
finally:
    _conn.close()

json.dumps(_out)
`;

  const rawJson = await py.runPythonAsync(script);
  const parsed = JSON.parse(rawJson);
  return {
    ...parsed,
    durationMs: Math.round(performance.now() - start),
  };
}
