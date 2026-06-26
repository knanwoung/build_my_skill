import { describe, it, expect } from 'vitest'
import {
  SKILLS,
  TOTAL_SKILLS,
  getSkill,
  getSkillsByLevel,
} from './skills.js'
import { LEVELS } from './levels.js'

// ============================================================================
//  Tests unitaires des fonctions et données critiques.
//  Lancer avec : npm test
// ============================================================================

describe('Intégrité du catalogue de skills', () => {
  it('contient bien 30 skills', () => {
    expect(SKILLS).toHaveLength(30)
    expect(TOTAL_SKILLS).toBe(30)
  })

  it('a des identifiants uniques', () => {
    const ids = SKILLS.map((s) => s.id)
    expect(new Set(ids).size).toBe(ids.length)
  })

  it('numérote les skills de 1 à 30 sans trou', () => {
    const nums = SKILLS.map((s) => s.num).sort((a, b) => a - b)
    expect(nums).toEqual(Array.from({ length: 30 }, (_, i) => i + 1))
  })

  it('associe chaque skill à un niveau existant', () => {
    const levelIds = new Set(LEVELS.map((l) => l.id))
    for (const skill of SKILLS) {
      expect(levelIds.has(skill.level)).toBe(true)
    }
  })

  it('attribue des points positifs à chaque skill', () => {
    for (const skill of SKILLS) {
      expect(skill.points).toBeGreaterThan(0)
    }
  })
})

describe('Utilitaires d\'accès', () => {
  it('getSkill retrouve un skill par id', () => {
    expect(getSkill('git-github')?.title).toBe('Git & GitHub')
  })

  it('getSkill renvoie undefined pour un id inconnu', () => {
    expect(getSkill('inexistant')).toBeUndefined()
  })

  it('getSkillsByLevel renvoie les 6 skills des fondations', () => {
    expect(getSkillsByLevel('fondations')).toHaveLength(6)
  })
})

describe('Vérificateur de l\'exercice Git & GitHub', () => {
  const exercise = getSkill('git-github').content.exercise

  it('valide la solution officielle (5/5)', () => {
    const result = exercise.validate(exercise.solution)
    expect(result.passed).toBe(true)
    expect(result.checks.every((c) => c.ok)).toBe(true)
  })

  it('rejette un code vide (0/5)', () => {
    const result = exercise.validate('')
    expect(result.passed).toBe(false)
    expect(result.checks.filter((c) => c.ok)).toHaveLength(0)
  })

  it('rejette un code partiel mais valide les bonnes commandes', () => {
    const result = exercise.validate('git init\ngit add .')
    expect(result.passed).toBe(false)
    expect(result.checks.filter((c) => c.ok)).toHaveLength(2)
  })

  it('ne plante pas si on lui passe null ou undefined', () => {
    expect(() => exercise.validate(null)).not.toThrow()
    expect(exercise.validate(undefined).passed).toBe(false)
  })
})
