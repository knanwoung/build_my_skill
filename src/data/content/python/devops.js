// Contenu Python — niveau 🟤 DevOps (Packaging, Docker, CI/CD, Déploiement).
// Exercices `type: 'python'` exécutés via Pyodide (logique pure, stdlib).

export const pythonDevops = {
  // ─────────────────────────────────────────────────────────────────────────
  'py-packaging': {
    lesson: {
      analogy:
        "Packager, c'est emballer ton code en produit réutilisable : un paquet qu'on " +
        "installe avec pip. pyproject.toml est l'étiquette du colis (nom, version, " +
        "dépendances), et PyPI est le grand magasin où tu peux le publier.",
      paragraphs: [
        "Un projet Python se décrit dans pyproject.toml (le standard moderne, qui remplace setup.py).",
        "La version suit le « versionnage sémantique » : MAJEUR.MINEUR.CORRECTIF (ex: 1.2.3).",
        "On incrémente le correctif pour un bugfix, le mineur pour une fonctionnalité, le majeur pour un changement cassant.",
        "On peut publier le paquet sur PyPI pour que tout le monde l'installe avec pip install.",
      ],
    },
    why: {
      intro:
        "Packager rend ton code installable et partageable proprement. Le versionnage " +
        "sémantique communique clairement la nature de chaque mise à jour.",
      cases: [
        "Réutilisation : installer ta librairie dans plusieurs projets.",
        "Partage : publier un outil utile à la communauté.",
        "Clarté : la version dit si une mise à jour casse la compatibilité.",
        "Dépendances : pyproject.toml liste tout le nécessaire.",
      ],
    },
    codeExample: {
      title: 'Incrémenter une version sémantique',
      language: 'python',
      code: `def incrementer(version: str, niveau: str) -> str:
    """Incrémente une version sémantique MAJEUR.MINEUR.CORRECTIF."""
    majeur, mineur, correctif = (int(x) for x in version.split("."))
    if niveau == "majeur":
        return f"{majeur + 1}.0.0"
    if niveau == "mineur":
        return f"{majeur}.{mineur + 1}.0"
    return f"{majeur}.{mineur}.{correctif + 1}"   # correctif par défaut


print(incrementer("1.2.3", "mineur"))   # "1.3.0"`,
      explanation:
        "On découpe la version en trois entiers. Selon le niveau, on incrémente le bon " +
        "nombre et on remet les suivants à zéro (un nouveau mineur repart de .0 en correctif).",
    },
    commonErrors: [
      {
        mistake: 'Ne pas remettre à zéro les niveaux inférieurs',
        why: "1.2.3 → mineur devrait donner 1.3.0, pas 1.3.3.",
        fix: 'Remets à zéro les niveaux en dessous de celui qu\'on incrémente.',
      },
      {
        mistake: 'Confondre les niveaux de version',
        why: "Incrémenter le majeur pour un simple bugfix effraie les utilisateurs.",
        fix: 'Correctif = bugfix, mineur = ajout compatible, majeur = changement cassant.',
      },
      {
        mistake: 'Oublier de lister une dépendance dans pyproject.toml',
        why: "L'installation échoue chez les autres (« module introuvable »).",
        fix: 'Déclare toutes les dépendances dans pyproject.toml.',
      },
    ],
    exercise: {
      type: 'python',
      brief: 'Incrémente une version sémantique selon le niveau demandé.',
      instructions: [
        'La fonction reçoit une version "X.Y.Z" et un niveau ("majeur", "mineur", "correctif").',
        'Incrémente le bon nombre et remets à zéro les niveaux inférieurs.',
        'Renvoie la nouvelle version (str).',
      ],
      language: 'python',
      starterCode: `def incrementer(version, niveau):
    """Complète cette fonction."""
    pass
`,
      hints: [
        'Découpe : majeur, mineur, correctif = version.split(".").',
        'Pense à convertir en int et à remettre à zéro les niveaux du dessous.',
        'majeur -> "X+1.0.0", mineur -> "X.Y+1.0", correctif -> "X.Y.Z+1".',
      ],
      solution: `def incrementer(version: str, niveau: str) -> str:
    """Incrémente une version sémantique MAJEUR.MINEUR.CORRECTIF.

    Args:
        version: la version actuelle (ex: "1.2.3").
        niveau: "majeur", "mineur" ou "correctif".

    Returns:
        La nouvelle version.
    """
    majeur, mineur, correctif = (int(x) for x in version.split("."))
    if niveau == "majeur":
        return f"{majeur + 1}.0.0"
    if niveau == "mineur":
        return f"{majeur}.{mineur + 1}.0"
    return f"{majeur}.{mineur}.{correctif + 1}"
`,
      tests: `def test_majeur():
    assert incrementer("1.2.3", "majeur") == "2.0.0"


def test_mineur():
    assert incrementer("1.2.3", "mineur") == "1.3.0"


def test_correctif():
    assert incrementer("1.2.3", "correctif") == "1.2.4"
`,
    },
    miniProject: {
      title: 'Publier une librairie sur PyPI',
      goal: "Transformer un module en paquet installable et le publier (TestPyPI).",
      steps: [
        'Crée un pyproject.toml (nom, version, dépendances).',
        'Structure le code en package importable.',
        'Construis le paquet (build).',
        'Publie sur TestPyPI puis teste pip install.',
        'Adopte le versionnage sémantique pour les mises à jour.',
      ],
    },
    checklist: [
      { id: 'reset', label: 'Les niveaux inférieurs sont remis à zéro' },
      { id: 'semver', label: 'Le niveau de version reflète le type de changement' },
      { id: 'deps', label: 'Toutes les dépendances sont déclarées' },
      { id: 'tests', label: 'La logique de version est testée' },
    ],
  },

  // ─────────────────────────────────────────────────────────────────────────
  'py-docker': {
    lesson: {
      analogy:
        "Docker emballe ton app Python avec sa version de Python et ses dépendances dans " +
        "un conteneur : le même partout. Le Dockerfile est la recette de l'emballage, et " +
        "on vise une image légère (base slim, on copie d'abord requirements.txt).",
      paragraphs: [
        "Un Dockerfile décrit l'image : base Python, dossier de travail, installation des dépendances, commande de lancement.",
        "On copie requirements.txt et on l'installe AVANT le reste du code, pour profiter du cache de couches.",
        "Une base « slim » (python:3.12-slim) garde l'image légère.",
        "docker-compose orchestre l'app avec ses services (base de données, broker MQTT…).",
      ],
    },
    why: {
      intro:
        "Docker garantit que ton app Python tourne pareil partout, du PC au serveur (ou " +
        "au Raspberry Pi). C'est un standard du déploiement.",
      cases: [
        "Reproductibilité : même environnement Python partout.",
        "Déploiement : la plupart des hébergeurs déploient des conteneurs.",
        "IoT : déployer la même image sur plusieurs passerelles.",
        "Isolation : pas de conflit entre projets.",
      ],
    },
    codeExample: {
      title: 'Générer un Dockerfile Python',
      language: 'python',
      code: `def dockerfile_python(version: str, fichier: str) -> str:
    """Génère le contenu d'un Dockerfile pour une app Python."""
    lignes = [
        f"FROM python:{version}-slim",
        "WORKDIR /app",
        "COPY requirements.txt .",          # dépendances d'abord (cache)
        "RUN pip install -r requirements.txt",
        "COPY . .",                          # puis le code
        f'CMD ["python", "{fichier}"]',
    ]
    return "\\n".join(lignes)


print(dockerfile_python("3.12", "app.py"))`,
      explanation:
        "On assemble les instructions ligne par ligne. On copie requirements.txt et on " +
        "l'installe AVANT le code (cache de couches), et on part d'une base slim pour une " +
        "image légère.",
    },
    commonErrors: [
      {
        mistake: 'Copier tout le code avant d\'installer les dépendances',
        why: "Le cache est cassé : pip install se relance à chaque changement de code.",
        fix: 'Copie requirements.txt, installe, PUIS copie le reste.',
      },
      {
        mistake: 'Utiliser une image de base lourde',
        why: "Image énorme, lente à construire et à déployer.",
        fix: 'Pars d\'une base slim (ou alpine) et n\'installe que le nécessaire.',
      },
      {
        mistake: 'Inclure .venv et les caches dans l\'image',
        why: "Image gonflée et dépendances incompatibles avec l'OS du conteneur.",
        fix: 'Ajoute un .dockerignore (.venv, __pycache__, .env).',
      },
    ],
    exercise: {
      type: 'python',
      brief: 'Génère le contenu d\'un Dockerfile pour une app Python.',
      instructions: [
        'La fonction reçoit une version Python et un nom de fichier.',
        'Renvoie un Dockerfile : base slim, WORKDIR, install des deps, COPY, CMD.',
        'Installe requirements.txt AVANT de copier le code.',
      ],
      language: 'python',
      starterCode: `def dockerfile_python(version, fichier):
    """Complète cette fonction."""
    pass
`,
      hints: [
        'Construis une liste de lignes puis joins-les avec "\\n".',
        'Ordre : FROM, WORKDIR, COPY requirements.txt, RUN pip install, COPY ., CMD.',
        'La commande : f\'CMD ["python", "{fichier}"]\'.',
      ],
      solution: `def dockerfile_python(version: str, fichier: str) -> str:
    """Génère le contenu d'un Dockerfile pour une app Python.

    Args:
        version: la version de Python (ex: "3.12").
        fichier: le fichier à lancer (ex: "app.py").

    Returns:
        Le contenu du Dockerfile.
    """
    lignes = [
        f"FROM python:{version}-slim",
        "WORKDIR /app",
        "COPY requirements.txt .",
        "RUN pip install -r requirements.txt",
        "COPY . .",
        f'CMD ["python", "{fichier}"]',
    ]
    return "\\n".join(lignes)
`,
      tests: `def test_contient_la_base():
    df = dockerfile_python("3.12", "app.py")
    assert "FROM python:3.12-slim" in df


def test_install_avant_copie():
    df = dockerfile_python("3.12", "app.py")
    assert df.index("requirements.txt") < df.index("COPY . .")


def test_commande():
    assert 'CMD ["python", "app.py"]' in dockerfile_python("3.12", "app.py")
`,
    },
    miniProject: {
      title: 'Conteneuriser une app Python + MQTT',
      goal: "Faire tourner une app Python et un broker Mosquitto ensemble avec docker-compose.",
      steps: [
        'Écris un Dockerfile optimisé (cache des dépendances).',
        'Ajoute un .dockerignore.',
        'Crée un docker-compose.yml (app + broker MQTT).',
        'Passe les secrets via variables d\'environnement.',
        'Lance le tout avec docker-compose up.',
      ],
    },
    checklist: [
      { id: 'cache', label: 'requirements.txt est installé avant le code' },
      { id: 'slim', label: 'L\'image de base est légère (slim)' },
      { id: 'dockerignore', label: 'Un .dockerignore exclut .venv/.env' },
      { id: 'tests', label: 'La génération est testée' },
    ],
  },

  // ─────────────────────────────────────────────────────────────────────────
  'py-cicd': {
    lesson: {
      analogy:
        "Le CI/CD, c'est une chaîne de contrôle automatique : à chaque push, un robot " +
        "vérifie le style (black, flake8), lance les tests (pytest) et — si tout est vert " +
        "— déploie. L'ordre des étapes compte : on TESTE avant de DÉPLOYER.",
      paragraphs: [
        "GitHub Actions décrit un pipeline en YAML : des étapes lancées automatiquement à chaque push.",
        "Pour Python : installer les dépendances, vérifier le formatage (black), linter (flake8), lancer pytest.",
        "L'ordre est crucial : on ne déploie que si les tests passent.",
        "black formate automatiquement, flake8 repère les problèmes de style et erreurs potentielles.",
      ],
    },
    why: {
      intro:
        "Automatiser tests et qualité évite les régressions et les erreurs humaines. " +
        "C'est la marque d'un projet professionnel.",
      cases: [
        "Qualité : impossible de merger du code qui casse les tests.",
        "Cohérence : black uniformise le style de toute l'équipe.",
        "Vitesse : déploiement automatique après validation.",
        "Confiance : chaque changement est vérifié.",
      ],
    },
    codeExample: {
      title: 'Valider l\'ordre des étapes d\'un pipeline',
      language: 'python',
      code: `def pipeline_valide(etapes: list[str]) -> bool:
    """Un pipeline est valide si on teste AVANT de déployer."""
    if "test" not in etapes or "deploy" not in etapes:
        return False
    return etapes.index("test") < etapes.index("deploy")


print(pipeline_valide(["lint", "test", "deploy"]))   # True
print(pipeline_valide(["deploy", "test"]))            # False`,
      explanation:
        "On vérifie que les étapes « test » et « deploy » existent, et que « test » vient " +
        "AVANT « deploy ». C'est la règle d'or du CI/CD : ne jamais déployer du code non testé.",
    },
    commonErrors: [
      {
        mistake: 'Déployer avant (ou sans) lancer les tests',
        why: "Du code cassé part en production.",
        fix: 'Mets le déploiement APRÈS un job de tests réussi.',
      },
      {
        mistake: 'Mettre des secrets en clair dans le YAML',
        why: "Le fichier est dans le dépôt : secrets exposés.",
        fix: 'Utilise les GitHub Secrets.',
      },
      {
        mistake: 'Ne pas figer les versions (Python, actions)',
        why: "Une mise à jour surprise casse le pipeline.",
        fix: 'Épingle les versions (python-version: "3.12", action@v4).',
      },
    ],
    exercise: {
      type: 'python',
      brief: 'Vérifie qu\'un pipeline teste avant de déployer.',
      instructions: [
        'La fonction reçoit une liste d\'étapes (str).',
        'Renvoie False si "test" ou "deploy" manque.',
        'Sinon, renvoie True seulement si "test" est avant "deploy".',
      ],
      language: 'python',
      starterCode: `def pipeline_valide(etapes):
    """Complète cette fonction."""
    pass
`,
      hints: [
        'Vérifie la présence des deux étapes avec in.',
        'Compare leurs positions avec .index().',
        'test doit avoir un index inférieur à deploy.',
      ],
      solution: `def pipeline_valide(etapes: list[str]) -> bool:
    """Indique si le pipeline teste avant de déployer.

    Args:
        etapes: la liste ordonnée des étapes du pipeline.

    Returns:
        True si "test" précède "deploy", sinon False.
    """
    if "test" not in etapes or "deploy" not in etapes:
        return False
    return etapes.index("test") < etapes.index("deploy")
`,
      tests: `def test_ordre_correct():
    assert pipeline_valide(["lint", "test", "deploy"]) is True


def test_ordre_inverse():
    assert pipeline_valide(["deploy", "test"]) is False


def test_etape_manquante():
    assert pipeline_valide(["lint", "test"]) is False
`,
    },
    miniProject: {
      title: 'Pipeline CI Python complet',
      goal: "Un workflow GitHub Actions : black, flake8, pytest, puis déploiement conditionnel.",
      steps: [
        'Crée .github/workflows/ci.yml.',
        'Installe les dépendances et vérifie le formatage (black --check).',
        'Lance flake8 puis pytest.',
        'Ajoute un job de déploiement conditionné au succès des tests.',
        'Stocke les secrets dans GitHub Secrets.',
      ],
    },
    checklist: [
      { id: 'order', label: 'Le déploiement vient après les tests' },
      { id: 'secrets', label: 'Les secrets passent par GitHub Secrets' },
      { id: 'pin', label: 'Les versions sont épinglées' },
      { id: 'quality', label: 'black et flake8 sont dans le pipeline' },
    ],
  },

  // ─────────────────────────────────────────────────────────────────────────
  'py-deploiement': {
    lesson: {
      analogy:
        "Déployer une app Python, c'est l'installer sur un vrai serveur accessible au " +
        "monde. Gunicorn fait tourner plusieurs « ouvriers » (workers) pour servir " +
        "plusieurs requêtes à la fois, et Nginx est le portier qui répartit le trafic.",
      paragraphs: [
        "Le serveur de développement (Flask/FastAPI) ne convient pas en production ; on utilise Gunicorn (ou Uvicorn) pour tenir la charge.",
        "Gunicorn lance plusieurs workers ; une règle courante est 2 × nombre de cœurs + 1.",
        "Nginx se place devant : il gère HTTPS, les fichiers statiques et répartit vers Gunicorn.",
        "Des plateformes (Railway, Render, Heroku) simplifient tout ça ; le port vient de l'environnement.",
      ],
    },
    why: {
      intro:
        "Mettre en production correctement, c'est tenir la charge, rester disponible et " +
        "sécurisé. Une app non déployée n'existe pas pour les utilisateurs.",
      cases: [
        "Charge : plusieurs workers servent plusieurs utilisateurs en parallèle.",
        "Disponibilité : redémarrage automatique en cas de crash.",
        "Sécurité : Nginx gère HTTPS.",
        "Simplicité : Railway/Render déploient depuis GitHub.",
      ],
    },
    codeExample: {
      title: 'Calculer le nombre de workers Gunicorn',
      language: 'python',
      code: `def nombre_workers(cpus: int) -> int:
    """Nombre de workers recommandé pour Gunicorn : 2 × cœurs + 1."""
    return 2 * cpus + 1


# Sur un serveur 2 cœurs : 5 workers
print(nombre_workers(2))   # 5
# gunicorn -w 5 app:app`,
      explanation:
        "La règle classique 2 × cœurs + 1 dimensionne les workers pour bien utiliser le " +
        "CPU sans le saturer. On passe ensuite ce nombre à Gunicorn avec l'option -w.",
    },
    commonErrors: [
      {
        mistake: 'Utiliser le serveur de développement en production',
        why: "Lent, mono-thread, non sécurisé : il ne tient pas la charge.",
        fix: 'Utilise Gunicorn (WSGI) ou Uvicorn (ASGI) en production.',
      },
      {
        mistake: 'Coder le port en dur',
        why: "L'hébergeur impose son port via l'environnement.",
        fix: 'Lis le port depuis une variable d\'environnement.',
      },
      {
        mistake: 'Mettre trop (ou trop peu) de workers',
        why: "Trop : mémoire saturée ; trop peu : requêtes en attente.",
        fix: 'Dimensionne selon les cœurs (≈ 2 × cœurs + 1) puis ajuste.',
      },
    ],
    exercise: {
      type: 'python',
      brief: 'Calcule le nombre de workers Gunicorn recommandé selon les cœurs CPU.',
      instructions: [
        'La fonction reçoit le nombre de cœurs (int).',
        'Renvoie 2 × cœurs + 1.',
        'Ajoute type hints et docstring.',
      ],
      language: 'python',
      starterCode: `def nombre_workers(cpus):
    """Complète cette fonction."""
    pass
`,
      hints: [
        'La règle : 2 × cœurs + 1.',
        'En Python : 2 * cpus + 1.',
        'Type hints : (cpus: int) -> int.',
      ],
      solution: `def nombre_workers(cpus: int) -> int:
    """Nombre de workers Gunicorn recommandé (2 × cœurs + 1).

    Args:
        cpus: le nombre de cœurs CPU disponibles.

    Returns:
        Le nombre de workers conseillé.
    """
    return 2 * cpus + 1
`,
      tests: `def test_deux_coeurs():
    assert nombre_workers(2) == 5


def test_un_coeur():
    assert nombre_workers(1) == 3


def test_quatre_coeurs():
    assert nombre_workers(4) == 9
`,
    },
    miniProject: {
      title: 'Déployer une API Python en production',
      goal: "Mettre en ligne une API FastAPI/Flask avec Gunicorn, sur Railway ou Render.",
      steps: [
        'Configure Gunicorn/Uvicorn avec le bon nombre de workers.',
        'Lis le port depuis l\'environnement.',
        'Définis un Procfile (ou commande de démarrage).',
        'Configure les variables d\'environnement sur la plateforme.',
        'Vérifie le HTTPS et la disponibilité.',
      ],
    },
    checklist: [
      { id: 'prod-server', label: 'Un serveur de production (Gunicorn/Uvicorn) est utilisé' },
      { id: 'port-env', label: 'Le port vient de l\'environnement' },
      { id: 'workers', label: 'Le nombre de workers est dimensionné aux cœurs' },
      { id: 'https', label: 'L\'app est servie en HTTPS' },
    ],
  },
}
