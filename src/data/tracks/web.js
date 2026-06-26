// ============================================================================
//  Parcours « Développement Web ».
//  On réutilise les données déjà écrites (levels.js, skills.js, badges.js) et on
//  les emballe dans la forme commune d'un « parcours » (track).
// ============================================================================
import { LEVELS } from '../levels.js'
import { SKILLS } from '../skills.js'
import { BADGES } from '../badges.js'

export const webTrack = {
  id: 'web',
  name: 'Développement Web',
  emoji: '🌐',
  tagline: 'Du portfolio au SaaS : frontend, backend, déploiement.',
  levels: LEVELS,
  skills: SKILLS,
  badges: BADGES,
}
