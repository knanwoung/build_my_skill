// ============================================================================
//  Niveaux du parcours « Développement Web » (DevPath historique).
//  Les couleurs d'accent sont désormais centralisées dans accents.js et
//  ré-exportées ici pour ne pas casser les imports existants.
// ============================================================================
export { ACCENT_CLASSES } from './accents.js'

export const LEVELS = [
  {
    id: 'fondations',
    emoji: '🟢',
    title: 'Fondations',
    tagline: 'Les bases indispensables à maîtriser en premier.',
    accent: 'emerald',
  },
  {
    id: 'frontend',
    emoji: '🟡',
    title: 'Développement Frontend',
    tagline: "Construire l'interface que voit l'utilisateur.",
    accent: 'amber',
  },
  {
    id: 'backend',
    emoji: '🟠',
    title: 'Développement Backend',
    tagline: 'Le serveur, les API et les bases de données.',
    accent: 'orange',
  },
  {
    id: 'avance',
    emoji: '🔴',
    title: 'Fonctionnalités avancées',
    tagline: 'Temps réel, fichiers, paiements, notifications.',
    accent: 'rose',
  },
  {
    id: 'devops',
    emoji: '🟣',
    title: 'DevOps & Déploiement',
    tagline: 'Mettre en ligne et surveiller une vraie app.',
    accent: 'violet',
  },
  {
    id: 'mobile',
    emoji: '📱',
    title: 'Mobile',
    tagline: 'Porter ses compétences vers les apps mobiles.',
    accent: 'sky',
  },
]

// Petit utilitaire : retrouver un niveau à partir de son identifiant.
export function getLevel(levelId) {
  return LEVELS.find((level) => level.id === levelId)
}
