// ============================================================================
//  Catalogue des compétences du parcours « Développement Web ».
//  ----------------------------------------------------------------------------
//  Ce fichier ne contient QUE les métadonnées des skills (id, niveau, titre…).
//  Le contenu pédagogique détaillé vit dans content/web.js (un objet par skill).
//  On rattache automatiquement le contenu via la map WEB_CONTENT : un skill sans
//  entrée dans cette map a `content: null` et affiche « Contenu bientôt disponible ».
// ============================================================================
import { WEB_CONTENT } from './content/web/index.js'

const SKILLS_META = [
  // 🟢 FONDATIONS
  { id: 'git-github', num: 1, level: 'fondations', title: 'Git & GitHub', subtitle: 'Versioning, branches, commits, pull requests, .gitignore', points: 100 },
  { id: 'terminal', num: 2, level: 'fondations', title: 'Terminal / ligne de commande', subtitle: 'Navigation, commandes de base, scripts shell', points: 100 },
  { id: 'html', num: 3, level: 'fondations', title: 'HTML sémantique', subtitle: 'Structure correcte, accessibilité, balises importantes', points: 100 },
  { id: 'css', num: 4, level: 'fondations', title: 'CSS professionnel', subtitle: 'Flexbox, grid, responsive design, variables CSS', points: 100 },
  { id: 'js-fondamental', num: 5, level: 'fondations', title: 'JavaScript fondamental', subtitle: 'Variables, fonctions, tableaux, objets, boucles, conditions', points: 100 },
  { id: 'js-avance', num: 6, level: 'fondations', title: 'JavaScript avancé', subtitle: 'DOM, événements, fetch, async/await, modules ES6+', points: 120 },

  // 🟡 FRONTEND
  { id: 'react', num: 7, level: 'frontend', title: 'React', subtitle: 'Composants, props, hooks, routing (React Router)', points: 150 },
  { id: 'gestion-etat', num: 8, level: 'frontend', title: "Gestion d'état", subtitle: 'Context API, puis Zustand ou Redux', points: 150 },
  { id: 'api-frontend', num: 9, level: 'frontend', title: 'Appels API depuis le frontend', subtitle: 'fetch, axios, gestion des erreurs réseau', points: 130 },
  { id: 'formulaires', num: 10, level: 'frontend', title: 'Formulaires et validation', subtitle: 'Contrôle des inputs, messages d\'erreur, React Hook Form', points: 130 },
  { id: 'ui-ux', num: 11, level: 'frontend', title: 'UI/UX de base', subtitle: 'Tailwind CSS ou Material UI pour aller vite', points: 120 },

  // 🟠 BACKEND
  { id: 'nodejs', num: 12, level: 'backend', title: 'Node.js', subtitle: 'Modules, système de fichiers, événements', points: 150 },
  { id: 'express', num: 13, level: 'backend', title: 'Express.js', subtitle: 'Routes, middlewares, contrôleurs, structure MVC', points: 160 },
  { id: 'api-rest', num: 14, level: 'backend', title: 'API REST', subtitle: 'Conventions REST, status HTTP, JSON, Postman', points: 160 },
  { id: 'auth', num: 15, level: 'backend', title: 'Authentification', subtitle: 'JWT, bcrypt, sessions, refresh tokens, OAuth', points: 180 },
  { id: 'sql', num: 16, level: 'backend', title: 'Base de données relationnelle', subtitle: 'PostgreSQL, SQL, jointures, ORM (Prisma)', points: 180 },
  { id: 'nosql', num: 17, level: 'backend', title: 'Base de données NoSQL', subtitle: "MongoDB, Mongoose, cas d'usage", points: 160 },
  { id: 'securite-backend', num: 18, level: 'backend', title: 'Sécurité backend', subtitle: 'Validation (Joi/Zod), rate limiting, helmet.js, CSRF', points: 180 },

  // 🔴 AVANCÉ
  { id: 'websockets', num: 19, level: 'avance', title: 'WebSockets / Socket.io', subtitle: 'Temps réel, rooms, événements, déconnexion', points: 200 },
  { id: 'upload', num: 20, level: 'avance', title: 'Upload de fichiers', subtitle: 'Multer, stockage cloud (AWS S3 ou Cloudinary)', points: 170 },
  { id: 'emails', num: 21, level: 'avance', title: 'Emails transactionnels', subtitle: 'Nodemailer, SendGrid (confirmation, reset password)', points: 160 },
  { id: 'paiements', num: 22, level: 'avance', title: 'Paiements', subtitle: 'Stripe (checkout, webhooks, abonnements)', points: 220 },
  { id: 'push', num: 23, level: 'avance', title: 'Notifications push', subtitle: 'Firebase Cloud Messaging (FCM)', points: 170 },
  { id: 'cache', num: 24, level: 'avance', title: 'Mise en cache', subtitle: 'Redis, stratégies de cache', points: 170 },

  // 🟣 DEVOPS
  { id: 'env', num: 25, level: 'devops', title: "Variables d'environnement", subtitle: 'Fichiers .env, ne jamais commiter les secrets', points: 120 },
  { id: 'docker', num: 26, level: 'devops', title: 'Docker', subtitle: 'Conteneurisation, docker-compose pour le dev local', points: 200 },
  { id: 'cicd', num: 27, level: 'devops', title: 'CI/CD', subtitle: 'GitHub Actions, tests automatiques avant déploiement', points: 190 },
  { id: 'deploiement', num: 28, level: 'devops', title: 'Déploiement', subtitle: 'Vercel, Railway ou Render, domaine personnalisé', points: 190 },
  { id: 'monitoring', num: 29, level: 'devops', title: 'Monitoring', subtitle: 'Logs (Winston), erreurs en prod (Sentry)', points: 170 },

  // 📱 MOBILE
  { id: 'react-native', num: 30, level: 'mobile', title: 'React Native', subtitle: 'Composants mobile, navigation, capteurs (caméra, GPS)', points: 220 },
]

// On rattache le contenu détaillé (ou null) à chaque skill.
export const SKILLS = SKILLS_META.map((skill) => ({
  ...skill,
  content: WEB_CONTENT[skill.id] ?? null,
}))

// --- Utilitaires d'accès ------------------------------------------------------
export function getSkill(skillId) {
  return SKILLS.find((skill) => skill.id === skillId)
}

export function getSkillsByLevel(levelId) {
  return SKILLS.filter((skill) => skill.level === levelId)
}

export const TOTAL_SKILLS = SKILLS.length
