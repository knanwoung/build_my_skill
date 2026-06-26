// ============================================================================
//  Registre des parcours (« tracks »).
//  C'est le point d'entrée unique : les composants importent depuis ici.
// ============================================================================
import { webTrack } from './web.js'
import { pythonTrack } from './python.js'

export const TRACKS = [webTrack, pythonTrack]

export const DEFAULT_TRACK_ID = 'web'

// Retrouver un parcours par son id.
export function getTrack(trackId) {
  return TRACKS.find((track) => track.id === trackId) ?? TRACKS[0]
}

// Retrouver un niveau à l'intérieur d'un parcours.
export function getLevelInTrack(track, levelId) {
  return track.levels.find((level) => level.id === levelId)
}

// Récupérer les skills d'un niveau donné, dans un parcours donné.
export function getSkillsByLevel(track, levelId) {
  return track.skills.filter((skill) => skill.level === levelId)
}

// Retrouver un skill ET son parcours à partir de l'id du skill (les ids sont
// uniques à travers tous les parcours). Renvoie { skill, track } ou null.
export function getSkillContext(skillId) {
  for (const track of TRACKS) {
    const skill = track.skills.find((s) => s.id === skillId)
    if (skill) return { skill, track }
  }
  return null
}
