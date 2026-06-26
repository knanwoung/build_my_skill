// Contenu Web — niveau 🟣 DevOps (env, Docker, CI/CD, Déploiement, Monitoring).
import { makeValidator, contains } from '../validators.js'

export const webDevops = {
  // ─────────────────────────────────────────────────────────────────────────
  env: {
    lesson: {
      analogy:
        "Les variables d'environnement, c'est le trousseau de clés de ton app : le code " +
        "dit « ouvre la porte », mais la clé (mot de passe de la base, clé API) est " +
        "rangée à part, dans un fichier .env, jamais dans le code partagé.",
      paragraphs: [
        "Une variable d'environnement est une valeur fournie au programme depuis l'extérieur (le système, un fichier .env).",
        "On y range tout ce qui change selon l'environnement (dev/prod) ou qui est secret : URL de base, clés API, mots de passe.",
        "En Node, on les lit via process.env.NOM ; une librairie comme dotenv charge le fichier .env.",
        "Le fichier .env n'est JAMAIS commité (il est dans .gitignore) ; on partage un .env.example sans valeurs réelles.",
      ],
    },
    why: {
      intro:
        "Séparer la configuration du code est un principe fondamental (12-factor app). " +
        "C'est ce qui permet de déployer le même code en dev et en prod, sans fuiter de secrets.",
      cases: [
        "Sécurité : un secret commité sur GitHub est considéré comme compromis.",
        "Portabilité : le même code tourne en local et en production, avec des valeurs différentes.",
        "Collaboration : .env.example documente les variables nécessaires.",
        "Flexibilité : changer une URL sans toucher au code.",
      ],
    },
    codeExample: {
      title: 'Lire la configuration depuis l\'environnement',
      language: 'javascript',
      code: `require('dotenv').config()   // charge le fichier .env dans process.env

// On lit chaque valeur, avec un défaut raisonnable quand c'est possible
const config = {
  port: process.env.PORT || 3000,
  dbUrl: process.env.DATABASE_URL,        // pas de défaut : doit être fourni
}

// On échoue tôt et clairement si un secret obligatoire manque
if (!config.dbUrl) {
  throw new Error('DATABASE_URL manquante dans .env')
}`,
      explanation:
        "dotenv charge le .env. On lit process.env avec un défaut quand c'est possible, " +
        "et on vérifie la présence des valeurs obligatoires pour échouer tôt et clairement.",
    },
    commonErrors: [
      {
        mistake: 'Committer le fichier .env',
        why: "Tous tes secrets se retrouvent dans l'historique Git, public ou partagé.",
        fix: 'Ajoute .env au .gitignore et partage un .env.example sans valeurs.',
      },
      {
        mistake: 'Coder les secrets en dur « juste pour tester »',
        why: "On oublie de les retirer et ils finissent commités.",
        fix: 'Passe toujours par process.env, même en développement.',
      },
      {
        mistake: 'Ne pas vérifier la présence des variables obligatoires',
        why: "L'app démarre puis plante mystérieusement plus tard.",
        fix: 'Vérifie au démarrage et échoue avec un message clair si une variable manque.',
      },
    ],
    exercise: {
      brief: 'Lis une variable d\'environnement avec une valeur par défaut.',
      instructions: [
        'Lis le port depuis process.env.PORT.',
        'Prévois une valeur par défaut (3000).',
        'Vérifie la présence d\'une variable obligatoire et lève une erreur si absente.',
      ],
      language: 'javascript',
      starterCode: `// À toi de jouer
`,
      hints: [
        'const port = process.env.PORT || 3000.',
        'if (!process.env.DATABASE_URL) throw new Error(...).',
      ],
      solution: `const port = process.env.PORT || 3000

if (!process.env.DATABASE_URL) {
  throw new Error('DATABASE_URL manquante')
}

const config = { port, dbUrl: process.env.DATABASE_URL }`,
      validate: makeValidator([
        { label: 'Lit une variable d\'environnement (process.env)', test: contains('process.env') },
        { label: 'Prévoit une valeur par défaut (|| ou ??)', test: (t) => t.includes('||') || t.includes('??') },
        { label: 'Vérifie une variable obligatoire (throw)', test: contains('throw') },
      ]),
    },
    miniProject: {
      title: 'Configuration centralisée et validée',
      goal: "Un module config qui lit, valide et expose toute la configuration de l'app.",
      steps: [
        'Crée un fichier config.js qui lit process.env.',
        'Valide la présence des variables obligatoires.',
        'Crée un .env.example documentant chaque variable.',
        'Ajoute .env au .gitignore.',
        'Importe la config depuis ce module unique partout.',
      ],
    },
    checklist: [
      { id: 'gitignore', label: '.env est dans .gitignore' },
      { id: 'example', label: 'Un .env.example documente les variables' },
      { id: 'no-hardcode', label: 'Aucun secret en dur dans le code' },
      { id: 'validate', label: 'Les variables obligatoires sont vérifiées au démarrage' },
    ],
  },

  // ─────────────────────────────────────────────────────────────────────────
  docker: {
    lesson: {
      analogy:
        "Docker, c'est mettre ton app dans un conteneur, comme un plat préparé sous vide : " +
        "tout ce qu'il faut (code, dépendances, version de Node) est dedans. Le même " +
        "conteneur tourne identique sur ton PC, chez un collègue ou en production.",
      paragraphs: [
        "Un Dockerfile décrit comment construire une « image » : à partir de quelle base (FROM node), quoi copier, quelles commandes lancer.",
        "Une image est un modèle figé ; un « conteneur » est une instance qui tourne à partir de cette image.",
        "docker-compose orchestre plusieurs conteneurs ensemble (ton app + une base de données) pour le dev local.",
        "On vise des images légères : base alpine, on copie le package.json d'abord, et un .dockerignore exclut node_modules.",
      ],
    },
    why: {
      intro:
        "Docker élimine le « ça marche sur ma machine » : le conteneur embarque tout. " +
        "C'est devenu un standard du déploiement moderne.",
      cases: [
        "Reproductibilité : même environnement partout, du dev à la prod.",
        "Onboarding : un nouveau dev lance tout avec docker-compose up.",
        "Isolation : chaque service dans son conteneur, sans conflit.",
        "Déploiement : la plupart des hébergeurs cloud déploient des conteneurs.",
      ],
    },
    codeExample: {
      title: 'Un Dockerfile pour une app Node',
      language: 'bash',
      code: `# Image de base légère
FROM node:20-alpine

# Dossier de travail dans le conteneur
WORKDIR /app

# On copie d'abord les dépendances (meilleure mise en cache des couches)
COPY package*.json ./
RUN npm install --production

# Puis le reste du code
COPY . .

# Le port exposé par l'app
EXPOSE 3000

# La commande qui démarre l'app
CMD ["node", "server.js"]`,
      explanation:
        "FROM choisit une base légère ; WORKDIR définit le dossier ; on COPY le " +
        "package.json AVANT le code (le cache évite de réinstaller à chaque changement) ; " +
        "CMD lance l'app.",
    },
    commonErrors: [
      {
        mistake: 'Copier node_modules dans l\'image',
        why: "Image énorme et dépendances incompatibles avec l'OS du conteneur.",
        fix: 'Ajoute un .dockerignore qui exclut node_modules, et fais npm install dans le conteneur.',
      },
      {
        mistake: 'Tout copier avant npm install',
        why: "Le cache de couches est cassé : npm install se relance à chaque changement de code.",
        fix: 'Copie package*.json, lance npm install, PUIS copie le reste.',
      },
      {
        mistake: 'Utiliser une image de base lourde',
        why: "Images de plusieurs centaines de Mo, lentes à construire et déployer.",
        fix: 'Pars d\'une base alpine et n\'installe que le nécessaire.',
      },
    ],
    exercise: {
      brief: 'Écris un Dockerfile pour une application Node.',
      instructions: [
        'Pars d\'une image de base Node (FROM).',
        'Définis un dossier de travail (WORKDIR).',
        'Copie le code et installe les dépendances (COPY, RUN).',
        'Définis la commande de démarrage (CMD).',
      ],
      language: 'bash',
      starterCode: `# À toi de jouer
`,
      hints: [
        'FROM node:20-alpine',
        'WORKDIR /app, puis COPY et RUN npm install.',
        'CMD ["node", "server.js"]',
      ],
      solution: `FROM node:20-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install --production
COPY . .
EXPOSE 3000
CMD ["node", "server.js"]`,
      validate: makeValidator([
        { label: 'Part d\'une image de base (FROM)', test: contains('from ') },
        { label: 'Définit un dossier de travail (WORKDIR)', test: contains('workdir') },
        { label: 'Copie les fichiers (COPY)', test: contains('copy') },
        { label: 'Installe les dépendances (RUN)', test: contains('run ') },
        { label: 'Définit la commande de démarrage (CMD)', test: contains('cmd') },
      ]),
    },
    miniProject: {
      title: 'Conteneuriser une app + sa base',
      goal: "Faire tourner une API Node et une base PostgreSQL ensemble avec docker-compose.",
      steps: [
        'Écris un Dockerfile optimisé pour l\'API.',
        'Ajoute un .dockerignore (node_modules, .env).',
        'Crée un docker-compose.yml avec les services app + db.',
        'Passe les secrets via des variables d\'environnement.',
        'Lance tout avec docker-compose up.',
      ],
    },
    checklist: [
      { id: 'dockerignore', label: 'Un .dockerignore exclut node_modules et .env' },
      { id: 'cache', label: 'package.json est copié avant le code (cache)' },
      { id: 'light', label: 'L\'image de base est légère (alpine)' },
      { id: 'compose', label: 'docker-compose orchestre les services' },
    ],
  },

  // ─────────────────────────────────────────────────────────────────────────
  cicd: {
    lesson: {
      analogy:
        "Le CI/CD, c'est une chaîne de contrôle qualité automatique : à chaque fois que " +
        "tu pousses du code, un robot lance les tests, vérifie le style, et — si tout est " +
        "vert — déploie. Plus besoin de tout faire à la main ni de risquer d'oublier une étape.",
      paragraphs: [
        "CI (intégration continue) : à chaque push, on lance automatiquement les tests et le linting.",
        "CD (déploiement continu) : si la CI passe, on déploie automatiquement.",
        "GitHub Actions décrit ces étapes dans un fichier YAML (.github/workflows/), déclenché par des événements (push, pull_request).",
        "On ne déploie jamais du code qui n'a pas passé les tests : la CI est un garde-fou.",
      ],
    },
    why: {
      intro:
        "Automatiser tests et déploiement évite les erreurs humaines et accélère les " +
        "livraisons. C'est un standard des équipes professionnelles.",
      cases: [
        "Qualité : impossible de merger du code qui casse les tests.",
        "Vitesse : déploiement en un push, sans étapes manuelles.",
        "Confiance : chaque changement est vérifié automatiquement.",
        "Cohérence : le même processus pour tout le monde.",
      ],
    },
    codeExample: {
      title: 'Un workflow GitHub Actions qui teste',
      language: 'yaml',
      code: `name: CI

# Déclenché à chaque push
on: push

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4          # récupère le code
      - uses: actions/setup-node@v4        # installe Node
        with:
          node-version: 20
      - run: npm install                   # installe les dépendances
      - run: npm test                      # lance les tests`,
      explanation:
        "on: push déclenche le workflow à chaque push. Le job « test » récupère le code, " +
        "installe Node et les dépendances, puis lance npm test. Si les tests échouent, le " +
        "workflow est rouge.",
    },
    commonErrors: [
      {
        mistake: 'Déployer sans lancer les tests d\'abord',
        why: "Du code cassé part en production.",
        fix: 'Mets le déploiement APRÈS un job de tests réussi.',
      },
      {
        mistake: 'Mettre des secrets en clair dans le YAML',
        why: "Le fichier est dans le dépôt : les secrets sont exposés.",
        fix: 'Utilise les « GitHub Secrets » (secrets.MON_SECRET).',
      },
      {
        mistake: 'Ne pas figer les versions des actions/outils',
        why: "Une mise à jour surprise casse le pipeline.",
        fix: 'Épingle les versions (actions/checkout@v4, node-version: 20).',
      },
    ],
    exercise: {
      brief: 'Écris un workflow GitHub Actions qui lance les tests à chaque push.',
      instructions: [
        'Déclenche le workflow sur push (on).',
        'Définis un job avec des steps.',
        'Installe les dépendances et lance les tests (run).',
      ],
      language: 'yaml',
      starterCode: `name: CI

# À toi de jouer
`,
      hints: [
        'on: push',
        'jobs: > test: > runs-on: ubuntu-latest > steps:',
        '- run: npm install puis - run: npm test',
      ],
      solution: `name: CI
on: push
jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 20
      - run: npm install
      - run: npm test`,
      validate: makeValidator([
        { label: 'Se déclenche sur push (on)', test: (t) => /on:\s*push/.test(t) || t.includes('on:') },
        { label: 'Définit des jobs', test: contains('jobs:') },
        { label: 'Définit des steps', test: contains('steps:') },
        { label: 'Lance les tests (npm test)', test: contains('npm test') },
      ]),
    },
    miniProject: {
      title: 'Pipeline test + déploiement',
      goal: "Une CI qui teste à chaque push, et déploie automatiquement si les tests passent.",
      steps: [
        'Crée .github/workflows/ci.yml qui lance les tests.',
        'Ajoute le linting (flake8/eslint) au pipeline.',
        'Ajoute un job de déploiement conditionné au succès des tests.',
        'Stocke les secrets dans GitHub Secrets.',
        'Épingle les versions des actions.',
      ],
    },
    checklist: [
      { id: 'tests-first', label: 'Le déploiement dépend du succès des tests' },
      { id: 'secrets', label: 'Les secrets passent par GitHub Secrets' },
      { id: 'pin', label: 'Les versions des actions sont épinglées' },
      { id: 'trigger', label: 'Le workflow se déclenche sur push/PR' },
    ],
  },

  // ─────────────────────────────────────────────────────────────────────────
  deploiement: {
    lesson: {
      analogy:
        "Déployer, c'est faire passer ton app de ton garage (localhost) à une vraie " +
        "boutique sur la rue principale (un serveur public avec une URL). Vercel s'occupe " +
        "des vitrines (frontend), Railway/Render des ateliers (backend).",
      paragraphs: [
        "Le frontend (React/Vite) se déploie facilement sur Vercel ou Netlify : ils construisent et servent les fichiers statiques.",
        "Le backend (Node/Express) tourne sur Railway, Render ou un VPS : un processus serveur qui écoute en continu.",
        "En production, le serveur doit écouter sur le port imposé par l'hébergeur (process.env.PORT) et sur 0.0.0.0.",
        "On configure les variables d'environnement sur la plateforme, et on peut brancher un domaine personnalisé.",
      ],
    },
    why: {
      intro:
        "Une app non déployée n'existe pas pour les utilisateurs. Savoir mettre en ligne " +
        "proprement est ce qui transforme un projet en produit.",
      cases: [
        "Portfolio : un projet en ligne vaut dix sur ton disque dur.",
        "Tests réels : confronter l'app à de vrais utilisateurs.",
        "Continuité : un serveur qui redémarre tout seul en cas de crash.",
        "Image pro : un domaine personnalisé inspire confiance.",
      ],
    },
    codeExample: {
      title: 'Préparer un serveur pour la production',
      language: 'javascript',
      code: `const express = require('express')
const app = express()

// En production, l'hébergeur impose le port via l'environnement
const PORT = process.env.PORT || 3000

// On écoute sur 0.0.0.0 (toutes les interfaces), pas seulement localhost
app.listen(PORT, '0.0.0.0', () => {
  console.log(\`Serveur en écoute sur le port \${PORT}\`)
})`,
      explanation:
        "On lit le port depuis process.env.PORT (imposé par l'hébergeur) avec un défaut " +
        "local. Écouter sur 0.0.0.0 rend le serveur joignable depuis l'extérieur du conteneur.",
    },
    commonErrors: [
      {
        mistake: 'Coder le port en dur (app.listen(3000))',
        why: "L'hébergeur fournit son propre port : ton app n'est pas joignable.",
        fix: 'Utilise process.env.PORT avec un défaut local.',
      },
      {
        mistake: 'Oublier de configurer les variables d\'environnement sur la plateforme',
        why: "L'app plante en prod faute de secrets (base, clés API).",
        fix: 'Renseigne toutes les variables dans les réglages de l\'hébergeur.',
      },
      {
        mistake: 'Laisser des URLs localhost dans le code de prod',
        why: "Le frontend appelle http://localhost qui n'existe pas en production.",
        fix: 'Utilise des variables d\'environnement pour les URLs d\'API.',
      },
    ],
    exercise: {
      brief: 'Prépare un serveur Express pour le déploiement.',
      instructions: [
        'Lis le port depuis process.env.PORT avec un défaut.',
        'Démarre le serveur avec app.listen.',
        'Écoute sur toutes les interfaces (0.0.0.0).',
      ],
      language: 'javascript',
      starterCode: `const express = require('express')
const app = express()

// À toi de jouer
`,
      hints: [
        'const PORT = process.env.PORT || 3000.',
        "app.listen(PORT, '0.0.0.0', ...).",
      ],
      solution: `const express = require('express')
const app = express()

const PORT = process.env.PORT || 3000
app.listen(PORT, '0.0.0.0', () => {
  console.log(\`Serveur sur le port \${PORT}\`)
})`,
      validate: makeValidator([
        { label: 'Lit le port depuis l\'environnement', test: (t) => t.includes('process.env.port') },
        { label: 'Prévoit un port par défaut', test: (t) => t.includes('||') || t.includes('??') },
        { label: 'Démarre le serveur (app.listen)', test: contains('app.listen') },
      ]),
    },
    miniProject: {
      title: 'Déployer une app fullstack',
      goal: "Mettre en ligne un frontend (Vercel) et un backend (Railway/Render) connectés.",
      steps: [
        'Déploie le frontend Vite sur Vercel.',
        'Déploie le backend Express sur Railway ou Render.',
        'Configure les variables d\'environnement sur chaque plateforme.',
        'Relie le frontend au backend via une variable d\'URL d\'API.',
        'Branche un domaine personnalisé (bonus).',
      ],
    },
    checklist: [
      { id: 'port-env', label: 'Le port vient de process.env.PORT' },
      { id: 'env-config', label: 'Les variables d\'environnement sont configurées en prod' },
      { id: 'no-localhost', label: 'Aucune URL localhost en production' },
      { id: 'https', label: 'Le site est servi en HTTPS' },
    ],
  },

  // ─────────────────────────────────────────────────────────────────────────
  monitoring: {
    lesson: {
      analogy:
        "Le monitoring, c'est le tableau de bord d'une voiture : sans lui, tu roules à " +
        "l'aveugle. Les logs (Winston) sont le carnet de bord ; un outil comme Sentry est " +
        "le voyant qui s'allume et te prévient quand quelque chose casse en production.",
      paragraphs: [
        "Les logs enregistrent ce qui se passe : requêtes, erreurs, événements importants. Winston structure ces logs par niveau (info, warn, error).",
        "console.log ne suffit pas en prod : on veut des logs structurés, horodatés, et stockables.",
        "Sentry capture automatiquement les erreurs en production et t'alerte avec le contexte (stack, utilisateur).",
        "On logge assez pour diagnostiquer, mais jamais de données sensibles (mots de passe, tokens).",
      ],
    },
    why: {
      intro:
        "En production, tu ne vois pas ce qui se passe sur le serveur. Logs et monitoring " +
        "sont tes yeux : sans eux, un bug peut passer inaperçu des jours.",
      cases: [
        "Diagnostic : retrouver la cause d'un bug grâce aux logs.",
        "Alerte : Sentry te prévient dès qu'une erreur survient.",
        "Performance : repérer les requêtes lentes.",
        "Sécurité : détecter des activités anormales.",
      ],
    },
    codeExample: {
      title: 'Un logger structuré avec Winston',
      language: 'javascript',
      code: `const winston = require('winston')

const logger = winston.createLogger({
  level: 'info',
  format: winston.format.json(),          // logs structurés (faciles à analyser)
  transports: [new winston.transports.Console()],
})

async function traiterCommande(commande) {
  try {
    logger.info('Traitement commande', { id: commande.id })
    // ... logique ...
  } catch (erreur) {
    // On logge l'erreur AVEC du contexte, sans données sensibles
    logger.error('Échec commande', { id: commande.id, message: erreur.message })
    throw erreur
  }
}`,
      explanation:
        "createLogger configure les niveaux et le format JSON. logger.info/error " +
        "enregistrent des messages structurés avec du contexte, ce que console.log ne " +
        "permet pas proprement.",
    },
    commonErrors: [
      {
        mistake: 'Se contenter de console.log en production',
        why: "Pas de niveaux, pas d'horodatage, difficile à filtrer et à stocker.",
        fix: 'Utilise un logger structuré (Winston) avec des niveaux.',
      },
      {
        mistake: 'Logger des données sensibles',
        why: "Mots de passe ou tokens se retrouvent en clair dans les logs.",
        fix: 'N\'inclus jamais de secrets dans les messages de log.',
      },
      {
        mistake: 'Ne pas surveiller les erreurs en production',
        why: "Des bugs passent inaperçus tant qu'un utilisateur ne se plaint pas.",
        fix: 'Branche Sentry (ou équivalent) pour être alerté automatiquement.',
      },
    ],
    exercise: {
      brief: 'Crée un logger Winston et logge une erreur avec contexte.',
      instructions: [
        'Crée un logger avec winston.createLogger.',
        'Logge un message d\'information (logger.info).',
        'Dans un catch, logge une erreur (logger.error) avec du contexte.',
      ],
      language: 'javascript',
      starterCode: `const winston = require('winston')

// À toi de jouer
`,
      hints: [
        'const logger = winston.createLogger({ level: "info", ... }).',
        'logger.info("message", { contexte }).',
        'logger.error("échec", { message: erreur.message }).',
      ],
      solution: `const winston = require('winston')

const logger = winston.createLogger({
  level: 'info',
  format: winston.format.json(),
  transports: [new winston.transports.Console()],
})

function traiter(commande) {
  try {
    logger.info('Traitement', { id: commande.id })
  } catch (erreur) {
    logger.error('Échec', { message: erreur.message })
    throw erreur
  }
}`,
      validate: makeValidator([
        { label: 'Crée un logger (createLogger)', test: contains('createlogger') },
        { label: 'Logge une information (logger.info)', test: contains('logger.info') },
        { label: 'Logge une erreur (logger.error)', test: contains('logger.error') },
      ]),
    },
    miniProject: {
      title: 'Observabilité d\'une API',
      goal: "Ajouter logs structurés et capture d'erreurs à une API en production.",
      steps: [
        'Mets en place Winston avec des niveaux et un format JSON.',
        'Logge les requêtes et les erreurs avec contexte.',
        'Branche Sentry pour les erreurs en production.',
        'Vérifie qu\'aucune donnée sensible n\'est loggée.',
        'Crée des alertes sur les erreurs critiques.',
      ],
    },
    checklist: [
      { id: 'structured', label: 'Les logs sont structurés (pas juste console.log)' },
      { id: 'no-secrets', label: 'Aucune donnée sensible dans les logs' },
      { id: 'sentry', label: 'Les erreurs de prod sont capturées (Sentry)' },
      { id: 'levels', label: 'Les niveaux de log (info/warn/error) sont utilisés' },
    ],
  },
}
