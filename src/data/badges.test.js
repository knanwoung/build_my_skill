import { describe, it, expect } from 'vitest'
import { BADGES } from './badges.js'

// Petit utilitaire : fabriquer un objet de stats minimal pour les tests.
function makeStats(overrides = {}) {
  return {
    doneCount: 0,
    points: 0,
    levelDone: { fondations: 0, frontend: 0, backend: 0, avance: 0, devops: 0, mobile: 0 },
    ...overrides,
  }
}

describe('Logique de déblocage des badges', () => {
  it('aucun badge au démarrage', () => {
    const stats = makeStats()
    expect(BADGES.filter((b) => b.earned(stats))).toHaveLength(0)
  })

  it('« Premiers pas » se débloque dès 1 skill terminé', () => {
    const stats = makeStats({ doneCount: 1 })
    const earned = BADGES.filter((b) => b.earned(stats)).map((b) => b.id)
    expect(earned).toContain('first-step')
  })

  it('« Fondations solides » exige les 6 skills du niveau', () => {
    expect(BADGES.find((b) => b.id === 'fondations-pro').earned(makeStats({ levelDone: { fondations: 5 } }))).toBe(false)
    expect(BADGES.find((b) => b.id === 'fondations-pro').earned(makeStats({ levelDone: { fondations: 6 } }))).toBe(true)
  })

  it('« Champion » exige les 30 skills', () => {
    const champion = BADGES.find((b) => b.id === 'champion')
    expect(champion.earned(makeStats({ doneCount: 29 }))).toBe(false)
    expect(champion.earned(makeStats({ doneCount: 30 }))).toBe(true)
  })
})
