// Contenu Python — niveau 🟡 Intermédiaire.
// Exercices `type: 'python'` exécutés via Pyodide (tests pytest-like, stdlib uniquement).

export const pythonInter = {
  // ─────────────────────────────────────────────────────────────────────────
  'py-strings': {
    lesson: {
      analogy:
        "Une chaîne de caractères, c'est un collier de perles (les lettres). Python " +
        "offre plein d'outils pour le manipuler : couper, nettoyer, chercher un motif. " +
        "Les f-strings, elles, insèrent des valeurs directement dans le texte.",
      paragraphs: [
        "Les méthodes de str transforment le texte : .strip() enlève les espaces, .lower()/.upper(), .split() découpe, .replace() remplace.",
        "Les f-strings insèrent des variables : f\"{nom} : {valeur} °C\" — lisible et rapide.",
        "Le module re permet de chercher des motifs complexes (expressions régulières), par exemple extraire un nombre d'une ligne de capteur.",
        "Les chaînes sont immuables : chaque méthode renvoie une NOUVELLE chaîne, l'originale ne change pas.",
      ],
    },
    why: {
      intro:
        "Les données arrivent souvent en texte (logs, ports série, fichiers). Savoir les " +
        "nettoyer et en extraire l'information est une compétence quotidienne.",
      cases: [
        "IoT : extraire « 23.4 » d'une ligne « T:23.4;H:60 » envoyée par un capteur.",
        "Nettoyage : enlever espaces et casse incohérente d'une saisie utilisateur.",
        "Logs : repérer un motif d'erreur dans des milliers de lignes (re).",
        "Affichage : composer des messages lisibles avec les f-strings.",
      ],
    },
    codeExample: {
      title: 'Nettoyer et extraire avec les méthodes str',
      language: 'python',
      code: `ligne = "  T:23.4;H:60  "

propre = ligne.strip()          # enlève les espaces -> "T:23.4;H:60"
parties = propre.split(";")     # ['T:23.4', 'H:60']

# Extraire la valeur de température
temp_texte = parties[0].split(":")[1]   # "23.4"
temperature = float(temp_texte)         # 23.4

# f-string pour composer un message
print(f"Température : {temperature} °C")`,
      explanation:
        ".strip() nettoie, .split() découpe, et on convertit le morceau en float. La " +
        "f-string compose le message final. Les chaînes étant immuables, chaque méthode " +
        "renvoie une nouvelle chaîne.",
    },
    commonErrors: [
      {
        mistake: 'Croire qu\'une méthode modifie la chaîne d\'origine',
        why: "ligne.strip() ne change pas `ligne` ; il renvoie une nouvelle chaîne.",
        fix: 'Récupère le résultat : propre = ligne.strip().',
      },
      {
        mistake: 'Concaténer avec + au lieu d\'une f-string',
        why: '"x = " + str(valeur) + " unités" est lourd et source d\'erreurs de type.',
        fix: 'Utilise une f-string : f"x = {valeur} unités".',
      },
      {
        mistake: 'Oublier de convertir le texte en nombre',
        why: '"23.4" + 1 lève une erreur ; le texte n\'est pas un nombre.',
        fix: 'Convertis avec float() ou int() avant de calculer.',
      },
    ],
    exercise: {
      type: 'python',
      brief: 'Extrais la température d\'une ligne de capteur au format "T:23.4;H:60".',
      instructions: [
        'La fonction reçoit une ligne (str) et renvoie la température (float).',
        'Découpe sur ";" puis sur ":" pour isoler la valeur.',
        'Convertis le résultat en float.',
        'Ajoute type hints et docstring.',
      ],
      language: 'python',
      starterCode: `def extraire_temperature(ligne):
    """Complète cette fonction."""
    pass
`,
      hints: [
        'Nettoie avec .strip(), découpe avec .split(";").',
        'La première partie "T:23.4" se découpe sur ":" -> ["T", "23.4"].',
        'Convertis "23.4" avec float().',
      ],
      solution: `def extraire_temperature(ligne: str) -> float:
    """Extrait la température d'une ligne de capteur "T:23.4;H:60".

    Args:
        ligne: la ligne brute reçue du capteur.

    Returns:
        La température en °C.
    """
    partie_temp = ligne.strip().split(";")[0]
    return float(partie_temp.split(":")[1])
`,
      tests: `def test_extraction_simple():
    assert extraire_temperature("T:23.4;H:60") == 23.4


def test_avec_espaces():
    assert extraire_temperature("  T:18.0;H:55  ") == 18.0
`,
    },
    miniProject: {
      title: 'Parseur de trames de capteur',
      goal: "Transformer des lignes brutes de capteurs en dictionnaires exploitables.",
      steps: [
        'Découpe chaque trame en paires clé:valeur.',
        'Convertis les valeurs numériques (float/int).',
        'Utilise re pour gérer des formats variés.',
        'Gère les lignes mal formées sans planter.',
        'Ajoute des tests pytest.',
      ],
    },
    checklist: [
      { id: 'reassign', label: 'Je récupère le résultat des méthodes str' },
      { id: 'fstring', label: 'J\'utilise des f-strings pour composer du texte' },
      { id: 'convert', label: 'Je convertis le texte en nombre avant de calculer' },
      { id: 'hints', label: 'La fonction est typée et documentée' },
    ],
  },

  // ─────────────────────────────────────────────────────────────────────────
  'py-fichiers': {
    lesson: {
      analogy:
        "Lire/écrire un fichier, c'est ouvrir un tiroir, prendre ou ranger un document, " +
        "puis refermer. Le JSON est un format de document universel pour échanger des " +
        "données structurées (configuration, données de capteurs).",
      paragraphs: [
        "On ouvre un fichier avec with open(...) : le bloc with referme automatiquement, même en cas d'erreur.",
        "Le module json convertit entre texte JSON et objets Python : json.loads (texte → objet), json.dumps (objet → texte).",
        "Le module csv lit/écrit des tableaux ; pathlib gère les chemins de façon portable (Path).",
        "On gère le cas du fichier absent (FileNotFoundError) pour ne pas faire planter le programme.",
      ],
    },
    why: {
      intro:
        "Les programmes lisent et écrivent des fichiers en permanence : configuration, " +
        "données, exports. Le JSON est le format d'échange numéro un.",
      cases: [
        "Configuration : charger des réglages depuis un fichier JSON.",
        "IoT : enregistrer l'historique des relevés dans un CSV.",
        "API : les réponses sont du JSON à parser.",
        "Robustesse : gérer proprement un fichier manquant.",
      ],
    },
    codeExample: {
      title: 'Lire un JSON et gérer l\'absence de clé',
      language: 'python',
      code: `import json

config_texte = '{"seuil": 30, "unite": "C"}'

# json.loads : texte JSON -> dictionnaire Python
config = json.loads(config_texte)

# .get() évite une erreur si la clé est absente
seuil = config.get("seuil", 25)      # 30
humidite = config.get("humidite", 0)  # 0 (clé absente -> défaut)

# Écrire un fichier (referme tout seul grâce à with)
# with open("config.json", "w") as f:
#     json.dump(config, f)`,
      explanation:
        "json.loads transforme le texte JSON en dictionnaire. .get(clé, défaut) lit une " +
        "valeur sans planter si la clé manque. with open referme le fichier automatiquement.",
    },
    commonErrors: [
      {
        mistake: 'Oublier de fermer le fichier (ne pas utiliser with)',
        why: "Le fichier reste ouvert : fuites de ressources, données non écrites.",
        fix: 'Utilise toujours with open(...) as f: le fichier se referme seul.',
      },
      {
        mistake: 'Accéder à une clé JSON absente avec []',
        why: "config['humidite'] lève une KeyError si la clé manque.",
        fix: 'Utilise .get("clé", défaut).',
      },
      {
        mistake: 'Ne pas gérer le fichier manquant',
        why: "Un FileNotFoundError fait planter le programme.",
        fix: 'Entoure d\'un try/except FileNotFoundError.',
      },
    ],
    exercise: {
      type: 'python',
      brief: 'Lis un seuil depuis une configuration JSON, avec une valeur par défaut.',
      instructions: [
        'La fonction reçoit une chaîne JSON et renvoie le seuil (int).',
        'Parse le JSON avec json.loads.',
        'Renvoie la valeur de "seuil", ou 25 si la clé est absente.',
        'Ajoute type hints et docstring.',
      ],
      language: 'python',
      starterCode: `import json


def lire_seuil(config_json):
    """Complète cette fonction."""
    pass
`,
      hints: [
        'config = json.loads(config_json).',
        'Utilise config.get("seuil", 25).',
        'Type hints : (config_json: str) -> int.',
      ],
      solution: `import json


def lire_seuil(config_json: str) -> int:
    """Lit le seuil d'alerte depuis une configuration JSON.

    Args:
        config_json: la configuration sous forme de texte JSON.

    Returns:
        Le seuil, ou 25 si la clé est absente.
    """
    config = json.loads(config_json)
    return config.get("seuil", 25)
`,
      tests: `def test_seuil_present():
    assert lire_seuil('{"seuil": 30}') == 30


def test_seuil_absent():
    assert lire_seuil('{"unite": "C"}') == 25
`,
    },
    miniProject: {
      title: 'Journal de relevés en CSV/JSON',
      goal: "Enregistrer et relire l'historique des relevés d'un capteur dans un fichier.",
      steps: [
        'Écris les relevés dans un fichier JSON (ou CSV).',
        'Relis le fichier et calcule des statistiques.',
        'Gère le cas du fichier absent (première exécution).',
        'Utilise pathlib pour les chemins.',
        'Ajoute des tests pytest (avec un fichier temporaire).',
      ],
    },
    checklist: [
      { id: 'with', label: 'J\'ouvre les fichiers avec with' },
      { id: 'get', label: 'J\'utilise .get() pour les clés optionnelles' },
      { id: 'missing', label: 'Je gère le fichier manquant' },
      { id: 'hints', label: 'La fonction est typée et documentée' },
    ],
  },

  // ─────────────────────────────────────────────────────────────────────────
  'py-modules': {
    lesson: {
      analogy:
        "Un module, c'est un tiroir rangé : tu mets des fonctions liées ensemble (les " +
        "maths d'un côté, les capteurs de l'autre) et tu les importes quand tu en as " +
        "besoin. Un package, c'est une commode de plusieurs tiroirs.",
      paragraphs: [
        "Un module est simplement un fichier .py ; on importe ses fonctions avec import ou from module import fonction.",
        "La bibliothèque standard regorge de modules prêts à l'emploi : math, json, datetime, random…",
        "Un package est un dossier de modules contenant un fichier __init__.py qui le signale à Python.",
        "Bien découper en modules rend le code réutilisable, testable et facile à naviguer.",
      ],
    },
    why: {
      intro:
        "Organiser le code en modules est indispensable dès qu'un projet grossit. C'est " +
        "la base d'un code maintenable et réutilisable.",
      cases: [
        "Réutilisation : un module conversions.py importé dans plusieurs scripts.",
        "Bibliothèque standard : math, datetime… évitent de réinventer la roue.",
        "Structure : un package par domaine (capteurs, réseau, stockage).",
        "Tests : un module isolé se teste facilement.",
      ],
    },
    codeExample: {
      title: 'Importer et utiliser un module de la stdlib',
      language: 'python',
      code: `import math
from datetime import datetime

def aire_disque(rayon: float) -> float:
    """Calcule l'aire d'un disque avec la constante pi du module math."""
    return math.pi * rayon ** 2

# from ... import ... pour n'importer que ce qu'on utilise
maintenant = datetime.now()
print(aire_disque(2))   # 12.566...`,
      explanation:
        "import math donne accès à math.pi ; from datetime import datetime importe une " +
        "classe précise. On réutilise du code éprouvé de la bibliothèque standard.",
    },
    commonErrors: [
      {
        mistake: 'Utiliser from module import *',
        why: "On ne sait plus d'où viennent les noms : conflits et code illisible.",
        fix: 'Importe explicitement ce dont tu as besoin : from math import pi.',
      },
      {
        mistake: 'Créer des imports circulaires (A importe B qui importe A)',
        why: "Python n'arrive pas à charger les modules : erreur d'import.",
        fix: 'Réorganise le code pour casser le cycle (extraire le commun).',
      },
      {
        mistake: 'Oublier __init__.py dans un package (selon le contexte)',
        why: "Le dossier peut ne pas être reconnu comme package.",
        fix: 'Ajoute un __init__.py (même vide) pour structurer un package.',
      },
    ],
    exercise: {
      type: 'python',
      brief: 'Utilise le module math pour calculer l\'aire d\'un disque.',
      instructions: [
        'Importe le module math.',
        'La fonction reçoit un rayon (float) et renvoie l\'aire (float).',
        'Utilise math.pi.',
        'Ajoute type hints et docstring.',
      ],
      language: 'python',
      starterCode: `import math


def aire_disque(rayon):
    """Complète cette fonction."""
    pass
`,
      hints: [
        'La formule : pi × rayon².',
        'En Python : math.pi * rayon ** 2.',
        'Type hints : (rayon: float) -> float.',
      ],
      solution: `import math


def aire_disque(rayon: float) -> float:
    """Calcule l'aire d'un disque.

    Args:
        rayon: le rayon du disque.

    Returns:
        L'aire du disque (pi × rayon²).
    """
    return math.pi * rayon ** 2
`,
      tests: `import math


def test_aire_rayon_1():
    assert aire_disque(1) == math.pi


def test_aire_rayon_2():
    assert round(aire_disque(2), 2) == 12.57
`,
    },
    miniProject: {
      title: 'Package « capteurs »',
      goal: "Organiser un projet IoT en package avec des modules dédiés.",
      steps: [
        'Crée un dossier capteurs/ avec __init__.py.',
        'Sépare en modules : lecture.py, conversion.py, stockage.py.',
        'Importe proprement entre modules.',
        'Réutilise des modules stdlib (json, datetime).',
        'Ajoute des tests par module.',
      ],
    },
    checklist: [
      { id: 'explicit', label: 'Les imports sont explicites (pas de import *)' },
      { id: 'no-cycle', label: 'Aucun import circulaire' },
      { id: 'structure', label: 'Le code est découpé en modules cohérents' },
      { id: 'stdlib', label: 'Je réutilise la bibliothèque standard' },
    ],
  },

  // ─────────────────────────────────────────────────────────────────────────
  'py-erreurs': {
    lesson: {
      analogy:
        "Gérer les erreurs, c'est prévoir les imprévus : un capteur qui renvoie une " +
        "valeur absurde, un fichier manquant. Plutôt que de laisser le programme " +
        "s'écraser, on attrape le problème (try/except) et on réagit proprement.",
      paragraphs: [
        "try/except entoure le code risqué : si une erreur survient, on l'attrape au lieu de planter.",
        "finally s'exécute toujours (nettoyage) ; on peut attraper des types d'erreurs précis (except ValueError).",
        "On peut créer ses propres exceptions (class MonErreur(Exception)) pour exprimer des erreurs métier claires.",
        "logging enregistre proprement les erreurs (avec contexte), bien mieux que des print.",
      ],
    },
    why: {
      intro:
        "Un programme robuste anticipe ce qui peut mal tourner. Bien gérer les erreurs " +
        "fait la différence entre un script fragile et un logiciel fiable.",
      cases: [
        "IoT : ignorer une mesure aberrante sans arrêter la collecte.",
        "Fichiers : réagir à un fichier de config absent.",
        "Réseau : réessayer un appel API qui échoue.",
        "Clarté : une exception métier explicite (CapteurDeconnecte) aide au diagnostic.",
      ],
    },
    codeExample: {
      title: 'Exception personnalisée et try/except',
      language: 'python',
      code: `class MesureInvalide(Exception):
    """Erreur métier : une mesure hors des bornes physiques."""


def valider(valeur: float) -> float:
    """Valide une mesure de température plausible."""
    if not -50 <= valeur <= 100:
        raise MesureInvalide(f"Mesure aberrante : {valeur}")
    return valeur


try:
    valider(200)
except MesureInvalide as erreur:
    print(f"Ignorée : {erreur}")   # on réagit sans planter`,
      explanation:
        "On définit une exception métier claire (MesureInvalide), on la lève quand la " +
        "donnée est aberrante, et on l'attrape avec try/except pour réagir proprement.",
    },
    commonErrors: [
      {
        mistake: 'Attraper toutes les erreurs avec un except nu (except:)',
        why: "On masque des bugs réels et on rend le diagnostic impossible.",
        fix: 'Attrape un type précis : except ValueError, except FileNotFoundError…',
      },
      {
        mistake: 'Avaler l\'erreur silencieusement (pass)',
        why: "Le problème disparaît sans trace : impossible à diagnostiquer.",
        fix: 'Logge l\'erreur (logging) ou réagis explicitement.',
      },
      {
        mistake: 'Utiliser les exceptions pour le flux normal',
        why: "C'est lent et illisible.",
        fix: 'Réserve les exceptions aux cas réellement exceptionnels.',
      },
    ],
    exercise: {
      type: 'python',
      brief: 'Valide une mesure de température et lève une erreur si elle est aberrante.',
      instructions: [
        'La fonction reçoit une valeur (float) et la renvoie si elle est valide.',
        'Une mesure est valide entre -50 et 100 inclus.',
        'Sinon, lève une erreur (ValueError ou exception personnalisée).',
        'Ajoute type hints et docstring.',
      ],
      language: 'python',
      starterCode: `def valider_mesure(valeur):
    """Complète cette fonction."""
    pass
`,
      hints: [
        'Teste la plage : if not -50 <= valeur <= 100:',
        'Lève l\'erreur : raise ValueError("...").',
        'Sinon, renvoie la valeur.',
      ],
      solution: `def valider_mesure(valeur: float) -> float:
    """Valide une mesure de température plausible.

    Args:
        valeur: la température mesurée (en °C).

    Returns:
        La valeur si elle est dans la plage [-50, 100].

    Raises:
        ValueError: si la mesure est hors des bornes physiques.
    """
    if not -50 <= valeur <= 100:
        raise ValueError(f"Mesure aberrante : {valeur}")
    return valeur
`,
      tests: `import pytest


def test_mesure_valide():
    assert valider_mesure(23.0) == 23.0


def test_mesure_aberrante():
    with pytest.raises(Exception):
        valider_mesure(200)
`,
    },
    miniProject: {
      title: 'Collecteur de mesures robuste',
      goal: "Collecter des mesures en ignorant proprement les valeurs aberrantes, avec logs.",
      steps: [
        'Crée une exception métier MesureInvalide.',
        'Valide chaque mesure et attrape les erreurs.',
        'Logge les mesures rejetées (module logging).',
        'Continue la collecte malgré les erreurs.',
        'Ajoute des tests pour les cas valides et invalides.',
      ],
    },
    checklist: [
      { id: 'specific', label: 'J\'attrape des types d\'erreurs précis' },
      { id: 'no-silent', label: 'Je ne masque pas les erreurs silencieusement' },
      { id: 'logging', label: 'Les erreurs sont loggées avec contexte' },
      { id: 'custom', label: 'Les erreurs métier ont des exceptions claires' },
    ],
  },

  // ─────────────────────────────────────────────────────────────────────────
  'py-poo': {
    lesson: {
      analogy:
        "Une classe, c'est un moule à gâteaux ; un objet, c'est un gâteau fait avec ce " +
        "moule. La classe Capteur définit ce qu'EST un capteur (un nom, une unité) et ce " +
        "qu'il SAIT FAIRE (se décrire) ; chaque capteur concret est un objet de cette classe.",
      paragraphs: [
        "Une classe regroupe des données (attributs) et des comportements (méthodes) autour d'un concept.",
        "__init__ est le constructeur : il initialise les attributs au moment de créer l'objet.",
        "self désigne l'objet courant : self.nom est l'attribut nom de CET objet.",
        "On crée un objet (instance) en appelant la classe : capteur = Capteur('salon', 'C').",
      ],
    },
    why: {
      intro:
        "La POO modélise le monde réel (un capteur, un utilisateur, une commande) en " +
        "objets cohérents. C'est la base de la plupart des grandes applications.",
      cases: [
        "Modélisation : un Capteur, un Utilisateur, un Compte bancaire.",
        "Encapsulation : regrouper données et comportements liés.",
        "Réutilisation : créer autant d'objets qu'on veut depuis une classe.",
        "Lisibilité : capteur.lire() est plus clair qu'une fonction isolée.",
      ],
    },
    codeExample: {
      title: 'Une classe Capteur',
      language: 'python',
      code: `class Capteur:
    """Représente un capteur avec un nom et une unité."""

    def __init__(self, nom: str, unite: str) -> None:
        # self.x : attribut propre à CET objet
        self.nom = nom
        self.unite = unite

    def decrire(self) -> str:
        """Renvoie une description lisible du capteur."""
        return f"{self.nom} ({self.unite})"


capteur = Capteur("salon", "C")   # création d'un objet
print(capteur.decrire())          # "salon (C)"`,
      explanation:
        "__init__ initialise les attributs avec self. La méthode decrire() utilise ces " +
        "attributs. On crée un objet en appelant la classe, puis on appelle ses méthodes.",
    },
    commonErrors: [
      {
        mistake: 'Oublier self dans la définition des méthodes',
        why: "Sans self, la méthode ne peut pas accéder aux attributs de l'objet.",
        fix: 'Chaque méthode d\'instance prend self comme premier paramètre.',
      },
      {
        mistake: 'Confondre attribut de classe et attribut d\'instance',
        why: "Un attribut défini hors __init__ est partagé par toutes les instances.",
        fix: 'Initialise les attributs propres à chaque objet dans __init__ avec self.',
      },
      {
        mistake: 'Tout mettre dans une seule classe géante',
        why: "Difficile à comprendre et à maintenir.",
        fix: 'Une classe = un concept clair. Découpe si elle fait trop de choses.',
      },
    ],
    exercise: {
      type: 'python',
      brief: 'Crée une classe Capteur avec un constructeur et une méthode.',
      instructions: [
        'Définis une classe Capteur avec __init__(self, nom, unite).',
        'Stocke nom et unite comme attributs.',
        'Ajoute une méthode decrire() qui renvoie "nom (unite)".',
      ],
      language: 'python',
      starterCode: `class Capteur:
    """Complète cette classe."""

    def __init__(self, nom, unite):
        pass
`,
      hints: [
        'Dans __init__ : self.nom = nom et self.unite = unite.',
        'La méthode : def decrire(self): ...',
        'Renvoie une f-string : f"{self.nom} ({self.unite})".',
      ],
      solution: `class Capteur:
    """Représente un capteur avec un nom et une unité."""

    def __init__(self, nom: str, unite: str) -> None:
        self.nom = nom
        self.unite = unite

    def decrire(self) -> str:
        """Renvoie une description lisible du capteur."""
        return f"{self.nom} ({self.unite})"
`,
      tests: `def test_attributs():
    c = Capteur("salon", "C")
    assert c.nom == "salon"
    assert c.unite == "C"


def test_decrire():
    assert Capteur("cave", "C").decrire() == "cave (C)"
`,
    },
    miniProject: {
      title: 'Modéliser un parc de capteurs',
      goal: "Représenter des capteurs en objets et gérer leurs mesures.",
      steps: [
        'Crée une classe Capteur avec nom, unité et un historique de mesures.',
        'Ajoute des méthodes : ajouter_mesure, moyenne, derniere.',
        'Gère le cas « aucune mesure » proprement.',
        'Crée plusieurs objets et compare-les.',
        'Ajoute des tests pour chaque méthode.',
      ],
    },
    checklist: [
      { id: 'self', label: 'Les méthodes prennent self' },
      { id: 'init', label: 'Les attributs d\'instance sont initialisés dans __init__' },
      { id: 'single', label: 'Chaque classe modélise un seul concept' },
      { id: 'hints', label: 'Les méthodes sont typées et documentées' },
    ],
  },

  // ─────────────────────────────────────────────────────────────────────────
  'py-poo-avance': {
    lesson: {
      analogy:
        "L'héritage, c'est une famille : un CapteurTemperature EST un Capteur, il hérite " +
        "de ses caractéristiques mais ajoute les siennes. Le polymorphisme, c'est que " +
        "chaque type de capteur peut « se décrire » à sa façon, tout en répondant au " +
        "même appel.",
      paragraphs: [
        "Une classe peut hériter d'une autre : class CapteurTemp(Capteur) reprend tout et peut ajouter/redéfinir.",
        "Le polymorphisme : différentes classes répondent à la même méthode (decrire()) chacune à sa manière.",
        "__str__ définit l'affichage lisible d'un objet (print) ; __repr__ une représentation technique.",
        "L'encapsulation : on regroupe données et logique, et on signale le « privé » par une convention (_attribut).",
      ],
    },
    why: {
      intro:
        "L'héritage et le polymorphisme évitent la duplication et modélisent des " +
        "hiérarchies naturelles (types de capteurs, de comptes, d'utilisateurs).",
      cases: [
        "Hiérarchies : CapteurTemp, CapteurHumidite héritent de Capteur.",
        "Polymorphisme : traiter une liste de capteurs variés uniformément.",
        "Affichage : __str__ donne un print lisible pour le debug.",
        "DRY : factoriser le commun dans la classe parente.",
      ],
    },
    codeExample: {
      title: 'Héritage et __str__',
      language: 'python',
      code: `class Capteur:
    def __init__(self, nom: str) -> None:
        self.nom = nom

    def __str__(self) -> str:
        return f"Capteur({self.nom})"


class CapteurTemperature(Capteur):
    """Hérite de Capteur et ajoute une unité."""

    def __init__(self, nom: str) -> None:
        super().__init__(nom)   # appelle le constructeur parent
        self.unite = "°C"

    def __str__(self) -> str:
        return f"{self.nom} en {self.unite}"


print(CapteurTemperature("salon"))   # "salon en °C"`,
      explanation:
        "CapteurTemperature hérite de Capteur ; super().__init__ réutilise le constructeur " +
        "parent ; __str__ est redéfini (polymorphisme) pour un affichage propre.",
    },
    commonErrors: [
      {
        mistake: 'Oublier super().__init__() dans la sous-classe',
        why: "Les attributs de la classe parente ne sont pas initialisés.",
        fix: 'Appelle super().__init__(...) au début du __init__ de l\'enfant.',
      },
      {
        mistake: 'Abuser de l\'héritage profond',
        why: "Des hiérarchies à 5 niveaux deviennent incompréhensibles.",
        fix: 'Préfère la composition quand l\'héritage n\'est pas naturel.',
      },
      {
        mistake: 'Confondre __str__ et __repr__',
        why: "__str__ est pour l'humain, __repr__ pour le debug : les inverser trompe.",
        fix: '__str__ = lisible (print) ; __repr__ = sans ambiguïté pour le développeur.',
      },
    ],
    exercise: {
      type: 'python',
      brief: 'Crée une sous-classe CapteurTemperature qui hérite de Capteur.',
      instructions: [
        'CapteurTemperature hérite de Capteur (donnée fournie dans le starter).',
        'Appelle super().__init__ dans le constructeur.',
        'Ajoute un attribut unite = "°C".',
        'Redéfinis __str__ pour renvoyer "nom en °C".',
      ],
      language: 'python',
      starterCode: `class Capteur:
    def __init__(self, nom):
        self.nom = nom


class CapteurTemperature(Capteur):
    """Complète cette classe."""
    pass
`,
      hints: [
        'def __init__(self, nom): super().__init__(nom).',
        'self.unite = "°C".',
        'def __str__(self): return f"{self.nom} en {self.unite}".',
      ],
      solution: `class Capteur:
    def __init__(self, nom):
        self.nom = nom


class CapteurTemperature(Capteur):
    """Capteur de température, hérite de Capteur."""

    def __init__(self, nom: str) -> None:
        super().__init__(nom)
        self.unite = "°C"

    def __str__(self) -> str:
        return f"{self.nom} en {self.unite}"
`,
      tests: `def test_heritage():
    c = CapteurTemperature("salon")
    assert isinstance(c, Capteur)
    assert c.nom == "salon"


def test_str():
    assert str(CapteurTemperature("cave")) == "cave en °C"
`,
    },
    miniProject: {
      title: 'Hiérarchie de capteurs polymorphes',
      goal: "Modéliser plusieurs types de capteurs partageant une base commune.",
      steps: [
        'Crée une classe de base Capteur.',
        'Crée des sous-classes (température, humidité) avec super().',
        'Redéfinis __str__ pour chaque type.',
        'Traite une liste de capteurs variés uniformément (polymorphisme).',
        'Ajoute des tests vérifiant isinstance et l\'affichage.',
      ],
    },
    checklist: [
      { id: 'super', label: 'super().__init__ est appelé dans les sous-classes' },
      { id: 'shallow', label: 'La hiérarchie d\'héritage reste peu profonde' },
      { id: 'str', label: '__str__ donne un affichage lisible' },
      { id: 'poly', label: 'Le polymorphisme évite les if sur le type' },
    ],
  },

  // ─────────────────────────────────────────────────────────────────────────
  'py-decorateurs': {
    lesson: {
      analogy:
        "Un décorateur, c'est un emballage cadeau pour une fonction : il ajoute un " +
        "comportement (vérifier, mesurer le temps, arrondir le résultat) sans toucher au " +
        "contenu de la fonction. On l'applique avec @nom_du_decorateur.",
      paragraphs: [
        "Un décorateur est une fonction qui prend une fonction et en renvoie une version « enrichie ».",
        "On l'applique avec la syntaxe @decorateur juste au-dessus de la fonction.",
        "Python fournit des décorateurs intégrés : @property (accès contrôlé), @staticmethod, @classmethod.",
        "*args et **kwargs permettent au décorateur d'envelopper n'importe quelle fonction.",
      ],
    },
    why: {
      intro:
        "Les décorateurs factorisent des comportements transversaux (logs, validation, " +
        "cache, mesure de temps) sans polluer la logique métier.",
      cases: [
        "Logs : tracer automatiquement les appels d'une fonction.",
        "Validation : vérifier les arguments avant exécution.",
        "Performance : mesurer le temps d'exécution (profiling).",
        "@property : exposer un calcul comme un attribut.",
      ],
    },
    codeExample: {
      title: 'Un décorateur qui arrondit le résultat',
      language: 'python',
      code: `def arrondir(fonction):
    """Décorateur : arrondit le résultat à 1 décimale."""
    def wrapper(*args, **kwargs):
        resultat = fonction(*args, **kwargs)
        return round(resultat, 1)
    return wrapper


@arrondir
def moyenne(a: float, b: float) -> float:
    return (a + b) / 2


print(moyenne(1, 2.34))   # 1.7 (au lieu de 1.67)`,
      explanation:
        "arrondir reçoit une fonction et renvoie wrapper, qui appelle la fonction puis " +
        "arrondit. @arrondir applique cet emballage. *args/**kwargs rendent le décorateur " +
        "universel.",
    },
    commonErrors: [
      {
        mistake: 'Oublier *args/**kwargs dans le wrapper',
        why: "Le décorateur ne marche qu'avec un nombre fixe d'arguments.",
        fix: 'Utilise def wrapper(*args, **kwargs) pour envelopper toute fonction.',
      },
      {
        mistake: 'Oublier de renvoyer le résultat de la fonction',
        why: "La fonction décorée renvoie None.",
        fix: 'Stocke et renvoie le résultat de fonction(*args, **kwargs).',
      },
      {
        mistake: 'Rendre le décorateur trop « magique »',
        why: "Un décorateur qui change trop de choses devient imprévisible.",
        fix: 'Garde un décorateur simple, avec une responsabilité claire.',
      },
    ],
    exercise: {
      type: 'python',
      brief: 'Écris un décorateur qui arrondit le résultat d\'une fonction à 1 décimale.',
      instructions: [
        'Définis un décorateur arrondir(fonction).',
        'Le wrapper appelle la fonction et arrondit le résultat à 1 décimale.',
        'Utilise *args et **kwargs.',
      ],
      language: 'python',
      starterCode: `def arrondir(fonction):
    """Complète ce décorateur."""
    pass
`,
      hints: [
        'def wrapper(*args, **kwargs): ...',
        'resultat = fonction(*args, **kwargs).',
        'return round(resultat, 1) ; puis return wrapper.',
      ],
      solution: `def arrondir(fonction):
    """Décorateur : arrondit le résultat à 1 décimale."""
    def wrapper(*args, **kwargs):
        return round(fonction(*args, **kwargs), 1)
    return wrapper
`,
      tests: `def test_arrondit_le_resultat():
    @arrondir
    def double(x):
        return x * 2

    assert double(1.234) == 2.5


def test_fonctionne_avec_plusieurs_args():
    @arrondir
    def somme(a, b):
        return a + b

    assert somme(1.11, 2.22) == 3.3
`,
    },
    miniProject: {
      title: 'Boîte à décorateurs utilitaires',
      goal: "Créer des décorateurs réutilisables : mesure de temps, validation, log.",
      steps: [
        'Écris un décorateur @chrono qui mesure le temps d\'exécution.',
        'Écris un décorateur @valider_positif qui rejette les arguments négatifs.',
        'Utilise *args/**kwargs partout.',
        'Combine plusieurs décorateurs sur une même fonction.',
        'Ajoute des tests pour chaque décorateur.',
      ],
    },
    checklist: [
      { id: 'kwargs', label: 'Le wrapper utilise *args/**kwargs' },
      { id: 'return', label: 'Le wrapper renvoie le résultat de la fonction' },
      { id: 'simple', label: 'Chaque décorateur a une responsabilité claire' },
      { id: 'tests', label: 'Les décorateurs sont testés' },
    ],
  },

  // ─────────────────────────────────────────────────────────────────────────
  'py-generateurs': {
    lesson: {
      analogy:
        "Un générateur, c'est un distributeur qui produit les valeurs une par une, à la " +
        "demande, au lieu de tout fabriquer d'avance. Idéal pour des flux de données " +
        "énormes (relevés en continu) qu'on ne veut pas charger entièrement en mémoire.",
      paragraphs: [
        "Une fonction qui utilise yield (au lieu de return) devient un générateur : elle produit des valeurs à la demande.",
        "À chaque next(), le générateur reprend là où il s'était arrêté, en gardant son état.",
        "C'est « paresseux » (lazy) : les valeurs ne sont calculées que quand on les demande, ce qui économise la mémoire.",
        "Une expression génératrice (x for x in ...) est une version concise, sans définir de fonction.",
      ],
    },
    why: {
      intro:
        "Les générateurs traitent des flux potentiellement infinis ou très volumineux " +
        "sans saturer la mémoire — crucial pour des données de capteurs en continu.",
      cases: [
        "IoT : traiter un flux de relevés en continu, un par un.",
        "Gros fichiers : lire ligne par ligne sans tout charger.",
        "Pipelines : enchaîner des transformations paresseuses.",
        "Mémoire : économiser quand on n'a pas besoin de tout d'un coup.",
      ],
    },
    codeExample: {
      title: 'Un générateur de nombres pairs',
      language: 'python',
      code: `def nombres_pairs(limite: int):
    """Génère les nombres pairs de 0 à limite (exclu), un par un."""
    for n in range(limite):
        if n % 2 == 0:
            yield n   # produit une valeur et met en pause


# On consomme à la demande
for pair in nombres_pairs(6):
    print(pair)        # 0, 2, 4

# Ou on matérialise en liste si besoin
print(list(nombres_pairs(6)))   # [0, 2, 4]`,
      explanation:
        "yield produit une valeur puis met la fonction en pause. Le générateur ne calcule " +
        "rien tant qu'on ne demande pas la valeur suivante : c'est paresseux et économe.",
    },
    commonErrors: [
      {
        mistake: 'Croire qu\'un générateur se parcourt deux fois',
        why: "Un générateur est épuisé après un parcours : le second est vide.",
        fix: 'Recrée le générateur, ou matérialise en liste si tu dois reparcourir.',
      },
      {
        mistake: 'Utiliser return au lieu de yield',
        why: "Avec return, ce n'est plus un générateur mais une fonction normale.",
        fix: 'Utilise yield pour produire les valeurs une par une.',
      },
      {
        mistake: 'Tout matérialiser en liste alors qu\'un flux suffit',
        why: "On perd l'avantage mémoire du générateur.",
        fix: 'Garde le générateur paresseux tant que possible.',
      },
    ],
    exercise: {
      type: 'python',
      brief: 'Écris un générateur qui produit les nombres pairs jusqu\'à une limite.',
      instructions: [
        'La fonction reçoit une limite (int).',
        'Elle produit (yield) les nombres pairs de 0 à limite (exclu).',
        'Utilise yield, pas return.',
      ],
      language: 'python',
      starterCode: `def nombres_pairs(limite):
    """Complète ce générateur."""
    pass
`,
      hints: [
        'Parcours range(limite) avec une boucle for.',
        'Si n % 2 == 0, alors yield n.',
        'Pas de return : c\'est yield qui produit les valeurs.',
      ],
      solution: `def nombres_pairs(limite: int):
    """Génère les nombres pairs de 0 à limite (exclu).

    Args:
        limite: la borne supérieure (exclue).

    Yields:
        Les nombres pairs, un par un.
    """
    for n in range(limite):
        if n % 2 == 0:
            yield n
`,
      tests: `def test_pairs_jusqu_6():
    assert list(nombres_pairs(6)) == [0, 2, 4]


def test_pairs_jusqu_1():
    assert list(nombres_pairs(1)) == [0]
`,
    },
    miniProject: {
      title: 'Pipeline de traitement de flux',
      goal: "Traiter un flux de relevés paresseusement (filtrer, transformer) sans tout charger.",
      steps: [
        'Crée un générateur qui produit des relevés simulés.',
        'Chaîne des générateurs pour filtrer (valeurs valides) et transformer.',
        'Consomme le flux un élément à la fois.',
        'Compare l\'usage mémoire avec une approche « tout en liste ».',
        'Ajoute des tests sur les générateurs.',
      ],
    },
    checklist: [
      { id: 'yield', label: 'J\'utilise yield pour produire les valeurs' },
      { id: 'once', label: 'Je tiens compte qu\'un générateur s\'épuise' },
      { id: 'lazy', label: 'Je garde le traitement paresseux quand c\'est utile' },
      { id: 'hints', label: 'Le générateur est typé et documenté' },
    ],
  },
}
