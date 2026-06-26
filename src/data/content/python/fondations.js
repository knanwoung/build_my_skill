// ============================================================================
//  Contenu pédagogique du parcours « Python & IoT ».
//  Un objet par skill, indexé par son id. Les exercices ont `type: 'python'` :
//  ils sont exécutés réellement via Pyodide et validés par des tests pytest-like.
//  Les skills sans entrée ici affichent « Contenu bientôt disponible ».
// ============================================================================

export const pythonFondations = {
  // ─────────────────────────────────────────────────────────────────────────
  'py-env': {
    lesson: {
      analogy:
        "Un environnement virtuel (venv), c'est comme avoir un atelier séparé " +
        "pour chaque projet. Chaque atelier a SES propres outils (les librairies) " +
        "à SES propres versions. Bricoler le projet A n'abîme jamais les outils " +
        "du projet B — et tu peux recréer l'atelier à l'identique sur un " +
        "Raspberry Pi ou un serveur.",
      paragraphs: [
        "Python est livré avec `pip`, qui installe des librairies (requests, paho-mqtt…) depuis PyPI, le dépôt officiel.",
        "Le piège du débutant : tout installer « en global ». Deux projets finissent par exiger des versions différentes d'une librairie, et plus rien ne marche. La solution : le `venv`, un dossier isolé propre au projet.",
        "Le cycle : créer un venv (`python3 -m venv .venv`), l'activer, installer les dépendances dedans, puis figer les versions exactes dans `requirements.txt` (`pip freeze`).",
        "`pyenv` permet en plus de basculer entre plusieurs VERSIONS de Python selon le projet — utile quand un capteur ou une librairie n'existe que pour une version précise.",
      ],
    },
    why: {
      intro:
        "Sans environnement reproductible, ton code « marche sur ta machine » mais " +
        "plante sur le Raspberry Pi. En IoT comme en entreprise, la reproductibilité est obligatoire.",
      cases: [
        "IoT : tu développes sur ton PC, puis tu recrées EXACTEMENT le même environnement sur un Raspberry Pi via requirements.txt.",
        "Équipe : un collègue clone le projet, fait pip install -r requirements.txt, et obtient les mêmes versions.",
        "Sécurité : les clés (broker MQTT, API cloud) vivent dans un .env non commité.",
        "Maintenance : aucun conflit entre projets.",
      ],
    },
    codeExample: {
      title: 'Isoler un projet et lire un secret depuis .env',
      language: 'python',
      code: `# --- 1) Créer un environnement virtuel isolé pour CE projet ---
# python3 -m venv .venv          # crée le dossier .venv
# source .venv/bin/activate      # (macOS / Linux) active l'environnement

# --- 2) Installer une dépendance DANS l'environnement (pas en global) ---
# pip install python-dotenv

# --- 3) Figer les versions exactes pour tout recréer ---
# pip freeze > requirements.txt

# --- 4) Lire une variable sensible depuis .env (jamais en dur) ---
import os
from dotenv import load_dotenv

load_dotenv()  # charge le fichier .env dans les variables d'environnement


def get_broker_url(defaut: str = "localhost") -> str:
    """Retourne l'URL du broker MQTT lue depuis l'environnement.

    Args:
        defaut: valeur de repli si la variable n'est pas définie.

    Returns:
        L'URL du broker MQTT (jamais écrite en dur dans le code).
    """
    return os.environ.get("MQTT_BROKER_URL", defaut)`,
      explanation:
        "Le venv isole les librairies ; requirements.txt rend l'install reproductible " +
        "(PC → Raspberry Pi). La fonction est typée et documentée, et le secret est lu " +
        "depuis .env : les trois réflexes production-ready de Python.",
    },
    commonErrors: [
      {
        mistake: 'Installer en global avec sudo pip install ...',
        why: "Tu pollues le Python du système et crées des conflits ; sudo peut casser des outils de l'OS.",
        fix: 'Crée un venv par projet (python3 -m venv .venv), active-le, installe SANS sudo.',
      },
      {
        mistake: 'Committer le dossier .venv ou le fichier .env',
        why: ".venv pèse lourd et se recrée ; .env contient tes secrets.",
        fix: 'Ajoute .venv/ et .env au .gitignore AVANT le premier commit.',
      },
      {
        mistake: 'Ne pas générer de requirements.txt',
        why: "Impossible de retrouver les bonnes versions ailleurs : « ça marche chez moi ».",
        fix: 'Après chaque install : pip freeze > requirements.txt, et committe ce fichier.',
      },
    ],
    exercise: {
      type: 'python',
      brief: 'Écris ta première fonction Python production-ready : la moyenne des relevés d\'un capteur de température.',
      instructions: [
        'Ajoute les type hints : la fonction reçoit une liste de float et renvoie un float.',
        'Ajoute une docstring qui décrit la fonction.',
        'Si la liste est vide, lève une ValueError.',
        'Sinon, renvoie la moyenne des relevés.',
      ],
      language: 'python',
      starterCode: `def moyenne_temperatures(releves):
    """Complète cette fonction (type hints + docstring)."""
    # 1) liste vide -> lève une ValueError
    # 2) sinon -> renvoie la moyenne : somme / nombre d'éléments
    pass
`,
      hints: [
        'Une liste vide est « fausse » : if not releves: détecte ce cas.',
        'Pour signaler une erreur : raise ValueError("...").',
        'La moyenne = sum(releves) / len(releves). Type hints : (releves: list[float]) -> float.',
      ],
      solution: `def moyenne_temperatures(releves: list[float]) -> float:
    """Calcule la température moyenne d'une série de relevés d'un capteur.

    Args:
        releves: la liste des températures mesurées (en °C).

    Returns:
        La moyenne des relevés.

    Raises:
        ValueError: si la liste de relevés est vide.
    """
    if not releves:
        raise ValueError("La liste de relevés est vide.")
    return sum(releves) / len(releves)
`,
      tests: `import pytest


def test_moyenne_de_plusieurs_releves():
    assert moyenne_temperatures([20.0, 22.0, 24.0]) == 22.0


def test_un_seul_releve():
    assert moyenne_temperatures([19.5]) == 19.5


def test_liste_vide_leve_une_erreur():
    with pytest.raises(ValueError):
        moyenne_temperatures([])
`,
    },
    miniProject: {
      title: 'Gestionnaire de contacts en ligne de commande (CRUD)',
      goal: "Un programme console qui ajoute, liste, recherche et supprime des contacts, avec du code typé, documenté et des erreurs gérées.",
      steps: [
        'Crée un venv, puis un package contacts/ avec __init__.py.',
        'Sépare la logique (contacts/core.py) de l\'affichage (contacts/cli.py).',
        'Type chaque fonction et ajoute des docstrings.',
        'Stocke les contacts dans un fichier JSON (gère le cas « fichier absent »).',
        'Écris des tests pytest pour l\'ajout et la suppression.',
        'Ajoute un README avec installation (venv + pip) et mode d\'emploi.',
      ],
    },
    checklist: [
      { id: 'type-hints', label: 'Toutes les fonctions ont des type hints' },
      { id: 'docstrings', label: 'Chaque fonction/classe a une docstring' },
      { id: 'gitignore', label: '.venv/ et .env sont dans le .gitignore' },
      { id: 'requirements', label: 'requirements.txt est généré (pip freeze)' },
      { id: 'errors', label: 'Les cas d\'erreur sont gérés (raise / try-except)' },
      { id: 'pep8', label: 'Le code respecte PEP8 (formaté avec black)' },
    ],
  },

  // ─────────────────────────────────────────────────────────────────────────
  'py-types': {
    lesson: {
      analogy:
        "Une variable est une boîte étiquetée où l'on range une valeur. Le « type » " +
        "dit la nature de ce qu'on range : un nombre entier (int), un nombre à " +
        "virgule (float), du texte (str), un vrai/faux (bool), ou « rien » (None). " +
        "Un capteur renvoie un float (23.4), son nom est un str, son état un bool.",
      paragraphs: [
        "Python est à « typage dynamique » : tu n'écris pas le type, il est déduit de la valeur (x = 3 → int).",
        "Les types de base : int (5), float (5.0), str ('abc'), bool (True/False), et None (absence de valeur).",
        "On convertit explicitement : int('5') → 5, str(5) → '5', float('3.14') → 3.14.",
        "Même si Python déduit les types, on ajoute des « type hints » (rayon: float) pour rendre le code clair et détecter des erreurs tôt.",
      ],
    },
    why: {
      intro:
        "Confondre un texte et un nombre est l'une des erreurs les plus fréquentes. " +
        "Bien manier les types évite des bugs silencieux, surtout avec des données de capteurs.",
      cases: [
        "IoT : une valeur lue sur un port série arrive en texte ('23.4') ; il faut la convertir en float pour calculer.",
        "Formulaires : l'âge saisi est un str ; oublier de le convertir fausse les comparaisons.",
        "Robustesse : les type hints documentent et aident ton éditeur à repérer les erreurs.",
        "Lisibilité : un code typé se comprend en un coup d'œil.",
      ],
    },
    codeExample: {
      title: 'Les types de base et leur conversion',
      language: 'python',
      code: `temperature: float = 23.4       # un nombre à virgule
nom_capteur: str = "salon"      # du texte
actif: bool = True              # vrai / faux
nb_mesures: int = 0             # un entier
derniere_valeur = None          # "rien" pour l'instant

# Une valeur lue sur un port série arrive en TEXTE : on la convertit
valeur_brute: str = "23.4"
valeur: float = float(valeur_brute)   # -> 23.4 (float)

# f-string : insérer des valeurs dans du texte
print(f"{nom_capteur} : {valeur} °C (actif = {actif})")`,
      explanation:
        "Chaque variable a un type. La donnée brute d'un capteur est souvent du texte : " +
        "on la convertit (float('23.4')) avant tout calcul. Les annotations (: float) sont " +
        "des type hints, optionnels mais recommandés.",
    },
    commonErrors: [
      {
        mistake: 'Additionner un texte et un nombre',
        why: '"3" + 4 lève une erreur (ou "3" + "4" donne "34" au lieu de 7).',
        fix: 'Convertis d\'abord : int("3") + 4, ou str(4) si tu veux concaténer.',
      },
      {
        mistake: 'Comparer avec None en utilisant ==',
        why: "C'est trompeur et déconseillé par PEP8.",
        fix: 'Utilise is : if valeur is None.',
      },
      {
        mistake: 'Oublier que la saisie utilisateur (input) est toujours un str',
        why: "age = input(); age > 18 compare un texte à un nombre → erreur.",
        fix: 'Convertis : age = int(input()).',
      },
    ],
    exercise: {
      type: 'python',
      brief: 'Écris une fonction qui convertit une valeur brute de capteur (texte) en description lisible.',
      instructions: [
        'La fonction reçoit un nom (str) et une valeur brute (str), et renvoie un str.',
        'Convertis la valeur brute en float.',
        'Renvoie une chaîne de la forme : "salon : 23.4 °C".',
        'Ajoute les type hints et une docstring.',
      ],
      language: 'python',
      starterCode: `def decrire_mesure(nom, valeur_brute):
    """Complète cette fonction."""
    pass
`,
      hints: [
        'Convertis le texte en nombre avec float(valeur_brute).',
        'Construis le texte avec une f-string : f"{nom} : {valeur} °C".',
        'Type hints : (nom: str, valeur_brute: str) -> str.',
      ],
      solution: `def decrire_mesure(nom: str, valeur_brute: str) -> str:
    """Convertit une mesure brute de capteur en description lisible.

    Args:
        nom: le nom du capteur.
        valeur_brute: la valeur lue, sous forme de texte (ex: "23.4").

    Returns:
        Une description du type "salon : 23.4 °C".
    """
    valeur = float(valeur_brute)
    return f"{nom} : {valeur} °C"
`,
      tests: `def test_description_simple():
    assert decrire_mesure("salon", "23.4") == "salon : 23.4 °C"


def test_valeur_entiere_texte():
    assert decrire_mesure("cave", "18") == "cave : 18.0 °C"
`,
    },
    miniProject: {
      title: 'Convertisseur d\'unités de capteur',
      goal: "Un petit module qui convertit des mesures (Celsius ↔ Fahrenheit, etc.) avec des fonctions typées.",
      steps: [
        'Crée un module conversions.py.',
        'Écris celsius_vers_fahrenheit et fahrenheit_vers_celsius, typées et documentées.',
        'Convertis proprement les entrées texte en float.',
        'Ajoute des tests pytest pour quelques valeurs connues (0 °C = 32 °F).',
      ],
    },
    checklist: [
      { id: 'hints', label: 'Les fonctions ont des type hints' },
      { id: 'convert', label: 'Les données texte sont converties avant calcul' },
      { id: 'none', label: 'Je compare à None avec is, pas ==' },
      { id: 'docstring', label: 'Chaque fonction a une docstring' },
    ],
  },

  // ─────────────────────────────────────────────────────────────────────────
  'py-operateurs': {
    lesson: {
      analogy:
        "Les opérateurs sont les outils de calcul et de décision. Les opérateurs " +
        "arithmétiques (+, -, *, /) font les maths ; les comparaisons (>, ==, <=) " +
        "posent des questions (« la température dépasse-t-elle le seuil ? ») ; les " +
        "opérateurs logiques (and, or, not) combinent ces questions.",
      paragraphs: [
        "Arithmétiques : + - * / , // (division entière), % (reste/modulo), ** (puissance).",
        "Comparaison : == (égal), != (différent), <, >, <=, >= — renvoient toujours un booléen.",
        "Logiques : and (les deux vrais), or (au moins un vrai), not (inverse).",
        "On peut enchaîner : mini <= valeur <= maxi est une façon élégante de tester une plage.",
      ],
    },
    why: {
      intro:
        "Toute décision d'un programme repose sur des comparaisons et des opérateurs " +
        "logiques : déclencher une alerte, valider une saisie, filtrer des données.",
      cases: [
        "IoT : déclencher un ventilateur si temperature > 30 and humidite > 60.",
        "Validation : accepter un mot de passe si longueur >= 8 and contient_chiffre.",
        "Calcul : le modulo % sert à savoir si une valeur est paire, ou pour des cycles.",
        "Plages : mini <= valeur <= maxi vérifie qu'une mesure est dans une fourchette.",
      ],
    },
    codeExample: {
      title: 'Arithmétique, comparaison et logique',
      language: 'python',
      code: `temperature = 28.0
humidite = 65

# Arithmétique
moyenne = (temperature + 22.0) / 2     # 25.0
reste = 17 % 5                          # 2 (modulo)
carre = 4 ** 2                          # 16

# Comparaison -> renvoie un booléen
trop_chaud = temperature > 30           # False
humide = humidite >= 60                 # True

# Logique : combiner des conditions
alerte = trop_chaud and humide          # False (les deux doivent être vrais)
confort = not trop_chaud or humide      # True

# Enchaînement de comparaisons : tester une plage
dans_plage = 18 <= temperature <= 26    # False`,
      explanation:
        "Les comparaisons renvoient True/False ; les opérateurs logiques les combinent. " +
        "L'enchaînement 18 <= temperature <= 26 est une écriture Python très lisible " +
        "pour tester une fourchette.",
    },
    commonErrors: [
      {
        mistake: 'Confondre = (assignation) et == (comparaison)',
        why: "= range une valeur, == compare. Les inverser casse la logique.",
        fix: 'Pour comparer, toujours == ; pour ranger une valeur, =.',
      },
      {
        mistake: 'Confondre / et //',
        why: "/ donne un float (7/2 = 3.5), // la division entière (7//2 = 3).",
        fix: 'Choisis selon le besoin : moyenne → /, index/comptage entier → //.',
      },
      {
        mistake: 'Écrire if a == True',
        why: "Redondant : a est déjà un booléen.",
        fix: 'Écris simplement if a (ou if not a).',
      },
    ],
    exercise: {
      type: 'python',
      brief: 'Écris une fonction qui dit si une mesure est dans une plage acceptable.',
      instructions: [
        'La fonction reçoit une valeur, un minimum et un maximum (tous float), renvoie un bool.',
        'Renvoie True si mini <= valeur <= maxi, False sinon.',
        'Utilise un enchaînement de comparaisons.',
        'Ajoute type hints et docstring.',
      ],
      language: 'python',
      starterCode: `def dans_plage(valeur, mini, maxi):
    """Complète cette fonction."""
    pass
`,
      hints: [
        'Un enchaînement : mini <= valeur <= maxi renvoie directement un booléen.',
        'Pas besoin de if : tu peux return l\'expression directement.',
        'Type hints : (valeur: float, mini: float, maxi: float) -> bool.',
      ],
      solution: `def dans_plage(valeur: float, mini: float, maxi: float) -> bool:
    """Indique si une valeur se situe dans la plage [mini, maxi].

    Args:
        valeur: la mesure à tester.
        mini: borne basse incluse.
        maxi: borne haute incluse.

    Returns:
        True si mini <= valeur <= maxi, sinon False.
    """
    return mini <= valeur <= maxi
`,
      tests: `def test_dans_la_plage():
    assert dans_plage(22.0, 18.0, 26.0) is True


def test_au_dessus():
    assert dans_plage(30.0, 18.0, 26.0) is False


def test_sur_la_borne():
    assert dans_plage(18.0, 18.0, 26.0) is True
`,
    },
    miniProject: {
      title: 'Détecteur de seuils de capteur',
      goal: "Un module qui évalue plusieurs mesures et indique lesquelles sont hors plage.",
      steps: [
        'Crée des fonctions dans_plage et hors_plage typées.',
        'Combine plusieurs conditions avec and / or (ex: trop chaud OU trop humide).',
        'Ajoute des tests pytest couvrant les bornes.',
        'Affiche un message clair pour chaque mesure.',
      ],
    },
    checklist: [
      { id: 'eqeq', label: 'J\'utilise == pour comparer, = pour assigner' },
      { id: 'bool', label: 'Je n\'écris pas == True (redondant)' },
      { id: 'hints', label: 'La fonction est typée' },
      { id: 'docstring', label: 'La fonction a une docstring' },
    ],
  },

  // ─────────────────────────────────────────────────────────────────────────
  'py-conditions': {
    lesson: {
      analogy:
        "Les conditions, ce sont les embranchements d'une route : « si la température " +
        "dépasse 30, prends à droite (alerte chaud) ; sinon si elle est sous 5, prends " +
        "à gauche (alerte froid) ; sinon continue tout droit (normal) ». C'est le " +
        "if / elif / else.",
      paragraphs: [
        "if teste une condition ; elif (« sinon si ») teste une autre condition si la précédente est fausse ; else couvre tous les autres cas.",
        "L'indentation (4 espaces) délimite le bloc : en Python, c'est elle qui définit ce qui appartient au if.",
        "L'opérateur ternaire condense un if/else simple : statut = \"chaud\" if t > 30 else \"ok\".",
        "L'ordre compte : Python s'arrête au premier elif vrai, donc on va du cas le plus spécifique au plus général.",
      ],
    },
    why: {
      intro:
        "Réagir différemment selon la situation est au cœur de tout programme : " +
        "alerter, valider, router, classer.",
      cases: [
        "IoT : allumer un chauffage si froid, un ventilateur si chaud, rien sinon.",
        "Sécurité : refuser l'accès si le mot de passe est faux.",
        "Classement : ranger une mesure en « basse / normale / haute ».",
        "Robustesse : traiter le cas « valeur manquante » avant tout calcul.",
      ],
    },
    codeExample: {
      title: 'Classer une température avec if / elif / else',
      language: 'python',
      code: `def niveau_alerte(temperature: float) -> str:
    """Classe une température en niveau d'alerte."""
    if temperature >= 30:        # cas le plus chaud d'abord
        return "chaud"
    elif temperature <= 5:       # sinon, cas froid
        return "froid"
    else:                        # tous les autres cas
        return "normal"


# Opérateur ternaire : un if/else condensé sur une ligne
t = 32.0
message = "Alerte" if t >= 30 else "OK"   # -> "Alerte"`,
      explanation:
        "if/elif/else couvre tous les cas, dans l'ordre du plus spécifique au plus " +
        "général. L'indentation définit les blocs. Le ternaire (A if condition else B) " +
        "raccourcit un choix simple.",
    },
    commonErrors: [
      {
        mistake: 'Mauvaise indentation',
        why: "En Python, l'indentation EST la syntaxe ; une erreur casse le programme.",
        fix: 'Utilise 4 espaces cohérents (pas de mélange tabulations/espaces).',
      },
      {
        mistake: 'Enchaîner des if séparés au lieu d\'utiliser elif',
        why: "Plusieurs branches peuvent s'exécuter, donnant un résultat incohérent.",
        fix: 'Utilise elif pour des cas mutuellement exclusifs.',
      },
      {
        mistake: 'Mettre le cas général avant le cas spécifique',
        why: "Le programme s'arrête au premier vrai : un cas trop large « avale » les autres.",
        fix: 'Place les conditions du plus spécifique au plus général.',
      },
    ],
    exercise: {
      type: 'python',
      brief: 'Écris une fonction qui classe une température en niveau d\'alerte.',
      instructions: [
        'La fonction reçoit une température (float) et renvoie un str.',
        'Renvoie "chaud" si >= 30, "froid" si <= 5, sinon "normal".',
        'Utilise if / elif / else.',
        'Ajoute type hints et docstring.',
      ],
      language: 'python',
      starterCode: `def niveau_alerte(temperature):
    """Complète cette fonction."""
    pass
`,
      hints: [
        'Teste le cas chaud en premier : if temperature >= 30: return "chaud".',
        'Puis le cas froid avec elif temperature <= 5.',
        'Le else couvre le reste : return "normal".',
      ],
      solution: `def niveau_alerte(temperature: float) -> str:
    """Classe une température en niveau d'alerte.

    Args:
        temperature: la température mesurée (en °C).

    Returns:
        "chaud", "froid" ou "normal".
    """
    if temperature >= 30:
        return "chaud"
    elif temperature <= 5:
        return "froid"
    else:
        return "normal"
`,
      tests: `def test_chaud():
    assert niveau_alerte(31.0) == "chaud"


def test_froid():
    assert niveau_alerte(2.0) == "froid"


def test_normal():
    assert niveau_alerte(20.0) == "normal"


def test_bornes():
    assert niveau_alerte(30.0) == "chaud"
    assert niveau_alerte(5.0) == "froid"
`,
    },
    miniProject: {
      title: 'Thermostat intelligent (logique)',
      goal: "Décider l'action d'un thermostat (chauffer, refroidir, ne rien faire) selon la température et une consigne.",
      steps: [
        'Écris une fonction decider_action(temperature, consigne) typée.',
        'Gère une zone de confort (±1°C) pour éviter d\'allumer/éteindre sans arrêt.',
        'Couvre les cas avec if/elif/else.',
        'Ajoute des tests pytest pour chaque branche.',
      ],
    },
    checklist: [
      { id: 'indent', label: 'Indentation cohérente (4 espaces)' },
      { id: 'elif', label: 'J\'utilise elif pour des cas exclusifs' },
      { id: 'order', label: 'Les conditions vont du spécifique au général' },
      { id: 'hints', label: 'La fonction est typée et documentée' },
    ],
  },

  // ─────────────────────────────────────────────────────────────────────────
  'py-boucles': {
    lesson: {
      analogy:
        "Une boucle, c'est répéter une action sans copier-coller. Pour un capteur " +
        "qui envoie 100 mesures, tu ne vas pas écrire 100 lignes : tu fais « pour " +
        "chaque mesure, fais ceci ». C'est la boucle for.",
      paragraphs: [
        "for parcourt une séquence : for mesure in releves: traite chaque élément.",
        "range(n) génère les nombres de 0 à n-1 ; enumerate(liste) donne (index, valeur) en même temps.",
        "while répète TANT QUE une condition est vraie (utile quand on ne connaît pas le nombre de tours à l'avance).",
        "break sort immédiatement de la boucle ; continue saute au tour suivant.",
      ],
    },
    why: {
      intro:
        "Traiter des collections de données (relevés de capteurs, lignes d'un fichier, " +
        "résultats d'une API) sans boucle est impossible.",
      cases: [
        "IoT : parcourir une journée de relevés pour calculer une moyenne ou un maximum.",
        "Fichiers : lire un fichier ligne par ligne.",
        "Attente : while pour interroger un capteur jusqu'à obtenir une valeur valide.",
        "Recherche : break dès qu'on a trouvé ce qu'on cherchait.",
      ],
    },
    codeExample: {
      title: 'Parcourir des relevés et compter les alertes',
      language: 'python',
      code: `releves = [21.5, 30.2, 19.8, 31.0, 28.4]
seuil = 30.0

# for + condition : compter les valeurs au-dessus du seuil
nb_alertes = 0
for valeur in releves:
    if valeur > seuil:
        nb_alertes += 1

# enumerate : récupérer l'index ET la valeur
for index, valeur in enumerate(releves):
    print(f"Mesure #{index} : {valeur} °C")

# range : répéter un nombre connu de fois (0, 1, 2)
for i in range(3):
    print(f"Tour {i}")

# while : tant qu'une condition est vraie
restant = 3
while restant > 0:
    restant -= 1   # sans cette ligne -> boucle infinie !`,
      explanation:
        "for parcourt une séquence ; enumerate ajoute l'index ; range répète n fois ; " +
        "while répète tant qu'une condition tient. Attention au while : il faut faire " +
        "évoluer la condition, sinon boucle infinie.",
    },
    commonErrors: [
      {
        mistake: 'Créer une boucle while infinie',
        why: "Si la condition ne devient jamais fausse, le programme se fige.",
        fix: 'Assure-toi que quelque chose change à chaque tour (ex: restant -= 1).',
      },
      {
        mistake: 'Utiliser range(len(liste)) pour juste lire les éléments',
        why: "C'est plus lourd et moins lisible que de parcourir directement.",
        fix: 'Fais for element in liste ; et for i, e in enumerate(liste) si tu as besoin de l\'index.',
      },
      {
        mistake: 'Modifier une liste pendant qu\'on la parcourt',
        why: "Ça provoque des sauts d'éléments ou des bugs difficiles.",
        fix: 'Construis une nouvelle liste plutôt que de modifier celle parcourue.',
      },
    ],
    exercise: {
      type: 'python',
      brief: 'Écris une fonction qui compte les relevés dépassant un seuil.',
      instructions: [
        'La fonction reçoit une liste de float et un seuil (float), renvoie un int.',
        'Parcours la liste avec une boucle for.',
        'Compte les valeurs strictement supérieures au seuil.',
        'Ajoute type hints et docstring.',
      ],
      language: 'python',
      starterCode: `def compter_alertes(releves, seuil):
    """Complète cette fonction."""
    pass
`,
      hints: [
        'Initialise un compteur à 0 avant la boucle.',
        'Dans la boucle : if valeur > seuil: compteur += 1.',
        'Type hints : (releves: list[float], seuil: float) -> int.',
      ],
      solution: `def compter_alertes(releves: list[float], seuil: float) -> int:
    """Compte les relevés strictement supérieurs à un seuil.

    Args:
        releves: la liste des températures mesurées.
        seuil: la valeur au-delà de laquelle on déclenche une alerte.

    Returns:
        Le nombre de relevés au-dessus du seuil.
    """
    compteur = 0
    for valeur in releves:
        if valeur > seuil:
            compteur += 1
    return compteur
`,
      tests: `def test_compte_simple():
    assert compter_alertes([21.5, 30.2, 31.0], 30.0) == 2


def test_aucune_alerte():
    assert compter_alertes([10.0, 12.0], 30.0) == 0


def test_liste_vide():
    assert compter_alertes([], 30.0) == 0
`,
    },
    miniProject: {
      title: 'Analyseur de journée de capteur',
      goal: "À partir d'une liste de relevés, calculer min, max, moyenne et nombre d'alertes.",
      steps: [
        'Écris des fonctions séparées (minimum, maximum, moyenne, compter_alertes).',
        'Parcours les relevés avec des boucles for.',
        'Gère le cas de la liste vide.',
        'Ajoute des tests pytest et un petit affichage récapitulatif.',
      ],
    },
    checklist: [
      { id: 'no-infinite', label: 'Mes while font évoluer leur condition' },
      { id: 'direct', label: 'Je parcours directement les éléments (pas range(len))' },
      { id: 'empty', label: 'Je gère le cas de la liste vide' },
      { id: 'hints', label: 'La fonction est typée et documentée' },
    ],
  },

  // ─────────────────────────────────────────────────────────────────────────
  'py-fonctions': {
    lesson: {
      analogy:
        "Une fonction est une recette réutilisable : on lui donne des ingrédients " +
        "(les paramètres), elle exécute des étapes, et elle rend un plat (return). " +
        "Une fois écrite, on la réutilise partout sans réécrire la recette.",
      paragraphs: [
        "On définit avec def nom(parametres): et on renvoie un résultat avec return.",
        "Un paramètre peut avoir une valeur par défaut : def saluer(nom, langue='fr').",
        "*args capte un nombre variable d'arguments positionnels ; **kwargs capte des arguments nommés.",
        "Les type hints (def f(x: int) -> str) documentent les entrées/sorties et aident les outils.",
      ],
    },
    why: {
      intro:
        "Les fonctions évitent la répétition (principe DRY) et découpent un problème " +
        "en petites briques testables. C'est la base d'un code maintenable.",
      cases: [
        "Réutilisation : une fonction convertir_temperature appelée partout.",
        "Tests : une petite fonction pure se teste facilement avec pytest.",
        "Lisibilité : un nom de fonction explicite vaut dix lignes de commentaires.",
        "Flexibilité : valeurs par défaut et *args adaptent la fonction à plusieurs usages.",
      ],
    },
    codeExample: {
      title: 'Paramètres, valeur par défaut et *args',
      language: 'python',
      code: `def convertir(valeur: float, facteur: float = 1.0) -> float:
    """Multiplie une valeur par un facteur (1.0 par défaut)."""
    return valeur * facteur


def moyenne(*valeurs: float) -> float:
    """Calcule la moyenne d'un nombre quelconque de valeurs."""
    if not valeurs:
        raise ValueError("Aucune valeur fournie.")
    return sum(valeurs) / len(valeurs)


print(convertir(10))          # 10.0 (facteur par défaut)
print(convertir(10, 2.5))     # 25.0
print(moyenne(20, 22, 24))    # 22.0 (autant d'arguments qu'on veut)`,
      explanation:
        "convertir a un paramètre par défaut (facteur=1.0). moyenne utilise *valeurs " +
        "pour accepter un nombre quelconque d'arguments, et gère le cas vide. Tout est typé.",
    },
    commonErrors: [
      {
        mistake: 'Utiliser une liste comme valeur par défaut (def f(x=[]))',
        why: "La liste par défaut est partagée entre tous les appels : bug classique et sournois.",
        fix: 'Utilise None par défaut, puis crée la liste dans la fonction (x = x or []).',
      },
      {
        mistake: 'Oublier le return',
        why: "La fonction renvoie None et le résultat du calcul est perdu.",
        fix: 'Vérifie que la fonction renvoie bien sa valeur.',
      },
      {
        mistake: 'Faire trop de choses dans une seule fonction',
        why: "Difficile à lire, à tester et à réutiliser.",
        fix: 'Une fonction = une responsabilité. Découpe en plusieurs petites fonctions.',
      },
    ],
    exercise: {
      type: 'python',
      brief: 'Écris une fonction moyenne qui accepte un nombre quelconque de valeurs.',
      instructions: [
        'Utilise *valeurs pour accepter plusieurs arguments.',
        'Si aucune valeur n\'est fournie, lève une ValueError.',
        'Sinon, renvoie la moyenne (float).',
        'Ajoute type hints et docstring.',
      ],
      language: 'python',
      starterCode: `def moyenne(*valeurs):
    """Complète cette fonction."""
    pass
`,
      hints: [
        '*valeurs rassemble tous les arguments dans un tuple.',
        'Cas vide : if not valeurs: raise ValueError("...").',
        'Moyenne : sum(valeurs) / len(valeurs).',
      ],
      solution: `def moyenne(*valeurs: float) -> float:
    """Calcule la moyenne d'un nombre quelconque de valeurs.

    Args:
        *valeurs: les valeurs à moyenner.

    Returns:
        La moyenne des valeurs fournies.

    Raises:
        ValueError: si aucune valeur n'est fournie.
    """
    if not valeurs:
        raise ValueError("Aucune valeur fournie.")
    return sum(valeurs) / len(valeurs)
`,
      tests: `import pytest


def test_moyenne_trois_valeurs():
    assert moyenne(20, 22, 24) == 22.0


def test_moyenne_une_valeur():
    assert moyenne(5) == 5.0


def test_sans_valeur_leve_erreur():
    with pytest.raises(ValueError):
        moyenne()
`,
    },
    miniProject: {
      title: 'Boîte à outils de statistiques',
      goal: "Un module stats.py avec des fonctions réutilisables (moyenne, médiane, écart) bien typées et testées.",
      steps: [
        'Crée stats.py avec une fonction par calcul.',
        'Utilise des valeurs par défaut et *args quand c\'est pertinent.',
        'Gère les cas limites (liste vide) avec des exceptions.',
        'Écris des tests pytest pour chaque fonction.',
      ],
    },
    checklist: [
      { id: 'mutable', label: 'Pas de liste/dict comme valeur par défaut' },
      { id: 'return', label: 'Chaque fonction renvoie bien sa valeur' },
      { id: 'single', label: 'Une fonction = une responsabilité' },
      { id: 'hints', label: 'Toutes les fonctions sont typées et documentées' },
    ],
  },

  // ─────────────────────────────────────────────────────────────────────────
  'py-structures': {
    lesson: {
      analogy:
        "Les structures de données sont des contenants adaptés : la liste est un " +
        "rang de casiers ordonnés et modifiables ; le tuple, des casiers soudés " +
        "(non modifiables) ; le dictionnaire, un répertoire (clé → valeur) ; le set, " +
        "un sac sans doublons.",
      paragraphs: [
        "Liste [1, 2, 3] : ordonnée, modifiable. On ajoute (append), on accède par index (liste[0]).",
        "Tuple (1, 2) : ordonné, NON modifiable — idéal pour des données fixes (coordonnées, configuration).",
        "Dictionnaire {'temp': 23} : associe une clé à une valeur. Parfait pour décrire un capteur.",
        "Compréhension de liste : [v for v in releves if v > 30] construit une nouvelle liste de façon concise.",
      ],
    },
    why: {
      intro:
        "Choisir la bonne structure rend le code plus clair et plus rapide. Les " +
        "données de capteurs, de configuration ou d'API arrivent presque toujours " +
        "sous forme de listes et de dictionnaires.",
      cases: [
        "IoT : un relevé = un dict {'capteur': 'salon', 'temp': 23.4, 'heure': '12:00'}.",
        "API/JSON : les réponses sont des dictionnaires et des listes.",
        "Doublons : un set élimine automatiquement les capteurs en double.",
        "Filtrage : une compréhension de liste extrait les valeurs hautes en une ligne.",
      ],
    },
    codeExample: {
      title: 'Listes, dictionnaires et compréhensions',
      language: 'python',
      code: `releves = [21.5, 30.2, 19.8, 31.0]   # liste : ordonnée, modifiable
releves.append(25.0)                  # ajoute un élément

capteur = {                            # dictionnaire : clé -> valeur
    "nom": "salon",
    "temperatures": releves,
    "actif": True,
}
print(capteur["nom"])                  # accès par clé -> "salon"

# Compréhension de liste : extraire les valeurs > 30 en une ligne
alertes = [v for v in releves if v > 30]   # [30.2, 31.0]

# set : supprime les doublons automatiquement
capteurs = {"salon", "cave", "salon"}      # {"salon", "cave"}`,
      explanation:
        "La liste stocke des relevés modifiables ; le dictionnaire décrit un capteur " +
        "(clé → valeur) ; la compréhension [v for v in ... if ...] filtre élégamment ; " +
        "le set élimine les doublons.",
    },
    commonErrors: [
      {
        mistake: 'Accéder à une clé de dictionnaire absente avec []',
        why: "capteur['humidite'] lève une KeyError si la clé n'existe pas.",
        fix: 'Utilise .get() avec un défaut : capteur.get("humidite", 0).',
      },
      {
        mistake: 'Vouloir modifier un tuple',
        why: "Un tuple est immuable : tuple[0] = 5 lève une erreur.",
        fix: 'Utilise une liste si tu as besoin de modifier les éléments.',
      },
      {
        mistake: 'Écrire une boucle là où une compréhension suffit',
        why: "Plus long et moins lisible pour un simple filtrage/transformation.",
        fix: 'Préfère [f(x) for x in liste if condition] pour construire une liste.',
      },
    ],
    exercise: {
      type: 'python',
      brief: 'Écris une fonction qui filtre les relevés dépassant un seuil (compréhension de liste).',
      instructions: [
        'La fonction reçoit une liste de float et un seuil (float), renvoie une liste de float.',
        'Renvoie la liste des valeurs strictement supérieures au seuil.',
        'Utilise une compréhension de liste.',
        'Ajoute type hints et docstring.',
      ],
      language: 'python',
      starterCode: `def releves_hauts(releves, seuil):
    """Complète cette fonction."""
    pass
`,
      hints: [
        'Une compréhension : [v for v in releves if v > seuil].',
        'Tu peux renvoyer directement la compréhension avec return.',
        'Type hints : (releves: list[float], seuil: float) -> list[float].',
      ],
      solution: `def releves_hauts(releves: list[float], seuil: float) -> list[float]:
    """Filtre les relevés strictement supérieurs à un seuil.

    Args:
        releves: la liste des températures mesurées.
        seuil: la valeur de référence.

    Returns:
        La liste des relevés au-dessus du seuil.
    """
    return [v for v in releves if v > seuil]
`,
      tests: `def test_filtre_simple():
    assert releves_hauts([21.5, 30.2, 31.0], 30.0) == [30.2, 31.0]


def test_aucun():
    assert releves_hauts([10.0, 12.0], 30.0) == []


def test_liste_vide():
    assert releves_hauts([], 30.0) == []
`,
    },
    miniProject: {
      title: 'Registre de capteurs',
      goal: "Gérer une liste de capteurs (dictionnaires) : ajouter, rechercher par nom, filtrer les actifs.",
      steps: [
        'Représente chaque capteur par un dictionnaire (nom, type, actif, dernieres_mesures).',
        'Stocke-les dans une liste.',
        'Écris des fonctions pour ajouter, trouver par nom, et lister les capteurs actifs (compréhension).',
        'Utilise .get() pour les clés optionnelles et ajoute des tests pytest.',
      ],
    },
    checklist: [
      { id: 'get', label: 'J\'accède aux clés optionnelles avec .get()' },
      { id: 'structure', label: 'Je choisis la bonne structure (liste/dict/set/tuple)' },
      { id: 'comprehension', label: 'J\'utilise une compréhension pour filtrer/transformer' },
      { id: 'hints', label: 'Les fonctions sont typées et documentées' },
    ],
  },
}
