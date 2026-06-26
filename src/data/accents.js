// ============================================================================
//  Couleurs d'accent partagées par tous les parcours (web, python…).
//  ----------------------------------------------------------------------------
//  Table de correspondance « accent » -> classes Tailwind concrètes.
//  ⚠️ Les classes sont écrites EN TOUTES LETTRES : Tailwind scanne le code
//  source à la recherche de classes littérales. Une classe construite
//  dynamiquement (`bg-${x}-500`) ne serait pas générée.
// ============================================================================

export const ACCENT_CLASSES = {
  emerald: {
    text: 'text-emerald-400',
    bg: 'bg-emerald-500',
    bgSoft: 'bg-emerald-500/10',
    border: 'border-emerald-500/40',
    ring: 'ring-emerald-500/30',
  },
  amber: {
    text: 'text-amber-400',
    bg: 'bg-amber-500',
    bgSoft: 'bg-amber-500/10',
    border: 'border-amber-500/40',
    ring: 'ring-amber-500/30',
  },
  orange: {
    text: 'text-orange-400',
    bg: 'bg-orange-500',
    bgSoft: 'bg-orange-500/10',
    border: 'border-orange-500/40',
    ring: 'ring-orange-500/30',
  },
  rose: {
    text: 'text-rose-400',
    bg: 'bg-rose-500',
    bgSoft: 'bg-rose-500/10',
    border: 'border-rose-500/40',
    ring: 'ring-rose-500/30',
  },
  violet: {
    text: 'text-violet-400',
    bg: 'bg-violet-500',
    bgSoft: 'bg-violet-500/10',
    border: 'border-violet-500/40',
    ring: 'ring-violet-500/30',
  },
  sky: {
    text: 'text-sky-400',
    bg: 'bg-sky-500',
    bgSoft: 'bg-sky-500/10',
    border: 'border-sky-500/40',
    ring: 'ring-sky-500/30',
  },
  // Utilisé par le niveau « DevOps Python » 🟤 (Tailwind n'a pas de « brun »,
  // « stone » en est le plus proche).
  stone: {
    text: 'text-stone-400',
    bg: 'bg-stone-500',
    bgSoft: 'bg-stone-500/10',
    border: 'border-stone-500/40',
    ring: 'ring-stone-500/30',
  },
}
