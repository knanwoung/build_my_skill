// Contenu Web — niveau 🟡 Frontend (React, état, API, formulaires, UI/UX).
import { makeValidator, contains } from '../validators.js'

export const webFrontend = {
  // ─────────────────────────────────────────────────────────────────────────
  react: {
    lesson: {
      analogy:
        "React, ce sont des briques Lego pour ton interface : des « composants » " +
        "réutilisables. Chaque brique reçoit des informations (les props), peut avoir " +
        "sa propre mémoire (le state), et React reconstruit automatiquement l'affichage " +
        "quand cette mémoire change.",
      paragraphs: [
        "Un composant est une fonction qui renvoie du JSX (du HTML écrit dans du JavaScript).",
        "Les props sont les paramètres qu'un parent passe à son enfant : ils descendent, ils ne se modifient pas.",
        "Le state (useState) est la mémoire locale d'un composant : quand il change, React ré-affiche le composant.",
        "useEffect exécute du code en réaction à un changement (chargement de données, abonnement…).",
      ],
    },
    why: {
      intro:
        "React est la librairie d'interface la plus utilisée au monde. Sa logique de " +
        "composants réutilisables structure de grandes applications proprement.",
      cases: [
        "Réutilisation : un composant Bouton défini une fois, utilisé partout.",
        "Réactivité : l'affichage suit automatiquement les données, sans manipuler le DOM à la main.",
        "Écosystème : routing, état global, librairies UI… tout existe pour React.",
        "Emploi : c'est la compétence frontend la plus demandée.",
      ],
    },
    codeExample: {
      title: 'Un composant compteur avec state',
      language: 'javascript',
      code: `import { useState } from 'react'

// Un composant = une fonction qui renvoie du JSX
function Compteur() {
  // useState crée une variable d'état + sa fonction de mise à jour
  const [valeur, setValeur] = useState(0)

  return (
    <button onClick={() => setValeur(valeur + 1)}>
      Cliqué {valeur} fois
    </button>
  )
}

export default Compteur`,
      explanation:
        "useState(0) crée l'état `valeur` (initialisé à 0) et `setValeur` pour le changer. " +
        "Au clic, on appelle setValeur : React ré-affiche le bouton avec la nouvelle valeur.",
    },
    commonErrors: [
      {
        mistake: 'Modifier le state directement (valeur++ au lieu de setValeur)',
        why: "React ne détecte pas le changement et ne ré-affiche pas.",
        fix: 'Passe toujours par la fonction de mise à jour : setValeur(valeur + 1).',
      },
      {
        mistake: 'Oublier la clé (key) en affichant une liste',
        why: "React ne sait pas suivre les éléments, ce qui cause des bugs d'affichage.",
        fix: 'Ajoute une key unique : items.map(i => <li key={i.id}>…</li>).',
      },
      {
        mistake: 'Mettre une condition autour d\'un hook',
        why: "Les hooks doivent être appelés dans le même ordre à chaque rendu.",
        fix: 'Appelle useState/useEffect toujours au sommet du composant, jamais dans un if.',
      },
    ],
    exercise: {
      brief: 'Écris un composant React « Compteur » avec un bouton qui incrémente.',
      instructions: [
        'Utilise useState pour stocker la valeur.',
        'Renvoie du JSX contenant un <button>.',
        'Au clic (onClick), incrémente la valeur via la fonction setter.',
      ],
      language: 'javascript',
      starterCode: `import { useState } from 'react'

function Compteur() {
  // À toi de jouer
}

export default Compteur
`,
      hints: [
        'const [valeur, setValeur] = useState(0)',
        'Le bouton : <button onClick={...}>',
        'Incrémenter : setValeur(valeur + 1).',
      ],
      solution: `import { useState } from 'react'

function Compteur() {
  const [valeur, setValeur] = useState(0)
  return (
    <button onClick={() => setValeur(valeur + 1)}>
      Cliqué {valeur} fois
    </button>
  )
}

export default Compteur`,
      validate: makeValidator([
        { label: 'Utilise useState', test: contains('usestate') },
        { label: 'Renvoie du JSX (return)', test: contains('return') },
        { label: 'Contient un bouton', test: contains('<button') },
        { label: 'Gère le clic (onClick)', test: contains('onclick') },
        { label: 'Appelle le setter (setValeur)', test: contains('setvaleur') },
      ]),
    },
    miniProject: {
      title: 'Liste de tâches (todo) en React',
      goal: "Une app où l'on ajoute, coche et supprime des tâches, avec des composants réutilisables.",
      steps: [
        'Crée un composant App avec un state « liste de tâches ».',
        'Crée un composant Tache (props : texte, fait, onToggle).',
        'Ajoute un champ contrôlé pour saisir une nouvelle tâche.',
        'Affiche la liste avec .map et une key unique.',
        'Sépare les composants dans des fichiers distincts.',
      ],
    },
    checklist: [
      { id: 'setter', label: 'Le state est modifié via son setter, jamais directement' },
      { id: 'key', label: 'Les listes ont une key unique' },
      { id: 'hooks-top', label: 'Les hooks sont appelés au sommet, sans condition' },
      { id: 'split', label: 'Les composants sont dans des fichiers séparés' },
    ],
  },

  // ─────────────────────────────────────────────────────────────────────────
  'gestion-etat': {
    lesson: {
      analogy:
        "Faire passer une donnée de composant en composant (le « prop drilling »), " +
        "c'est comme se passer un mot de main en main dans toute une classe. Le Context, " +
        "c'est un tableau d'affichage : on l'écrit une fois, et tous ceux qui en ont " +
        "besoin le lisent directement.",
      paragraphs: [
        "Quand plusieurs composants éloignés ont besoin de la même donnée (utilisateur connecté, thème, panier), passer par les props devient pénible.",
        "Le Context API de React partage une valeur à tout un sous-arbre : createContext, un Provider qui fournit la valeur, useContext pour la lire.",
        "Pour des états plus gros ou complexes, des librairies comme Zustand ou Redux offrent un magasin (store) central.",
        "Règle : garde l'état le plus local possible ; ne mets en global que ce qui est VRAIMENT partagé.",
      ],
    },
    why: {
      intro:
        "Bien gérer l'état évite le « prop drilling » et les bugs de données " +
        "désynchronisées. C'est essentiel dès qu'une app grossit.",
      cases: [
        "Authentification : l'utilisateur connecté est lu partout (header, pages, garde de route).",
        "Thème : mode sombre/clair partagé par toute l'app.",
        "Panier e-commerce : accessible depuis la liste produits ET le header.",
        "Performance : un store bien pensé évite des rendus inutiles.",
      ],
    },
    codeExample: {
      title: 'Partager l\'utilisateur via le Context API',
      language: 'javascript',
      code: `import { createContext, useContext, useState } from 'react'

// 1) Créer le contexte
const UserContext = createContext(null)

// 2) Un Provider qui fournit la valeur à ses enfants
export function UserProvider({ children }) {
  const [user, setUser] = useState({ nom: 'Jason' })
  return (
    <UserContext.Provider value={{ user, setUser }}>
      {children}
    </UserContext.Provider>
  )
}

// 3) Un hook pratique pour lire le contexte n'importe où
export function useUser() {
  return useContext(UserContext)
}`,
      explanation:
        "createContext crée le canal partagé ; le Provider fournit la valeur ; useContext " +
        "la lit. Le hook useUser() simplifie l'accès et centralise la logique.",
    },
    commonErrors: [
      {
        mistake: 'Tout mettre dans un seul Context global',
        why: "Chaque changement re-rend tous les consommateurs, même ceux non concernés.",
        fix: 'Découpe en plusieurs contextes ciblés (UserContext, ThemeContext…).',
      },
      {
        mistake: 'Utiliser useContext hors d\'un Provider',
        why: "La valeur vaut null/undefined et l'app plante.",
        fix: 'Enveloppe l\'app dans le Provider, et vérifie le contexte dans ton hook.',
      },
      {
        mistake: 'Mettre en global un état qui pourrait rester local',
        why: "Complexité inutile et rendus superflus.",
        fix: 'Garde l\'état près de là où il sert ; ne globalise que le vraiment partagé.',
      },
    ],
    exercise: {
      brief: 'Crée un Context React qui partage un thème.',
      instructions: [
        'Crée le contexte avec createContext.',
        'Expose un hook qui lit le contexte avec useContext.',
        'Le Provider doit fournir une value.',
      ],
      language: 'javascript',
      starterCode: `import { createContext, useContext } from 'react'

// À toi de jouer
`,
      hints: [
        'const ThemeContext = createContext(...)',
        'Le Provider : <ThemeContext.Provider value={...}>',
        'Le hook : return useContext(ThemeContext).',
      ],
      solution: `import { createContext, useContext, useState } from 'react'

const ThemeContext = createContext('clair')

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState('clair')
  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  )
}

export function useTheme() {
  return useContext(ThemeContext)
}`,
      validate: makeValidator([
        { label: 'Crée un contexte (createContext)', test: contains('createcontext') },
        { label: 'Lit le contexte (useContext)', test: contains('usecontext') },
        { label: 'Fournit une value via un Provider', test: (t) => t.includes('.provider') && t.includes('value') },
      ]),
    },
    miniProject: {
      title: 'Mode sombre global',
      goal: "Ajouter un thème clair/sombre partagé par toute l'app via le Context.",
      steps: [
        'Crée un ThemeContext + ThemeProvider.',
        'Enveloppe l\'app dans le Provider.',
        'Un bouton bascule le thème via le setter du contexte.',
        'Plusieurs composants lisent le thème avec le hook useTheme.',
      ],
    },
    checklist: [
      { id: 'split-ctx', label: 'Les contextes sont ciblés, pas un seul fourre-tout' },
      { id: 'provider', label: 'Les consommateurs sont bien sous un Provider' },
      { id: 'local-first', label: 'Seul l\'état vraiment partagé est global' },
      { id: 'hook', label: 'Un hook dédié encapsule l\'accès au contexte' },
    ],
  },

  // ─────────────────────────────────────────────────────────────────────────
  'api-frontend': {
    lesson: {
      analogy:
        "Appeler une API, c'est commander dans un restaurant : tu passes commande " +
        "(la requête), tu attends en faisant autre chose (asynchrone), et soit on " +
        "t'apporte le plat (les données), soit on te dit qu'il n'y en a plus (l'erreur). " +
        "Un bon code prévoit TOUJOURS le cas « plus de stock ».",
      paragraphs: [
        "Depuis le frontend, on récupère des données avec fetch (natif) ou axios (librairie) en async/await.",
        "Il faut gérer trois états : chargement (loading), succès (données), erreur — pour informer l'utilisateur.",
        "fetch ne lève pas d'erreur sur un statut HTTP 4xx/5xx : on vérifie response.ok soi-même.",
        "On entoure l'appel d'un try/catch pour gérer les pannes réseau proprement.",
      ],
    },
    why: {
      intro:
        "Quasiment toute app affiche des données venues d'un serveur. Gérer le " +
        "chargement et les erreurs fait la différence entre un prototype et un produit.",
      cases: [
        "UX : un indicateur de chargement rassure l'utilisateur pendant l'attente.",
        "Robustesse : afficher « réessayer » plutôt qu'une page blanche en cas de panne.",
        "Données live : météo, messages, capteurs… tout passe par des appels API.",
        "Sécurité : ne jamais mettre une clé API secrète dans le frontend (elle est visible).",
      ],
    },
    codeExample: {
      title: 'Récupérer des données avec gestion d\'erreur',
      language: 'javascript',
      code: `async function getProduits() {
  try {
    const reponse = await fetch('https://api.exemple.com/produits')

    // fetch ne lève pas d'erreur sur un 404/500 : on vérifie nous-mêmes
    if (!reponse.ok) {
      throw new Error(\`Erreur HTTP \${reponse.status}\`)
    }

    return await reponse.json()
  } catch (erreur) {
    console.error('Échec du chargement :', erreur.message)
    throw erreur   // on relaie pour que l'UI affiche un message
  }
}`,
      explanation:
        "await attend la réponse sans bloquer l'interface. On vérifie response.ok, on " +
        "parse le JSON, et le try/catch capture les pannes réseau pour informer l'utilisateur.",
    },
    commonErrors: [
      {
        mistake: 'Ne pas gérer l\'état de chargement et d\'erreur',
        why: "L'utilisateur voit une page figée ou blanche, sans savoir ce qui se passe.",
        fix: 'Gère trois états : loading, données, erreur (et affiche-les).',
      },
      {
        mistake: 'Mettre une clé API secrète dans le code frontend',
        why: "Tout le monde peut la lire dans le navigateur et l'utiliser à ta place.",
        fix: 'Garde les secrets côté backend ; le frontend appelle ton serveur.',
      },
      {
        mistake: 'Oublier de vérifier response.ok',
        why: "Tu traites une erreur 500 comme un succès et l'app casse plus loin.",
        fix: 'Toujours if (!reponse.ok) throw new Error(...).',
      },
    ],
    exercise: {
      brief: 'Écris une fonction qui récupère des données et gère les erreurs.',
      instructions: [
        'Déclare une fonction async.',
        'Appelle fetch avec await.',
        'Vérifie reponse.ok et parse le JSON.',
        'Entoure le tout d\'un try/catch.',
      ],
      language: 'javascript',
      starterCode: `async function chargerProduits(url) {
  // À toi de jouer
}
`,
      hints: [
        'const reponse = await fetch(url).',
        'if (!reponse.ok) throw new Error(...).',
        'return await reponse.json() dans un try, gère l\'erreur dans catch.',
      ],
      solution: `async function chargerProduits(url) {
  try {
    const reponse = await fetch(url)
    if (!reponse.ok) {
      throw new Error(\`Erreur HTTP \${reponse.status}\`)
    }
    return await reponse.json()
  } catch (erreur) {
    console.error('Échec :', erreur.message)
    throw erreur
  }
}`,
      validate: makeValidator([
        { label: 'Fonction asynchrone (async)', test: contains('async') },
        { label: 'Appelle fetch avec await', test: (t) => t.includes('await') && t.includes('fetch') },
        { label: 'Vérifie reponse.ok', test: contains('.ok') },
        { label: 'Gère les erreurs (try/catch)', test: (t) => t.includes('try') && t.includes('catch') },
        { label: 'Parse le JSON (.json())', test: contains('.json()') },
      ]),
    },
    miniProject: {
      title: 'Galerie d\'images depuis une API',
      goal: "Afficher des images d'une API publique avec états de chargement et d'erreur.",
      steps: [
        'Appelle une API publique (ex: photos) avec fetch + async/await.',
        'Affiche un indicateur pendant le chargement.',
        'Gère l\'erreur avec un message + bouton « réessayer ».',
        'Affiche les images dans une grille.',
      ],
    },
    checklist: [
      { id: 'states', label: 'Les états loading / données / erreur sont gérés' },
      { id: 'ok', label: 'Je vérifie response.ok' },
      { id: 'no-secret', label: 'Aucune clé secrète dans le frontend' },
      { id: 'trycatch', label: 'Les appels sont dans un try/catch' },
    ],
  },

  // ─────────────────────────────────────────────────────────────────────────
  formulaires: {
    lesson: {
      analogy:
        "Un formulaire contrôlé, c'est comme un vigile à l'entrée : chaque caractère " +
        "tapé passe par React, qui décide quoi en faire et peut le valider à la volée. " +
        "Rien n'entre sans contrôle.",
      paragraphs: [
        "Un champ « contrôlé » a sa value liée au state et un onChange qui met à jour ce state : React est la source de vérité.",
        "On valide les entrées (champ requis, email valide, longueur) et on affiche des messages d'erreur clairs.",
        "Des librairies comme React Hook Form simplifient la gestion et la validation de gros formulaires.",
        "Règle d'or : valider côté client pour l'UX, MAIS revalider côté serveur pour la sécurité.",
      ],
    },
    why: {
      intro:
        "Les formulaires sont la porte d'entrée des données : connexion, inscription, " +
        "paiement. Mal validés, ils causent bugs et failles.",
      cases: [
        "Inscription : vérifier email + mot de passe assez fort avant d'envoyer.",
        "UX : un message « email invalide » sous le champ guide l'utilisateur.",
        "Sécurité : la validation client ne suffit pas, le serveur doit revalider.",
        "Productivité : React Hook Form réduit le code répétitif.",
      ],
    },
    codeExample: {
      title: 'Un champ contrôlé avec validation',
      language: 'javascript',
      code: `import { useState } from 'react'

function ChampEmail() {
  const [email, setEmail] = useState('')
  const [erreur, setErreur] = useState('')

  function handleChange(e) {
    const valeur = e.target.value
    setEmail(valeur)
    // Validation simple à la volée
    setErreur(valeur.includes('@') ? '' : 'Email invalide')
  }

  return (
    <div>
      <input value={email} onChange={handleChange} />
      {erreur && <p style={{ color: 'red' }}>{erreur}</p>}
    </div>
  )
}`,
      explanation:
        "value lie le champ au state, onChange le met à jour : c'est un champ contrôlé. " +
        "On valide à chaque frappe et on affiche l'erreur conditionnellement.",
    },
    commonErrors: [
      {
        mistake: 'Un champ avec value mais sans onChange',
        why: "Le champ devient en lecture seule (React fige la valeur).",
        fix: 'Un champ contrôlé a TOUJOURS value ET onChange.',
      },
      {
        mistake: 'Se fier uniquement à la validation côté client',
        why: "Un attaquant contourne le navigateur et envoie n'importe quoi au serveur.",
        fix: 'Valide aussi côté serveur, systématiquement.',
      },
      {
        mistake: 'Ne pas afficher de message d\'erreur utile',
        why: "L'utilisateur ne sait pas pourquoi le formulaire est refusé.",
        fix: 'Affiche un message précis sous chaque champ concerné.',
      },
    ],
    exercise: {
      brief: 'Crée un champ contrôlé avec un message d\'erreur.',
      instructions: [
        'Stocke la valeur du champ avec useState.',
        'Lie le champ avec value et onChange.',
        'Affiche un message d\'erreur si la saisie est invalide.',
      ],
      language: 'javascript',
      starterCode: `import { useState } from 'react'

function ChampNom() {
  // À toi de jouer
}
`,
      hints: [
        'const [valeur, setValeur] = useState("").',
        'Le champ : <input value={valeur} onChange={...} />.',
        'Affiche l\'erreur conditionnellement : {erreur && <p>...</p>}.',
      ],
      solution: `import { useState } from 'react'

function ChampNom() {
  const [valeur, setValeur] = useState('')
  const [erreur, setErreur] = useState('')

  function handleChange(e) {
    setValeur(e.target.value)
    setErreur(e.target.value.length >= 2 ? '' : 'Trop court')
  }

  return (
    <div>
      <input value={valeur} onChange={handleChange} />
      {erreur && <p>{erreur}</p>}
    </div>
  )
}`,
      validate: makeValidator([
        { label: 'Stocke la valeur (useState)', test: contains('usestate') },
        { label: 'Champ lié avec value', test: (t) => /value\s*=\s*{/.test(t) },
        { label: 'Gère la saisie (onChange)', test: contains('onchange') },
        { label: 'Affiche une erreur conditionnelle', test: (t) => t.includes('erreur') || t.includes('error') },
      ]),
    },
    miniProject: {
      title: 'Formulaire d\'inscription validé',
      goal: "Un formulaire (nom, email, mot de passe) avec validation et messages d'erreur.",
      steps: [
        'Crée des champs contrôlés pour chaque entrée.',
        'Valide : nom non vide, email contient @, mot de passe ≥ 8 caractères.',
        'Affiche les messages d\'erreur sous chaque champ.',
        'Désactive le bouton tant que le formulaire est invalide.',
        'Rappelle (commentaire) que le serveur doit revalider.',
      ],
    },
    checklist: [
      { id: 'controlled', label: 'Les champs ont value ET onChange' },
      { id: 'messages', label: 'Chaque erreur a un message clair' },
      { id: 'server', label: 'Je prévois une validation serveur en plus' },
      { id: 'disable', label: 'Le bouton est désactivé si le formulaire est invalide' },
    ],
  },

  // ─────────────────────────────────────────────────────────────────────────
  'ui-ux': {
    lesson: {
      analogy:
        "Tailwind CSS, c'est une boîte de petites étiquettes prêtes à coller : au lieu " +
        "d'écrire du CSS à part, tu composes l'apparence directement avec des classes " +
        "(`flex`, `p-4`, `rounded`, `bg-blue-500`). Tu construis vite, sans quitter le HTML.",
      paragraphs: [
        "Tailwind fournit des classes utilitaires : une classe = une propriété CSS (p-4 = padding, flex = display:flex).",
        "On compose la mise en page (flex, grid, gap), l'espacement, les couleurs et le responsive (md:, lg:) sans écrire de CSS.",
        "Material UI propose à l'inverse des composants tout faits (boutons, dialogues) prêts à l'emploi.",
        "Bonne UX : hiérarchie visuelle claire, états visibles (hover, focus, disabled), accessibilité et cohérence.",
      ],
    },
    why: {
      intro:
        "Une interface soignée inspire confiance et se construit vite avec Tailwind ou " +
        "Material UI — au lieu de réinventer le CSS à chaque projet.",
      cases: [
        "Vitesse : prototyper une interface en minutes avec des classes utilitaires.",
        "Cohérence : une échelle d'espacements et de couleurs unifiée sur tout le site.",
        "Responsive : préfixes md:/lg: pour adapter sans media queries manuelles.",
        "Accessibilité : états focus/hover visibles pour tous les utilisateurs.",
      ],
    },
    codeExample: {
      title: 'Un bouton stylé avec Tailwind',
      language: 'html',
      code: `<!-- Chaque classe ajoute une propriété : composition rapide de l'apparence -->
<button
  class="flex items-center gap-2 rounded-lg bg-indigo-600 px-4 py-2
         font-medium text-white transition hover:bg-indigo-700
         focus:outline-none focus:ring-2 focus:ring-indigo-400"
>
  Envoyer
</button>`,
      explanation:
        "rounded-lg + bg-indigo-600 + px-4 py-2 définissent forme, couleur et espacement. " +
        "hover: et focus: gèrent les états interactifs — clé d'une bonne UX accessible.",
    },
    commonErrors: [
      {
        mistake: 'Ne pas gérer les états hover/focus',
        why: "L'interface paraît morte et devient inaccessible au clavier.",
        fix: 'Ajoute hover: et focus: (anneau de focus visible).',
      },
      {
        mistake: 'Des couleurs et espacements incohérents',
        why: "L'interface paraît bricolée et peu professionnelle.",
        fix: 'Tiens-toi à l\'échelle de Tailwind (p-2, p-4, p-6…) et à une palette définie.',
      },
      {
        mistake: 'Ignorer le contraste des couleurs',
        why: "Un texte gris clair sur fond blanc est illisible pour beaucoup.",
        fix: 'Vise un contraste suffisant (vérifie avec un outil d\'accessibilité).',
      },
    ],
    exercise: {
      brief: 'Style un bouton avec des classes Tailwind (forme, couleur, état).',
      instructions: [
        'Ajoute un attribut class au bouton.',
        'Donne-lui des coins arrondis (rounded…) et une couleur de fond (bg-…).',
        'Ajoute de l\'espacement intérieur (px-… py-…).',
        'Ajoute un état au survol (hover:…).',
      ],
      language: 'html',
      starterCode: `<button class="">
  Envoyer
</button>
`,
      hints: [
        'Coins : rounded-lg. Fond : bg-indigo-600.',
        'Espacement : px-4 py-2.',
        'Survol : hover:bg-indigo-700.',
      ],
      solution: `<button
  class="rounded-lg bg-indigo-600 px-4 py-2 font-medium text-white
         transition hover:bg-indigo-700 focus:ring-2 focus:ring-indigo-400"
>
  Envoyer
</button>`,
      validate: makeValidator([
        { label: 'A des coins arrondis (rounded)', test: contains('rounded') },
        { label: 'A une couleur de fond (bg-)', test: contains('bg-') },
        { label: 'A de l\'espacement (px-/py-)', test: (t) => t.includes('px-') || t.includes('py-') },
        { label: 'Gère le survol (hover:)', test: contains('hover:') },
      ]),
    },
    miniProject: {
      title: 'Page d\'atterrissage (landing) responsive',
      goal: "Construire une landing page propre avec Tailwind : hero, fonctionnalités, appel à l'action.",
      steps: [
        'Structure la page en sections sémantiques.',
        'Mets en page avec flex/grid et gap.',
        'Applique une palette cohérente et des états hover/focus.',
        'Rends-la responsive avec les préfixes md:/lg:.',
        'Vérifie le contraste et l\'accessibilité.',
      ],
    },
    checklist: [
      { id: 'states', label: 'Les éléments interactifs ont hover/focus' },
      { id: 'scale', label: 'Espacements et couleurs sont cohérents' },
      { id: 'responsive', label: 'La page s\'adapte au mobile (md:/lg:)' },
      { id: 'contrast', label: 'Le contraste des textes est suffisant' },
    ],
  },
}
