import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { TRACKS, getTrack } from '../data/tracks/index.js'
import { loadProgress, saveProgress, EMPTY_PROGRESS } from '../lib/storage.js'

// ============================================================================
//  ProgressContext : centralise TOUT l'état de progression de l'utilisateur,
//  pour TOUS les parcours (web, python…). Les statistiques et badges affichés
//  concernent toujours le parcours ACTIF (currentTrackId).
//  N'importe quel composant lit/modifie la progression via le hook useProgress().
// ============================================================================

const ProgressContext = createContext(null)

// Points par skill, indexés par id, tous parcours confondus (les ids sont uniques).
const POINTS_BY_ID = Object.fromEntries(
  TRACKS.flatMap((track) => track.skills.map((s) => [s.id, s.points])),
)

export function ProgressProvider({ children }) {
  // progress = { skills: { 'py-env': { status, completedAt } }, currentTrackId }
  const [progress, setProgress] = useState(EMPTY_PROGRESS)
  // `ready` passe à true une fois la progression chargée (évite un flash).
  const [ready, setReady] = useState(false)

  // 1) Au démarrage : on charge la progression depuis le stockage.
  useEffect(() => {
    let active = true
    loadProgress().then((loaded) => {
      if (active) {
        setProgress(loaded)
        setReady(true)
      }
    })
    return () => {
      active = false
    }
  }, [])

  // 2) À chaque changement : on sauvegarde (mais pas avant le chargement initial).
  useEffect(() => {
    if (ready) saveProgress(progress)
  }, [progress, ready])

  // --- Parcours actif ---------------------------------------------------------
  const currentTrackId = progress.currentTrackId ?? 'web'
  const track = getTrack(currentTrackId)

  function setCurrentTrack(trackId) {
    setProgress((prev) => ({ ...prev, currentTrackId: trackId }))
  }

  // --- Actions sur les skills -------------------------------------------------

  // Définir le statut d'un skill ('todo' | 'in_progress' | 'done').
  function setSkillStatus(skillId, status) {
    setProgress((prev) => ({
      ...prev,
      skills: {
        ...prev.skills,
        [skillId]: {
          status,
          completedAt: status === 'done' ? new Date().toISOString() : null,
        },
      },
    }))
  }

  // Lire le statut d'un skill (par défaut 'todo').
  function getStatus(skillId) {
    return progress.skills[skillId]?.status ?? 'todo'
  }

  // Remettre toute la progression à zéro (en gardant le parcours affiché).
  function resetProgress() {
    setProgress({ skills: {}, currentTrackId })
  }

  // --- Statistiques dérivées du parcours ACTIF --------------------------------
  const stats = useMemo(() => {
    const total = track.skills.length
    const trackSkillIds = new Set(track.skills.map((s) => s.id))

    // On ne compte que les skills appartenant au parcours actif.
    const doneIds = Object.entries(progress.skills)
      .filter(([id, v]) => trackSkillIds.has(id) && v.status === 'done')
      .map(([id]) => id)
    const inProgressCount = Object.entries(progress.skills).filter(
      ([id, v]) => trackSkillIds.has(id) && v.status === 'in_progress',
    ).length

    const doneCount = doneIds.length
    const points = doneIds.reduce((sum, id) => sum + (POINTS_BY_ID[id] ?? 0), 0)

    // Nombre de skills terminés PAR niveau (clé = id du niveau du parcours actif).
    const levelDone = {}
    for (const level of track.levels) levelDone[level.id] = 0
    for (const id of doneIds) {
      const skill = track.skills.find((s) => s.id === id)
      if (skill) levelDone[skill.level] += 1
    }

    return {
      total,
      doneCount,
      inProgressCount,
      todoCount: total - doneCount - inProgressCount,
      points,
      levelDone,
      globalPercent: total ? Math.round((doneCount / total) * 100) : 0,
    }
  }, [progress, track])

  // Badges débloqués pour le parcours actif.
  const earnedBadges = useMemo(
    () => track.badges.filter((badge) => badge.earned(stats)),
    [track, stats],
  )

  const value = {
    ready,
    progress,
    track,
    tracks: TRACKS,
    currentTrackId,
    setCurrentTrack,
    stats,
    earnedBadges,
    getStatus,
    setSkillStatus,
    resetProgress,
  }

  return (
    <ProgressContext.Provider value={value}>
      {children}
    </ProgressContext.Provider>
  )
}

// Hook pratique : useProgress() au lieu de useContext(ProgressContext).
export function useProgress() {
  const ctx = useContext(ProgressContext)
  if (!ctx) {
    throw new Error('useProgress doit être utilisé dans un <ProgressProvider>')
  }
  return ctx
}
