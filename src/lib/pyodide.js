// ============================================================================
//  Exécution de code Python dans le navigateur, via Pyodide (Python compilé en
//  WebAssembly). Aucun backend nécessaire : tout tourne côté client, en bac à
//  sable. Pyodide est chargé À LA DEMANDE (au premier « Vérifier ») pour ne pas
//  ralentir le chargement initial de l'app.
//
//  On utilise le paquet npm `pyodide` servi par jsDelivr avec une plage de
//  version (@0.27) : jsDelivr résout automatiquement la dernière 0.27.x, ce qui
//  évite de coder en dur un numéro de patch exact.
// ============================================================================

const PYODIDE_INDEX = 'https://cdn.jsdelivr.net/npm/pyodide@0.27/'

let pyodidePromise = null

// Charge le script pyodide.js une seule fois (injection d'une balise <script>).
function loadPyodideScript() {
  return new Promise((resolve, reject) => {
    if (window.loadPyodide) return resolve()
    const existing = document.querySelector('script[data-pyodide]')
    if (existing) {
      existing.addEventListener('load', () => resolve())
      existing.addEventListener('error', () =>
        reject(new Error('Échec du chargement de Pyodide.')),
      )
      return
    }
    const script = document.createElement('script')
    script.src = PYODIDE_INDEX + 'pyodide.js'
    script.async = true
    script.dataset.pyodide = 'true'
    script.onload = () => resolve()
    script.onerror = () => reject(new Error('Échec du chargement de Pyodide.'))
    document.head.appendChild(script)
  })
}

// Renvoie l'instance Pyodide (la crée au premier appel, la réutilise ensuite).
export function getPyodide() {
  if (!pyodidePromise) {
    pyodidePromise = (async () => {
      await loadPyodideScript()
      return window.loadPyodide({ indexURL: PYODIDE_INDEX })
    })().catch((error) => {
      // En cas d'échec réseau, on réautorise une nouvelle tentative plus tard.
      pyodidePromise = null
      throw error
    })
  }
  return pyodidePromise
}

// Code Python « outil » injecté côté Pyodide : un mini-lanceur de tests qui
// imite juste assez pytest (`with pytest.raises(...)`) pour nos exercices.
const HARNESS = `
import json, io, contextlib, sys, types


class _Raises:
    """Imite pytest.raises pour vérifier qu'une exception est bien levée."""

    def __init__(self, exc):
        self.exc = exc

    def __enter__(self):
        return self

    def __exit__(self, exc_type, exc, tb):
        if exc_type is None:
            raise AssertionError(self.exc.__name__ + " attendu, mais rien n'a été levé")
        return issubclass(exc_type, self.exc)


_pytest = types.ModuleType("pytest")
_pytest.raises = lambda exc: _Raises(exc)
sys.modules["pytest"] = _pytest


def _run_user_tests(user_code, test_code):
    """Exécute le code de l'utilisateur puis chaque fonction test_*.

    Renvoie un JSON : compilation OK ?, sortie stdout, et le détail des tests.
    """
    ns = {}
    output = io.StringIO()
    try:
        with contextlib.redirect_stdout(output):
            exec(user_code, ns)
            exec(test_code, ns)
    except Exception as e:  # erreur de syntaxe ou à l'exécution du code
        return json.dumps({
            "compiled": False,
            "passed": False,
            "error": type(e).__name__ + ": " + str(e),
            "output": output.getvalue(),
            "results": [],
        })

    results = []
    for name in sorted(n for n in ns if n.startswith("test_") and callable(ns[n])):
        try:
            with contextlib.redirect_stdout(output):
                ns[name]()
            results.append({"name": name, "ok": True, "message": "OK"})
        except AssertionError as e:
            results.append({"name": name, "ok": False, "message": str(e) or "assertion échouée"})
        except Exception as e:
            results.append({"name": name, "ok": False, "message": type(e).__name__ + ": " + str(e)})

    return json.dumps({
        "compiled": True,
        "passed": bool(results) and all(r["ok"] for r in results),
        "error": None,
        "output": output.getvalue(),
        "results": results,
    })


def _run_user_code(user_code):
    """Exécute simplement le code et capture la sortie standard."""
    output = io.StringIO()
    try:
        with contextlib.redirect_stdout(output):
            exec(user_code, {})
        return json.dumps({"ok": True, "error": None, "output": output.getvalue()})
    except Exception as e:
        return json.dumps({"ok": False, "error": type(e).__name__ + ": " + str(e), "output": output.getvalue()})
`

let harnessReady = false

async function ensureHarness() {
  const py = await getPyodide()
  if (!harnessReady) {
    py.runPython(HARNESS)
    harnessReady = true
  }
  return py
}

// Lance les tests pytest-like sur le code de l'utilisateur.
// Renvoie { compiled, passed, error, output, results: [{ name, ok, message }] }.
export async function runPythonTests(userCode, testCode) {
  const py = await ensureHarness()
  const runner = py.globals.get('_run_user_tests')
  try {
    const json = runner(userCode, testCode)
    return JSON.parse(json)
  } finally {
    runner.destroy()
  }
}

// Exécute le code et renvoie sa sortie standard. { ok, error, output }.
export async function runPythonCode(userCode) {
  const py = await ensureHarness()
  const runner = py.globals.get('_run_user_code')
  try {
    const json = runner(userCode)
    return JSON.parse(json)
  } finally {
    runner.destroy()
  }
}
