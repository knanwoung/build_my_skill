import { useState } from 'react'
import {
  Dumbbell,
  CheckCircle2,
  Play,
  XCircle,
  Check,
  Loader2,
  Terminal,
} from 'lucide-react'
import Section from './Section.jsx'
import CodeEditor from './CodeEditor.jsx'
import HintSystem from './HintSystem.jsx'
import { runPythonTests, runPythonCode } from '../lib/pyodide.js'

// ============================================================================
//  Bloc « Exercice » + « Correction ». Gère DEUX types d'exercice :
//   - type 'python' : le code est exécuté pour de vrai via Pyodide, et validé
//     par des tests style pytest.
//   - sinon (ex: Git) : vérification synchrone par règles via exercise.validate().
//
//  Astuce : le composant parent passe `key={skill.id}` pour réinitialiser tout
//  l'état quand on change de skill.
// ============================================================================
export default function ExerciseSection({ exercise, accentText, accentBg, onSolved }) {
  const isPython = exercise.type === 'python'

  const [code, setCode] = useState(exercise.starterCode)
  const [solutionShown, setSolutionShown] = useState(false)

  // État commun de résultat. Pour les règles : { passed, checks }.
  // Pour Python : { compiled, passed, error, output, results }.
  const [result, setResult] = useState(null)
  const [status, setStatus] = useState('idle') // idle | running
  const [output, setOutput] = useState(null) // sortie du bouton « Exécuter »

  // --- Vérification par règles (Git, etc.) -----------------------------------
  function checkRules() {
    const outcome = exercise.validate(code)
    setResult(outcome)
    if (outcome.passed) onSolved()
  }

  // --- Vérification Python (Pyodide) -----------------------------------------
  async function checkPython() {
    setStatus('running')
    setOutput(null)
    try {
      const outcome = await runPythonTests(code, exercise.tests)
      setResult(outcome)
      if (outcome.passed) onSolved()
    } catch (error) {
      setResult({
        compiled: false,
        passed: false,
        error: error.message ?? 'Erreur inattendue.',
        output: '',
        results: [],
      })
    } finally {
      setStatus('idle')
    }
  }

  // « Exécuter » : lance le code et montre la sortie (sans juger les tests).
  async function runOnly() {
    setStatus('running')
    setResult(null)
    try {
      const res = await runPythonCode(code)
      setOutput(res)
    } catch (error) {
      setOutput({ ok: false, error: error.message, output: '' })
    } finally {
      setStatus('idle')
    }
  }

  function resetEditor() {
    setCode(exercise.starterCode)
    setResult(null)
    setOutput(null)
  }

  const running = status === 'running'

  return (
    <>
      <Section
        step={5}
        icon={<Dumbbell size={20} />}
        title="À toi de jouer : exercice"
        accentText={accentText}
      >
        <div className="rounded-xl border border-white/10 bg-white/[0.03] p-5">
          <p className="font-medium text-slate-200">{exercise.brief}</p>
          <ol className="mt-3 list-decimal space-y-1 pl-5 text-sm text-slate-400">
            {exercise.instructions.map((instruction, i) => (
              <li key={i}>{instruction}</li>
            ))}
          </ol>

          <div className="mt-4">
            <CodeEditor
              value={code}
              onChange={setCode}
              language={exercise.language}
              height="220px"
            />
          </div>

          <div className="mt-3 flex flex-wrap items-center gap-3">
            <button
              type="button"
              disabled={running}
              onClick={isPython ? checkPython : checkRules}
              className="inline-flex items-center gap-2 rounded-lg bg-brand-600 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-brand-700 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {running ? <Loader2 size={15} className="animate-spin" /> : <Play size={15} />}
              {running ? 'Exécution…' : 'Vérifier mon code'}
            </button>

            {isPython && (
              <button
                type="button"
                disabled={running}
                onClick={runOnly}
                className="inline-flex items-center gap-2 rounded-lg border border-white/10 px-4 py-2.5 text-sm font-medium text-slate-300 transition hover:bg-white/5 disabled:opacity-60"
              >
                <Terminal size={15} /> Exécuter
              </button>
            )}

            <button
              type="button"
              onClick={resetEditor}
              className="text-sm text-slate-400 transition hover:text-white"
            >
              Réinitialiser l'éditeur
            </button>
          </div>

          {/* Indication au premier lancement de Pyodide (téléchargement). */}
          {isPython && running && (
            <p className="mt-3 text-xs text-slate-500">
              Au tout premier lancement, Python se télécharge dans ton navigateur
              (quelques secondes). Les fois suivantes, c'est instantané.
            </p>
          )}

          {/* Sortie du bouton « Exécuter » */}
          {output && (
            <div className="mt-4 rounded-lg border border-white/10 bg-black/30 p-4">
              <p className="mb-1 text-xs font-semibold uppercase tracking-wider text-slate-500">
                Sortie
              </p>
              <pre className="overflow-x-auto whitespace-pre-wrap text-sm text-slate-200">
                {output.output || '(aucune sortie)'}
              </pre>
              {output.error && (
                <p className="mt-2 text-sm text-rose-400">{output.error}</p>
              )}
            </div>
          )}

          {/* Résultat de la vérification */}
          {result && (
            <ExerciseResult result={result} isPython={isPython} />
          )}

          {/* Indices progressifs + révélation de la solution */}
          <div className="mt-5 border-t border-white/5 pt-5">
            <HintSystem
              hints={exercise.hints}
              solutionShown={solutionShown}
              onRevealSolution={() => setSolutionShown(true)}
            />
          </div>
        </div>
      </Section>

      {/* 6) CORRECTION (révélée après les indices) */}
      {solutionShown && (
        <Section
          step={6}
          icon={<CheckCircle2 size={20} />}
          title="Correction production-ready"
          accentText={accentText}
        >
          <CodeEditor
            value={exercise.solution}
            language={exercise.language}
            readOnly
            height={`${exercise.solution.split('\n').length * 22 + 16}px`}
          />
        </Section>
      )}
    </>
  )
}

// Affichage du résultat (commun aux deux types, avec quelques détails Python).
function ExerciseResult({ result, isPython }) {
  // Erreur de compilation/syntaxe côté Python.
  if (isPython && result.compiled === false) {
    return (
      <div className="mt-4 rounded-lg border border-rose-500/30 bg-rose-500/10 p-4">
        <p className="font-semibold text-rose-300">Ton code n'a pas pu s'exécuter :</p>
        <pre className="mt-2 overflow-x-auto whitespace-pre-wrap text-sm text-rose-200">
          {result.error}
        </pre>
      </div>
    )
  }

  // Liste de contrôles : pour Python ce sont les tests, pour les règles les checks.
  const items = isPython
    ? result.results.map((r) => ({ ok: r.ok, label: r.name, detail: r.ok ? null : r.message }))
    : result.checks.map((c) => ({ ok: c.ok, label: c.label, detail: null }))

  return (
    <div
      className={[
        'mt-4 rounded-lg border p-4',
        result.passed
          ? 'border-emerald-500/30 bg-emerald-500/10'
          : 'border-amber-500/30 bg-amber-500/10',
      ].join(' ')}
    >
      <p
        className={`mb-2 font-semibold ${
          result.passed ? 'text-emerald-300' : 'text-amber-300'
        }`}
      >
        {result.passed
          ? '🎉 Bravo ! Exercice réussi, skill validé.'
          : isPython
            ? 'Presque ! Certains tests échouent encore :'
            : 'Presque ! Vérifie les points manquants :'}
      </p>
      <ul className="space-y-1.5">
        {items.map((item, i) => (
          <li key={i} className="text-sm text-slate-200">
            <span className="flex items-center gap-2">
              {item.ok ? (
                <Check size={16} className="text-emerald-400" />
              ) : (
                <XCircle size={16} className="text-amber-400" />
              )}
              <span className="font-mono text-xs">{item.label}</span>
            </span>
            {item.detail && (
              <span className="ml-6 block text-xs text-amber-200/80">{item.detail}</span>
            )}
          </li>
        ))}
      </ul>
    </div>
  )
}
