// Contenu Web — niveau 🔴 Avancé (WebSockets, Upload, Emails, Paiements, Push, Cache).
import { makeValidator, contains } from '../validators.js'

export const webAvance = {
  // ─────────────────────────────────────────────────────────────────────────
  websockets: {
    lesson: {
      analogy:
        "Une requête HTTP classique, c'est envoyer une lettre et attendre la réponse. " +
        "Un WebSocket, c'est un appel téléphonique ouvert en permanence : les deux côtés " +
        "peuvent parler à tout moment. Idéal pour le temps réel (chat, capteurs live).",
      paragraphs: [
        "HTTP est unidirectionnel et ponctuel ; les WebSockets ouvrent un canal bidirectionnel permanent entre client et serveur.",
        "Socket.io simplifie tout ça : le serveur écoute les connexions, reçoit et émet des événements nommés.",
        "Les « rooms » regroupent des clients (un salon de chat, un groupe de capteurs) pour leur envoyer des messages ciblés.",
        "Il faut gérer la déconnexion (événement disconnect) et les reconnexions pour une app robuste.",
      ],
    },
    why: {
      intro:
        "Le temps réel est partout : messagerie, notifications, tableaux de bord de " +
        "capteurs qui se mettent à jour en direct. Les WebSockets le rendent possible.",
      cases: [
        "Messagerie : afficher les messages instantanément (ton objectif).",
        "IoT : un dashboard qui montre les températures en direct.",
        "Collaboration : édition partagée, présence en ligne.",
        "Notifications : pousser une alerte sans que le client redemande.",
      ],
    },
    codeExample: {
      title: 'Un serveur de chat avec Socket.io',
      language: 'javascript',
      code: `const { Server } = require('socket.io')
const io = new Server(3000)

// À chaque nouveau client connecté
io.on('connection', (socket) => {
  console.log('Client connecté')

  // On écoute un événement "message" envoyé par ce client
  socket.on('message', (texte) => {
    // On le renvoie à TOUS les clients connectés
    io.emit('message', texte)
  })

  socket.on('disconnect', () => console.log('Client parti'))
})`,
      explanation:
        "io.on('connection') détecte chaque client. socket.on('message') reçoit un " +
        "événement ; io.emit le rediffuse à tous. On gère aussi la déconnexion.",
    },
    commonErrors: [
      {
        mistake: 'Ne pas gérer la déconnexion',
        why: "On garde des références mortes, fuites mémoire et bugs de présence.",
        fix: 'Écoute l\'événement disconnect et nettoie l\'état associé.',
      },
      {
        mistake: 'Diffuser à tout le monde au lieu d\'utiliser des rooms',
        why: "Tous les clients reçoivent des messages qui ne les concernent pas.",
        fix: 'Range les clients par room (socket.join) et émets vers la room.',
      },
      {
        mistake: 'Faire confiance aux données reçues sans validation',
        why: "Un client malveillant peut envoyer n'importe quoi.",
        fix: 'Valide chaque message reçu côté serveur, comme une entrée API.',
      },
    ],
    exercise: {
      brief: 'Écris un serveur Socket.io qui rediffuse les messages reçus.',
      instructions: [
        'Écoute les connexions avec io.on("connection", ...).',
        'Écoute un événement "message" sur le socket.',
        'Rediffuse le message à tous avec emit.',
      ],
      language: 'javascript',
      starterCode: `const { Server } = require('socket.io')
const io = new Server(3000)

// À toi de jouer
`,
      hints: [
        "io.on('connection', (socket) => { ... }).",
        "socket.on('message', (texte) => { ... }).",
        "Rediffuser à tous : io.emit('message', texte).",
      ],
      solution: `const { Server } = require('socket.io')
const io = new Server(3000)

io.on('connection', (socket) => {
  socket.on('message', (texte) => {
    io.emit('message', texte)
  })
  socket.on('disconnect', () => console.log('parti'))
})`,
      validate: makeValidator([
        { label: 'Écoute les connexions (io.on / connection)', test: (t) => t.includes('connection') },
        { label: 'Écoute un événement (socket.on)', test: contains('socket.on') },
        { label: 'Émet un événement (emit)', test: contains('emit') },
      ]),
    },
    miniProject: {
      title: 'Mini-chat temps réel',
      goal: "Un chat où plusieurs personnes échangent des messages instantanément, avec des rooms.",
      steps: [
        'Crée un serveur Socket.io et une page cliente.',
        'Diffuse les messages à tous les membres d\'une room.',
        'Affiche les connexions/déconnexions.',
        'Valide les messages reçus côté serveur.',
        'Gère la reconnexion automatique.',
      ],
    },
    checklist: [
      { id: 'disconnect', label: 'La déconnexion est gérée proprement' },
      { id: 'rooms', label: 'Les messages ciblés passent par des rooms' },
      { id: 'validate', label: 'Les messages reçus sont validés' },
      { id: 'reconnect', label: 'La reconnexion est prévue' },
    ],
  },

  // ─────────────────────────────────────────────────────────────────────────
  upload: {
    lesson: {
      analogy:
        "Recevoir un fichier, c'est comme accueillir un colis : il faut un quai de " +
        "réception (Multer) qui le réceptionne, vérifie sa taille et son type, puis " +
        "décide où le ranger — souvent dans un entrepôt cloud (S3, Cloudinary) plutôt " +
        "que dans ta cave (le disque du serveur).",
      paragraphs: [
        "Un upload arrive en multipart/form-data ; Multer est le middleware Express qui sait le lire.",
        "On limite la taille et on filtre le type de fichier (images uniquement, par ex.) pour la sécurité.",
        "Stocker sur le disque du serveur est fragile : on préfère un stockage cloud (AWS S3, Cloudinary).",
        "On ne fait jamais confiance au nom du fichier fourni par le client (risque de chemin malveillant).",
      ],
    },
    why: {
      intro:
        "Photos de profil, pièces jointes, images de produits : l'upload est partout. " +
        "Mal géré, c'est une faille (fichiers malveillants) ou un serveur saturé.",
      cases: [
        "Profils : avatar d'utilisateur.",
        "Contenus : images de produits, documents.",
        "Sécurité : filtrer les types évite l'upload de scripts.",
        "Scalabilité : le cloud encaisse le volume mieux qu'un disque local.",
      ],
    },
    codeExample: {
      title: 'Recevoir une image avec Multer',
      language: 'javascript',
      code: `const multer = require('multer')

// Limite de taille + filtre sur le type
const upload = multer({
  limits: { fileSize: 2 * 1024 * 1024 },   // 2 Mo max
  fileFilter: (req, file, cb) => {
    cb(null, file.mimetype.startsWith('image/'))   // images uniquement
  },
})

// upload.single("photo") gère un fichier nommé "photo"
app.post('/upload', upload.single('photo'), (req, res) => {
  if (!req.file) return res.status(400).json({ erreur: 'Fichier invalide' })
  res.json({ taille: req.file.size })
})`,
      explanation:
        "Multer lit le fichier, applique une limite de taille et un filtre de type. " +
        "Le fichier validé est disponible dans req.file. On rejette proprement sinon.",
    },
    commonErrors: [
      {
        mistake: 'Ne pas limiter la taille des fichiers',
        why: "Un upload énorme peut saturer la mémoire ou le disque du serveur.",
        fix: 'Configure limits.fileSize dans Multer.',
      },
      {
        mistake: 'Accepter n\'importe quel type de fichier',
        why: "Un fichier exécutable malveillant peut être déposé.",
        fix: 'Filtre le mimetype (images uniquement, par ex.).',
      },
      {
        mistake: 'Stocker les fichiers sur le disque du serveur en production',
        why: "Disque qui se remplit, fichiers perdus au redéploiement.",
        fix: 'Envoie-les vers un stockage cloud (S3, Cloudinary).',
      },
    ],
    exercise: {
      brief: 'Configure Multer pour recevoir une image avec une limite de taille.',
      instructions: [
        'Crée un middleware multer avec une limite de taille.',
        'Utilise upload.single sur une route POST.',
        'Vérifie la présence de req.file.',
      ],
      language: 'javascript',
      starterCode: `const multer = require('multer')

// À toi de jouer
`,
      hints: [
        'const upload = multer({ limits: { fileSize: ... } }).',
        "Route : app.post('/upload', upload.single('photo'), ...).",
        'Le fichier est dans req.file.',
      ],
      solution: `const multer = require('multer')

const upload = multer({
  limits: { fileSize: 2 * 1024 * 1024 },
  fileFilter: (req, file, cb) => cb(null, file.mimetype.startsWith('image/')),
})

app.post('/upload', upload.single('photo'), (req, res) => {
  if (!req.file) return res.status(400).json({ erreur: 'Fichier invalide' })
  res.json({ taille: req.file.size })
})`,
      validate: makeValidator([
        { label: 'Configure multer', test: contains('multer(') },
        { label: 'Limite la taille (limits/fileSize)', test: (t) => t.includes('limits') || t.includes('filesize') },
        { label: 'Gère un fichier (upload.single ou .array)', test: (t) => t.includes('upload.single') || t.includes('upload.array') },
        { label: 'Accède au fichier (req.file)', test: contains('req.file') },
      ]),
    },
    miniProject: {
      title: 'Upload d\'avatar vers le cloud',
      goal: "Permettre à un utilisateur d'uploader une photo de profil stockée sur Cloudinary/S3.",
      steps: [
        'Configure Multer avec limite de taille et filtre image.',
        'Envoie le fichier validé vers Cloudinary ou S3.',
        'Stocke l\'URL renvoyée dans la base.',
        'Gère les erreurs (type/taille invalides).',
        'Garde les clés cloud dans .env.',
      ],
    },
    checklist: [
      { id: 'size', label: 'La taille des fichiers est limitée' },
      { id: 'type', label: 'Le type de fichier est filtré' },
      { id: 'cloud', label: 'Les fichiers vont vers un stockage cloud' },
      { id: 'secrets', label: 'Les clés cloud sont dans .env' },
    ],
  },

  // ─────────────────────────────────────────────────────────────────────────
  emails: {
    lesson: {
      analogy:
        "Envoyer un email transactionnel, c'est comme poster une lettre officielle " +
        "automatique : confirmation d'inscription, réinitialisation de mot de passe. " +
        "Tu as besoin d'un bureau de poste (un service SMTP comme SendGrid) et d'un " +
        "modèle de lettre.",
      paragraphs: [
        "Les emails « transactionnels » sont déclenchés par une action (inscription, commande), à l'inverse des newsletters.",
        "Nodemailer (Node) envoie des emails via un transporteur SMTP ; SendGrid/Mailgun fournissent ce service à grande échelle.",
        "Les identifiants SMTP (utilisateur, clé API) vivent dans .env, jamais dans le code.",
        "On envoie l'email de façon asynchrone et on gère l'échec (service indisponible) sans bloquer l'utilisateur.",
      ],
    },
    why: {
      intro:
        "Confirmer un compte, réinitialiser un mot de passe, envoyer un reçu : ces " +
        "emails sont essentiels et attendus par les utilisateurs.",
      cases: [
        "Inscription : valider l'adresse email d'un nouveau compte.",
        "Sécurité : envoyer un lien de réinitialisation de mot de passe.",
        "Reçus : confirmer une commande ou un paiement.",
        "Alertes : prévenir d'un événement (capteur en panne).",
      ],
    },
    codeExample: {
      title: 'Envoyer un email avec Nodemailer',
      language: 'javascript',
      code: `const nodemailer = require('nodemailer')

// Transporteur SMTP : identifiants depuis l'environnement
const transporteur = nodemailer.createTransport({
  host: 'smtp.sendgrid.net',
  auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
})

async function envoyerConfirmation(destinataire) {
  await transporteur.sendMail({
    from: 'noreply@monapp.com',
    to: destinataire,
    subject: 'Confirme ton inscription',
    html: '<p>Bienvenue ! Clique pour confirmer.</p>',
  })
}`,
      explanation:
        "createTransport configure le service SMTP avec des identifiants venus de .env. " +
        "sendMail envoie l'email de façon asynchrone. On peut envoyer du HTML.",
    },
    commonErrors: [
      {
        mistake: 'Mettre les identifiants SMTP en dur dans le code',
        why: "Tes identifiants d'envoi peuvent être volés et ton domaine blacklisté.",
        fix: 'Place-les dans .env (process.env).',
      },
      {
        mistake: 'Bloquer la réponse HTTP en attendant l\'envoi',
        why: "Si le service email est lent, l'utilisateur attend pour rien.",
        fix: 'Réponds vite à l\'utilisateur, envoie l\'email en arrière-plan (file d\'attente).',
      },
      {
        mistake: 'Ne pas gérer l\'échec d\'envoi',
        why: "Un email perdu (compte non confirmé) sans trace ni nouvelle tentative.",
        fix: 'Entoure d\'un try/catch, logge l\'échec et prévois une nouvelle tentative.',
      },
    ],
    exercise: {
      brief: 'Configure Nodemailer et envoie un email.',
      instructions: [
        'Crée un transporteur avec createTransport (identifiants depuis process.env).',
        'Envoie un email avec sendMail (to, subject).',
      ],
      language: 'javascript',
      starterCode: `const nodemailer = require('nodemailer')

async function envoyer(destinataire) {
  // À toi de jouer
}
`,
      hints: [
        'nodemailer.createTransport({ auth: { user: process.env.SMTP_USER, ... } }).',
        'await transporteur.sendMail({ to, subject, html }).',
      ],
      solution: `const nodemailer = require('nodemailer')

const transporteur = nodemailer.createTransport({
  host: 'smtp.sendgrid.net',
  auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
})

async function envoyer(destinataire) {
  await transporteur.sendMail({
    from: 'noreply@monapp.com',
    to: destinataire,
    subject: 'Bienvenue',
    html: '<p>Confirme ton inscription</p>',
  })
}`,
      validate: makeValidator([
        { label: 'Crée un transporteur (createTransport)', test: contains('createtransport') },
        { label: 'Lit les identifiants depuis l\'environnement', test: contains('process.env') },
        { label: 'Envoie l\'email (sendMail)', test: contains('sendmail') },
      ]),
    },
    miniProject: {
      title: 'Confirmation d\'inscription par email',
      goal: "Envoyer un email avec un lien de confirmation à chaque nouvelle inscription.",
      steps: [
        'Génère un token de confirmation unique.',
        'Envoie un email contenant le lien de confirmation.',
        'Crée une route qui valide le token.',
        'Gère l\'échec d\'envoi (try/catch + log).',
        'Garde les identifiants SMTP dans .env.',
      ],
    },
    checklist: [
      { id: 'env', label: 'Les identifiants SMTP sont dans .env' },
      { id: 'async', label: 'L\'envoi ne bloque pas la réponse HTTP' },
      { id: 'errors', label: 'Les échecs d\'envoi sont gérés et loggés' },
      { id: 'template', label: 'Le contenu de l\'email est clair et bien formé' },
    ],
  },

  // ─────────────────────────────────────────────────────────────────────────
  paiements: {
    lesson: {
      analogy:
        "Stripe, c'est le terminal de paiement de ton app : tu ne touches jamais " +
        "directement la carte du client (trop sensible). Tu envoies le client vers une " +
        "page sécurisée Stripe, et Stripe te prévient quand le paiement est passé (le webhook).",
      paragraphs: [
        "On ne manipule jamais les numéros de carte soi-même : Stripe s'en charge (conformité PCI).",
        "Stripe Checkout crée une page de paiement hébergée ; on y redirige le client.",
        "Le webhook est l'événement que Stripe envoie à ton serveur pour confirmer le paiement : c'est LUI qui fait foi, pas la redirection.",
        "On teste tout en mode test (fausses cartes) avant de passer en mode production avec les vraies clés.",
      ],
    },
    why: {
      intro:
        "Encaisser de l'argent en ligne demande sécurité et conformité. Stripe gère le " +
        "plus dur ; bien l'intégrer est crucial pour un SaaS ou une boutique.",
      cases: [
        "SaaS : abonnements mensuels récurrents.",
        "Boutique : paiement unique d'une commande.",
        "Sécurité : ne jamais stocker de données de carte chez soi.",
        "Fiabilité : le webhook garantit qu'on ne livre qu'après paiement réel.",
      ],
    },
    codeExample: {
      title: 'Créer une session de paiement Stripe',
      language: 'javascript',
      code: `const stripe = require('stripe')(process.env.STRIPE_SECRET)

app.post('/checkout', async (req, res) => {
  // Crée une page de paiement hébergée par Stripe
  const session = await stripe.checkout.sessions.create({
    mode: 'payment',
    line_items: [{ price: 'price_123', quantity: 1 }],
    success_url: 'https://monapp.com/merci',
    cancel_url: 'https://monapp.com/panier',
  })
  // On renvoie l'URL : le client est redirigé vers Stripe
  res.json({ url: session.url })
})`,
      explanation:
        "La clé secrète vient de .env. checkout.sessions.create génère une page de " +
        "paiement Stripe sécurisée ; on renvoie son URL au client. Le paiement réel sera " +
        "confirmé par un webhook.",
    },
    commonErrors: [
      {
        mistake: 'Considérer le paiement validé dès la redirection success_url',
        why: "L'utilisateur peut atteindre cette URL sans avoir payé.",
        fix: 'Attends l\'événement webhook (checkout.session.completed) pour livrer.',
      },
      {
        mistake: 'Exposer la clé secrète Stripe',
        why: "Quiconque l'a peut créer des paiements et rembourser à ta place.",
        fix: 'Garde la clé secrète côté serveur, dans .env.',
      },
      {
        mistake: 'Ne pas vérifier la signature du webhook',
        why: "N'importe qui pourrait simuler un faux paiement réussi.",
        fix: 'Vérifie la signature Stripe du webhook avec le secret de signature.',
      },
    ],
    exercise: {
      brief: 'Crée une route qui génère une session de paiement Stripe.',
      instructions: [
        'Initialise Stripe avec la clé secrète depuis process.env.',
        'Crée une session avec stripe.checkout.sessions.create.',
        'Renvoie l\'URL de la session.',
      ],
      language: 'javascript',
      starterCode: `const stripe = require('stripe')(process.env.STRIPE_SECRET)

app.post('/checkout', async (req, res) => {
  // À toi de jouer
})
`,
      hints: [
        'await stripe.checkout.sessions.create({ mode, line_items, success_url, cancel_url }).',
        'Renvoie session.url au client.',
      ],
      solution: `const stripe = require('stripe')(process.env.STRIPE_SECRET)

app.post('/checkout', async (req, res) => {
  const session = await stripe.checkout.sessions.create({
    mode: 'payment',
    line_items: [{ price: 'price_123', quantity: 1 }],
    success_url: 'https://monapp.com/merci',
    cancel_url: 'https://monapp.com/panier',
  })
  res.json({ url: session.url })
})`,
      validate: makeValidator([
        { label: 'Initialise Stripe avec la clé secrète (.env)', test: (t) => t.includes('stripe') && t.includes('process.env') },
        { label: 'Crée une session de paiement', test: contains('checkout.sessions.create') },
        { label: 'Renvoie l\'URL de paiement', test: (t) => t.includes('session.url') },
      ]),
    },
    miniProject: {
      title: 'SaaS avec abonnement Stripe',
      goal: "Un abonnement mensuel : page de paiement Stripe + webhook qui active le compte.",
      steps: [
        'Crée une session Checkout en mode subscription.',
        'Implémente le webhook et vérifie sa signature.',
        'Active le compte à la réception de checkout.session.completed.',
        'Teste avec les cartes de test Stripe.',
        'Passe les clés en mode production via .env.',
      ],
    },
    checklist: [
      { id: 'webhook', label: 'La livraison se fait sur le webhook, pas la redirection' },
      { id: 'secret', label: 'La clé secrète est côté serveur (.env)' },
      { id: 'signature', label: 'La signature du webhook est vérifiée' },
      { id: 'test', label: 'Tout est testé en mode test avant la prod' },
    ],
  },

  // ─────────────────────────────────────────────────────────────────────────
  push: {
    lesson: {
      analogy:
        "Une notification push, c'est un message qui arrive sur le téléphone même quand " +
        "l'app est fermée — comme un SMS du système. Firebase Cloud Messaging (FCM) est " +
        "le facteur : tu lui donnes le message et l'adresse (le token de l'appareil), il livre.",
      paragraphs: [
        "Chaque appareil obtient un « token » FCM unique qui sert d'adresse de livraison.",
        "Le serveur envoie un message à FCM en ciblant un token (ou un topic pour un groupe).",
        "FCM se charge de réveiller l'app et d'afficher la notification, même app fermée.",
        "On gère les tokens invalides/expirés (appareil désinstallé) pour ne pas envoyer dans le vide.",
      ],
    },
    why: {
      intro:
        "Les notifications push ramènent les utilisateurs dans l'app : nouveau message, " +
        "alerte capteur, rappel. C'est un levier d'engagement majeur.",
      cases: [
        "Messagerie : prévenir d'un nouveau message reçu.",
        "IoT : alerter quand un capteur dépasse un seuil critique.",
        "Rappels : notifier d'un événement à venir.",
        "Réengagement : ramener l'utilisateur inactif.",
      ],
    },
    codeExample: {
      title: 'Envoyer une notification avec FCM',
      language: 'javascript',
      code: `const admin = require('firebase-admin')
admin.initializeApp()   // identifiants via variable d'environnement

async function notifier(tokenAppareil, titre, corps) {
  await admin.messaging().send({
    token: tokenAppareil,                 // l'adresse de l'appareil
    notification: { title: titre, body: corps },
  })
}`,
      explanation:
        "admin.messaging().send envoie une notification à un appareil identifié par son " +
        "token. Le bloc notification (title, body) est ce que l'utilisateur verra.",
    },
    commonErrors: [
      {
        mistake: 'Ne pas nettoyer les tokens invalides',
        why: "On envoie sans cesse vers des appareils disparus, gaspillant des ressources.",
        fix: 'Supprime de la base les tokens que FCM signale comme invalides.',
      },
      {
        mistake: 'Stocker la clé de service Firebase dans le code',
        why: "C'est un secret puissant qui permet d'envoyer en ton nom.",
        fix: 'Charge-la depuis une variable d\'environnement.',
      },
      {
        mistake: 'Spammer l\'utilisateur de notifications',
        why: "Trop de notifications = désactivation ou désinstallation.",
        fix: 'Notifie seulement ce qui est utile, et propose des préférences.',
      },
    ],
    exercise: {
      brief: 'Écris une fonction qui envoie une notification push via FCM.',
      instructions: [
        'Utilise admin.messaging().send.',
        'Cible un appareil par son token.',
        'Inclus un bloc notification (title, body).',
      ],
      language: 'javascript',
      starterCode: `const admin = require('firebase-admin')

async function notifier(tokenAppareil, titre, corps) {
  // À toi de jouer
}
`,
      hints: [
        'admin.messaging().send({ token, notification }).',
        'notification: { title: titre, body: corps }.',
      ],
      solution: `const admin = require('firebase-admin')

async function notifier(tokenAppareil, titre, corps) {
  await admin.messaging().send({
    token: tokenAppareil,
    notification: { title: titre, body: corps },
  })
}`,
      validate: makeValidator([
        { label: 'Utilise la messagerie FCM (messaging)', test: contains('messaging') },
        { label: 'Envoie le message (send)', test: contains('send') },
        { label: 'Cible un token d\'appareil', test: contains('token') },
        { label: 'Inclut une notification', test: contains('notification') },
      ]),
    },
    miniProject: {
      title: 'Alertes push pour capteurs',
      goal: "Envoyer une notification push quand un capteur dépasse un seuil critique.",
      steps: [
        'Enregistre les tokens FCM des appareils.',
        'Détecte le dépassement de seuil côté serveur.',
        'Envoie la notification avec FCM.',
        'Nettoie les tokens invalides.',
        'Limite la fréquence pour ne pas spammer.',
      ],
    },
    checklist: [
      { id: 'tokens', label: 'Les tokens invalides sont nettoyés' },
      { id: 'secret', label: 'La clé Firebase est dans l\'environnement' },
      { id: 'frequency', label: 'La fréquence des notifications est maîtrisée' },
      { id: 'useful', label: 'Les notifications sont utiles et ciblées' },
    ],
  },

  // ─────────────────────────────────────────────────────────────────────────
  cache: {
    lesson: {
      analogy:
        "Un cache, c'est garder à portée de main ce qu'on consulte souvent, au lieu de " +
        "retourner le chercher à la cave (la base de données) à chaque fois. Redis est " +
        "cette étagère ultra-rapide en mémoire.",
      paragraphs: [
        "Redis stocke des paires clé→valeur EN MÉMOIRE : la lecture est quasi instantanée.",
        "On y range le résultat d'opérations coûteuses (requête lourde, appel API) pour les réutiliser.",
        "Chaque entrée a une durée de vie (expiration/TTL) pour ne pas servir des données périmées.",
        "Stratégie courante : « cache-aside » — on lit le cache d'abord, et seulement en cas d'absence on va à la base, puis on met en cache.",
      ],
    },
    why: {
      intro:
        "Le cache accélère l'app et soulage la base de données. Sur un site à fort trafic, " +
        "c'est souvent la différence entre rapide et inutilisable.",
      cases: [
        "Performance : servir une page populaire sans recalculer à chaque fois.",
        "Économie : réduire le nombre d'appels à une base ou une API payante.",
        "Sessions : Redis stocke souvent les sessions utilisateur.",
        "Temps réel : files d'attente et compteurs très rapides.",
      ],
    },
    codeExample: {
      title: 'Cache-aside avec Redis',
      language: 'javascript',
      code: `async function getCapteurs() {
  // 1) On regarde d'abord dans le cache
  const cache = await redis.get('capteurs')
  if (cache) {
    return JSON.parse(cache)   // trouvé : réponse instantanée
  }

  // 2) Absent : on va à la base (coûteux)
  const capteurs = await db.query('SELECT * FROM capteurs')

  // 3) On met en cache avec une expiration de 60 secondes
  await redis.set('capteurs', JSON.stringify(capteurs), 'EX', 60)
  return capteurs
}`,
      explanation:
        "On lit le cache d'abord (redis.get) ; en cas d'absence, on interroge la base " +
        "puis on met le résultat en cache (redis.set) avec une expiration (EX 60s).",
    },
    commonErrors: [
      {
        mistake: 'Mettre en cache sans expiration',
        why: "On finit par servir des données périmées indéfiniment.",
        fix: 'Définis toujours un TTL (EX) adapté à la fraîcheur voulue.',
      },
      {
        mistake: 'Oublier d\'invalider le cache après une modification',
        why: "Les utilisateurs voient l'ancienne donnée après un changement.",
        fix: 'Supprime/mets à jour la clé concernée quand la donnée change.',
      },
      {
        mistake: 'Mettre en cache des données sensibles sans précaution',
        why: "Le cache peut exposer des données privées plus largement.",
        fix: 'Ne cache pas de données sensibles, ou isole-les avec des TTL courts.',
      },
    ],
    exercise: {
      brief: 'Implémente une lecture « cache-aside » avec Redis.',
      instructions: [
        'Lis d\'abord la valeur dans le cache (redis.get).',
        'Si absente, calcule la valeur puis mets-la en cache (redis.set).',
        'Donne une expiration à l\'entrée de cache.',
      ],
      language: 'javascript',
      starterCode: `async function getDonnees() {
  // À toi de jouer
}
`,
      hints: [
        "const cache = await redis.get('cle'); if (cache) return JSON.parse(cache).",
        "Sinon, calcule, puis redis.set('cle', JSON.stringify(valeur), 'EX', 60).",
      ],
      solution: `async function getDonnees() {
  const cache = await redis.get('donnees')
  if (cache) return JSON.parse(cache)

  const donnees = await db.query('SELECT * FROM donnees')
  await redis.set('donnees', JSON.stringify(donnees), 'EX', 60)
  return donnees
}`,
      validate: makeValidator([
        { label: 'Lit le cache d\'abord (redis.get)', test: contains('redis.get') },
        { label: 'Met en cache (redis.set)', test: contains('redis.set') },
        { label: 'Définit une expiration (EX)', test: (t) => t.includes("'ex'") || t.includes('"ex"') || t.includes('ex,') },
      ]),
    },
    miniProject: {
      title: 'Cache d\'un tableau de bord de capteurs',
      goal: "Mettre en cache les statistiques d'un dashboard pour le rendre instantané.",
      steps: [
        'Calcule des stats coûteuses (moyennes, agrégats).',
        'Mets le résultat en cache Redis avec un TTL.',
        'Sers depuis le cache si disponible (cache-aside).',
        'Invalide le cache quand de nouvelles données arrivent.',
        'Mesure le gain de performance.',
      ],
    },
    checklist: [
      { id: 'ttl', label: 'Chaque entrée de cache a une expiration' },
      { id: 'invalidate', label: 'Le cache est invalidé après modification' },
      { id: 'aside', label: 'La stratégie cache-aside est respectée' },
      { id: 'sensitive', label: 'Aucune donnée sensible mal protégée en cache' },
    ],
  },
}
