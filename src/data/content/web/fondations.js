// ============================================================================
//  Contenu pédagogique du parcours « Développement Web ».
//  Un objet par skill, indexé par son id. Les skills sans entrée ici affichent
//  l'écran « Contenu bientôt disponible » (mais restent librement accessibles).
//
//  Les exercices web sont « à règles » : on vérifie la présence de motifs dans
//  le code (makeValidator). Voir validators.js.
// ============================================================================
import { makeValidator, contains } from '../validators.js'

export const webFondations = {
  // ─────────────────────────────────────────────────────────────────────────
  'git-github': {
    lesson: {
      analogy:
        "Git, c'est comme une machine à remonter le temps pour ton code. " +
        "À chaque « commit », tu prends une photo de ton projet. Si demain tu " +
        "casses tout, tu reviens à n'importe quelle photo. GitHub, c'est l'album " +
        "photo en ligne : une copie partagée où toi et tes coéquipiers déposez " +
        "vos photos pour travailler ensemble.",
      paragraphs: [
        "Git est un « logiciel de gestion de versions ». Il vit sur ton ordinateur et garde l'historique de toutes les modifications, ligne par ligne.",
        "GitHub héberge des dépôts Git en ligne : on y envoie son code pour le sauvegarder, le partager et collaborer (les « pull requests »).",
        "Le cycle de base : tu modifies des fichiers, tu choisis ce que tu enregistres (`git add`), tu prends la photo (`git commit`), puis tu l'envoies en ligne (`git push`).",
        "Une « branche » est une ligne de travail parallèle. La branche `main` reste stable ; tu crées une branche à part pour développer une fonctionnalité sans tout casser.",
      ],
    },
    why: {
      intro:
        "En entreprise, personne ne travaille sur un fichier « final_v2_vraiment_final.js ». " +
        "Git est le standard absolu, utilisé tous les jours par la quasi-totalité des équipes.",
      cases: [
        "Travail en équipe : dix développeurs modifient le même projet sans s'écraser, grâce aux branches.",
        "Sécurité : si une mise en production casse le site, on revient à la version précédente en une commande.",
        "Traçabilité : on sait qui a changé quoi, quand et pourquoi.",
        "Recrutement : ton profil GitHub est ton CV technique — les recruteurs le regardent.",
      ],
    },
    codeExample: {
      title: 'Démarrer un projet et le publier sur GitHub',
      language: 'bash',
      code: `# 1. Initialiser un dépôt Git dans le dossier courant
git init

# 2. Créer un .gitignore AVANT le premier commit (ne jamais envoyer de secrets)
echo "node_modules/" > .gitignore
echo ".env" >> .gitignore

# 3. Préparer les fichiers à enregistrer
git add .

# 4. Prendre la photo : le commit (message clair, à l'impératif)
git commit -m "Initialise le projet"

# 5. Relier le dépôt local au dépôt distant GitHub
git remote add origin https://github.com/ton-pseudo/mon-projet.git

# 6. Renommer la branche principale en main, puis publier
git branch -M main
git push -u origin main`,
      explanation:
        "Ce rituel de 6 commandes démarre presque tous les projets. Point crucial : " +
        "créer le `.gitignore` AVANT le premier commit, pour ne JAMAIS publier de " +
        "secrets (`.env`) ni les dépendances (`node_modules/`).",
    },
    commonErrors: [
      {
        mistake: 'Committer node_modules ou un fichier .env',
        why: "node_modules se régénère avec npm install ; un .env contient tes secrets : le publier les offre au monde entier.",
        fix: 'Crée un `.gitignore` AVANT le premier commit. Sinon : `git rm --cached .env` puis recommit.',
      },
      {
        mistake: 'Des messages de commit vides de sens (« update », « fix »)',
        why: "Dans 6 mois, ces messages ne diront rien à personne, surtout pas à toi.",
        fix: 'Décris l\'intention à l\'impératif : « Ajoute la validation du formulaire de connexion ».',
      },
      {
        mistake: 'Tout développer directement sur main',
        why: "La moindre erreur casse la branche de référence de toute l'équipe.",
        fix: 'Crée une branche par fonctionnalité : `git checkout -b feature/connexion`.',
      },
    ],
    exercise: {
      brief: 'Écris la suite de commandes Git pour publier un nouveau projet sur GitHub.',
      instructions: [
        'Initialise un dépôt Git.',
        'Ajoute tous les fichiers à la zone de préparation.',
        'Fais un premier commit avec un message entre guillemets.',
        'Relie le dépôt à un dépôt distant nommé « origin ».',
        'Envoie le code sur la branche « main » en mémorisant le lien (-u).',
      ],
      language: 'bash',
      starterCode: `# Une commande par ligne.

`,
      hints: [
        'La première commande crée le dossier caché .git : « git init ».',
        'Préparer : « git add . ». Photo : « git commit -m "..." » avec un message entre guillemets.',
        'Lien distant : « git remote add origin <url> ». Publier : « git push -u origin main ».',
      ],
      solution: `git init
git add .
git commit -m "Initialise le projet"
git remote add origin https://github.com/ton-pseudo/mon-projet.git
git push -u origin main`,
      validate: makeValidator([
        { label: 'Initialise un dépôt (git init)', test: (t) => /git\s+init/.test(t) },
        { label: 'Prépare les fichiers (git add)', test: (t) => /git\s+add\s+/.test(t) },
        { label: 'Commit avec un message entre guillemets', test: (t) => /git\s+commit\s+-m\s+["'].+["']/.test(t) },
        { label: 'Ajoute le dépôt distant origin', test: (t) => /git\s+remote\s+add\s+origin\s+\S+/.test(t) },
        { label: 'Publie sur main (git push -u origin main)', test: (t) => /git\s+push\s+-u\s+origin\s+main/.test(t) },
      ]),
    },
    miniProject: {
      title: 'Publie ton portfolio sur GitHub Pages',
      goal: "Mettre en ligne une vraie page web (ton portfolio) avec une URL publique, via Git et GitHub.",
      steps: [
        'Crée un dossier « portfolio » avec un index.html simple.',
        'Initialise Git, ajoute un .gitignore, fais ton premier commit.',
        'Crée un dépôt public sur GitHub et relie-le avec git remote add origin.',
        'Pousse ton code avec git push -u origin main.',
        'Active GitHub Pages dans les réglages du dépôt (branche main).',
        'Vérifie que ton site est en ligne sur https://ton-pseudo.github.io/portfolio.',
      ],
    },
    checklist: [
      { id: 'gitignore', label: 'Un .gitignore exclut .env + node_modules' },
      { id: 'no-secrets', label: 'Aucun secret n\'est commité' },
      { id: 'commit-msg', label: 'Les messages de commit sont clairs et à l\'impératif' },
      { id: 'branch', label: 'Le travail se fait sur une branche, pas sur main' },
      { id: 'readme', label: 'Un README.md décrit le projet' },
    ],
  },

  // ─────────────────────────────────────────────────────────────────────────
  terminal: {
    lesson: {
      analogy:
        "Le terminal, c'est parler directement à l'ordinateur en texte, comme " +
        "donner des ordres précis à un assistant très rapide. Cliquer avec la " +
        "souris, c'est pratique ; taper une commande, c'est plus puissant et " +
        "automatisable — surtout sur un serveur qui n'a aucune fenêtre.",
      paragraphs: [
        "Tu te déplaces dans des dossiers avec `cd`, tu regardes ce qu'ils contiennent avec `ls`, et tu sais toujours où tu es avec `pwd`.",
        "Un chemin « absolu » part de la racine (`/Users/toi/projet`) ; un chemin « relatif » part de l'endroit où tu es (`./src`, `../`).",
        "Tu crées (`mkdir`, `touch`), copies (`cp`), déplaces/renommes (`mv`) et supprimes (`rm`) des fichiers — toujours avec prudence pour `rm`.",
        "On enchaîne des commandes avec le « pipe » `|` (envoyer la sortie de l'une dans l'autre) et on redirige vers un fichier avec `>`.",
      ],
    },
    why: {
      intro:
        "Tout déploiement sérieux passe par un terminal : les serveurs n'ont pas " +
        "d'interface graphique. Git, npm, Docker, SSH… tout se pilote en ligne de commande.",
      cases: [
        "Déploiement : tu te connectes à un serveur en SSH et tu n'as QUE le terminal.",
        "Vitesse : créer 50 dossiers d'un coup prend une seconde en ligne de commande.",
        "Automatisation : un script shell remplace une tâche manuelle répétée chaque jour.",
        "Outils dev : npm, git, docker… s'utilisent tous au terminal.",
      ],
    },
    codeExample: {
      title: 'Naviguer et manipuler des fichiers',
      language: 'bash',
      code: `pwd                 # affiche le dossier courant (Print Working Directory)
ls -la              # liste TOUT, y compris les fichiers cachés et les détails
cd mon-projet       # entre dans le dossier mon-projet
cd ..               # remonte d'un niveau

mkdir src           # crée un dossier src
touch src/app.js    # crée un fichier vide app.js dans src
cp src/app.js src/app.backup.js   # copie le fichier
mv src/app.js src/index.js        # renomme (ou déplace) le fichier

cat src/index.js    # affiche le contenu du fichier
echo "ok" > log.txt # écrit "ok" dans log.txt (écrase le contenu)
rm log.txt          # supprime log.txt (⚠️ pas de corbeille !)`,
      explanation:
        "Ces commandes couvrent 90 % de l'usage quotidien. Retiens que `rm` supprime " +
        "définitivement (aucune corbeille) : on vérifie toujours `pwd` et `ls` avant de supprimer.",
    },
    commonErrors: [
      {
        mistake: 'Lancer `rm -rf` à l\'aveugle (surtout avec sudo)',
        why: "rm -rf supprime tout récursivement et sans confirmation : une faute de frappe peut effacer des données importantes.",
        fix: 'Vérifie où tu es avec `pwd`, liste avec `ls` avant, et évite `sudo` sauf nécessité absolue.',
      },
      {
        mistake: 'Oublier les guillemets autour des chemins avec espaces',
        why: "« Mon Dossier » est vu comme deux arguments « Mon » et « Dossier ».",
        fix: 'Mets le chemin entre guillemets : `cd "Mon Dossier"` (ou échappe l\'espace avec \\ ).',
      },
      {
        mistake: 'Confondre chemin relatif et absolu',
        why: "`cd src` ne marche que si tu es déjà au bon endroit ; sinon « No such file or directory ».",
        fix: 'En cas de doute, utilise un chemin absolu, ou reviens à la racine du projet d\'abord.',
      },
    ],
    exercise: {
      brief: 'Écris les commandes pour créer un mini-projet et y travailler.',
      instructions: [
        'Crée un dossier nommé « projet ».',
        'Entre dans ce dossier.',
        'Crée un fichier « index.html ».',
        'Liste le contenu du dossier pour vérifier.',
      ],
      language: 'bash',
      starterCode: `# Une commande par ligne.

`,
      hints: [
        'Créer un dossier : « mkdir projet ». Y entrer : « cd projet ».',
        'Créer un fichier vide : « touch index.html ».',
        'Lister : « ls » (ou « ls -la » pour tout voir).',
      ],
      solution: `mkdir projet
cd projet
touch index.html
ls`,
      validate: makeValidator([
        { label: 'Crée le dossier projet (mkdir projet)', test: (t) => /mkdir\s+projet/.test(t) },
        { label: 'Entre dans le dossier (cd projet)', test: (t) => /cd\s+projet/.test(t) },
        { label: 'Crée index.html (touch index.html)', test: (t) => /touch\s+index\.html/.test(t) },
        { label: 'Liste le contenu (ls)', test: (t) => /\bls\b/.test(t) },
      ]),
    },
    miniProject: {
      title: 'Script de sauvegarde automatique',
      goal: "Écrire un petit script shell qui copie un dossier de travail vers un dossier de sauvegarde daté.",
      steps: [
        'Crée un fichier backup.sh.',
        'Au début, ajoute la ligne #!/bin/bash.',
        'Utilise une variable avec la date du jour (date +%Y-%m-%d).',
        'Copie le dossier source vers backup-<date> avec cp -r.',
        'Rends le script exécutable avec chmod +x backup.sh.',
        'Lance-le avec ./backup.sh et vérifie le résultat avec ls.',
      ],
    },
    checklist: [
      { id: 'pwd', label: 'Je vérifie toujours où je suis (pwd) avant une suppression' },
      { id: 'quotes', label: 'Les chemins avec espaces sont entre guillemets' },
      { id: 'no-sudo', label: 'Je n\'utilise pas sudo sans raison' },
      { id: 'shebang', label: 'Mes scripts commencent par #!/bin/bash' },
    ],
  },

  // ─────────────────────────────────────────────────────────────────────────
  html: {
    lesson: {
      analogy:
        "HTML, c'est le squelette d'une page : il définit les pièces (titre, " +
        "menu, contenu, pied de page). Les balises « sémantiques » nomment chaque " +
        "pièce pour de vrai (`<nav>`, `<main>`, `<footer>`), au lieu de tout " +
        "appeler « une boîte » (`<div>`). Un plan de maison clair, pas un open-space vide.",
      paragraphs: [
        "Une page est un arbre de balises. Chaque balise a un rôle : `<h1>` pour le titre principal, `<p>` pour un paragraphe, `<a>` pour un lien, `<img>` pour une image.",
        "Les balises sémantiques (`<header>`, `<nav>`, `<main>`, `<article>`, `<section>`, `<footer>`) décrivent le SENS du contenu, pas son apparence.",
        "L'accessibilité compte : l'attribut `alt` décrit une image pour les lecteurs d'écran, et `<label>` relie un texte à un champ de formulaire.",
        "Une bonne hiérarchie de titres (`<h1>` puis `<h2>`…) aide à la fois les humains, les lecteurs d'écran et Google.",
      ],
    },
    why: {
      intro:
        "Un HTML sémantique et accessible, c'est meilleur pour le référencement (SEO), " +
        "pour les personnes handicapées, et plus facile à maintenir en équipe.",
      cases: [
        "SEO : Google comprend mieux une page bien structurée et la classe mieux.",
        "Accessibilité : un lecteur d'écran annonce « navigation », « contenu principal »… grâce aux balises sémantiques.",
        "Légal : l'accessibilité est une obligation pour beaucoup de sites publics et d'entreprises.",
        "Maintenance : un code structuré se relit et se modifie sans douleur.",
      ],
    },
    codeExample: {
      title: 'Une page structurée et accessible',
      language: 'html',
      code: `<!doctype html>
<html lang="fr">                <!-- la langue aide lecteurs d'écran et SEO -->
  <head>
    <meta charset="UTF-8" />
    <title>Mon portfolio</title>
  </head>
  <body>
    <header>                    <!-- en-tête : logo + navigation -->
      <nav>
        <a href="#projets">Projets</a>
        <a href="#contact">Contact</a>
      </nav>
    </header>

    <main>                      <!-- le contenu principal, unique sur la page -->
      <h1>Salut, moi c'est Jason</h1>
      <article>
        <h2>Mon dernier projet</h2>
        <p>Une app de capteurs connectés.</p>
        <img src="projet.jpg" alt="Capture d'écran de l'app de capteurs" />
      </article>
    </main>

    <footer>                    <!-- pied de page -->
      <p>© 2026 Jason</p>
    </footer>
  </body>
</html>`,
      explanation:
        "Chaque zone a une balise qui dit son rôle. L'attribut `lang`, un seul `<h1>`, " +
        "et l'`alt` sur l'image sont trois réflexes d'accessibilité simples et payants.",
    },
    commonErrors: [
      {
        mistake: 'Tout faire avec des <div> (la « div soup »)',
        why: "Une page de divs ne dit rien de son contenu aux machines ni aux lecteurs d'écran.",
        fix: 'Utilise les balises sémantiques : header, nav, main, article, section, footer.',
      },
      {
        mistake: 'Des images sans attribut alt',
        why: "Les non-voyants n'ont aucune description, et le SEO perd de l'information.",
        fix: 'Ajoute un alt décrivant l\'image (ou alt="" si l\'image est purement décorative).',
      },
      {
        mistake: 'Sauter les niveaux de titres (h1 puis h4)',
        why: "Ça casse la hiérarchie logique du document, gênant pour l'accessibilité.",
        fix: 'Respecte l\'ordre : un seul h1, puis h2, puis h3… sans sauter.',
      },
    ],
    exercise: {
      brief: 'Écris la structure sémantique d\'une page « À propos ».',
      instructions: [
        'Ajoute un <header> contenant un <nav>.',
        'Ajoute un <main> avec un <h1> et un paragraphe.',
        'Inclus une image avec un attribut alt.',
        'Termine par un <footer>.',
      ],
      language: 'html',
      starterCode: `<body>
  <!-- À toi de structurer la page -->

</body>`,
      hints: [
        'Les zones principales : <header>, <main>, <footer>.',
        'Le titre principal est un <h1>, unique sur la page.',
        'Une image : <img src="..." alt="description" />.',
      ],
      solution: `<body>
  <header>
    <nav>
      <a href="#accueil">Accueil</a>
    </nav>
  </header>
  <main>
    <h1>À propos de moi</h1>
    <p>Étudiant passionné par l'IoT.</p>
    <img src="moi.jpg" alt="Photo de profil" />
  </main>
  <footer>
    <p>© 2026</p>
  </footer>
</body>`,
      validate: makeValidator([
        { label: 'Contient un <header>', test: contains('<header') },
        { label: 'Contient un <nav>', test: contains('<nav') },
        { label: 'Contient un <main>', test: contains('<main') },
        { label: 'Contient un <h1>', test: contains('<h1') },
        { label: 'Une image avec attribut alt', test: (t) => /<img[^>]*\salt=/.test(t) },
        { label: 'Contient un <footer>', test: contains('<footer') },
      ]),
    },
    miniProject: {
      title: 'Page de profil accessible',
      goal: "Construire une page « profil » entièrement sémantique et accessible (sans CSS pour l'instant).",
      steps: [
        'Crée index.html avec <!doctype html> et lang="fr".',
        'Structure avec header/nav, main, et footer.',
        'Ajoute une hiérarchie de titres correcte (un h1, des h2).',
        'Ajoute une photo avec un alt pertinent.',
        'Vérifie l\'accessibilité avec l\'outil Lighthouse du navigateur.',
      ],
    },
    checklist: [
      { id: 'semantic', label: 'J\'utilise des balises sémantiques, pas que des div' },
      { id: 'alt', label: 'Toutes les images ont un attribut alt' },
      { id: 'headings', label: 'La hiérarchie des titres est respectée (h1 → h2…)' },
      { id: 'lang', label: 'L\'attribut lang est défini sur <html>' },
    ],
  },

  // ─────────────────────────────────────────────────────────────────────────
  css: {
    lesson: {
      analogy:
        "Si HTML est le squelette, CSS est l'habillage : couleurs, espacements, " +
        "polices, disposition. Flexbox et Grid sont deux systèmes de rangement : " +
        "Flexbox aligne des éléments sur une ligne (ou une colonne), Grid les place " +
        "dans une grille en deux dimensions.",
      paragraphs: [
        "On cible des éléments avec des sélecteurs (`.classe`, `#id`, `nav a`) et on leur applique des propriétés (`color`, `padding`, `display`).",
        "Flexbox (`display: flex`) est idéal pour aligner et répartir des éléments : `justify-content` (axe principal) et `align-items` (axe secondaire).",
        "Les variables CSS (`--couleur-principale`) centralisent les valeurs réutilisées : on change une fois, tout suit.",
        "Le responsive s'obtient avec les media queries (`@media (max-width: 768px)`) qui adaptent la mise en page aux petits écrans.",
      ],
    },
    why: {
      intro:
        "Un site doit être beau ET fonctionner sur mobile. CSS pro = responsive, " +
        "cohérent (variables/thème) et maintenable.",
      cases: [
        "Mobile-first : plus de la moitié du trafic web vient du téléphone.",
        "Image de marque : couleurs et typographie cohérentes inspirent confiance.",
        "Vitesse de dev : Flexbox/Grid évitent des bidouilles fragiles.",
        "Thèmes : les variables CSS permettent un mode sombre en quelques lignes.",
      ],
    },
    codeExample: {
      title: 'Centrer une carte avec Flexbox et des variables',
      language: 'css',
      code: `:root {
  /* Variables : on définit une fois, on réutilise partout */
  --couleur-principale: #4f46e5;
  --rayon: 12px;
}

.conteneur {
  display: flex;            /* active Flexbox */
  justify-content: center;  /* centre horizontalement */
  align-items: center;      /* centre verticalement */
  min-height: 100vh;
}

.carte {
  background: var(--couleur-principale);
  border-radius: var(--rayon);
  padding: 24px;
  color: white;
}

/* Responsive : sur petit écran, on réduit le padding */
@media (max-width: 768px) {
  .carte { padding: 16px; }
}`,
      explanation:
        "Flexbox centre la carte sans calcul compliqué. Les variables (`--couleur-principale`) " +
        "rendent le thème cohérent, et la media query adapte l'affichage au mobile.",
    },
    commonErrors: [
      {
        mistake: 'Abuser de !important pour « forcer » un style',
        why: "Ça casse la cascade naturelle de CSS et rend le code impossible à maintenir.",
        fix: 'Rends ton sélecteur plus précis plutôt que d\'ajouter !important.',
      },
      {
        mistake: 'Tout dimensionner en pixels fixes',
        why: "Le site ne s'adapte pas aux écrans ni aux préférences de l'utilisateur.",
        fix: 'Utilise des unités relatives (rem, %, vh) et des media queries.',
      },
      {
        mistake: 'Mettre du style en ligne (attribut style="...")',
        why: "Impossible à réutiliser et à maintenir ; ça mélange structure et présentation.",
        fix: 'Mets le style dans une feuille .css, ciblée par des classes.',
      },
    ],
    exercise: {
      brief: 'Écris le CSS pour centrer un élément et le rendre responsive.',
      instructions: [
        'Utilise Flexbox (display: flex) sur le conteneur.',
        'Centre le contenu horizontalement ET verticalement.',
        'Définis au moins une variable CSS (--quelque-chose).',
        'Ajoute une media query pour les petits écrans.',
      ],
      language: 'css',
      starterCode: `.conteneur {
  /* À toi de jouer */
}
`,
      hints: [
        'Centrer avec Flexbox : display: flex; justify-content: center; align-items: center;',
        'Une variable se déclare dans :root { --nom: valeur; } et s\'utilise avec var(--nom).',
        'Responsive : @media (max-width: 768px) { ... }',
      ],
      solution: `:root {
  --espacement: 24px;
}

.conteneur {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
  padding: var(--espacement);
}

@media (max-width: 768px) {
  .conteneur { padding: 12px; }
}`,
      validate: makeValidator([
        { label: 'Active Flexbox (display: flex)', test: (t) => /display\s*:\s*flex/.test(t) },
        { label: 'Centre sur l\'axe principal (justify-content)', test: contains('justify-content') },
        { label: 'Centre sur l\'axe secondaire (align-items)', test: contains('align-items') },
        { label: 'Définit une variable CSS (--…)', test: (t) => /--[\w-]+\s*:/.test(t) },
        { label: 'Contient une media query', test: contains('@media') },
      ]),
    },
    miniProject: {
      title: 'Carte de profil responsive',
      goal: "Styliser une carte de profil (photo, nom, bio, bouton) qui s'affiche bien sur mobile et ordinateur.",
      steps: [
        'Pars d\'un HTML sémantique simple (carte avec image, titre, texte, lien).',
        'Définis un thème avec des variables CSS (:root).',
        'Utilise Flexbox pour disposer les éléments de la carte.',
        'Ajoute une media query pour réorganiser sur petit écran.',
        'Vérifie le rendu en redimensionnant la fenêtre.',
      ],
    },
    checklist: [
      { id: 'responsive', label: 'Le rendu s\'adapte au mobile (media queries)' },
      { id: 'variables', label: 'Les couleurs/espacements passent par des variables CSS' },
      { id: 'no-important', label: 'Pas de !important inutile' },
      { id: 'external', label: 'Le CSS est dans un fichier séparé, ciblé par classes' },
    ],
  },

  // ─────────────────────────────────────────────────────────────────────────
  'js-fondamental': {
    lesson: {
      analogy:
        "JavaScript donne vie à la page. Les variables sont des boîtes étiquetées " +
        "où l'on range des valeurs ; les fonctions sont des recettes : on leur " +
        "donne des ingrédients (paramètres) et elles renvoient un plat (return).",
      paragraphs: [
        "On déclare des variables avec `const` (valeur fixe) ou `let` (valeur qui change). On évite `var`, dépassé.",
        "Les types de base : nombres, chaînes (texte), booléens (vrai/faux), `null` et `undefined`.",
        "On regroupe des valeurs dans des tableaux (`[1, 2, 3]`) et des objets (`{ nom: 'Jason' }`).",
        "On contrôle le flux avec les conditions (`if/else`) et les boucles (`for`, `for...of`), et on factorise avec des fonctions.",
      ],
    },
    why: {
      intro:
        "JavaScript est LE langage du web, et la logique (variables, fonctions, " +
        "conditions) est la base de tout programme, frontend comme backend.",
      cases: [
        "Frontend : réagir au clic, valider un formulaire, mettre à jour la page.",
        "Backend : Node.js fait tourner du JavaScript côté serveur.",
        "Partout : la logique de base est identique dans tous les langages.",
        "Employabilité : c'est le langage le plus demandé sur le marché.",
      ],
    },
    codeExample: {
      title: 'Variables, fonction et tableau',
      language: 'javascript',
      code: `// const : la valeur ne sera pas réassignée ; let : elle peut changer
const tva = 0.21;
let total = 0;

// Une fonction : reçoit un prix, renvoie le prix TTC
function prixTTC(prixHT) {
  return prixHT * (1 + tva);
}

// Un tableau de prix, et une boucle pour les additionner
const prix = [10, 25, 5];
for (const p of prix) {
  total += prixTTC(p);
}

// Condition + interpolation de chaîne (template literal)
if (total > 40) {
  console.log(\`Total TTC : \${total.toFixed(2)} € (livraison offerte)\`);
} else {
  console.log(\`Total TTC : \${total.toFixed(2)} €\`);
}`,
      explanation:
        "On déclare en `const`/`let`, on factorise le calcul dans une fonction qui " +
        "`return`, on parcourt le tableau avec `for...of`, et on compare avec `if`. " +
        "Les `\\\`backticks\\\`` permettent d'insérer des valeurs dans le texte.",
    },
    commonErrors: [
      {
        mistake: 'Utiliser var au lieu de const/let',
        why: "var a des règles de portée surprenantes qui causent des bugs.",
        fix: 'Utilise const par défaut, let seulement si la valeur doit changer.',
      },
      {
        mistake: 'Comparer avec == au lieu de ===',
        why: "== convertit les types en douce (0 == \"\" est vrai !), source de bugs.",
        fix: 'Utilise toujours === (égalité stricte, sans conversion).',
      },
      {
        mistake: 'Oublier le return dans une fonction',
        why: "Sans return, la fonction renvoie undefined et le calcul est perdu.",
        fix: 'Vérifie que chaque fonction de calcul renvoie bien une valeur.',
      },
    ],
    exercise: {
      brief: 'Écris une fonction qui dit si un nombre est pair.',
      instructions: [
        'Déclare une fonction estPair qui prend un paramètre n.',
        'Utilise const ou let pour toute variable (jamais var).',
        'Renvoie true si n est pair, false sinon (avec return).',
        'Sers-toi du modulo (%) et compare avec ===.',
      ],
      language: 'javascript',
      starterCode: `function estPair(n) {
  // À toi de jouer
}
`,
      hints: [
        'Un nombre est pair si le reste de sa division par 2 vaut 0 : n % 2.',
        'Compare avec === : n % 2 === 0.',
        'N\'oublie pas return.',
      ],
      solution: `function estPair(n) {
  return n % 2 === 0;
}`,
      validate: makeValidator([
        { label: 'Déclare la fonction estPair', test: (t) => /function\s+estpair|estpair\s*=/.test(t) },
        { label: 'Utilise le modulo (%)', test: contains('%') },
        { label: 'Compare avec === (égalité stricte)', test: contains('===') },
        { label: 'Renvoie une valeur (return)', test: contains('return') },
        { label: 'N\'utilise pas var', test: (t) => !/\bvar\b/.test(t) },
      ]),
    },
    miniProject: {
      title: 'Calculateur de panier (console)',
      goal: "Écrire un petit script qui calcule le total TTC d'un panier et applique la livraison gratuite au-delà d'un seuil.",
      steps: [
        'Crée un tableau d\'articles (objets { nom, prixHT }).',
        'Écris une fonction prixTTC typée par convention (commentaire).',
        'Additionne les prix avec une boucle for...of.',
        'Applique une condition pour la livraison gratuite.',
        'Affiche un récapitulatif lisible avec des template literals.',
      ],
    },
    checklist: [
      { id: 'const-let', label: 'J\'utilise const/let, jamais var' },
      { id: 'strict', label: 'Je compare avec === (jamais ==)' },
      { id: 'return', label: 'Mes fonctions de calcul renvoient une valeur' },
      { id: 'names', label: 'Mes variables ont des noms clairs' },
    ],
  },

  // ─────────────────────────────────────────────────────────────────────────
  'js-avance': {
    lesson: {
      analogy:
        "Le DOM est l'arbre de la page que JavaScript peut lire et modifier. Les " +
        "événements sont des sonnettes (clic, saisie) auxquelles on réagit. " +
        "Et l'asynchrone (`async/await`), c'est commander à emporter : on lance la " +
        "requête et on continue à vivre en attendant qu'elle arrive.",
      paragraphs: [
        "On sélectionne des éléments avec `document.querySelector` et on réagit avec `element.addEventListener('click', ...)`.",
        "Le réseau est asynchrone : `fetch()` renvoie une « promesse ». Avec `async/await`, on écrit du code asynchrone qui se lit comme du code normal.",
        "On entoure les appels réseau d'un `try/catch` pour gérer les erreurs (serveur indisponible, réponse invalide).",
        "Les modules ES6 (`import`/`export`) découpent le code en fichiers réutilisables, chacun avec une responsabilité.",
      ],
    },
    why: {
      intro:
        "Toute app moderne va chercher des données sur une API et met à jour la page " +
        "sans la recharger. Maîtriser le DOM, les événements et async/await est indispensable.",
      cases: [
        "Données live : afficher la météo, des messages, des capteurs en temps réel.",
        "UX : réagir au clic sans recharger la page (single-page app).",
        "Robustesse : gérer proprement une API qui tombe en panne.",
        "Organisation : les modules ES6 structurent un vrai projet.",
      ],
    },
    codeExample: {
      title: 'Récupérer des données d\'une API proprement',
      language: 'javascript',
      code: `// async : la fonction peut "attendre" (await) sans bloquer la page
async function chargerUtilisateur(id) {
  try {
    const reponse = await fetch(\`https://api.exemple.com/users/\${id}\`);

    // fetch ne lève PAS d'erreur sur un 404 : on vérifie nous-mêmes
    if (!reponse.ok) {
      throw new Error(\`Erreur HTTP \${reponse.status}\`);
    }

    const utilisateur = await reponse.json();  // parse le JSON
    return utilisateur;
  } catch (erreur) {
    // On gère l'erreur au lieu de laisser planter l'app
    console.error('Échec du chargement :', erreur.message);
    return null;
  }
}`,
      explanation:
        "`async/await` rend le code asynchrone lisible. Le `try/catch` gère les pannes, " +
        "et on vérifie `reponse.ok` car `fetch` ne considère pas un 404 comme une erreur.",
    },
    commonErrors: [
      {
        mistake: 'Oublier await (ou le try/catch) sur un fetch',
        why: "Sans await on manipule une promesse au lieu des données ; sans try/catch, une panne réseau casse tout.",
        fix: 'Mets await devant fetch ET .json(), et entoure le tout d\'un try/catch.',
      },
      {
        mistake: 'Croire que fetch lève une erreur sur un 404',
        why: "fetch ne rejette que sur une erreur réseau, pas sur un statut HTTP d'erreur.",
        fix: 'Vérifie toujours `if (!reponse.ok) throw ...` après le fetch.',
      },
      {
        mistake: 'Manipuler le DOM avant qu\'il soit chargé',
        why: "querySelector renvoie null si l'élément n'existe pas encore.",
        fix: 'Place ton script en fin de body, ou attends l\'événement DOMContentLoaded.',
      },
    ],
    exercise: {
      brief: 'Écris une fonction asynchrone qui récupère des données d\'une API.',
      instructions: [
        'Déclare une fonction async nommée chargerDonnees.',
        'Utilise await fetch(url) pour appeler l\'API.',
        'Entoure l\'appel d\'un try/catch.',
        'Vérifie reponse.ok et convertis en JSON avec await reponse.json().',
      ],
      language: 'javascript',
      starterCode: `async function chargerDonnees(url) {
  // À toi de jouer
}
`,
      hints: [
        'Une fonction asynchrone se déclare avec le mot-clé async.',
        'await met en pause jusqu\'à la réponse : const r = await fetch(url).',
        'Gère les erreurs avec try { ... } catch (e) { ... }.',
      ],
      solution: `async function chargerDonnees(url) {
  try {
    const reponse = await fetch(url);
    if (!reponse.ok) {
      throw new Error(\`Erreur HTTP \${reponse.status}\`);
    }
    return await reponse.json();
  } catch (erreur) {
    console.error('Échec :', erreur.message);
    return null;
  }
}`,
      validate: makeValidator([
        { label: 'Fonction asynchrone (async)', test: contains('async') },
        { label: 'Utilise await', test: contains('await') },
        { label: 'Appelle fetch', test: contains('fetch') },
        { label: 'Gère les erreurs (try / catch)', test: (t) => t.includes('try') && t.includes('catch') },
        { label: 'Convertit la réponse en JSON (.json())', test: contains('.json()') },
      ]),
    },
    miniProject: {
      title: 'Mini app météo',
      goal: "Afficher la météo d'une ville en appelant une API publique, avec gestion des erreurs.",
      steps: [
        'Crée une page avec un champ « ville » et un bouton.',
        'Au clic, appelle une API météo gratuite avec fetch + async/await.',
        'Gère les erreurs (ville inconnue, réseau) avec try/catch.',
        'Affiche la température dans le DOM (querySelector + textContent).',
        'Découpe le code en modules (fetch dans un fichier, affichage dans un autre).',
      ],
    },
    checklist: [
      { id: 'await', label: 'Les appels réseau utilisent async/await' },
      { id: 'try', label: 'Les appels réseau sont entourés d\'un try/catch' },
      { id: 'ok', label: 'Je vérifie reponse.ok après chaque fetch' },
      { id: 'modules', label: 'Le code est découpé en modules (import/export)' },
    ],
  },
}
