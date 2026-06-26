// Contenu Web — niveau 🟠 Backend (Node, Express, REST, Auth, SQL, NoSQL, Sécurité).
import { makeValidator, contains } from '../validators.js'

export const webBackend = {
  // ─────────────────────────────────────────────────────────────────────────
  nodejs: {
    lesson: {
      analogy:
        "Node.js, c'est JavaScript qui sort du navigateur pour tourner sur un serveur. " +
        "Le même langage que tu connais côté page web peut maintenant lire des fichiers, " +
        "écouter le réseau et faire tourner une vraie application côté serveur.",
      paragraphs: [
        "Node exécute du JavaScript hors navigateur, grâce au moteur V8 de Chrome.",
        "On découpe le code en modules. Historiquement avec CommonJS (require / module.exports), aujourd'hui aussi avec ES Modules (import / export).",
        "Le module fs lit et écrit des fichiers ; on privilégie les versions asynchrones (fs.promises) pour ne pas bloquer le serveur.",
        "Node est « non bloquant » : il gère plein de requêtes en parallèle via des callbacks/promesses plutôt qu'en attendant chacune.",
      ],
    },
    why: {
      intro:
        "Node permet d'écrire le backend dans le MÊME langage que le frontend. C'est la " +
        "base d'Express, des outils (npm, Vite) et de la plupart des serveurs JS.",
      cases: [
        "Un seul langage : frontend et backend en JavaScript, moins de contexte à changer.",
        "Scripts : automatiser des tâches (renommer des fichiers, générer des rapports).",
        "Performance : le modèle non bloquant gère bien des milliers de connexions.",
        "Écosystème : npm, le plus grand dépôt de paquets au monde.",
      ],
    },
    codeExample: {
      title: 'Un module qui lit un fichier de façon asynchrone',
      language: 'javascript',
      code: `// math.js — un module qui exporte des fonctions
function additionner(a, b) {
  return a + b
}

module.exports = { additionner }   // CommonJS : on expose la fonction

// ---- ailleurs : app.js ----
const fs = require('fs/promises')
const { additionner } = require('./math')

async function lireConfig(chemin) {
  // version asynchrone : ne bloque pas le serveur pendant la lecture
  const contenu = await fs.readFile(chemin, 'utf-8')
  return JSON.parse(contenu)
}`,
      explanation:
        "module.exports expose des fonctions ; require les importe. fs/promises lit un " +
        "fichier sans bloquer, et on parse le JSON. C'est la base de tout serveur Node.",
    },
    commonErrors: [
      {
        mistake: 'Utiliser les versions synchrones (fs.readFileSync) sur un serveur',
        why: "Elles bloquent tout le serveur pendant l'opération : plus aucune requête traitée.",
        fix: 'Utilise les versions asynchrones (fs.promises) avec await.',
      },
      {
        mistake: 'Mélanger require (CommonJS) et import (ESM) au hasard',
        why: "Selon la config du projet, l'un ou l'autre échoue.",
        fix: 'Choisis un style cohérent ("type": "module" pour ESM) et garde-le.',
      },
      {
        mistake: 'Oublier de gérer les erreurs de lecture de fichier',
        why: "Un fichier manquant fait planter le serveur.",
        fix: 'Entoure les I/O d\'un try/catch et renvoie une erreur claire.',
      },
    ],
    exercise: {
      brief: 'Écris un module Node qui exporte une fonction.',
      instructions: [
        'Déclare une fonction additionner(a, b) qui renvoie la somme.',
        'Exporte-la avec module.exports.',
      ],
      language: 'javascript',
      starterCode: `// math.js
// À toi de jouer
`,
      hints: [
        'function additionner(a, b) { return a + b }',
        'module.exports = { additionner }',
      ],
      solution: `function additionner(a, b) {
  return a + b
}

module.exports = { additionner }`,
      validate: makeValidator([
        { label: 'Déclare une fonction', test: (t) => t.includes('function') || t.includes('=>') },
        { label: 'Renvoie une valeur (return)', test: contains('return') },
        { label: 'Exporte le module (module.exports)', test: contains('module.exports') },
      ]),
    },
    miniProject: {
      title: 'Script d\'analyse de logs',
      goal: "Un script Node qui lit un fichier de logs et compte les erreurs par type.",
      steps: [
        'Lis le fichier avec fs/promises (asynchrone).',
        'Découpe le contenu en lignes et compte les occurrences.',
        'Sépare la logique (comptage) de l\'I/O (lecture/écriture).',
        'Gère le cas du fichier absent avec try/catch.',
        'Écris le résultat dans un fichier de rapport.',
      ],
    },
    checklist: [
      { id: 'async-io', label: 'Les I/O utilisent les versions asynchrones' },
      { id: 'modules', label: 'Le code est découpé en modules' },
      { id: 'errors', label: 'Les erreurs d\'I/O sont gérées' },
      { id: 'separation', label: 'Logique et I/O sont séparées' },
    ],
  },

  // ─────────────────────────────────────────────────────────────────────────
  express: {
    lesson: {
      analogy:
        "Express, c'est le standardiste de ton serveur : il reçoit chaque requête, " +
        "regarde l'adresse demandée (la route) et la dirige vers la bonne personne (le " +
        "contrôleur). Les middlewares sont des contrôles successifs avant d'arriver à destination.",
      paragraphs: [
        "Express est un framework minimaliste pour créer des serveurs web et des API en Node.",
        "Une route associe une méthode HTTP + un chemin à une fonction : app.get('/users', ...).",
        "Un middleware est une fonction qui s'exécute avant le contrôleur (journalisation, authentification, parsing du JSON).",
        "Une structure propre (MVC) sépare les routes, les contrôleurs (logique) et les modèles (données).",
      ],
    },
    why: {
      intro:
        "Express est le framework backend Node le plus répandu. Il structure une API REST " +
        "proprement et gère l'essentiel sans imposer trop de contraintes.",
      cases: [
        "API : exposer des données à un frontend ou une app mobile.",
        "Middlewares : authentifier, limiter le débit, parser le corps des requêtes.",
        "Organisation : la structure MVC garde un gros projet maintenable.",
        "Écosystème : des milliers de middlewares prêts à l'emploi.",
      ],
    },
    codeExample: {
      title: 'Un serveur Express avec une route JSON',
      language: 'javascript',
      code: `const express = require('express')
const app = express()

app.use(express.json())   // middleware : parse le corps JSON des requêtes

// Route GET : renvoie la liste des capteurs
app.get('/api/capteurs', (req, res) => {
  res.json([{ id: 1, nom: 'salon' }])
})

// On démarre le serveur sur le port défini par l'environnement (ou 3000)
const PORT = process.env.PORT || 3000
app.listen(PORT, () => console.log(\`Serveur sur le port \${PORT}\`))`,
      explanation:
        "express.json() est un middleware qui lit le JSON entrant. app.get définit une " +
        "route ; res.json renvoie la réponse. app.listen démarre le serveur sur un port " +
        "venu de l'environnement (jamais codé en dur en production).",
    },
    commonErrors: [
      {
        mistake: 'Oublier app.use(express.json())',
        why: "req.body est undefined : impossible de lire le corps des requêtes POST.",
        fix: 'Ajoute le middleware express.json() avant tes routes.',
      },
      {
        mistake: 'Tout mettre dans un seul gros fichier',
        why: "Le projet devient illisible dès qu'il grossit.",
        fix: 'Sépare routes, contrôleurs et modèles (structure MVC).',
      },
      {
        mistake: 'Coder le port en dur',
        why: "L\'hébergeur impose souvent son propre port via une variable d'environnement.",
        fix: 'Utilise process.env.PORT avec une valeur de repli.',
      },
    ],
    exercise: {
      brief: 'Crée un serveur Express avec une route GET qui renvoie du JSON.',
      instructions: [
        'Importe express et crée une app.',
        'Définis une route GET qui répond avec res.json(...).',
        'Démarre le serveur avec app.listen.',
      ],
      language: 'javascript',
      starterCode: `const express = require('express')
const app = express()

// À toi de jouer
`,
      hints: [
        "app.get('/api/...', (req, res) => { ... })",
        'Renvoyer du JSON : res.json({...}).',
        'Démarrer : app.listen(PORT, ...).',
      ],
      solution: `const express = require('express')
const app = express()

app.get('/api/message', (req, res) => {
  res.json({ message: 'Bonjour' })
})

app.listen(3000, () => console.log('Serveur démarré'))`,
      validate: makeValidator([
        { label: 'Importe express', test: contains('express') },
        { label: 'Définit une route GET', test: contains('app.get') },
        { label: 'Renvoie du JSON (res.json)', test: contains('res.json') },
        { label: 'Démarre le serveur (app.listen)', test: contains('app.listen') },
      ]),
    },
    miniProject: {
      title: 'API de capteurs (structure MVC)',
      goal: "Une petite API Express bien structurée pour gérer des capteurs (liste, ajout).",
      steps: [
        'Crée des dossiers routes/, controllers/, models/.',
        'Ajoute le middleware express.json().',
        'Crée des routes GET et POST pour les capteurs.',
        'Mets la logique dans des contrôleurs séparés.',
        'Lis le port depuis process.env.PORT.',
      ],
    },
    checklist: [
      { id: 'json-mw', label: 'Le middleware express.json() est présent' },
      { id: 'mvc', label: 'Routes, contrôleurs et modèles sont séparés' },
      { id: 'port-env', label: 'Le port vient de process.env.PORT' },
      { id: 'status', label: 'Les réponses ont un statut HTTP adapté' },
    ],
  },

  // ─────────────────────────────────────────────────────────────────────────
  'api-rest': {
    lesson: {
      analogy:
        "Une API REST, c'est un menu standardisé : pour chaque ressource (capteurs, " +
        "utilisateurs), on utilise les mêmes verbes (GET pour lire, POST pour créer, " +
        "PUT pour modifier, DELETE pour supprimer) et on répond avec un code clair (200 ok, " +
        "404 introuvable, 201 créé).",
      paragraphs: [
        "REST organise une API autour de « ressources » accessibles par des URL : /api/capteurs, /api/capteurs/1.",
        "Les verbes HTTP disent l'intention : GET (lire), POST (créer), PUT/PATCH (modifier), DELETE (supprimer).",
        "Les codes de statut renseignent le client : 200 (ok), 201 (créé), 400 (requête invalide), 404 (introuvable), 500 (erreur serveur).",
        "Les données s'échangent en JSON. Postman aide à tester chaque route à la main.",
      ],
    },
    why: {
      intro:
        "REST est la convention universelle des API web. La respecter rend ton API " +
        "prévisible, documentable et facile à consommer.",
      cases: [
        "Interopérabilité : n'importe quel frontend ou app mobile sait consommer du REST.",
        "Clarté : un 404 ou un 201 dit immédiatement ce qui s'est passé.",
        "Débogage : Postman teste chaque route isolément.",
        "Maintenance : des conventions cohérentes facilitent le travail en équipe.",
      ],
    },
    codeExample: {
      title: 'Une route POST qui répond avec le bon statut',
      language: 'javascript',
      code: `// POST /api/capteurs — créer un capteur
app.post('/api/capteurs', (req, res) => {
  const { nom } = req.body

  // Validation : requête invalide -> 400
  if (!nom) {
    return res.status(400).json({ erreur: 'Le nom est requis' })
  }

  const capteur = { id: Date.now(), nom }
  // Création réussie -> 201 (Created)
  res.status(201).json(capteur)
})`,
      explanation:
        "On valide l'entrée et on renvoie 400 si elle est invalide ; sinon on crée la " +
        "ressource et on répond 201 avec l'objet créé. Le bon code de statut est essentiel " +
        "en REST.",
    },
    commonErrors: [
      {
        mistake: 'Toujours renvoyer 200, même en cas d\'erreur',
        why: "Le client croit que tout va bien alors que la requête a échoué.",
        fix: 'Renvoie le bon code : 201 (créé), 400 (invalide), 404 (introuvable), 500 (erreur).',
      },
      {
        mistake: 'Mettre des verbes dans les URL (/getCapteurs)',
        why: "Le verbe HTTP exprime déjà l'action ; l'URL nomme la ressource.",
        fix: 'Nomme la ressource (/api/capteurs) et laisse GET/POST exprimer l\'action.',
      },
      {
        mistake: 'Ne pas valider le corps de la requête',
        why: "Des données invalides corrompent la base ou font planter le serveur.",
        fix: 'Valide req.body et renvoie 400 avec un message si quelque chose manque.',
      },
    ],
    exercise: {
      brief: 'Écris une route POST qui valide l\'entrée et renvoie le bon statut.',
      instructions: [
        'Crée une route POST.',
        'Si une donnée requise manque, renvoie un statut 400.',
        'Sinon, renvoie un statut 201 avec l\'objet créé.',
      ],
      language: 'javascript',
      starterCode: `app.post('/api/capteurs', (req, res) => {
  // À toi de jouer
})
`,
      hints: [
        'Récupère req.body : const { nom } = req.body.',
        'Invalide : res.status(400).json({ ... }).',
        'Créé : res.status(201).json(objet).',
      ],
      solution: `app.post('/api/capteurs', (req, res) => {
  const { nom } = req.body
  if (!nom) {
    return res.status(400).json({ erreur: 'Le nom est requis' })
  }
  res.status(201).json({ id: Date.now(), nom })
})`,
      validate: makeValidator([
        { label: 'Définit une route POST', test: contains('app.post') },
        { label: 'Renvoie un statut 400 si invalide', test: (t) => /status\(\s*400\s*\)/.test(t) },
        { label: 'Renvoie un statut 201 si créé', test: (t) => /status\(\s*201\s*\)/.test(t) },
        { label: 'Répond en JSON', test: contains('.json(') },
      ]),
    },
    miniProject: {
      title: 'API REST complète pour une ressource',
      goal: "Une API CRUD (GET, POST, PUT, DELETE) pour une ressource, avec les bons statuts.",
      steps: [
        'Implémente les 4 verbes pour /api/capteurs.',
        'Renvoie 404 quand l\'id n\'existe pas.',
        'Valide les entrées et renvoie 400 si besoin.',
        'Teste chaque route avec Postman.',
        'Documente les routes dans le README.',
      ],
    },
    checklist: [
      { id: 'status', label: 'Chaque réponse a le bon code de statut' },
      { id: 'nouns', label: 'Les URL nomment des ressources, pas des actions' },
      { id: 'validate', label: 'Le corps des requêtes est validé' },
      { id: 'json', label: 'Les échanges se font en JSON' },
    ],
  },

  // ─────────────────────────────────────────────────────────────────────────
  auth: {
    lesson: {
      analogy:
        "L'authentification, c'est le bracelet d'un festival : tu prouves ton identité " +
        "une fois à l'entrée (login), on te donne un bracelet (le token JWT), et tu le " +
        "montres ensuite à chaque stand sans refaire la queue. Le mot de passe, lui, n'est " +
        "jamais stocké en clair : on en garde une empreinte (hash).",
      paragraphs: [
        "On ne stocke JAMAIS un mot de passe en clair : on le « hache » avec bcrypt (impossible à inverser).",
        "À la connexion, on compare le mot de passe fourni au hash stocké, puis on émet un token JWT signé.",
        "Le client renvoie ce JWT à chaque requête (en-tête Authorization) pour prouver qu'il est connecté.",
        "Les refresh tokens prolongent la session sans redemander le mot de passe ; OAuth permet « se connecter avec Google ».",
      ],
    },
    why: {
      intro:
        "Toute app avec des comptes a besoin d'authentification sûre. Un mot de passe mal " +
        "protégé, c'est une fuite de données garantie.",
      cases: [
        "Comptes : connexion/inscription pour une messagerie ou une app bancaire.",
        "Sécurité : bcrypt rend les mots de passe volés inexploitables.",
        "Sessions : le JWT évite de redemander le login à chaque page.",
        "Confort : OAuth (Google) simplifie l'inscription.",
      ],
    },
    codeExample: {
      title: 'Hacher un mot de passe et émettre un JWT',
      language: 'javascript',
      code: `const bcrypt = require('bcrypt')
const jwt = require('jsonwebtoken')

// À l'inscription : on stocke le HASH, jamais le mot de passe en clair
async function inscrire(motDePasse) {
  const hash = await bcrypt.hash(motDePasse, 10)   // 10 = coût du calcul
  return hash
}

// À la connexion : on vérifie, puis on émet un token signé
async function connecter(motDePasse, hashStocke, userId) {
  const ok = await bcrypt.compare(motDePasse, hashStocke)
  if (!ok) throw new Error('Identifiants invalides')

  // Le secret vient de l'environnement, jamais du code
  return jwt.sign({ userId }, process.env.JWT_SECRET, { expiresIn: '1h' })
}`,
      explanation:
        "bcrypt.hash protège le mot de passe ; bcrypt.compare le vérifie sans jamais le " +
        "déchiffrer. jwt.sign crée un jeton signé avec un secret venu de l'environnement.",
    },
    commonErrors: [
      {
        mistake: 'Stocker les mots de passe en clair',
        why: "Une fuite de la base expose immédiatement tous les comptes.",
        fix: 'Hache toujours avec bcrypt (ou argon2) avant de stocker.',
      },
      {
        mistake: 'Mettre le secret JWT en dur dans le code',
        why: "Quiconque lit le code peut forger des tokens valides.",
        fix: 'Place le secret dans une variable d\'environnement (.env, jamais commité).',
      },
      {
        mistake: 'Ne pas mettre d\'expiration au token',
        why: "Un token volé reste valable pour toujours.",
        fix: 'Définis une expiration (expiresIn) et utilise des refresh tokens.',
      },
    ],
    exercise: {
      brief: 'Écris une fonction qui hache un mot de passe puis émet un JWT.',
      instructions: [
        'Hache le mot de passe avec bcrypt.hash.',
        'Signe un token avec jwt.sign.',
        'Utilise un secret venu de process.env (pas en dur).',
      ],
      language: 'javascript',
      starterCode: `const bcrypt = require('bcrypt')
const jwt = require('jsonwebtoken')

async function creerCompte(motDePasse, userId) {
  // À toi de jouer
}
`,
      hints: [
        'const hash = await bcrypt.hash(motDePasse, 10).',
        'const token = jwt.sign({ userId }, process.env.JWT_SECRET).',
        'Pense à une expiration : { expiresIn: "1h" }.',
      ],
      solution: `const bcrypt = require('bcrypt')
const jwt = require('jsonwebtoken')

async function creerCompte(motDePasse, userId) {
  const hash = await bcrypt.hash(motDePasse, 10)
  const token = jwt.sign({ userId }, process.env.JWT_SECRET, { expiresIn: '1h' })
  return { hash, token }
}`,
      validate: makeValidator([
        { label: 'Hache le mot de passe (bcrypt.hash)', test: contains('bcrypt.hash') },
        { label: 'Signe un token (jwt.sign)', test: contains('jwt.sign') },
        { label: 'Lit le secret depuis l\'environnement', test: contains('process.env') },
      ]),
    },
    miniProject: {
      title: 'Système d\'inscription / connexion',
      goal: "Des routes /register et /login avec hash bcrypt, JWT et middleware d'authentification.",
      steps: [
        'Crée /register : valide, hache le mot de passe, stocke l\'utilisateur.',
        'Crée /login : compare le hash, émet un JWT.',
        'Écris un middleware qui vérifie le JWT sur les routes protégées.',
        'Mets le secret JWT dans .env.',
        'Ajoute une expiration et (bonus) un refresh token.',
      ],
    },
    checklist: [
      { id: 'hash', label: 'Les mots de passe sont hachés (bcrypt)' },
      { id: 'secret', label: 'Le secret JWT est dans .env' },
      { id: 'expiry', label: 'Les tokens ont une expiration' },
      { id: 'middleware', label: 'Un middleware protège les routes privées' },
    ],
  },

  // ─────────────────────────────────────────────────────────────────────────
  sql: {
    lesson: {
      analogy:
        "Une base relationnelle, c'est un classeur de tableurs reliés : une feuille " +
        "« utilisateurs », une feuille « commandes », et des liens entre elles (clés). " +
        "Le SQL est le langage pour interroger ces tableaux, et une jointure (JOIN) " +
        "rassemble les informations de plusieurs feuilles.",
      paragraphs: [
        "Les données sont rangées en tables (lignes/colonnes) avec des relations (clés étrangères).",
        "SQL interroge : SELECT (lire), INSERT (ajouter), UPDATE (modifier), DELETE (supprimer), WHERE (filtrer).",
        "Une jointure (JOIN) combine deux tables liées : par exemple les commandes AVEC le nom de leur client.",
        "Un ORM comme Prisma traduit du code en SQL : on manipule des objets plutôt que d'écrire des requêtes à la main.",
      ],
    },
    why: {
      intro:
        "PostgreSQL et le SQL sont au cœur de la plupart des applications : données " +
        "structurées, fiables, interrogeables précisément.",
      cases: [
        "Données structurées : utilisateurs, commandes, mesures — avec des relations.",
        "Fiabilité : les transactions garantissent la cohérence (ex: virement bancaire).",
        "Requêtes précises : filtrer, trier, agréger d'énormes volumes.",
        "ORM : Prisma rend l'accès aux données typé et plus sûr.",
      ],
    },
    codeExample: {
      title: 'Une requête avec jointure et filtre',
      language: 'sql',
      code: `-- Récupérer les commandes AVEC le nom du client
SELECT commandes.id, clients.nom, commandes.total
FROM commandes
JOIN clients ON clients.id = commandes.client_id
WHERE commandes.total > 100
ORDER BY commandes.total DESC;`,
      explanation:
        "SELECT choisit les colonnes ; JOIN relie commandes et clients par leur clé ; " +
        "WHERE filtre (total > 100) ; ORDER BY trie. C'est le schéma de base d'une requête utile.",
    },
    commonErrors: [
      {
        mistake: 'Construire des requêtes en collant des chaînes (injection SQL)',
        why: "Un utilisateur malveillant peut injecter du SQL et lire/détruire la base.",
        fix: 'Utilise des requêtes paramétrées (?, $1) ou un ORM qui le fait pour toi.',
      },
      {
        mistake: 'Oublier le WHERE sur un UPDATE/DELETE',
        why: "Tu modifies ou supprimes TOUTE la table d'un coup.",
        fix: 'Vérifie toujours la clause WHERE avant d\'exécuter.',
      },
      {
        mistake: 'Ne pas indexer les colonnes souvent filtrées',
        why: "Les requêtes deviennent très lentes sur de gros volumes.",
        fix: 'Ajoute des index sur les colonnes utilisées dans WHERE/JOIN.',
      },
    ],
    exercise: {
      brief: 'Écris une requête SQL qui joint deux tables et filtre les résultats.',
      instructions: [
        'Sélectionne des colonnes avec SELECT.',
        'Relie deux tables avec JOIN ... ON.',
        'Filtre les résultats avec WHERE.',
      ],
      language: 'sql',
      starterCode: `-- Les commandes de plus de 100 €, avec le nom du client
`,
      hints: [
        'SELECT colonnes FROM table1.',
        'JOIN table2 ON table1.cle = table2.cle.',
        'WHERE condition.',
      ],
      solution: `SELECT commandes.id, clients.nom, commandes.total
FROM commandes
JOIN clients ON clients.id = commandes.client_id
WHERE commandes.total > 100;`,
      validate: makeValidator([
        { label: 'Sélectionne des colonnes (SELECT)', test: contains('select') },
        { label: 'Lit une table (FROM)', test: contains('from') },
        { label: 'Joint une autre table (JOIN ... ON)', test: (t) => t.includes('join') && t.includes('on') },
        { label: 'Filtre les résultats (WHERE)', test: contains('where') },
      ]),
    },
    miniProject: {
      title: 'Base de données de capteurs avec Prisma',
      goal: "Modéliser des capteurs et leurs relevés, et écrire des requêtes (avec Prisma ou SQL).",
      steps: [
        'Définis deux tables liées : capteurs et releves (clé étrangère).',
        'Écris des requêtes : derniers relevés d\'un capteur, moyenne par jour.',
        'Utilise des requêtes paramétrées (ou Prisma) contre l\'injection.',
        'Ajoute un index sur la colonne de date.',
        'Documente le schéma dans le README.',
      ],
    },
    checklist: [
      { id: 'params', label: 'Les requêtes sont paramétrées (anti-injection)' },
      { id: 'where', label: 'UPDATE/DELETE ont toujours un WHERE' },
      { id: 'index', label: 'Les colonnes filtrées sont indexées' },
      { id: 'relations', label: 'Les relations utilisent des clés étrangères' },
    ],
  },

  // ─────────────────────────────────────────────────────────────────────────
  nosql: {
    lesson: {
      analogy:
        "Si le SQL est un classeur de tableurs stricts, MongoDB est une boîte de fiches " +
        "souples : chaque document est un objet JSON qui peut avoir sa propre forme. " +
        "Pratique quand les données sont variées ou évoluent vite.",
      paragraphs: [
        "MongoDB stocke des « documents » (proches du JSON) regroupés en « collections ».",
        "Pas de schéma rigide imposé : deux documents d'une même collection peuvent différer.",
        "Mongoose (en Node) ajoute un schéma et des validations par-dessus MongoDB pour garder de la rigueur.",
        "Le NoSQL brille pour les données flexibles ou très volumineuses ; le SQL reste meilleur pour les relations complexes.",
      ],
    },
    why: {
      intro:
        "Le NoSQL convient aux données flexibles (logs, profils variés, contenus) et à " +
        "la montée en charge horizontale.",
      cases: [
        "Flexibilité : stocker des documents de formes variées sans migration lourde.",
        "Rapidité de prototypage : pas besoin de définir un schéma rigide au départ.",
        "Volumétrie : bien adapté aux gros flux (logs, événements IoT).",
        "JSON natif : les documents ressemblent aux objets manipulés en JS.",
      ],
    },
    codeExample: {
      title: 'Un modèle Mongoose et une requête',
      language: 'javascript',
      code: `const mongoose = require('mongoose')

// Un schéma : structure + validations
const capteurSchema = new mongoose.Schema({
  nom: { type: String, required: true },
  actif: { type: Boolean, default: true },
})

const Capteur = mongoose.model('Capteur', capteurSchema)

// Créer puis rechercher des documents
async function capteursActifs() {
  await Capteur.create({ nom: 'salon' })
  return Capteur.find({ actif: true })   // requête : tous les capteurs actifs
}`,
      explanation:
        "Le schéma Mongoose impose une structure et des validations (required, default). " +
        "Capteur.create insère un document, Capteur.find({...}) interroge la collection.",
    },
    commonErrors: [
      {
        mistake: 'Croire que « pas de schéma » veut dire « pas de validation »',
        why: "Des documents incohérents s'accumulent et cassent l'app plus tard.",
        fix: 'Définis un schéma Mongoose avec des validations (required, type).',
      },
      {
        mistake: 'Tout dénormaliser ou tout imbriquer sans réfléchir',
        why: "Documents énormes et données dupliquées difficiles à maintenir.",
        fix: 'Choisis imbrication vs référence selon les accès réels.',
      },
      {
        mistake: 'Utiliser MongoDB pour des données très relationnelles',
        why: "Les jointures complexes sont pénibles en NoSQL.",
        fix: 'Préfère une base SQL quand les relations sont au cœur du modèle.',
      },
    ],
    exercise: {
      brief: 'Définis un modèle Mongoose et écris une requête de recherche.',
      instructions: [
        'Crée un Schema avec au moins un champ requis.',
        'Crée le modèle avec mongoose.model.',
        'Écris une requête find avec un filtre.',
      ],
      language: 'javascript',
      starterCode: `const mongoose = require('mongoose')

// À toi de jouer
`,
      hints: [
        'new mongoose.Schema({ nom: { type: String, required: true } }).',
        'mongoose.model("Capteur", schema).',
        'Capteur.find({ actif: true }).',
      ],
      solution: `const mongoose = require('mongoose')

const capteurSchema = new mongoose.Schema({
  nom: { type: String, required: true },
  actif: { type: Boolean, default: true },
})

const Capteur = mongoose.model('Capteur', capteurSchema)

function capteursActifs() {
  return Capteur.find({ actif: true })
}`,
      validate: makeValidator([
        { label: 'Définit un schéma (Schema)', test: contains('schema') },
        { label: 'A un champ requis (required)', test: contains('required') },
        { label: 'Crée un modèle (mongoose.model)', test: contains('mongoose.model') },
        { label: 'Fait une requête find', test: contains('.find(') },
      ]),
    },
    miniProject: {
      title: 'Journal d\'événements IoT en MongoDB',
      goal: "Stocker des événements de capteurs (formes variées) et les interroger.",
      steps: [
        'Définis un schéma Mongoose avec validations.',
        'Insère des événements de capteurs.',
        'Écris des requêtes find avec filtres (par capteur, par date).',
        'Compare avec ce que donnerait une base SQL.',
        'Documente le modèle dans le README.',
      ],
    },
    checklist: [
      { id: 'schema', label: 'Un schéma Mongoose valide les documents' },
      { id: 'shape', label: 'Le choix imbrication/référence est réfléchi' },
      { id: 'fit', label: 'NoSQL est adapté au cas (sinon SQL)' },
      { id: 'index', label: 'Les champs souvent filtrés sont indexés' },
    ],
  },

  // ─────────────────────────────────────────────────────────────────────────
  'securite-backend': {
    lesson: {
      analogy:
        "Sécuriser un backend, c'est verrouiller toutes les portes, pas seulement la " +
        "principale : on filtre ce qui entre (validation), on limite le nombre de " +
        "tentatives (rate limiting), et on ajoute des protections automatiques (helmet).",
      paragraphs: [
        "Ne JAMAIS faire confiance aux données entrantes : on les valide avec Zod ou Joi avant tout traitement.",
        "Le rate limiting limite le nombre de requêtes par IP : il freine les attaques par force brute.",
        "helmet.js ajoute des en-têtes HTTP de sécurité ; la protection CSRF évite qu'un site tiers agisse en ton nom.",
        "On garde les secrets dans .env, on logge les erreurs sans exposer de détails sensibles au client.",
      ],
    },
    why: {
      intro:
        "Une faille backend, c'est des données volées ou un service hors ligne. La " +
        "sécurité n'est pas une option, surtout pour une app bancaire ou de messagerie.",
      cases: [
        "Validation : bloquer une entrée malveillante avant qu'elle n'atteigne la base.",
        "Force brute : le rate limiting protège la page de connexion.",
        "En-têtes : helmet réduit la surface d'attaque en une ligne.",
        "Conformité : la protection des données est souvent une obligation légale.",
      ],
    },
    codeExample: {
      title: 'Valider une entrée avec Zod',
      language: 'javascript',
      code: `const { z } = require('zod')

// On décrit la forme ATTENDUE des données
const schemaInscription = z.object({
  email: z.string().email(),
  motDePasse: z.string().min(8),
})

app.post('/register', (req, res) => {
  const resultat = schemaInscription.safeParse(req.body)
  if (!resultat.success) {
    // Données invalides -> 400, sans planter le serveur
    return res.status(400).json({ erreurs: resultat.error.issues })
  }
  // resultat.data est maintenant garanti valide et typé
  res.status(201).json({ ok: true })
})`,
      explanation:
        "Zod décrit la forme attendue et la vérifie avec safeParse. Si l'entrée est " +
        "invalide, on renvoie 400 proprement ; sinon, les données sont sûres à utiliser.",
    },
    commonErrors: [
      {
        mistake: 'Faire confiance aux données du client',
        why: "Un attaquant envoie n'importe quoi : c'est la première source de failles.",
        fix: 'Valide systématiquement les entrées (Zod/Joi) côté serveur.',
      },
      {
        mistake: 'Renvoyer les détails techniques d\'une erreur au client',
        why: "Tu révèles la structure interne (stack, requêtes SQL) aux attaquants.",
        fix: 'Logge le détail côté serveur, renvoie un message générique au client.',
      },
      {
        mistake: 'Pas de limite de tentatives sur /login',
        why: "Une attaque par force brute peut deviner les mots de passe.",
        fix: 'Ajoute un rate limiter (express-rate-limit) sur les routes sensibles.',
      },
    ],
    exercise: {
      brief: 'Valide le corps d\'une requête avec un schéma Zod.',
      instructions: [
        'Définis un schéma Zod (z.object) pour email et mot de passe.',
        'Vérifie req.body avec safeParse.',
        'Renvoie 400 si l\'entrée est invalide.',
      ],
      language: 'javascript',
      starterCode: `const { z } = require('zod')

app.post('/register', (req, res) => {
  // À toi de jouer
})
`,
      hints: [
        'z.object({ email: z.string().email(), motDePasse: z.string().min(8) }).',
        'const r = schema.safeParse(req.body).',
        'if (!r.success) return res.status(400).json(...).',
      ],
      solution: `const { z } = require('zod')

const schema = z.object({
  email: z.string().email(),
  motDePasse: z.string().min(8),
})

app.post('/register', (req, res) => {
  const r = schema.safeParse(req.body)
  if (!r.success) {
    return res.status(400).json({ erreurs: r.error.issues })
  }
  res.status(201).json({ ok: true })
})`,
      validate: makeValidator([
        { label: 'Définit un schéma (z.object)', test: (t) => t.includes('z.object') },
        { label: 'Valide l\'entrée (safeParse ou parse)', test: (t) => t.includes('safeparse') || t.includes('.parse(') },
        { label: 'Renvoie 400 si invalide', test: (t) => /status\(\s*400\s*\)/.test(t) },
      ]),
    },
    miniProject: {
      title: 'Durcir une API Express',
      goal: "Ajouter validation, rate limiting et en-têtes de sécurité à une API existante.",
      steps: [
        'Valide toutes les entrées avec Zod (ou Joi).',
        'Ajoute helmet() pour les en-têtes de sécurité.',
        'Ajoute un rate limiter sur /login.',
        'Gère les erreurs sans fuiter de détails au client.',
        'Mets tous les secrets dans .env.',
      ],
    },
    checklist: [
      { id: 'validate', label: 'Toutes les entrées sont validées côté serveur' },
      { id: 'helmet', label: 'helmet ajoute les en-têtes de sécurité' },
      { id: 'ratelimit', label: 'Les routes sensibles ont un rate limiter' },
      { id: 'errors', label: 'Les erreurs ne fuient pas de détails sensibles' },
    ],
  },
}
