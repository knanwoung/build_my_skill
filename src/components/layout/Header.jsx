import { Menu, Star, Trophy } from 'lucide-react'
import { useProgress } from '../../context/ProgressContext.jsx'

// En-tête fixe en haut de la zone de contenu : bouton menu (mobile),
// points accumulés et nombre de badges débloqués (feedback de gamification).
export default function Header({ onMenuClick }) {
  const { stats, earnedBadges } = useProgress()

  return (
    <header className="sticky top-0 z-20 flex items-center gap-4 border-b border-white/5 bg-[#0b1020]/80 px-4 py-3 backdrop-blur sm:px-6 lg:px-10">
      <button
        type="button"
        onClick={onMenuClick}
        className="text-slate-300 lg:hidden"
        aria-label="Ouvrir le menu"
      >
        <Menu size={22} />
      </button>

      <p className="hidden text-sm text-slate-400 sm:block">
        {stats.doneCount} / {stats.total} skills terminés
      </p>

      <div className="ml-auto flex items-center gap-3">
        <span className="flex items-center gap-1.5 rounded-full bg-amber-500/10 px-3 py-1.5 text-sm font-semibold text-amber-300">
          <Star size={15} /> {stats.points} pts
        </span>
        <span className="flex items-center gap-1.5 rounded-full bg-brand-500/10 px-3 py-1.5 text-sm font-semibold text-brand-300">
          <Trophy size={15} /> {earnedBadges.length} badges
        </span>
      </div>
    </header>
  )
}
