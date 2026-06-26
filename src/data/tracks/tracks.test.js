import { describe, it, expect } from 'vitest'
import { TRACKS, getTrack, getSkillContext, getSkillsByLevel } from './index.js'
import { pythonTrack } from './python.js'

// ============================================================================
//  Tests de la couche « parcours » et du contenu Python.
// ============================================================================

describe('Registre des parcours', () => {
  it('contient les parcours web et python', () => {
    expect(getTrack('web').id).toBe('web')
    expect(getTrack('python').id).toBe('python')
  })

  it('garantit des identifiants de skills uniques À TRAVERS les parcours', () => {
    const allIds = TRACKS.flatMap((t) => t.skills.map((s) => s.id))
    expect(new Set(allIds).size).toBe(allIds.length)
  })

  it('getSkillContext retrouve un skill et son parcours', () => {
    expect(getSkillContext('py-env')?.track.id).toBe('python')
    expect(getSkillContext('git-github')?.track.id).toBe('web')
    expect(getSkillContext('inconnu')).toBeNull()
  })
})

describe('Intégrité du parcours Python', () => {
  it('contient 40 skills numérotés de 1 à 40', () => {
    expect(pythonTrack.skills).toHaveLength(40)
    const nums = pythonTrack.skills.map((s) => s.num).sort((a, b) => a - b)
    expect(nums).toEqual(Array.from({ length: 40 }, (_, i) => i + 1))
  })

  it('a 6 niveaux, dont le niveau IoT mis en avant', () => {
    expect(pythonTrack.levels).toHaveLength(6)
    const iot = pythonTrack.levels.find((l) => l.id === 'py-iot')
    expect(iot.highlight).toBe(true)
  })

  it('rattache chaque skill à un niveau existant du parcours', () => {
    const levelIds = new Set(pythonTrack.levels.map((l) => l.id))
    for (const skill of pythonTrack.skills) {
      expect(levelIds.has(skill.level)).toBe(true)
    }
  })

  it('expose 7 skills dans les Fondations Python', () => {
    expect(getSkillsByLevel(pythonTrack, 'py-fondations')).toHaveLength(7)
  })
})

describe('Contenu du skill « Environnement Python »', () => {
  const skill = pythonTrack.skills.find((s) => s.id === 'py-env')

  it('a un contenu complet (les 7 sections)', () => {
    expect(skill.content).toBeTruthy()
    const c = skill.content
    expect(c.lesson.analogy).toBeTruthy()
    expect(c.why.cases.length).toBeGreaterThan(0)
    expect(c.codeExample.code).toContain('venv')
    expect(c.commonErrors.length).toBeGreaterThan(0)
    expect(c.miniProject.steps.length).toBeGreaterThan(0)
    expect(c.checklist.length).toBeGreaterThan(0)
  })

  it('a un exercice Python exécutable (Pyodide) avec tests et solution', () => {
    const ex = skill.content.exercise
    expect(ex.type).toBe('python')
    expect(ex.language).toBe('python')
    expect(ex.starterCode).toContain('moyenne_temperatures')
    expect(ex.solution).toContain('def moyenne_temperatures')
    expect(ex.tests).toContain('def test_')
    expect(ex.hints.length).toBeGreaterThanOrEqual(3)
  })
})

describe('Badges Python', () => {
  function stats(overrides = {}) {
    return { doneCount: 0, points: 0, levelDone: {}, ...overrides }
  }

  it('« Cap sur l\'IoT » se débloque dès un skill IoT terminé', () => {
    const badge = pythonTrack.badges.find((b) => b.id === 'py-iot-ready')
    expect(badge.earned(stats({ levelDone: { 'py-iot': 0 } }))).toBe(false)
    expect(badge.earned(stats({ levelDone: { 'py-iot': 1 } }))).toBe(true)
  })

  it('« Champion Python » exige les 40 skills', () => {
    const badge = pythonTrack.badges.find((b) => b.id === 'py-champion')
    expect(badge.earned(stats({ doneCount: 39 }))).toBe(false)
    expect(badge.earned(stats({ doneCount: 40 }))).toBe(true)
  })
})
