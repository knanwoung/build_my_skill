import { useState } from 'react'
import { ShieldCheck } from 'lucide-react'

// Checklist de qualité « production » à cocher pour chaque exercice.
// L'état est local (non sauvegardé) : c'est un outil de relecture, un rappel
// des bons réflexes (sécurité, gestion d'erreurs, structure) avant de valider.
export default function QualityChecklist({ items }) {
  const [checked, setChecked] = useState({})

  function toggle(id) {
    setChecked((prev) => ({ ...prev, [id]: !prev[id] }))
  }

  const doneCount = items.filter((item) => checked[item.id]).length

  return (
    <div className="rounded-xl border border-white/10 bg-white/[0.03] p-5">
      <div className="mb-3 flex items-center gap-2">
        <ShieldCheck size={18} className="text-emerald-400" />
        <h3 className="font-semibold text-white">Checklist qualité production</h3>
        <span className="ml-auto text-sm text-slate-400">
          {doneCount}/{items.length}
        </span>
      </div>
      <ul className="space-y-2">
        {items.map((item) => (
          <li key={item.id}>
            <label className="flex cursor-pointer items-start gap-3 text-sm">
              <input
                type="checkbox"
                checked={Boolean(checked[item.id])}
                onChange={() => toggle(item.id)}
                className="mt-0.5 h-4 w-4 shrink-0 cursor-pointer accent-emerald-500"
              />
              <span
                className={
                  checked[item.id]
                    ? 'text-slate-500 line-through'
                    : 'text-slate-300'
                }
              >
                {item.label}
              </span>
            </label>
          </li>
        ))}
      </ul>
    </div>
  )
}
