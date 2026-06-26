import { NavLink } from 'react-router-dom'
import { Check, Clock, CircleDashed, X, GraduationCap, Star } from 'lucide-react'
import { ACCENT_CLASSES } from '../../data/accents.js'
import { getSkillsByLevel } from '../../data/tracks/index.js'
import { useProgress } from '../../context/ProgressContext.jsx'
import TrackSwitcher from '../TrackSwitcher.jsx'

// Petite pastille d'état affichée à gauche de chaque skill dans le menu.
function StatusDot({ status, available }) {
  if (status === 'done') {
    return <Check size={15} className="shrink-0 text-emerald-400" aria-label="Terminé" />
  }
  if (status === 'in_progress') {
    return (
      <CircleDashed
        size={15}
        className="shrink-0 animate-pulse text-amber-400"
        aria-label="En cours"
      />
    )
  }
  if (!available) {
    // Contenu détaillé pas encore rédigé — le module reste accessible librement.
    return (
      <Clock
        size={13}
        className="shrink-0 text-slate-500"
        aria-label="Contenu bientôt disponible"
      />
    )
  }
  return <span className="h-2 w-2 shrink-0 rounded-full bg-slate-600" aria-hidden />
}

export default function Sidebar({ mobileOpen, onClose }) {
  const { getStatus, track } = useProgress()

  return (
    <>
      {/* Voile sombre derrière le menu sur mobile (clic = fermeture). */}
      {mobileOpen && (
        <button
          type="button"
          onClick={onClose}
          aria-label="Fermer le menu"
          className="fixed inset-0 z-30 bg-black/60 lg:hidden"
        />
      )}

      <aside
        className={[
          'fixed inset-y-0 left-0 z-40 flex w-72 flex-col border-r border-white/5 bg-[#0d1326] transition-transform lg:static lg:translate-x-0',
          mobileOpen ? 'translate-x-0' : '-translate-x-full',
        ].join(' ')}
      >
        {/* Logo / titre */}
        <div className="flex items-center justify-between px-5 py-5">
          <NavLink to="/" onClick={onClose} className="flex items-center gap-2">
            <span className="grid h-9 w-9 place-items-center rounded-lg bg-brand-600 text-white">
              <GraduationCap size={20} />
            </span>
            <span className="text-lg font-bold tracking-tight text-white">
              Dev<span className="text-brand-400">Path</span>
            </span>
          </NavLink>
          <button
            type="button"
            onClick={onClose}
            className="text-slate-400 lg:hidden"
            aria-label="Fermer le menu"
          >
            <X size={20} />
          </button>
        </div>

        {/* Sélecteur de parcours */}
        <div className="px-3 pb-4">
          <TrackSwitcher />
        </div>

        {/* Menu des skills du parcours actif, regroupés par niveau. */}
        <nav className="flex-1 space-y-6 overflow-y-auto px-3 pb-8">
          {track.levels.map((level) => {
            const accent = ACCENT_CLASSES[level.accent]
            const skills = getSkillsByLevel(track, level.id)
            return (
              <div key={level.id}>
                <p className="flex items-center gap-1.5 px-2 pb-2 text-xs font-semibold uppercase tracking-wider text-slate-500">
                  <span>{level.emoji}</span>
                  <span>{level.title}</span>
                  {level.highlight && (
                    <Star size={12} className="text-violet-400" aria-label="Objectif pro" />
                  )}
                </p>
                <ul className="space-y-0.5">
                  {skills.map((skill) => {
                    const status = getStatus(skill.id)
                    const available = Boolean(skill.content)
                    return (
                      <li key={skill.id}>
                        <NavLink
                          to={`/skill/${skill.id}`}
                          onClick={onClose}
                          className={({ isActive }) =>
                            [
                              'group flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm transition-colors',
                              isActive
                                ? `${accent.bgSoft} ${accent.text} font-medium`
                                : 'text-slate-300 hover:bg-white/5',
                            ].join(' ')
                          }
                        >
                          <StatusDot status={status} available={available} />
                          <span className="truncate">
                            {skill.num}. {skill.title}
                          </span>
                        </NavLink>
                      </li>
                    )
                  })}
                </ul>
              </div>
            )
          })}
        </nav>
      </aside>
    </>
  )
}
