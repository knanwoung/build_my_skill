// Barre de progression réutilisable.
// Props :
//  - percent      : un nombre de 0 à 100
//  - barClassName : la classe Tailwind COMPLÈTE du remplissage (ex: 'bg-emerald-500')
//                   ⚠️ On passe la classe en entier (et non construite avec un
//                   template) car Tailwind ne détecte que les classes écrites
//                   littéralement dans le code source.
//  - showLabel    : afficher le pourcentage à droite
export default function ProgressBar({
  percent,
  barClassName = 'bg-brand-500',
  showLabel = false,
}) {
  // On borne la valeur entre 0 et 100 pour éviter tout débordement visuel.
  const value = Math.max(0, Math.min(100, percent))

  return (
    <div className="flex items-center gap-3">
      <div
        className="h-2.5 flex-1 overflow-hidden rounded-full bg-white/10"
        role="progressbar"
        aria-valuenow={value}
        aria-valuemin={0}
        aria-valuemax={100}
      >
        <div
          className={`h-full rounded-full transition-[width] duration-500 ${barClassName}`}
          style={{ width: `${value}%` }}
        />
      </div>
      {showLabel && (
        <span className="w-10 shrink-0 text-right text-xs font-semibold text-slate-400">
          {value}%
        </span>
      )}
    </div>
  )
}
