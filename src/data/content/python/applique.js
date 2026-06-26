// Contenu Python — niveau 🔴 Appliqué (domaines réels).
// Exercices `type: 'python'` exécutés via Pyodide (stdlib uniquement : re, json, hashlib…).

export const pythonApplique = {
  // ─────────────────────────────────────────────────────────────────────────
  'py-scripting': {
    lesson: {
      analogy:
        "Le scripting, c'est se fabriquer un robot pour les corvées : renommer 500 " +
        "fichiers, trier des photos, nettoyer un dossier. Une tâche pénible faite une " +
        "fois à la main devient un script lancé en une seconde, chaque jour si besoin (cron).",
      paragraphs: [
        "Un script Python automatise une tâche système : manipuler des fichiers, traiter des données, générer des rapports.",
        "pathlib gère les chemins, os et shutil les opérations sur fichiers, sys.argv lit les arguments.",
        "Un cron job (Linux) lance un script à intervalle régulier (chaque nuit, chaque heure).",
        "Un bon script gère les erreurs (fichier absent) et journalise ce qu'il fait.",
      ],
    },
    why: {
      intro:
        "L'automatisation fait gagner un temps fou et supprime les erreurs humaines des " +
        "tâches répétitives. C'est un super-pouvoir au quotidien.",
      cases: [
        "IoT : un script nocturne qui archive les relevés du jour.",
        "Fichiers : trier/renommer en masse selon des règles.",
        "Rapports : générer un résumé automatique chaque matin.",
        "Maintenance : nettoyer des fichiers temporaires périodiquement.",
      ],
    },
    codeExample: {
      title: 'Filtrer des fichiers par extension',
      language: 'python',
      code: `def fichiers_par_extension(fichiers: list[str], extension: str) -> list[str]:
    """Garde les fichiers se terminant par l'extension donnée."""
    return [f for f in fichiers if f.endswith(extension)]


tous = ["releve.csv", "photo.jpg", "log.csv", "note.txt"]
print(fichiers_par_extension(tous, ".csv"))   # ['releve.csv', 'log.csv']`,
      explanation:
        "Une compréhension de liste filtre les noms de fichiers. .endswith teste " +
        "l'extension. Sur de vrais fichiers, on combinerait ça avec pathlib pour parcourir " +
        "un dossier.",
    },
    commonErrors: [
      {
        mistake: 'Manipuler des chemins en collant des chaînes',
        why: "« dossier » + « / » + « fichier » casse selon l'OS (Windows utilise \\\\).",
        fix: 'Utilise pathlib.Path pour des chemins portables.',
      },
      {
        mistake: 'Supprimer/écraser des fichiers sans vérification',
        why: "Un script automatique peut faire des dégâts en masse.",
        fix: 'Teste d\'abord en mode « simulation » (afficher sans agir).',
      },
      {
        mistake: 'Ne pas journaliser ce que fait le script',
        why: "Impossible de savoir ce qui s'est passé à 3 h du matin.",
        fix: 'Logge chaque action importante (module logging).',
      },
    ],
    exercise: {
      type: 'python',
      brief: 'Filtre une liste de noms de fichiers par extension.',
      instructions: [
        'La fonction reçoit une liste de noms et une extension.',
        'Renvoie la liste des fichiers se terminant par cette extension.',
        'Ajoute type hints et docstring.',
      ],
      language: 'python',
      starterCode: `def fichiers_par_extension(fichiers, extension):
    """Complète cette fonction."""
    pass
`,
      hints: [
        'Teste la fin d\'une chaîne avec .endswith(extension).',
        'Utilise une compréhension de liste.',
        '[f for f in fichiers if f.endswith(extension)].',
      ],
      solution: `def fichiers_par_extension(fichiers: list[str], extension: str) -> list[str]:
    """Garde les fichiers se terminant par l'extension donnée.

    Args:
        fichiers: la liste des noms de fichiers.
        extension: l'extension à filtrer (ex: ".csv").

    Returns:
        Les noms de fichiers correspondants.
    """
    return [f for f in fichiers if f.endswith(extension)]
`,
      tests: `def test_filtre_csv():
    assert fichiers_par_extension(["a.csv", "b.jpg", "c.csv"], ".csv") == ["a.csv", "c.csv"]


def test_aucun():
    assert fichiers_par_extension(["a.txt"], ".csv") == []
`,
    },
    miniProject: {
      title: 'Trieur de fichiers automatique',
      goal: "Un script qui range les fichiers d'un dossier par type dans des sous-dossiers.",
      steps: [
        'Parcours un dossier avec pathlib.',
        'Classe chaque fichier par extension.',
        'Déplace-le dans le sous-dossier correspondant (avec un mode simulation d\'abord).',
        'Journalise les actions.',
        'Planifie le script avec cron (Linux).',
      ],
    },
    checklist: [
      { id: 'pathlib', label: 'Les chemins passent par pathlib' },
      { id: 'dryrun', label: 'Un mode simulation existe avant d\'agir' },
      { id: 'log', label: 'Les actions sont journalisées' },
      { id: 'errors', label: 'Les erreurs (fichier absent) sont gérées' },
    ],
  },

  // ─────────────────────────────────────────────────────────────────────────
  'py-scraping': {
    lesson: {
      analogy:
        "Le web scraping, c'est lire automatiquement une page web pour en extraire des " +
        "infos, comme un assistant qui recopie les prix d'un catalogue. requests va " +
        "chercher la page, BeautifulSoup la décortique — mais il faut le faire poliment " +
        "(robots.txt).",
      paragraphs: [
        "requests télécharge le contenu HTML d'une page ; BeautifulSoup le parse pour extraire des éléments.",
        "Selenium pilote un vrai navigateur pour les pages qui chargent leur contenu en JavaScript.",
        "Avant de scraper, on respecte le fichier robots.txt et les conditions du site.",
        "On extrait des motifs (liens, prix, titres) ; les expressions régulières (re) aident pour des cas simples.",
      ],
    },
    why: {
      intro:
        "Quand un site n'offre pas d'API, le scraping permet d'en extraire des données. " +
        "Utile pour la veille, l'agrégation, la collecte de jeux de données.",
      cases: [
        "Veille : suivre des prix ou des annonces.",
        "Données : constituer un jeu de données pour l'analyse.",
        "Agrégation : rassembler des infos éparpillées.",
        "Tests : récupérer du contenu pour valider un traitement.",
      ],
    },
    codeExample: {
      title: 'Extraire les liens d\'un HTML',
      language: 'python',
      code: `import re


def extraire_liens(html: str) -> list[str]:
    """Extrait toutes les URL des attributs href d'un HTML."""
    # re.findall capture le contenu entre href=" et "
    return re.findall(r'href="([^"]+)"', html)


page = '<a href="/a">A</a><a href="https://x.com">X</a>'
print(extraire_liens(page))   # ['/a', 'https://x.com']`,
      explanation:
        "re.findall avec le motif href=\"(...)\" capture chaque URL. Pour du HTML réel et " +
        "complexe, BeautifulSoup est plus robuste que les regex, mais le principe est le même.",
    },
    commonErrors: [
      {
        mistake: 'Ignorer le robots.txt et les conditions du site',
        why: "Scraping abusif : risque de blocage, voire de problème légal.",
        fix: 'Vérifie robots.txt, limite la fréquence, identifie-toi (User-Agent).',
      },
      {
        mistake: 'Parser du HTML complexe uniquement avec des regex',
        why: "Le HTML mal formé casse les regex ; c'est fragile.",
        fix: 'Utilise BeautifulSoup pour du HTML réel.',
      },
      {
        mistake: 'Marteler le serveur de requêtes',
        why: "Tu surcharges le site et risques d'être banni.",
        fix: 'Ajoute des pauses entre les requêtes (rate limiting).',
      },
    ],
    exercise: {
      type: 'python',
      brief: 'Extrais toutes les URL (href) d\'un fragment HTML.',
      instructions: [
        'La fonction reçoit du HTML (str) et renvoie une liste d\'URL.',
        'Utilise le module re et findall.',
        'Capture le contenu des attributs href="...".',
      ],
      language: 'python',
      starterCode: `import re


def extraire_liens(html):
    """Complète cette fonction."""
    pass
`,
      hints: [
        'Le motif : r\'href="([^"]+)"\'.',
        'Les parenthèses ( ) capturent l\'URL.',
        're.findall renvoie directement la liste des captures.',
      ],
      solution: `import re


def extraire_liens(html: str) -> list[str]:
    """Extrait toutes les URL des attributs href d'un HTML.

    Args:
        html: le contenu HTML.

    Returns:
        La liste des URL trouvées.
    """
    return re.findall(r'href="([^"]+)"', html)
`,
      tests: `def test_deux_liens():
    html = '<a href="/a">A</a><a href="https://x.com">X</a>'
    assert extraire_liens(html) == ["/a", "https://x.com"]


def test_aucun_lien():
    assert extraire_liens("<p>rien</p>") == []
`,
    },
    miniProject: {
      title: 'Collecteur de données web',
      goal: "Extraire des données d'un site (titres, prix) et les stocker, dans le respect du site.",
      steps: [
        'Vérifie le robots.txt du site cible.',
        'Télécharge la page avec requests.',
        'Extrais les données avec BeautifulSoup.',
        'Ajoute des pauses entre les requêtes.',
        'Stocke le résultat en CSV/JSON.',
      ],
    },
    checklist: [
      { id: 'robots', label: 'Je respecte robots.txt et les conditions du site' },
      { id: 'bs4', label: 'J\'utilise BeautifulSoup pour du HTML réel' },
      { id: 'ratelimit', label: 'Je limite la fréquence des requêtes' },
      { id: 'store', label: 'Les données sont stockées proprement' },
    ],
  },

  // ─────────────────────────────────────────────────────────────────────────
  'py-fastapi': {
    lesson: {
      analogy:
        "FastAPI, c'est un serveur d'API moderne et rapide : tu décris une route (une " +
        "URL) et la fonction qui y répond. Pydantic vérifie automatiquement que les " +
        "données reçues ont la bonne forme, et la doc Swagger se génère toute seule.",
      paragraphs: [
        "Une route associe un chemin (/capteurs/{id}) à une fonction qui renvoie des données (un dict converti en JSON).",
        "Pydantic décrit la forme attendue des données (modèles) et valide automatiquement les entrées.",
        "FastAPI génère une documentation interactive (Swagger) à partir de ces types.",
        "C'est asynchrone et très rapide, idéal pour exposer des données (de capteurs, par ex.).",
      ],
    },
    why: {
      intro:
        "FastAPI est devenu le standard pour créer des API Python : rapide, typé, " +
        "auto-documenté. Parfait pour exposer les données d'un projet IoT.",
      cases: [
        "IoT : exposer les relevés de capteurs à un dashboard ou une app mobile.",
        "Validation : Pydantic rejette automatiquement les entrées mal formées.",
        "Documentation : Swagger générée gratuitement.",
        "Performance : adapté aux charges importantes.",
      ],
    },
    codeExample: {
      title: 'Une route FastAPI (logique de handler)',
      language: 'python',
      code: `# Avec FastAPI :
# @app.get("/capteurs/{capteur_id}")
# def lire_capteur(capteur_id: int):
#     return handler_capteur(capteur_id)

def handler_capteur(capteur_id: int) -> dict:
    """Logique métier de la route : renvoie l'état d'un capteur."""
    return {"id": capteur_id, "statut": "ok", "unite": "C"}


print(handler_capteur(1))   # {'id': 1, 'statut': 'ok', 'unite': 'C'}`,
      explanation:
        "On sépare la logique métier (handler_capteur) de la déclaration de route FastAPI. " +
        "La fonction renvoie un dict que FastAPI convertit en JSON. capteur_id est typé : " +
        "FastAPI valide qu'il s'agit bien d'un entier.",
    },
    commonErrors: [
      {
        mistake: 'Mettre toute la logique dans la fonction de route',
        why: "Difficile à tester et à réutiliser.",
        fix: 'Sépare la logique métier de la déclaration de route.',
      },
      {
        mistake: 'Ne pas valider les entrées avec Pydantic',
        why: "Des données mal formées atteignent ta logique.",
        fix: 'Décris les entrées avec des modèles Pydantic.',
      },
      {
        mistake: 'Renvoyer un mauvais code de statut',
        why: "Le client ne sait pas si tout s'est bien passé.",
        fix: 'Renvoie 201 pour une création, 404 si introuvable, etc.',
      },
    ],
    exercise: {
      type: 'python',
      brief: 'Écris la logique d\'un handler qui renvoie l\'état d\'un capteur.',
      instructions: [
        'La fonction reçoit un capteur_id (int) et renvoie un dict.',
        'Le dict contient "id" (l\'identifiant) et "statut" ("ok").',
        'Ajoute type hints et docstring.',
      ],
      language: 'python',
      starterCode: `def handler_capteur(capteur_id):
    """Complète cette fonction."""
    pass
`,
      hints: [
        'Renvoie un dictionnaire : {"id": capteur_id, "statut": "ok"}.',
        'Type hints : (capteur_id: int) -> dict.',
      ],
      solution: `def handler_capteur(capteur_id: int) -> dict:
    """Renvoie l'état d'un capteur (logique d'une route FastAPI).

    Args:
        capteur_id: l'identifiant du capteur.

    Returns:
        Un dictionnaire décrivant l'état du capteur.
    """
    return {"id": capteur_id, "statut": "ok"}
`,
      tests: `def test_handler():
    assert handler_capteur(1) == {"id": 1, "statut": "ok"}


def test_id_different():
    assert handler_capteur(42)["id"] == 42
`,
    },
    miniProject: {
      title: 'API de capteurs avec FastAPI',
      goal: "Exposer les relevés de capteurs via une API REST FastAPI, validée par Pydantic.",
      steps: [
        'Crée des modèles Pydantic (Capteur, Releve).',
        'Définis des routes GET/POST.',
        'Sépare la logique métier des routes.',
        'Renvoie les bons codes de statut.',
        'Explore la doc Swagger auto-générée.',
      ],
    },
    checklist: [
      { id: 'separation', label: 'La logique est séparée des routes' },
      { id: 'pydantic', label: 'Les entrées sont validées par Pydantic' },
      { id: 'status', label: 'Les codes de statut sont corrects' },
      { id: 'docs', label: 'La doc Swagger est exploitée' },
    ],
  },

  // ─────────────────────────────────────────────────────────────────────────
  'py-bdd': {
    lesson: {
      analogy:
        "Une base de données, c'est l'entrepôt durable de ton app. SQLAlchemy est le " +
        "traducteur entre tes objets Python et le SQL. Et pour interroger sans danger, on " +
        "utilise des requêtes PARAMÉTRÉES : on ne colle jamais les valeurs dans la requête.",
      paragraphs: [
        "SQLite est une base dans un simple fichier (parfait pour débuter) ; PostgreSQL est une base serveur robuste.",
        "Un ORM comme SQLAlchemy fait correspondre des classes Python à des tables.",
        "Alembic gère les « migrations » : faire évoluer le schéma sans perdre les données.",
        "Règle d'or : requêtes paramétrées (valeurs séparées du SQL) pour éviter l'injection SQL.",
      ],
    },
    why: {
      intro:
        "Stocker durablement des données (utilisateurs, relevés) demande une base. Le " +
        "faire de façon sûre (paramétrage) et structurée (migrations) est essentiel.",
      cases: [
        "IoT : conserver l'historique des relevés de capteurs.",
        "Comptes : stocker utilisateurs et sessions.",
        "Sécurité : les requêtes paramétrées bloquent l'injection SQL.",
        "Évolution : Alembic fait évoluer le schéma proprement.",
      ],
    },
    codeExample: {
      title: 'Construire une requête paramétrée (sûre)',
      language: 'python',
      code: `def requete_par_id(table: str, identifiant: int) -> tuple[str, list]:
    """Construit une requête SELECT paramétrée (valeur séparée du SQL)."""
    sql = f"SELECT * FROM {table} WHERE id = ?"
    parametres = [identifiant]
    return sql, parametres


# La valeur n'est JAMAIS collée dans le SQL -> pas d'injection
print(requete_par_id("capteurs", 5))
# ('SELECT * FROM capteurs WHERE id = ?', [5])`,
      explanation:
        "La valeur (identifiant) reste dans une liste de paramètres, séparée du SQL (le ? " +
        "est un emplacement). C'est ce qui protège de l'injection SQL : le pilote de base " +
        "insère la valeur en toute sécurité.",
    },
    commonErrors: [
      {
        mistake: 'Coller les valeurs dans le SQL (f"... WHERE id = {valeur}")',
        why: "C'est la faille d'injection SQL n°1.",
        fix: 'Utilise des requêtes paramétrées (? ou :nom) avec les valeurs à part.',
      },
      {
        mistake: 'Modifier le schéma à la main en production',
        why: "On perd des données et on désynchronise les environnements.",
        fix: 'Utilise des migrations (Alembic) versionnées.',
      },
      {
        mistake: 'Ne pas fermer la connexion / session',
        why: "Fuite de connexions, base saturée.",
        fix: 'Utilise un context manager (with) ou un pool de connexions.',
      },
    ],
    exercise: {
      type: 'python',
      brief: 'Construis une requête SELECT paramétrée (anti-injection).',
      instructions: [
        'La fonction reçoit un nom de table et un identifiant.',
        'Renvoie un tuple (sql, parametres).',
        'Le SQL utilise un emplacement ? et la valeur est dans la liste de paramètres.',
      ],
      language: 'python',
      starterCode: `def requete_par_id(table, identifiant):
    """Complète cette fonction."""
    pass
`,
      hints: [
        'Le SQL : f"SELECT * FROM {table} WHERE id = ?".',
        'Les paramètres : [identifiant].',
        'Renvoie un tuple (sql, parametres).',
      ],
      solution: `def requete_par_id(table: str, identifiant: int) -> tuple[str, list]:
    """Construit une requête SELECT paramétrée.

    Args:
        table: le nom de la table.
        identifiant: l'id recherché.

    Returns:
        Un tuple (sql, parametres) où la valeur est séparée du SQL.
    """
    sql = f"SELECT * FROM {table} WHERE id = ?"
    return sql, [identifiant]
`,
      tests: `def test_requete():
    sql, params = requete_par_id("capteurs", 5)
    assert sql == "SELECT * FROM capteurs WHERE id = ?"
    assert params == [5]
`,
    },
    miniProject: {
      title: 'Stockage des relevés en base',
      goal: "Persister les relevés de capteurs dans SQLite via SQLAlchemy, avec migrations.",
      steps: [
        'Modélise les tables capteurs et releves avec SQLAlchemy.',
        'Insère et lis des relevés via l\'ORM (requêtes paramétrées).',
        'Mets en place une migration Alembic.',
        'Calcule des agrégats (moyenne par jour).',
        'Ajoute des tests sur une base de test.',
      ],
    },
    checklist: [
      { id: 'params', label: 'Toutes les requêtes sont paramétrées' },
      { id: 'migrations', label: 'Le schéma évolue via des migrations' },
      { id: 'close', label: 'Les connexions/sessions sont fermées' },
      { id: 'orm', label: 'L\'ORM modélise clairement les tables' },
    ],
  },

  // ─────────────────────────────────────────────────────────────────────────
  'py-data': {
    lesson: {
      analogy:
        "Manipuler des données, c'est travailler avec des tableaux : des lignes (les " +
        "relevés) et des colonnes (température, humidité, heure). pandas est l'outil " +
        "vedette, mais on peut déjà beaucoup faire avec des listes de dictionnaires.",
      paragraphs: [
        "Un jeu de données tabulaire se représente souvent comme une liste de dictionnaires (une ligne = un dict).",
        "pandas (DataFrame) facilite filtrage, agrégation et calculs sur de grandes tables.",
        "openpyxl lit/écrit des fichiers Excel ; PyPDF2 extrait du texte de PDF.",
        "On calcule des statistiques (moyenne, total) par colonne pour analyser les données.",
      ],
    },
    why: {
      intro:
        "Analyser des données (relevés, ventes, logs) est au cœur de nombreux métiers, et " +
        "en plein dans le traitement de données de capteurs.",
      cases: [
        "IoT : calculer la température moyenne de la journée.",
        "Rapports : produire des résumés à partir d'Excel.",
        "Analyse : repérer des tendances dans des séries de mesures.",
        "Export : transformer des données en CSV/Excel pour d'autres outils.",
      ],
    },
    codeExample: {
      title: 'Moyenne d\'une colonne (liste de dicts)',
      language: 'python',
      code: `def moyenne_colonne(lignes: list[dict], cle: str) -> float:
    """Calcule la moyenne d'une colonne dans un tableau de données."""
    if not lignes:
        raise ValueError("Aucune donnée.")
    return sum(ligne[cle] for ligne in lignes) / len(lignes)


donnees = [
    {"capteur": "salon", "temp": 22.0},
    {"capteur": "cave", "temp": 18.0},
]
print(moyenne_colonne(donnees, "temp"))   # 20.0`,
      explanation:
        "On parcourt les lignes (des dicts) et on additionne la colonne voulue, puis on " +
        "divise par le nombre de lignes. Avec pandas, ce serait df['temp'].mean(), mais le " +
        "principe est le même.",
    },
    commonErrors: [
      {
        mistake: 'Charger un énorme fichier entièrement en mémoire',
        why: "Risque de saturer la RAM sur de gros volumes.",
        fix: 'Traite par morceaux (chunks) ou avec des générateurs.',
      },
      {
        mistake: 'Supposer que toutes les lignes ont les mêmes clés',
        why: "Une ligne incomplète provoque une KeyError.",
        fix: 'Utilise .get() et nettoie/valide les données d\'abord.',
      },
      {
        mistake: 'Diviser par zéro sur un jeu vide',
        why: "Une liste vide fait planter le calcul de moyenne.",
        fix: 'Gère explicitement le cas « aucune donnée ».',
      },
    ],
    exercise: {
      type: 'python',
      brief: 'Calcule la moyenne d\'une colonne dans une liste de dictionnaires.',
      instructions: [
        'La fonction reçoit une liste de dicts et le nom d\'une clé.',
        'Renvoie la moyenne des valeurs de cette clé.',
        'Lève une ValueError si la liste est vide.',
      ],
      language: 'python',
      starterCode: `def moyenne_colonne(lignes, cle):
    """Complète cette fonction."""
    pass
`,
      hints: [
        'Gère la liste vide : if not lignes: raise ValueError(...).',
        'Somme : sum(ligne[cle] for ligne in lignes).',
        'Divise par len(lignes).',
      ],
      solution: `def moyenne_colonne(lignes: list[dict], cle: str) -> float:
    """Calcule la moyenne d'une colonne d'un tableau de données.

    Args:
        lignes: les lignes (dictionnaires) du tableau.
        cle: la colonne à moyenner.

    Returns:
        La moyenne des valeurs de la colonne.

    Raises:
        ValueError: si la liste est vide.
    """
    if not lignes:
        raise ValueError("Aucune donnée.")
    return sum(ligne[cle] for ligne in lignes) / len(lignes)
`,
      tests: `import pytest


def test_moyenne_colonne():
    donnees = [{"t": 22.0}, {"t": 18.0}]
    assert moyenne_colonne(donnees, "t") == 20.0


def test_liste_vide():
    with pytest.raises(ValueError):
        moyenne_colonne([], "t")
`,
    },
    miniProject: {
      title: 'Analyse de relevés avec pandas',
      goal: "Charger des relevés de capteurs et produire des statistiques et un graphique.",
      steps: [
        'Charge les relevés (CSV) dans un DataFrame pandas.',
        'Calcule moyenne/min/max par capteur et par jour.',
        'Gère les valeurs manquantes.',
        'Trace un graphique avec matplotlib.',
        'Exporte un résumé en Excel (openpyxl).',
      ],
    },
    checklist: [
      { id: 'chunks', label: 'Les gros volumes sont traités par morceaux' },
      { id: 'get', label: 'Les colonnes optionnelles sont gérées (get)' },
      { id: 'empty', label: 'Le cas « aucune donnée » est géré' },
      { id: 'hints', label: 'Les fonctions sont typées et documentées' },
    ],
  },

  // ─────────────────────────────────────────────────────────────────────────
  'py-sockets': {
    lesson: {
      analogy:
        "Un socket, c'est une prise réseau : deux programmes s'y branchent pour échanger " +
        "des octets. Mais des octets bruts ne veulent rien dire : il faut un « protocole », " +
        "une convention sur la forme des messages (par ex. « TYPE|VALEUR »).",
      paragraphs: [
        "Le module socket permet la communication réseau bas niveau (TCP fiable, UDP rapide mais sans garantie).",
        "TCP établit une connexion fiable (chat, transfert) ; UDP envoie des paquets sans connexion (streaming, capteurs).",
        "Comme on échange des octets, on définit un protocole : un format de message convenu entre client et serveur.",
        "Encoder/décoder les messages selon ce format est le cœur d'une communication réseau.",
      ],
    },
    why: {
      intro:
        "Comprendre les sockets et les protocoles éclaire tout le réseau : c'est ce qui se " +
        "cache sous HTTP, MQTT et les WebSockets.",
      cases: [
        "IoT : un capteur envoie ses mesures à un serveur via TCP/UDP.",
        "Temps réel : un petit serveur de chat maison.",
        "Compréhension : voir ce qui se passe sous les protocoles de haut niveau.",
        "Performance : UDP pour des flux où la latence prime sur la fiabilité.",
      ],
    },
    codeExample: {
      title: 'Décoder un message de protocole simple',
      language: 'python',
      code: `def decoder(message: str) -> dict:
    """Décode un message au format "TYPE|VALEUR" en dictionnaire."""
    type_, valeur = message.split("|", 1)   # coupe au premier |
    return {"type": type_, "valeur": valeur}


print(decoder("TEMP|23.4"))   # {'type': 'TEMP', 'valeur': '23.4'}`,
      explanation:
        "On définit un format (« TYPE|VALEUR ») et on le décode avec split. Côté réseau, " +
        "ce message voyagerait en octets (encode/decode) à travers un socket TCP/UDP.",
    },
    commonErrors: [
      {
        mistake: 'Oublier que TCP est un flux (pas des messages séparés)',
        why: "Deux envois peuvent arriver collés ou coupés : on ne reçoit pas forcément un message entier.",
        fix: 'Définis un délimiteur ou un préfixe de longueur dans ton protocole.',
      },
      {
        mistake: 'Confondre str et bytes',
        why: "Les sockets envoient des octets, pas du texte directement.",
        fix: 'Encode avant l\'envoi (.encode()) et décode à la réception (.decode()).',
      },
      {
        mistake: 'Ne pas fermer les sockets',
        why: "Fuite de descripteurs, connexions qui s'accumulent.",
        fix: 'Ferme les sockets (ou utilise with).',
      },
    ],
    exercise: {
      type: 'python',
      brief: 'Décode un message de capteur au format "TYPE|VALEUR".',
      instructions: [
        'La fonction reçoit un message (str) et renvoie un dict.',
        'Sépare le type et la valeur au premier "|".',
        'Renvoie {"type": ..., "valeur": ...}.',
      ],
      language: 'python',
      starterCode: `def decoder(message):
    """Complète cette fonction."""
    pass
`,
      hints: [
        'Découpe au premier séparateur : message.split("|", 1).',
        'Tu obtiens [type, valeur].',
        'Renvoie un dict avec ces deux parties.',
      ],
      solution: `def decoder(message: str) -> dict:
    """Décode un message "TYPE|VALEUR" en dictionnaire.

    Args:
        message: le message reçu.

    Returns:
        Un dict {"type": ..., "valeur": ...}.
    """
    type_, valeur = message.split("|", 1)
    return {"type": type_, "valeur": valeur}
`,
      tests: `def test_decode_temp():
    assert decoder("TEMP|23.4") == {"type": "TEMP", "valeur": "23.4"}


def test_decode_humidite():
    assert decoder("HUM|60") == {"type": "HUM", "valeur": "60"}
`,
    },
    miniProject: {
      title: 'Mini client/serveur de capteurs',
      goal: "Un serveur TCP qui reçoit des mesures de capteurs encodées selon un protocole.",
      steps: [
        'Définis un protocole de message (ex: "TYPE|VALEUR\\n").',
        'Crée un serveur socket TCP qui écoute.',
        'Crée un client qui envoie des mesures.',
        'Encode/décode proprement (bytes ↔ str).',
        'Gère la fermeture et les messages partiels.',
      ],
    },
    checklist: [
      { id: 'framing', label: 'Le protocole gère le découpage des messages' },
      { id: 'bytes', label: 'J\'encode/décode entre str et bytes' },
      { id: 'close', label: 'Les sockets sont fermés proprement' },
      { id: 'transport', label: 'Le choix TCP/UDP est justifié' },
    ],
  },

  // ─────────────────────────────────────────────────────────────────────────
  'py-securite': {
    lesson: {
      analogy:
        "Sécuriser des données sensibles, c'est ne jamais les laisser en clair. Un mot de " +
        "passe se range comme une empreinte digitale (un hash) : on peut vérifier qu'elle " +
        "correspond, mais on ne peut pas remonter au doigt. Le « sel » rend chaque " +
        "empreinte unique.",
      paragraphs: [
        "hashlib calcule des empreintes (SHA-256) ; pour les mots de passe, on utilise bcrypt (lent exprès, donc résistant).",
        "Un « sel » (valeur aléatoire ajoutée avant le hachage) empêche les attaques par tables précalculées.",
        "secrets génère des valeurs aléatoires sûres (tokens, sels) — jamais random pour la sécurité.",
        "Les JWT (PyJWT) transportent une identité signée ; la cryptographie chiffre les données sensibles.",
      ],
    },
    why: {
      intro:
        "Mal protéger des données sensibles, c'est exposer ses utilisateurs. C'est " +
        "critique pour une app de messagerie ou de transfert d'argent (ton objectif).",
      cases: [
        "Comptes : stocker des empreintes de mots de passe, jamais le clair.",
        "Tokens : générer des jetons d'API sûrs (secrets).",
        "Intégrité : vérifier qu'un message n'a pas été altéré (hash).",
        "Confiance : c'est la base d'une app financière.",
      ],
    },
    codeExample: {
      title: 'Hacher un mot de passe avec un sel',
      language: 'python',
      code: `import hashlib


def hacher(mot_de_passe: str, sel: str) -> str:
    """Calcule l'empreinte SHA-256 d'un mot de passe salé."""
    a_hacher = (sel + mot_de_passe).encode("utf-8")
    return hashlib.sha256(a_hacher).hexdigest()


# Même entrée -> même empreinte (vérifiable), mais irréversible
print(hacher("secret", "sel123"))
# (en vrai : préférer bcrypt/argon2, conçus pour les mots de passe)`,
      explanation:
        "On combine sel + mot de passe, on encode en octets, puis hashlib calcule " +
        "l'empreinte. On stocke cette empreinte, jamais le mot de passe. En production, " +
        "bcrypt/argon2 sont préférables (volontairement lents).",
    },
    commonErrors: [
      {
        mistake: 'Stocker les mots de passe en clair',
        why: "Une fuite expose tous les comptes immédiatement.",
        fix: 'Stocke une empreinte salée (bcrypt/argon2 en production).',
      },
      {
        mistake: 'Utiliser random pour des valeurs de sécurité',
        why: "random est prévisible : tokens devinables.",
        fix: 'Utilise le module secrets pour tout ce qui touche la sécurité.',
      },
      {
        mistake: 'Réinventer sa propre cryptographie',
        why: "On introduit presque toujours des failles subtiles.",
        fix: 'Utilise des librairies éprouvées (cryptography, bcrypt, PyJWT).',
      },
    ],
    exercise: {
      type: 'python',
      brief: 'Hache un mot de passe salé avec SHA-256.',
      instructions: [
        'La fonction reçoit un mot de passe et un sel (str), renvoie l\'empreinte (str).',
        'Concatène sel + mot de passe et encode en utf-8.',
        'Renvoie le hexdigest SHA-256.',
      ],
      language: 'python',
      starterCode: `import hashlib


def hacher(mot_de_passe, sel):
    """Complète cette fonction."""
    pass
`,
      hints: [
        'Concatène et encode : (sel + mot_de_passe).encode("utf-8").',
        'hashlib.sha256(...) calcule le hash.',
        'Renvoie .hexdigest().',
      ],
      solution: `import hashlib


def hacher(mot_de_passe: str, sel: str) -> str:
    """Calcule l'empreinte SHA-256 d'un mot de passe salé.

    Args:
        mot_de_passe: le mot de passe en clair.
        sel: une valeur ajoutée avant le hachage.

    Returns:
        L'empreinte hexadécimale.
    """
    a_hacher = (sel + mot_de_passe).encode("utf-8")
    return hashlib.sha256(a_hacher).hexdigest()
`,
      tests: `import hashlib


def test_hash_deterministe():
    attendu = hashlib.sha256("sel123secret".encode("utf-8")).hexdigest()
    assert hacher("secret", "sel123") == attendu


def test_sel_change_le_hash():
    assert hacher("secret", "a") != hacher("secret", "b")
`,
    },
    miniProject: {
      title: 'Coffre-fort de mots de passe',
      goal: "Stocker et vérifier des mots de passe en sécurité (hash + sel), générer des tokens.",
      steps: [
        'Génère un sel aléatoire avec secrets.',
        'Hache le mot de passe (bcrypt en vrai projet).',
        'Vérifie un mot de passe sans le stocker en clair.',
        'Génère des tokens d\'API sûrs (secrets.token_hex).',
        'Garde tous les secrets dans .env.',
      ],
    },
    checklist: [
      { id: 'no-clear', label: 'Aucun mot de passe stocké en clair' },
      { id: 'secrets', label: 'J\'utilise secrets pour l\'aléatoire de sécurité' },
      { id: 'libs', label: 'J\'utilise des librairies cryptographiques éprouvées' },
      { id: 'env', label: 'Les secrets sont dans .env' },
    ],
  },

  // ─────────────────────────────────────────────────────────────────────────
  'py-integrations': {
    lesson: {
      analogy:
        "Intégrer une API, c'est dialoguer avec un service externe (météo, paiement, " +
        "cartes) : tu envoies une requête, tu reçois du JSON, tu en extrais ce qui " +
        "t'intéresse. Et tu respectes ses règles, notamment le nombre d'appels autorisés " +
        "(rate limit).",
      paragraphs: [
        "On consomme une API REST avec requests : on envoie une requête et on parse la réponse JSON.",
        "OAuth2 gère l'autorisation : obtenir un jeton d'accès pour appeler l'API au nom d'un utilisateur.",
        "Les API limitent le nombre d'appels (rate limit) : il faut respecter ces quotas et gérer le code 429.",
        "On extrait les champs utiles de la réponse JSON, souvent une liste d'objets.",
      ],
    },
    why: {
      intro:
        "Presque toute app moderne s'appuie sur des services externes. Savoir les " +
        "intégrer proprement (auth, quotas, erreurs) est une compétence clé.",
      cases: [
        "IoT : envoyer des données vers un service cloud.",
        "Paiement : intégrer Stripe ou un fournisseur bancaire.",
        "Données : enrichir avec une API météo, cartographie…",
        "Auth : « se connecter avec Google » via OAuth2.",
      ],
    },
    codeExample: {
      title: 'Extraire des champs d\'une réponse JSON',
      language: 'python',
      code: `import json


def noms_utilisateurs(reponse_json: str) -> list[str]:
    """Extrait la liste des noms depuis une réponse d'API JSON."""
    donnees = json.loads(reponse_json)        # texte -> objets Python
    return [u["nom"] for u in donnees["users"]]


reponse = '{"users": [{"nom": "Ana"}, {"nom": "Bob"}]}'
print(noms_utilisateurs(reponse))   # ['Ana', 'Bob']`,
      explanation:
        "json.loads transforme la réponse en objets Python. On extrait ensuite les champs " +
        "voulus avec une compréhension. Avec une vraie API, requests fournirait ce JSON.",
    },
    commonErrors: [
      {
        mistake: 'Ignorer le rate limit (code 429)',
        why: "L'API te bloque temporairement, voire définitivement.",
        fix: 'Respecte les quotas, gère le 429 avec une attente (backoff).',
      },
      {
        mistake: 'Supposer que la réponse a toujours la forme attendue',
        why: "Une API peut renvoyer une erreur ou un champ manquant.",
        fix: 'Vérifie le statut et la présence des champs (.get).',
      },
      {
        mistake: 'Mettre la clé d\'API dans le code',
        why: "La clé fuite et peut être utilisée par d'autres.",
        fix: 'Stocke-la dans .env.',
      },
    ],
    exercise: {
      type: 'python',
      brief: 'Extrais la liste des noms d\'utilisateurs d\'une réponse JSON.',
      instructions: [
        'La fonction reçoit une réponse JSON (str) et renvoie une liste de noms.',
        'Parse le JSON avec json.loads.',
        'Extrais le champ "nom" de chaque élément de "users".',
      ],
      language: 'python',
      starterCode: `import json


def noms_utilisateurs(reponse_json):
    """Complète cette fonction."""
    pass
`,
      hints: [
        'donnees = json.loads(reponse_json).',
        'La liste est dans donnees["users"].',
        '[u["nom"] for u in donnees["users"]].',
      ],
      solution: `import json


def noms_utilisateurs(reponse_json: str) -> list[str]:
    """Extrait les noms d'utilisateurs d'une réponse d'API JSON.

    Args:
        reponse_json: la réponse de l'API (texte JSON).

    Returns:
        La liste des noms.
    """
    donnees = json.loads(reponse_json)
    return [u["nom"] for u in donnees["users"]]
`,
      tests: `def test_extraction():
    rep = '{"users": [{"nom": "Ana"}, {"nom": "Bob"}]}'
    assert noms_utilisateurs(rep) == ["Ana", "Bob"]


def test_liste_vide():
    assert noms_utilisateurs('{"users": []}') == []
`,
    },
    miniProject: {
      title: 'Agrégateur de données externes',
      goal: "Consommer une API publique, gérer auth et rate limit, et stocker les résultats.",
      steps: [
        'Appelle une API publique avec requests.',
        'Gère l\'authentification (clé ou OAuth2) via .env.',
        'Respecte le rate limit (pauses, gestion du 429).',
        'Extrais et valide les champs utiles.',
        'Stocke les résultats (fichier ou base).',
      ],
    },
    checklist: [
      { id: 'ratelimit', label: 'Le rate limit (429) est respecté/géré' },
      { id: 'validate', label: 'La forme de la réponse est vérifiée' },
      { id: 'env', label: 'Les clés d\'API sont dans .env' },
      { id: 'errors', label: 'Les erreurs réseau/API sont gérées' },
    ],
  },
}
