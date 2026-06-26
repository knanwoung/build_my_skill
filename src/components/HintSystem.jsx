import { useState } from 'react'
import { Lightbulb, Eye } from 'lucide-react'

// Système d'indices progressifs.
// L'utilisateur révèle les indices un par un. Le bouton « Voir la solution »
// n'apparaît qu'une fois tous les indices affichés : on l'encourage à chercher
// d'abord par lui-même (meilleure rétention).
export default function HintSystem({ hints, onRevealSolution, solutionShown }) {
  const [revealed, setRevealed] = useState(0)
  const allRevealed = revealed >= hints.length

  return (
    <div className="space-y-3">
      <div className="space-y-2">
        {hints.slice(0, revealed).map((hint, index) => (
          <div
            key={index}
            className="flex gap-2 rounded-lg border border-amber-500/20 bg-amber-500/5 p-3 text-sm text-amber-100"
          >
            <Lightbulb size={16} className="mt-0.5 shrink-0 text-amber-400" />
            <span>
              <strong className="text-amber-300">Indice {index + 1} :</strong>{' '}
              {hint}
            </span>
          </div>
        ))}
      </div>

      <div className="flex flex-wrap gap-2">
        {!allRevealed && (
          <button
            type="button"
            onClick={() => setRevealed((n) => n + 1)}
            className="inline-flex items-center gap-2 rounded-lg border border-amber-500/30 bg-amber-500/10 px-3 py-2 text-sm font-medium text-amber-300 transition hover:bg-amber-500/20"
          >
            <Lightbulb size={15} />
            {revealed === 0 ? 'Besoin d\'un indice ?' : 'Indice suivant'}
            <span className="text-amber-500/70">
              ({revealed}/{hints.length})
            </span>
          </button>
        )}

        {allRevealed && !solutionShown && (
          <button
            type="button"
            onClick={onRevealSolution}
            className="inline-flex items-center gap-2 rounded-lg border border-white/10 px-3 py-2 text-sm font-medium text-slate-300 transition hover:bg-white/5"
          >
            <Eye size={15} /> Voir la solution
          </button>
        )}
      </div>
    </div>
  )
}
