import { DATASETS } from '../data/libraryData';

let pyodidePromise = null;
let pyodideInstance = null;

function loadScript(src) {
  return new Promise((resolve, reject) => {
    const existing = document.querySelector(`script[src="${src}"]`);
    if (existing) {
      if (window.loadPyodide) resolve();
      else existing.addEventListener('load', resolve, { once: true });
      return;
    }
    const script = document.createElement('script');
    script.src = src;
    script.async = true;
    script.onload = resolve;
    script.onerror = () => reject(new Error('Failed to load Python runtime (Pyodide CDN).'));
    document.head.appendChild(script);
  });
}

export async function ensurePyodide(onStatus) {
  if (pyodideInstance) return pyodideInstance;
  if (pyodidePromise) return pyodidePromise;

  pyodidePromise = (async () => {
    onStatus?.('Loading Python 3.12 WebAssembly runtime...');
    await loadScript('https://cdn.jsdelivr.net/pyodide/v0.26.4/full/pyodide.js');
    const py = await window.loadPyodide({
      indexURL: 'https://cdn.jsdelivr.net/pyodide/v0.26.4/full/',
    });

    onStatus?.('Loading core scientific packages (NumPy, Pandas, Matplotlib, SQLite)...');
    await py.loadPackage(['numpy', 'pandas', 'matplotlib', 'sqlite3', 'micropip']);

    // Pre-write bundled datasets into Pyodide virtual filesystem
    onStatus?.('Mounting sample datasets into workspace...');
    for (const ds of DATASETS) {
      if (ds.content) {
        py.FS.writeFile(ds.name, ds.content);
      }
    }

    pyodideInstance = py;
    onStatus?.('Ready');
    return py;
  })();

  try {
    return await pyodidePromise;
  } catch (err) {
    pyodidePromise = null;
    throw err;
  }
}

export async function runPythonCode(code, { extraFiles = {}, extraPackages = [], onStatus } = {}) {
  const start = performance.now();
  const py = await ensurePyodide(onStatus);

  // Write any uploaded/custom files into VFS
  for (const [filename, content] of Object.entries(extraFiles)) {
    py.FS.writeFile(filename, content);
  }

  // Optional extra packages via micropip
  const autoPkgs = new Set(extraPackages.filter(Boolean));
  if (/from\s+bs4|import\s+bs4/i.test(code)) autoPkgs.add('beautifulsoup4');
  if (/import\s+seaborn|from\s+seaborn/i.test(code)) autoPkgs.add('seaborn');
  if (/import\s+sklearn|from\s+sklearn/i.test(code)) autoPkgs.add('scikit-learn');
  if (/import\s+openpyxl|to_excel|read_excel/i.test(code)) autoPkgs.add('openpyxl');
  if (/import\s+scipy|from\s+scipy/i.test(code)) autoPkgs.add('scipy');
  if (/import\s+requests|from\s+requests/i.test(code)) autoPkgs.add('requests');
  if (/import\s+nltk|from\s+nltk/i.test(code)) autoPkgs.add('nltk');
  if (/import\s+wordcloud|from\s+wordcloud/i.test(code)) autoPkgs.add('wordcloud');

  if (autoPkgs.size > 0) {
    onStatus?.(`Installing needed packages: ${[...autoPkgs].join(', ')}...`);
    const micropip = py.pyimport('micropip');
    for (const pkg of autoPkgs) {
      try {
        await py.loadPackage(pkg);
      } catch {
        try {
          await micropip.install(pkg);
        } catch {
          // Allow code to run and show explicit import note if unsupported in WASM
        }
      }
    }
  }

  onStatus?.('Executing Python script...');
  py.globals.set('__user_code__', code);

  const wrapper = `
import sys, io, base64, traceback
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
        fig.savefig(buf, format='png', dpi=130, bbox_inches='tight', facecolor='white')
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
  };
}

export async function runSqlQuery(sql, onStatus) {
  const start = performance.now();
  const py = await ensurePyodide(onStatus);
  py.globals.set('__user_sql__', sql);

  const script = `
import sqlite3, csv, io, json

_conn = sqlite3.connect(':memory:')
_cur = _conn.cursor()

def _load_csv(table_name, filename):
    with open(filename, 'r', encoding='utf-8') as f:
        reader = csv.reader(f)
        rows = list(reader)
    if not rows:
        return
    headers = [h.strip().replace(' ', '_').replace('-', '_') for h in rows[0]]
    # Infer basic types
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
            _out['message'] = f"Query executed successfully. Rows affected: {_cur.rowcount}"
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
