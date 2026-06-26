import { Link } from 'react-router-dom'
import { Check, Clock, ArrowRight } from 'lucide-react'
import { ACCENT_CLASSES } from '../data/accents.js'
import { useProgress } from '../context/ProgressContext.jsx'

// Carte cliquable représentant un skill (utilisée sur le tableau de bord).
// Le skill appartient au parcours actif : on y lit son niveau pour la couleur.
export default function SkillCard({ skill }) {
  const { getStatus, track } = useProgress()
  const status = getStatus(skill.id)
  const level = track.levels.find((l) => l.id === skill.level)
  const accent = ACCENT_CLASSES[level.accent]
  const available = Boolean(skill.content)

  return (
    <Link
      to={`/skill/${skill.id}`}
      className={[
        'group relative flex flex-col gap-3 rounded-xl border bg-white/[0.03] p-4 transition-all hover:-translate-y-0.5 hover:bg-white/[0.06]',
        status === 'done' ? accent.border : 'border-white/10',
      ].join(' ')}
    >
      <div className="flex items-start justify-between gap-2">
        {/* Numéro du skill dans une pastille à la couleur du niveau. */}
        <span
          className={`grid h-9 w-9 shrink-0 place-items-center rounded-lg text-sm font-bold ${accent.bgSoft} ${accent.text}`}
        >
          {skill.num}
        </span>

        {/* Badge d'état en haut à droite. */}
        {status === 'done' ? (
          <span className="flex items-center gap-1 rounded-full bg-emerald-500/15 px-2 py-0.5 text-xs font-medium text-emerald-400">
            <Check size={12} /> Terminé
          </span>
        ) : status === 'in_progress' ? (
          <span className="rounded-full bg-amber-500/15 px-2 py-0.5 text-xs font-medium text-amber-400">
            En cours
          </span>
        ) : !available ? (
          <span className="flex items-center gap-1 rounded-full bg-white/5 px-2 py-0.5 text-xs font-medium text-slate-400">
            <Clock size={11} /> Bientôt
          </span>
        ) : (
          <span className="rounded-full bg-white/5 px-2 py-0.5 text-xs font-medium text-slate-400">
            À commencer
          </span>
        )}
      </div>

      <div className="min-w-0">
        <h3 className="font-semibold text-white">{skill.title}</h3>
        <p className="mt-1 line-clamp-2 text-sm text-slate-400">{skill.subtitle}</p>
      </div>

      <div className="mt-auto flex items-center justify-between pt-1">
        <span className="text-xs font-medium text-slate-500">
          {skill.points} pts
        </span>
        <span className={`flex items-center gap-1 text-xs font-medium ${accent.text} opacity-0 transition-opacity group-hover:opacity-100`}>
          Ouvrir <ArrowRight size={13} />
        </span>
      </div>
    </Link>
  )
}
