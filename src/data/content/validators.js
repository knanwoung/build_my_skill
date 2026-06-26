// ============================================================================
//  Helper pour les exercices « à règles » (web) : on vérifie la présence de
//  certains motifs dans le code de l'utilisateur. C'est l'équivalent léger d'un
//  test unitaire pour du code non exécuté côté navigateur (HTML, CSS, shell…).
// ============================================================================

// checks : [{ label, test: (codeEnMinuscules) => boolean }]
// Renvoie une fonction validate(code) -> { passed, checks: [{ label, ok }] }.
export function makeValidator(checks) {
  return (code) => {
    const text = (code || '').toLowerCase()
    const results = checks.map((c) => ({ label: c.label, ok: c.test(text) }))
    return { passed: results.every((r) => r.ok), checks: results }
  }
}

// Petits raccourcis de test, pour des règles lisibles.
export const contains = (needle) => (text) => text.includes(needle.toLowerCase())
export const matches = (regex) => (text) => regex.test(text)
