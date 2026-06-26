// ============================================================================
//  Badges (gamification).
//  ----------------------------------------------------------------------------
//  Chaque badge a une fonction `earned(stats)` qui décide s'il est débloqué,
//  à partir des statistiques de progression calculées dans ProgressContext.
//  Garder cette logique dans les données (et non en dur dans un composant)
//  permet d'ajouter facilement de nouveaux badges plus tard.
// ============================================================================

export const BADGES = [
  {
    id: 'first-step',
    emoji: '🚀',
    title: 'Premiers pas',
    description: 'Terminer ton tout premier skill.',
    earned: (stats) => stats.doneCount >= 1,
  },
  {
    id: 'fondations-pro',
    emoji: '🧱',
    title: 'Fondations solides',
    description: 'Terminer les 6 skills du niveau Fondations.',
    earned: (stats) => stats.levelDone.fondations >= 6,
  },
  {
    id: 'collector-500',
    emoji: '⭐',
    title: 'Collectionneur',
    description: 'Accumuler 500 points.',
    earned: (stats) => stats.points >= 500,
  },
  {
    id: 'fullstack',
    emoji: '🛠️',
    title: 'Fullstack en vue',
    description: 'Terminer au moins un skill frontend ET un skill backend.',
    earned: (stats) => stats.levelDone.frontend >= 1 && stats.levelDone.backend >= 1,
  },
  {
    id: 'halfway',
    emoji: '🏔️',
    title: 'À mi-chemin',
    description: 'Terminer la moitié du parcours (15 skills).',
    earned: (stats) => stats.doneCount >= 15,
  },
  {
    id: 'champion',
    emoji: '🏆',
    title: 'Champion',
    description: 'Terminer la totalité des 30 skills.',
    earned: (stats) => stats.doneCount >= 30,
  },
]
