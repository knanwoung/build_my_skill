import { useProgress } from '../context/ProgressContext.jsx'
import { ACCENT_CLASSES } from '../data/accents.js'
import { getSkillsByLevel } from '../data/tracks/index.js'
import SkillCard from '../components/SkillCard.jsx'
import ProgressBar from '../components/ProgressBar.jsx'
import TrackSwitcher from '../components/TrackSwitcher.jsx'
import { RotateCcw, CheckCircle2, Loader, ListTodo, Target } from 'lucide-react'

// Petite carte de statistique (terminés / en cours / à venir).
function StatCard({ icon, value, label, className }) {
  return (
    <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/[0.03] p-4">
      <div className={`grid h-10 w-10 place-items-center rounded-lg ${className}`}>
        {icon}
      </div>
      <div>
        <p className="text-2xl font-bold text-white">{value}</p>
        <p className="text-xs text-slate-400">{label}</p>
      </div>
    </div>
  )
}

export default function Dashboard() {
  const { stats, earnedBadges, resetProgress, track } = useProgress()

  // Pour savoir si un badge est débloqué, on compare avec la liste obtenue.
  const earnedIds = new Set(earnedBadges.map((b) => b.id))

  function handleReset() {
    // On confirme avant d'effacer : action destructive.
    if (window.confirm('Réinitialiser toute ta progression ? Cette action est irréversible.')) {
      resetProgress()
    }
  }

  return (
    <div className="space-y-10">
      {/* Sélecteur de parcours (visible aussi sur mobile, où la sidebar est masquée) */}
      <div className="lg:hidden">
        <TrackSwitcher />
      </div>

      {/* En-tête de bienvenue + progression globale */}
      <section>
        <h1 className="flex items-center gap-2 text-3xl font-bold tracking-tight text-white">
          <span>{track.emoji}</span> {track.name}
        </h1>
        <p className="mt-2 max-w-2xl text-slate-400">
          {track.tagline} Chaque skill contient une leçon, un exemple commenté,
          un exercice corrigé et un mini-projet concret. Tout est pensé
          « production-ready ».
        </p>

        <div className="mt-6 rounded-2xl border border-white/10 bg-white/[0.03] p-5">
          <div className="mb-2 flex items-center justify-between">
            <span className="text-sm font-medium text-slate-300">
              Progression globale
            </span>
            <span className="text-sm font-bold text-white">
              {stats.doneCount}/{stats.total}
            </span>
          </div>
          <ProgressBar percent={stats.globalPercent} showLabel />
        </div>
      </section>

      {/* Statistiques rapides */}
      <section className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <StatCard
          icon={<CheckCircle2 size={20} className="text-emerald-400" />}
          value={stats.doneCount}
          label="Skills maîtrisés"
          className="bg-emerald-500/10"
        />
        <StatCard
          icon={<Loader size={20} className="text-amber-400" />}
          value={stats.inProgressCount}
          label="En cours"
          className="bg-amber-500/10"
        />
        <StatCard
          icon={<ListTodo size={20} className="text-slate-400" />}
          value={stats.todoCount}
          label="À venir"
          className="bg-white/5"
        />
      </section>

      {/* Badges */}
      <section>
        <h2 className="mb-4 text-xl font-semibold text-white">
          Badges{' '}
          <span className="text-sm font-normal text-slate-500">
            ({earnedBadges.length}/{track.badges.length})
          </span>
        </h2>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {track.badges.map((badge) => {
            const earned = earnedIds.has(badge.id)
            return (
              <div
                key={badge.id}
                title={badge.description}
                className={[
                  'flex flex-col items-center gap-1 rounded-xl border p-3 text-center transition',
                  earned
                    ? 'border-brand-500/40 bg-brand-500/10'
                    : 'border-white/10 bg-white/[0.02] opacity-50 grayscale',
                ].join(' ')}
              >
                <span className="text-2xl">{badge.emoji}</span>
                <span className="text-xs font-medium text-slate-200">
                  {badge.title}
                </span>
              </div>
            )
          })}
        </div>
      </section>

      {/* Skills par niveau */}
      {track.levels.map((level) => {
        const skills = getSkillsByLevel(track, level.id)
        const accent = ACCENT_CLASSES[level.accent]
        const doneInLevel = stats.levelDone[level.id] ?? 0
        const levelPercent = Math.round((doneInLevel / skills.length) * 100)

        return (
          <section key={level.id}>
            <div
              className={[
                'mb-4 flex flex-wrap items-end justify-between gap-3',
                level.highlight ? `rounded-xl border ${accent.border} ${accent.bgSoft} p-4` : '',
              ].join(' ')}
            >
              <div>
                <h2 className="flex items-center gap-2 text-xl font-semibold text-white">
                  <span>{level.emoji}</span> {level.title}
                  {level.highlight && (
                    <span className={`flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-medium ${accent.bg} text-white`}>
                      <Target size={12} /> Objectif pro
                    </span>
                  )}
                </h2>
                <p className="text-sm text-slate-400">{level.tagline}</p>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-sm text-slate-400">
                  {doneInLevel}/{skills.length}
                </span>
                <div className="w-32">
                  <ProgressBar percent={levelPercent} barClassName={accent.bg} />
                </div>
              </div>
            </div>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {skills.map((skill) => (
                <SkillCard key={skill.id} skill={skill} />
              ))}
            </div>
          </section>
        )
      })}

      {/* Zone de réinitialisation */}
      <section className="border-t border-white/5 pt-6">
        <button
          type="button"
          onClick={handleReset}
          className="inline-flex items-center gap-2 rounded-lg border border-white/10 px-3 py-2 text-sm text-slate-400 transition hover:border-rose-500/40 hover:text-rose-400"
        >
          <RotateCcw size={15} /> Réinitialiser ma progression
        </button>
      </section>
    </div>
  )
}
