// Contenu Python — niveau 🟠 Avancé.
// Exercices `type: 'python'` exécutés via Pyodide (stdlib uniquement).

export const pythonAvance = {
  // ─────────────────────────────────────────────────────────────────────────
  'py-fonctionnel': {
    lesson: {
      analogy:
        "La programmation fonctionnelle, c'est traiter des données comme sur une chaîne " +
        "de montage : map applique une transformation à chaque élément, filter ne garde " +
        "que ceux qui passent un test, et lambda est une mini-fonction jetable.",
      paragraphs: [
        "map(fonction, iterable) applique une fonction à chaque élément ; filter(test, iterable) ne garde que ceux qui passent le test.",
        "lambda crée une petite fonction anonyme en une ligne : lambda x: x * 2.",
        "reduce (module functools) combine tous les éléments en une seule valeur (somme, produit).",
        "En Python, une compréhension de liste est souvent plus lisible que map/filter — à choisir selon le cas.",
      ],
    },
    why: {
      intro:
        "Le style fonctionnel rend les transformations de données concises et sans effets " +
        "de bord, donc plus faciles à raisonner et à tester.",
      cases: [
        "Données : transformer une liste de relevés en une autre (conversion d'unités).",
        "Filtrage : ne garder que les mesures valides.",
        "Agrégation : reduce pour calculer un total ou un produit.",
        "Lisibilité : des transformations exprimées clairement, étape par étape.",
      ],
    },
    codeExample: {
      title: 'map, filter et lambda',
      language: 'python',
      code: `releves = [21.0, 30.5, 18.0, 31.2]

# filter : ne garder que les valeurs > 30
hautes = filter(lambda v: v > 30, releves)

# map : convertir chaque valeur (ici, en entier)
arrondies = map(lambda v: round(v), releves)

# On matérialise en liste pour voir le résultat
print(list(hautes))     # [30.5, 31.2]
print(list(arrondies))  # [21, 30, 18, 31]`,
      explanation:
        "filter garde les éléments qui passent le test (lambda v: v > 30) ; map applique " +
        "une transformation à chacun. lambda crée la mini-fonction sur place. list() " +
        "matérialise le résultat.",
    },
    commonErrors: [
      {
        mistake: 'Oublier que map/filter renvoient un itérateur, pas une liste',
        why: "print(map(...)) affiche un objet, pas les valeurs.",
        fix: 'Entoure de list(...) si tu veux une liste.',
      },
      {
        mistake: 'Écrire des lambdas trop complexes',
        why: "Une lambda sur 3 lignes devient illisible.",
        fix: 'Au-delà d\'une expression simple, écris une vraie fonction nommée.',
      },
      {
        mistake: 'Utiliser map/filter là où une compréhension serait plus claire',
        why: "Le code devient moins lisible pour les autres.",
        fix: 'Préfère [f(x) for x in liste if cond] quand c\'est plus parlant.',
      },
    ],
    exercise: {
      type: 'python',
      brief: 'Renvoie les carrés des nombres pairs d\'une liste, en style fonctionnel.',
      instructions: [
        'La fonction reçoit une liste de nombres et renvoie une liste.',
        'Garde les nombres pairs (filter).',
        'Élève chacun au carré (map).',
        'Utilise lambda et renvoie une liste.',
      ],
      language: 'python',
      starterCode: `def carres_pairs(nombres):
    """Complète cette fonction."""
    pass
`,
      hints: [
        'filter(lambda n: n % 2 == 0, nombres) garde les pairs.',
        'map(lambda n: n ** 2, ...) élève au carré.',
        'Entoure le tout de list(...).',
      ],
      solution: `def carres_pairs(nombres: list[int]) -> list[int]:
    """Renvoie les carrés des nombres pairs.

    Args:
        nombres: la liste de nombres à traiter.

    Returns:
        La liste des carrés des nombres pairs.
    """
    return list(map(lambda n: n ** 2, filter(lambda n: n % 2 == 0, nombres)))
`,
      tests: `def test_carres_pairs():
    assert carres_pairs([1, 2, 3, 4]) == [4, 16]


def test_aucun_pair():
    assert carres_pairs([1, 3, 5]) == []
`,
    },
    miniProject: {
      title: 'Pipeline de transformation de données',
      goal: "Transformer une liste de relevés bruts en données prêtes à l'analyse, en style fonctionnel.",
      steps: [
        'Filtre les relevés invalides avec filter.',
        'Convertis les unités avec map.',
        'Agrège (moyenne, total) avec reduce ou sum.',
        'Compare avec une version en compréhensions de liste.',
        'Ajoute des tests pytest.',
      ],
    },
    checklist: [
      { id: 'list', label: 'Je matérialise map/filter avec list() au besoin' },
      { id: 'simple-lambda', label: 'Mes lambdas restent simples' },
      { id: 'readable', label: 'Je choisis map/filter ou compréhension selon la lisibilité' },
      { id: 'hints', label: 'La fonction est typée et documentée' },
    ],
  },

  // ─────────────────────────────────────────────────────────────────────────
  'py-context': {
    lesson: {
      analogy:
        "Un context manager, c'est un sas automatique : il prépare quelque chose à " +
        "l'entrée (ouvrir un fichier, démarrer un chrono) et garantit le nettoyage à la " +
        "sortie (fermer, arrêter), même si une erreur survient. C'est le rôle du with.",
      paragraphs: [
        "Le mot-clé with garantit qu'une ressource est libérée à la fin du bloc, même en cas d'erreur.",
        "Une classe devient un context manager en implémentant __enter__ (à l'entrée) et __exit__ (à la sortie).",
        "__exit__ reçoit l'éventuelle exception ; renvoyer True la « supprime » (l'ignore).",
        "Le module contextlib simplifie la création de context managers (décorateur @contextmanager).",
      ],
    },
    why: {
      intro:
        "Les context managers évitent les fuites de ressources (fichiers, connexions) et " +
        "rendent le nettoyage automatique et fiable.",
      cases: [
        "Fichiers : with open(...) ferme toujours, même si ça plante.",
        "Bases de données : ouvrir/fermer une connexion proprement.",
        "Mesure : un chrono qui démarre à l'entrée, s'arrête à la sortie.",
        "Verrous : acquérir/relâcher un verrou en concurrence.",
      ],
    },
    codeExample: {
      title: 'Un context manager qui ignore une erreur',
      language: 'python',
      code: `class ignorer:
    """Context manager qui ignore un type d'exception donné."""

    def __init__(self, exception):
        self.exception = exception

    def __enter__(self):
        return self   # valeur liée par "as"

    def __exit__(self, exc_type, exc_value, traceback):
        # renvoyer True "supprime" l'exception de ce type
        return exc_type is not None and issubclass(exc_type, self.exception)


with ignorer(ValueError):
    raise ValueError("ignorée")   # ne plante pas

print("On continue")   # cette ligne s'exécute`,
      explanation:
        "__enter__ s'exécute à l'entrée du with, __exit__ à la sortie (même en cas " +
        "d'erreur). Renvoyer True dans __exit__ supprime l'exception du type visé.",
    },
    commonErrors: [
      {
        mistake: 'Oublier de libérer la ressource dans __exit__',
        why: "Fuites de fichiers/connexions : c'est tout l'intérêt qui disparaît.",
        fix: 'Mets le nettoyage (close, release) dans __exit__.',
      },
      {
        mistake: 'Renvoyer True dans __exit__ par erreur',
        why: "Tu masques TOUTES les exceptions sans le vouloir.",
        fix: 'Ne renvoie True que si tu veux explicitement supprimer l\'exception.',
      },
      {
        mistake: 'Gérer une ressource sans with',
        why: "Un oubli de close() ou une exception laisse la ressource ouverte.",
        fix: 'Utilise with (ou un context manager) pour garantir le nettoyage.',
      },
    ],
    exercise: {
      type: 'python',
      brief: 'Crée un context manager qui ignore un type d\'exception donné.',
      instructions: [
        'Crée une classe ignorer initialisée avec un type d\'exception.',
        'Implémente __enter__ (renvoie self).',
        'Implémente __exit__ : renvoie True si l\'exception est du type visé.',
      ],
      language: 'python',
      starterCode: `class ignorer:
    """Complète ce context manager."""

    def __init__(self, exception):
        self.exception = exception
`,
      hints: [
        'def __enter__(self): return self.',
        'def __exit__(self, exc_type, exc_value, tb): ...',
        'Renvoie : exc_type is not None and issubclass(exc_type, self.exception).',
      ],
      solution: `class ignorer:
    """Context manager qui ignore un type d'exception donné."""

    def __init__(self, exception):
        self.exception = exception

    def __enter__(self):
        return self

    def __exit__(self, exc_type, exc_value, traceback):
        return exc_type is not None and issubclass(exc_type, self.exception)
`,
      tests: `import pytest


def test_ignore_le_bon_type():
    with ignorer(ValueError):
        raise ValueError("x")
    assert True  # arrivé ici sans planter


def test_ne_masque_pas_les_autres():
    with pytest.raises(KeyError):
        with ignorer(ValueError):
            raise KeyError("y")
`,
    },
    miniProject: {
      title: 'Chronomètre en context manager',
      goal: "Mesurer le temps d'un bloc de code avec un context manager réutilisable.",
      steps: [
        'Crée une classe Chrono avec __enter__/__exit__.',
        'Mémorise le temps de début à l\'entrée, calcule la durée à la sortie.',
        'Garantis l\'affichage même en cas d\'erreur dans le bloc.',
        'Crée une version avec @contextmanager (contextlib).',
        'Ajoute des tests.',
      ],
    },
    checklist: [
      { id: 'cleanup', label: 'Le nettoyage est dans __exit__' },
      { id: 'exit-bool', label: '__exit__ ne supprime que les exceptions voulues' },
      { id: 'with', label: 'Les ressources sont gérées avec with' },
      { id: 'tests', label: 'Le context manager est testé' },
    ],
  },

  // ─────────────────────────────────────────────────────────────────────────
  'py-typing': {
    lesson: {
      analogy:
        "Le typage avancé, ce sont des étiquettes détaillées sur tes boîtes : non " +
        "seulement « une liste », mais « une liste de float » ; non seulement « une " +
        "valeur », mais « un float OU None ». Ces précisions aident les outils à repérer " +
        "tes erreurs avant l'exécution.",
      paragraphs: [
        "Le module typing enrichit les annotations : list[int], dict[str, float], etc.",
        "Optional[X] signifie « X ou None » ; Union[A, B] signifie « A ou B ».",
        "Callable décrit une fonction passée en argument ; TypeVar permet le générique.",
        "Les type hints ne sont PAS vérifiés à l'exécution : un outil comme mypy les contrôle en amont.",
      ],
    },
    why: {
      intro:
        "Un typage précis documente le code, aide l'auto-complétion et permet de détecter " +
        "des bugs sans même lancer le programme.",
      cases: [
        "Qualité : mypy repère un type incompatible avant l'exécution.",
        "Documentation : la signature dit exactement ce qu'attend la fonction.",
        "Auto-complétion : l'éditeur propose les bons attributs/méthodes.",
        "Maintenance : refactoriser en confiance sur de gros projets.",
      ],
    },
    codeExample: {
      title: 'Optional et types précis',
      language: 'python',
      code: `from typing import Optional


def premier_releve(releves: list[float]) -> Optional[float]:
    """Renvoie le premier relevé, ou None si la liste est vide."""
    if not releves:
        return None
    return releves[0]


# Le type dit clairement que le résultat peut être None
valeur: Optional[float] = premier_releve([])   # None`,
      explanation:
        "list[float] précise le contenu de la liste ; Optional[float] indique que le " +
        "résultat peut être un float OU None. Ces annotations guident outils et lecteurs.",
    },
    commonErrors: [
      {
        mistake: 'Croire que les type hints sont vérifiés à l\'exécution',
        why: "Python ne bloque pas un mauvais type au runtime : il l'ignore.",
        fix: 'Lance un vérificateur statique (mypy) pour profiter du typage.',
      },
      {
        mistake: 'Utiliser Any partout',
        why: "Any désactive toute vérification : autant ne pas typer.",
        fix: 'Sois aussi précis que possible (list[float], Optional[int]…).',
      },
      {
        mistake: 'Oublier Optional pour une valeur qui peut être None',
        why: "Le type ment et les outils ne préviennent pas du cas None.",
        fix: 'Annonce explicitement Optional[X] quand None est possible.',
      },
    ],
    exercise: {
      type: 'python',
      brief: 'Écris une fonction qui renvoie le premier élément ou None, bien typée.',
      instructions: [
        'Importe Optional depuis typing.',
        'La fonction reçoit une liste et renvoie le premier élément, ou None si vide.',
        'Type le retour avec Optional.',
      ],
      language: 'python',
      starterCode: `from typing import Optional


def premier(elements):
    """Complète cette fonction."""
    pass
`,
      hints: [
        'Si la liste est vide (if not elements), renvoie None.',
        'Sinon, renvoie elements[0].',
        'Type : (elements: list) -> Optional[...].',
      ],
      solution: `from typing import Optional


def premier(elements: list[float]) -> Optional[float]:
    """Renvoie le premier élément, ou None si la liste est vide.

    Args:
        elements: la liste à inspecter.

    Returns:
        Le premier élément, ou None.
    """
    if not elements:
        return None
    return elements[0]
`,
      tests: `def test_premier_existe():
    assert premier([10.0, 20.0]) == 10.0


def test_liste_vide_renvoie_none():
    assert premier([]) is None
`,
    },
    miniProject: {
      title: 'Module typé et vérifié par mypy',
      goal: "Écrire un module de calculs entièrement typé, validé par mypy.",
      steps: [
        'Type toutes les fonctions (entrées et sorties).',
        'Utilise Optional/Union là où c\'est nécessaire.',
        'Lance mypy et corrige les avertissements.',
        'Ajoute un alias de type pour un type complexe.',
        'Ajoute des tests pytest.',
      ],
    },
    checklist: [
      { id: 'mypy', label: 'Le code passe mypy sans erreur' },
      { id: 'precise', label: 'Les types sont précis (peu/pas de Any)' },
      { id: 'optional', label: 'Optional est utilisé quand None est possible' },
      { id: 'docstring', label: 'Les fonctions sont documentées' },
    ],
  },

  // ─────────────────────────────────────────────────────────────────────────
  'py-concurrence': {
    lesson: {
      analogy:
        "La concurrence, c'est faire avancer plusieurs tâches « en même temps ». threading " +
        "et asyncio sont parfaits quand on ATTEND beaucoup (réseau, capteurs) ; " +
        "multiprocessing utilise plusieurs cœurs pour les calculs lourds. Avant de " +
        "paralléliser, il faut savoir répartir le travail.",
      paragraphs: [
        "asyncio (async/await) gère des milliers d'attentes (I/O) sans bloquer, sur un seul thread.",
        "threading lance plusieurs threads, utile pour des tâches qui attendent (réseau).",
        "multiprocessing utilise plusieurs processus/cœurs pour le calcul intensif (le GIL limite les threads pour le CPU).",
        "Étape clé : répartir les tâches en lots équilibrés entre les workers.",
      ],
    },
    why: {
      intro:
        "La concurrence accélère les programmes qui attendent (appels réseau, lectures de " +
        "capteurs) ou qui calculent beaucoup. Indispensable pour une app réactive.",
      cases: [
        "IoT : interroger 100 capteurs « en parallèle » sans attendre chacun à la suite.",
        "Réseau : lancer plusieurs requêtes API simultanément (asyncio/aiohttp).",
        "Calcul : répartir un gros traitement sur plusieurs cœurs.",
        "Réactivité : ne pas bloquer l'interface pendant une longue tâche.",
      ],
    },
    codeExample: {
      title: 'Répartir des tâches entre workers',
      language: 'python',
      code: `def repartir(taches: list, n: int) -> list[list]:
    """Répartit des tâches en n lots équilibrés (round-robin)."""
    return [taches[i::n] for i in range(n)]


# Avant de paralléliser, on distribue le travail
lots = repartir([1, 2, 3, 4, 5], 2)
print(lots)   # [[1, 3, 5], [2, 4]]

# Chaque lot pourrait ensuite être confié à un thread/processus/coroutine`,
      explanation:
        "On répartit les tâches en lots équilibrés (le slicing taches[i::n] prend un " +
        "élément sur n). Chaque lot sera ensuite traité par un worker (thread, processus " +
        "ou coroutine asyncio).",
    },
    commonErrors: [
      {
        mistake: 'Utiliser threading pour accélérer un calcul intensif',
        why: "Le GIL empêche les threads Python d'exécuter du calcul en vrai parallèle.",
        fix: 'Pour le CPU, utilise multiprocessing ; threading/asyncio pour l\'attente (I/O).',
      },
      {
        mistake: 'Partager un état mutable entre threads sans protection',
        why: "Conditions de course : résultats imprévisibles et bugs intermittents.",
        fix: 'Utilise des verrous (Lock) ou des structures sûres (queue).',
      },
      {
        mistake: 'Oublier await sur une coroutine',
        why: "La coroutine n'est jamais exécutée ; on manipule un objet inerte.",
        fix: 'Préfixe par await les appels asynchrones.',
      },
    ],
    exercise: {
      type: 'python',
      brief: 'Répartis une liste de tâches en n lots équilibrés (round-robin).',
      instructions: [
        'La fonction reçoit une liste et un entier n.',
        'Renvoie une liste de n sous-listes, en distribuant un élément sur n.',
        'Ajoute type hints et docstring.',
      ],
      language: 'python',
      starterCode: `def repartir(taches, n):
    """Complète cette fonction."""
    pass
`,
      hints: [
        'Le slicing taches[i::n] prend les éléments d\'indices i, i+n, i+2n…',
        'Construis une liste pour chaque worker : for i in range(n).',
        'Une compréhension suffit : [taches[i::n] for i in range(n)].',
      ],
      solution: `def repartir(taches: list, n: int) -> list[list]:
    """Répartit des tâches en n lots équilibrés (round-robin).

    Args:
        taches: la liste de tâches à distribuer.
        n: le nombre de lots (workers).

    Returns:
        Une liste de n sous-listes.
    """
    return [taches[i::n] for i in range(n)]
`,
      tests: `def test_repartition_equilibree():
    assert repartir([1, 2, 3, 4, 5], 2) == [[1, 3, 5], [2, 4]]


def test_trois_lots():
    assert repartir([1, 2, 3], 3) == [[1], [2], [3]]
`,
    },
    miniProject: {
      title: 'Interroger des capteurs en parallèle',
      goal: "Simuler l'interrogation concurrente de plusieurs capteurs (asyncio).",
      steps: [
        'Écris une coroutine qui simule la lecture d\'un capteur (await asyncio.sleep).',
        'Lance plusieurs lectures « en parallèle » avec asyncio.gather.',
        'Répartis les capteurs en lots si besoin.',
        'Mesure le gain de temps face à une approche séquentielle.',
        'Gère les erreurs d\'une lecture sans tout arrêter.',
      ],
    },
    checklist: [
      { id: 'right-tool', label: 'Threading/asyncio pour l\'I/O, multiprocessing pour le CPU' },
      { id: 'no-race', label: 'L\'état partagé est protégé (verrous/queues)' },
      { id: 'await', label: 'Les coroutines sont bien await-ées' },
      { id: 'errors', label: 'Une tâche en échec n\'arrête pas tout' },
    ],
  },

  // ─────────────────────────────────────────────────────────────────────────
  'py-tests': {
    lesson: {
      analogy:
        "Écrire des tests, c'est installer des détecteurs de fumée : ils vérifient en " +
        "permanence que ton code fait ce qu'il doit, et sonnent dès qu'une modification " +
        "casse quelque chose. pytest est l'outil standard pour ça en Python.",
      paragraphs: [
        "Un test est une fonction nommée test_... qui vérifie un comportement avec assert.",
        "pytest découvre et lance automatiquement toutes les fonctions test_, et affiche ce qui échoue.",
        "Les fixtures préparent un contexte réutilisable (données, connexion) pour plusieurs tests.",
        "Le TDD (Test-Driven Development) consiste à écrire le test AVANT le code.",
      ],
    },
    why: {
      intro:
        "Les tests donnent la confiance de modifier le code sans tout casser. C'est la " +
        "marque d'un code professionnel et maintenable.",
      cases: [
        "Non-régression : un test attrape un bug réintroduit par mégarde.",
        "Refactoring : modifier en confiance, les tests valident.",
        "Documentation : un test montre comment utiliser une fonction.",
        "CI : les tests tournent automatiquement à chaque push.",
      ],
    },
    codeExample: {
      title: 'Une fonction et son test pytest',
      language: 'python',
      code: `def est_palindrome(texte: str) -> bool:
    """Indique si un texte se lit pareil à l'endroit et à l'envers."""
    nettoye = texte.lower().replace(" ", "")
    return nettoye == nettoye[::-1]


# --- tests (fichier test_palindrome.py) ---
def test_palindrome_simple():
    assert est_palindrome("kayak") is True


def test_non_palindrome():
    assert est_palindrome("python") is False`,
      explanation:
        "La fonction est testée par des fonctions test_ qui utilisent assert. pytest les " +
        "lance toutes et signale précisément lesquelles échouent.",
    },
    commonErrors: [
      {
        mistake: 'Ne tester que le « cas qui marche »',
        why: "Les bugs se cachent dans les cas limites (liste vide, valeur négative).",
        fix: 'Teste aussi les bornes et les cas d\'erreur.',
      },
      {
        mistake: 'Des tests qui dépendent les uns des autres',
        why: "Un test qui modifie un état global fait échouer les suivants aléatoirement.",
        fix: 'Chaque test doit être indépendant (utilise des fixtures).',
      },
      {
        mistake: 'Tester l\'implémentation au lieu du comportement',
        why: "Le moindre refactoring casse les tests sans bug réel.",
        fix: 'Teste ce que fait la fonction (entrées → sorties), pas comment.',
      },
    ],
    exercise: {
      type: 'python',
      brief: 'Implémente est_palindrome (les tests pytest sont déjà écrits).',
      instructions: [
        'La fonction reçoit un texte (str) et renvoie un bool.',
        'Ignore la casse et les espaces.',
        'Renvoie True si le texte se lit pareil à l\'envers.',
      ],
      language: 'python',
      starterCode: `def est_palindrome(texte):
    """Complète cette fonction."""
    pass
`,
      hints: [
        'Normalise : texte.lower().replace(" ", "").',
        'Inverse une chaîne avec le slicing [::-1].',
        'Compare la chaîne normalisée à son inverse.',
      ],
      solution: `def est_palindrome(texte: str) -> bool:
    """Indique si un texte est un palindrome (casse/espaces ignorés).

    Args:
        texte: le texte à tester.

    Returns:
        True si le texte se lit pareil à l'endroit et à l'envers.
    """
    nettoye = texte.lower().replace(" ", "")
    return nettoye == nettoye[::-1]
`,
      tests: `def test_palindrome():
    assert est_palindrome("kayak") is True


def test_palindrome_avec_espaces():
    assert est_palindrome("eluparcettecrapule") is True


def test_non_palindrome():
    assert est_palindrome("python") is False
`,
    },
    miniProject: {
      title: 'Suite de tests pour un module',
      goal: "Couvrir un module existant de tests pytest, y compris les cas limites.",
      steps: [
        'Identifie les comportements à tester (cas normaux + limites).',
        'Écris des fonctions test_ indépendantes.',
        'Utilise une fixture pour préparer des données communes.',
        'Mesure la couverture (coverage).',
        'Intègre les tests dans la CI.',
      ],
    },
    checklist: [
      { id: 'edges', label: 'Les cas limites sont testés' },
      { id: 'independent', label: 'Les tests sont indépendants' },
      { id: 'behavior', label: 'Je teste le comportement, pas l\'implémentation' },
      { id: 'coverage', label: 'La couverture des fonctions critiques est bonne' },
    ],
  },

  // ─────────────────────────────────────────────────────────────────────────
  'py-debug': {
    lesson: {
      analogy:
        "Déboguer, c'est mener l'enquête : au lieu de deviner, on observe le code en " +
        "action. pdb met le programme en pause pour inspecter les variables ; cProfile " +
        "chronomètre chaque fonction pour trouver les lenteurs.",
      paragraphs: [
        "pdb (breakpoint()) met le programme en pause : on inspecte les variables, on avance pas à pas.",
        "Un bon réflexe : reproduire le bug avec un petit cas, puis observer les valeurs réelles.",
        "cProfile mesure le temps passé dans chaque fonction pour cibler les optimisations.",
        "On optimise seulement APRÈS avoir mesuré : « l'optimisation prématurée est la racine de bien des maux ».",
      ],
    },
    why: {
      intro:
        "Savoir déboguer et profiler fait gagner des heures : on corrige par l'observation " +
        "plutôt que par essais-erreurs, et on optimise là où ça compte vraiment.",
      cases: [
        "Bugs : trouver la vraie cause au lieu de deviner.",
        "Performance : repérer la fonction qui consomme 90 % du temps.",
        "Mémoire : traquer une fuite avec memory_profiler.",
        "Confiance : comprendre exactement ce que fait le code.",
      ],
    },
    codeExample: {
      title: 'Corriger un bug par l\'observation',
      language: 'python',
      code: `def factorielle(n: int) -> int:
    """Calcule n! (factorielle de n)."""
    resultat = 1
    # Bug fréquent : range(1, n) s'arrête à n-1 -> il manque n !
    for i in range(1, n + 1):   # corrigé : on inclut n
        resultat *= i
    return resultat


# Pour déboguer, on observerait avec breakpoint() :
# breakpoint()  # met en pause et permet d'inspecter resultat, i...
print(factorielle(5))   # 120`,
      explanation:
        "Le bug classique est un range mal borné (range(1, n) au lieu de range(1, n+1)). " +
        "En production, breakpoint() permettrait d'inspecter resultat et i à chaque tour " +
        "pour repérer l'erreur.",
    },
    commonErrors: [
      {
        mistake: 'Déboguer en ajoutant des print() partout',
        why: "Lent, salissant, et on oublie d'en retirer.",
        fix: 'Utilise breakpoint()/pdb, ou un débogueur d\'éditeur.',
      },
      {
        mistake: 'Optimiser sans mesurer',
        why: "On complexifie du code qui n'était pas le goulot d'étranglement.",
        fix: 'Profile d\'abord (cProfile), optimise ensuite le vrai point chaud.',
      },
      {
        mistake: 'Corriger le symptôme, pas la cause',
        why: "Le bug réapparaît ailleurs sous une autre forme.",
        fix: 'Comprends la cause racine avant de corriger.',
      },
    ],
    exercise: {
      type: 'python',
      brief: 'Corrige la fonction factorielle (elle a un bug de borne).',
      instructions: [
        'La fonction doit calculer n! (1 × 2 × … × n).',
        'Corrige la boucle pour inclure n.',
        'Vérifie avec factorielle(5) == 120.',
      ],
      language: 'python',
      starterCode: `def factorielle(n):
    resultat = 1
    for i in range(1, n):   # bug : la borne exclut n
        resultat *= i
    return resultat
`,
      hints: [
        'range(1, n) s\'arrête à n-1 : il manque le facteur n.',
        'Utilise range(1, n + 1) pour inclure n.',
        'Teste mentalement avec n = 3 : 1×2×3 = 6.',
      ],
      solution: `def factorielle(n: int) -> int:
    """Calcule la factorielle de n (n!).

    Args:
        n: un entier positif.

    Returns:
        Le produit 1 × 2 × … × n.
    """
    resultat = 1
    for i in range(1, n + 1):
        resultat *= i
    return resultat
`,
      tests: `def test_factorielle_5():
    assert factorielle(5) == 120


def test_factorielle_0():
    assert factorielle(0) == 1


def test_factorielle_3():
    assert factorielle(3) == 6
`,
    },
    miniProject: {
      title: 'Chasse au bug + optimisation',
      goal: "Trouver et corriger un bug, puis profiler et optimiser un point chaud.",
      steps: [
        'Reproduis le bug avec un petit cas de test.',
        'Utilise breakpoint() pour inspecter les variables.',
        'Corrige la cause racine et ajoute un test de non-régression.',
        'Profile le programme avec cProfile.',
        'Optimise la fonction la plus coûteuse, mesure le gain.',
      ],
    },
    checklist: [
      { id: 'debugger', label: 'J\'utilise un débogueur plutôt que des print' },
      { id: 'measure', label: 'Je profile avant d\'optimiser' },
      { id: 'root', label: 'Je corrige la cause, pas le symptôme' },
      { id: 'regression', label: 'J\'ajoute un test de non-régression' },
    ],
  },
}
