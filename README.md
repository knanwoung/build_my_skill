# DevPath — Apprendre à coder, production-ready

Plateforme d'apprentissage interactive **multi-parcours**. Deux parcours sont
disponibles, choisis via un sélecteur en haut de l'app :

- 🌐 **Développement Web** — 30 skills, des fondations (Git, HTML, CSS, JS) au
  mobile (React Native), en passant par frontend, backend, avancé et DevOps.
- 🐍 **Python & IoT** — 40 skills, de la syntaxe Python jusqu'aux objets
  connectés (Raspberry Pi, capteurs, MQTT). Le niveau **IoT est mis en avant**.

Les exercices Python s'exécutent **réellement dans le navigateur** grâce à
**Pyodide** (Python compilé en WebAssembly), et sont validés par des tests
« style pytest » — sans aucun backend.

Chaque compétence (« skill ») suit la même structure pédagogique :

1. **La leçon** — explication simple avec une analogie du monde réel
2. **Pourquoi c'est important** — cas d'usage concrets en entreprise
3. **Exemple de code commenté** — un snippet prêt pour la production
4. **Erreurs communes** — ce que les débutants ratent + la bonne pratique
5. **Exercice pratique** — à compléter dans un éditeur de code intégré
6. **Correction production-ready** — révélée après les indices progressifs
7. **Mini-projet final** — appliquer le skill dans un vrai contexte

Le tout avec **barre de progression**, **points** et **badges** (gamification),
et une **checklist qualité** (sécurité, gestion d'erreurs, structure) par exercice.

> État actuel : un skill est entièrement rédigé par parcours — **Git & GitHub**
> (Web) et **Environnement Python** (Python). Tous les autres skills ont leurs
> métadonnées (les menus sont complets) et se remplissent un par un.

---

## 🛠️ Stack technique

| Domaine          | Outil                                                  |
| ---------------- | ------------------------------------------------------ |
| Build & dev      | [Vite](https://vite.dev)                               |
| Interface        | [React 19](https://react.dev)                          |
| Routing          | [React Router 7](https://reactrouter.com)              |
| Styles           | [Tailwind CSS 4](https://tailwindcss.com)              |
| Éditeur de code  | [CodeMirror](https://uiwjs.github.io/react-codemirror) (JS + Python) |
| Exécution Python | [Pyodide](https://pyodide.org) (WebAssembly, chargé à la demande) |
| Tests            | [Vitest](https://vitest.dev) (`npm test`)              |
| Icônes           | [lucide-react](https://lucide.dev)                     |

---

## 🚀 Installation

Prérequis : **Node.js 18+** et **npm**.

```bash
# 1. Installer les dépendances
npm install

# 2. (optionnel) Préparer les variables d'environnement
cp .env.example .env

# 3. Lancer le serveur de développement
npm run dev
```

L'application s'ouvre sur **http://localhost:5173**.

---

## 📜 Scripts disponibles

| Commande          | Rôle                                                 |
| ----------------- | ---------------------------------------------------- |
| `npm run dev`     | Serveur de développement avec rechargement à chaud   |
| `npm run build`   | Construit la version optimisée pour la production    |
| `npm run preview` | Sert localement la version de production             |
| `npm run lint`    | Analyse statique du code (oxlint)                    |

---

## 📁 Structure du projet

Chaque fichier a **une seule responsabilité** (séparation des préoccupations).

```
src/
├── main.jsx                  # Point d'entrée (Router + Provider de progression)
├── App.jsx                   # Déclaration des routes
├── index.css                 # Import Tailwind + thème global
├── data/                     # Les données (séparées de l'affichage)
│   ├── accents.js            #   Couleurs d'accent partagées (Tailwind)
│   ├── levels.js             #   Niveaux du parcours Web
│   ├── skills.js             #   Skills du parcours Web (+ contenu Git)
│   ├── badges.js             #   Badges du parcours Web
│   └── tracks/               #   Couche « parcours »
│       ├── index.js          #     Registre + helpers (getSkillContext…)
│       ├── web.js            #     Parcours Web (emballe les données ci-dessus)
│       └── python.js         #     Parcours Python (40 skills + contenu py-env)
├── context/
│   └── ProgressContext.jsx   # État global track-aware : statuts, points, badges
├── lib/
│   ├── storage.js            # Persistance (localStorage, prêt pour une API)
│   └── pyodide.js            # Exécution Python + tests pytest-like (WebAssembly)
├── components/
│   ├── layout/               #   Layout, Sidebar, Header
│   ├── TrackSwitcher.jsx     #   Sélecteur de parcours
│   ├── Section.jsx           #   Section numérotée réutilisable
│   ├── ProgressBar.jsx
│   ├── SkillCard.jsx
│   ├── CodeEditor.jsx        #   Éditeur CodeMirror (JS + Python)
│   ├── ExerciseSection.jsx   #   Exercice : règles (Git) OU Pyodide (Python)
│   ├── HintSystem.jsx        #   Indices progressifs
│   └── QualityChecklist.jsx
└── pages/
    ├── Dashboard.jsx         #   Tableau de bord du parcours actif
    ├── SkillPage.jsx         #   Page d'un skill (les 7 sections)
    └── NotFound.jsx
```

---

## 💾 Où est stockée la progression ?

Pour cette première version, la progression est sauvegardée dans le
**`localStorage`** du navigateur, via une couche d'abstraction
(`src/lib/storage.js`) dont les fonctions sont déjà **asynchrones**.

➡️ **Étape suivante** : remplacer le contenu de `loadProgress()` et
`saveProgress()` par des appels `fetch` vers une API backend
(**Express + PostgreSQL**) pour une vraie persistance multi-appareils. Aucun
composant n'aura besoin d'être modifié.

---

## 🌐 Déploiement (frontend)

Ce frontend se déploie sur [Vercel](https://vercel.com) en quelques clics :

```bash
npm run build        # génère le dossier dist/
```

Puis pousser le dépôt sur GitHub et l'importer dans Vercel (preset « Vite »
détecté automatiquement). Le dossier de sortie est `dist`.
# build_my_skill
