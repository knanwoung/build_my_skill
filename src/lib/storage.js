// ============================================================================
//  Couche de persistance de la progression.
//  ----------------------------------------------------------------------------
//  POURQUOI CE FICHIER EXISTE :
//  Le reste de l'app ne doit PAS savoir OÙ la progression est stockée. Ici, on
//  utilise `localStorage` (le navigateur) pour cette première version. Plus tard,
//  quand on aura un backend (Express + PostgreSQL), on remplacera UNIQUEMENT le
//  contenu de ces deux fonctions par des appels `fetch('/api/progress')`.
//
//  Astuce production : on rend déjà ces fonctions ASYNCHRONES (elles renvoient
//  des Promesses). Ainsi, passer à un vrai serveur ne cassera aucun composant.
// ============================================================================

const STORAGE_KEY = 'devpath:progress:v1'

// Forme par défaut de la progression d'un nouvel utilisateur.
export const EMPTY_PROGRESS = {
  // Pour chaque skill : { status: 'todo' | 'in_progress' | 'done', completedAt }
  skills: {},
  // Le parcours actuellement affiché ('web' | 'python'…).
  currentTrackId: 'web',
}

// Charger la progression. Renvoie une Promesse pour rester compatible backend.
export async function loadProgress() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return structuredClone(EMPTY_PROGRESS)
    const parsed = JSON.parse(raw)
    // Petite sécurité : on s'assure que la structure attendue est présente.
    return {
      skills: parsed.skills ?? {},
      currentTrackId: parsed.currentTrackId ?? 'web',
    }
  } catch (error) {
    // Si le JSON est corrompu, on ne casse pas l'app : on repart de zéro.
    console.error('Progression illisible, réinitialisation :', error)
    return structuredClone(EMPTY_PROGRESS)
  }
}

// Sauvegarder la progression complète.
export async function saveProgress(progress) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress))
    return true
  } catch (error) {
    // localStorage peut échouer (mode privé, quota plein…). On le signale.
    console.error('Impossible de sauvegarder la progression :', error)
    return false
  }
}
