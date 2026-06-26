// Contenu Python — niveau 🟣 IoT & embarqué (objectif pro de l'utilisateur).
// Exercices `type: 'python'` exécutés via Pyodide (logique pure, stdlib).

export const pythonIot = {
  // ─────────────────────────────────────────────────────────────────────────
  'py-micropython': {
    lesson: {
      analogy:
        "MicroPython, c'est Python qui rentre dans un tout petit ordinateur (un " +
        "microcontrôleur comme l'ESP32). Le langage est le même, mais la mémoire est " +
        "minuscule : on écrit du code économe, au plus près du matériel (allumer une LED, " +
        "lire une broche).",
      paragraphs: [
        "MicroPython est une version allégée de Python qui tourne directement sur des microcontrôleurs (ESP32, Pico).",
        "On y contrôle le matériel : broches (Pin), signaux PWM, capteurs — sans système d'exploitation.",
        "La mémoire et la puissance sont très limitées : pas de grosses librairies, du code minimal.",
        "On contrôle l'intensité d'une LED ou d'un moteur avec un signal PWM (rapport cyclique : le % de temps « allumé »).",
      ],
    },
    why: {
      intro:
        "MicroPython permet de programmer des objets connectés avec un langage que tu " +
        "connais déjà. C'est la porte d'entrée de l'embarqué.",
      cases: [
        "Prototypage rapide d'un objet connecté (capteur + WiFi) avec un ESP32.",
        "Contrôle matériel : LED, moteurs, relais via PWM.",
        "Lecture de capteurs directement sur le microcontrôleur.",
        "Accessibilité : pas besoin d'apprendre le C pour débuter l'embarqué.",
      ],
    },
    codeExample: {
      title: 'Calculer un temps d\'allumage PWM',
      language: 'python',
      code: `def temps_allumage(periode_ms: int, pourcentage: int) -> int:
    """Temps « allumé » d'un signal PWM, selon le rapport cyclique.

    Sur un microcontrôleur, on règle l'intensité d'une LED en jouant
    sur le pourcentage de temps où elle est allumée (le rapport cyclique).
    """
    return periode_ms * pourcentage // 100


# Une LED à 25 % sur une période de 20 ms reste allumée 5 ms
print(temps_allumage(20, 25))   # 5`,
      explanation:
        "Le PWM allume/éteint très vite ; le rapport cyclique (%) détermine l'intensité " +
        "perçue. Ici on calcule la durée « allumée » par période. On utilise // (division " +
        "entière) car les durées sont en entiers de millisecondes.",
    },
    commonErrors: [
      {
        mistake: 'Charger de grosses librairies sur le microcontrôleur',
        why: "La mémoire est minuscule : ça ne tient pas.",
        fix: 'Utilise des modules MicroPython légers et du code minimal.',
      },
      {
        mistake: 'Bloquer le programme avec de longues attentes',
        why: "Le microcontrôleur ne fait qu'une chose à la fois ; tout se fige.",
        fix: 'Évite les sleep longs ; structure le code en petites étapes.',
      },
      {
        mistake: 'Oublier les différences avec Python standard',
        why: "Certaines fonctions de la stdlib n'existent pas en MicroPython.",
        fix: 'Vérifie la doc MicroPython pour les modules disponibles.',
      },
    ],
    exercise: {
      type: 'python',
      brief: 'Calcule le temps « allumé » d\'un signal PWM selon le rapport cyclique.',
      instructions: [
        'La fonction reçoit une période (ms) et un pourcentage (rapport cyclique).',
        'Renvoie la durée allumée en ms (entier).',
        'Utilise la division entière (//).',
      ],
      language: 'python',
      starterCode: `def temps_allumage(periode_ms, pourcentage):
    """Complète cette fonction."""
    pass
`,
      hints: [
        'La durée allumée = période × pourcentage / 100.',
        'Utilise // pour rester en entier : periode_ms * pourcentage // 100.',
        'Type hints : (periode_ms: int, pourcentage: int) -> int.',
      ],
      solution: `def temps_allumage(periode_ms: int, pourcentage: int) -> int:
    """Temps « allumé » d'un signal PWM selon le rapport cyclique.

    Args:
        periode_ms: la durée d'une période, en millisecondes.
        pourcentage: le rapport cyclique (0 à 100).

    Returns:
        La durée « allumée » par période, en millisecondes.
    """
    return periode_ms * pourcentage // 100
`,
      tests: `def test_25_pourcent():
    assert temps_allumage(20, 25) == 5


def test_100_pourcent():
    assert temps_allumage(20, 100) == 20


def test_0_pourcent():
    assert temps_allumage(20, 0) == 0
`,
    },
    miniProject: {
      title: 'LED « respirante » sur ESP32',
      goal: "Faire varier l'intensité d'une LED en douceur via PWM (effet de respiration).",
      steps: [
        'Configure une broche en sortie PWM (MicroPython).',
        'Calcule une suite de rapports cycliques croissants/décroissants.',
        'Applique-les en boucle pour l\'effet « respiration ».',
        'Garde le code minimal et non bloquant.',
        'Teste sur un ESP32 (ou un simulateur).',
      ],
    },
    checklist: [
      { id: 'light', label: 'Le code reste léger (mémoire limitée)' },
      { id: 'nonblock', label: 'Pas de longues attentes bloquantes' },
      { id: 'hw', label: 'Le contrôle matériel (Pin/PWM) est correct' },
      { id: 'hints', label: 'La logique est typée et testée' },
    ],
  },

  // ─────────────────────────────────────────────────────────────────────────
  'py-raspberry': {
    lesson: {
      analogy:
        "Le Raspberry Pi, c'est un petit ordinateur complet avec des broches (GPIO) pour " +
        "parler au monde physique : allumer une LED, lire un bouton, mesurer une " +
        "température. Python décide, les broches agissent.",
      paragraphs: [
        "Les broches GPIO se configurent en entrée (lire un capteur/bouton) ou en sortie (allumer une LED, un relais).",
        "On lit des capteurs via des protocoles comme I2C ou SPI (plusieurs capteurs sur les mêmes fils).",
        "La logique de décision (si trop chaud → allumer le ventilateur) s'écrit en Python ordinaire.",
        "On sépare la logique métier (décider quoi faire) du contrôle matériel (agir sur les broches), pour pouvoir tester.",
      ],
    },
    why: {
      intro:
        "Le Raspberry Pi est la plateforme reine pour apprendre l'IoT : assez puissant " +
        "pour du vrai Python, avec accès direct au matériel. C'est ton terrain de jeu.",
      cases: [
        "Monitoring : mesurer la température d'une pièce et réagir.",
        "Domotique : piloter lumières, volets, relais.",
        "Caméra : surveillance, vision par ordinateur.",
        "Station IoT : collecter et envoyer des données capteurs.",
      ],
    },
    codeExample: {
      title: 'Décider l\'état d\'une LED selon la température',
      language: 'python',
      code: `def etat_led(temperature: float, seuil: float) -> str:
    """Décide si la LED d'alerte doit être allumée (HIGH) ou éteinte (LOW)."""
    return "HIGH" if temperature > seuil else "LOW"


# La logique est séparée du matériel : facile à tester !
etat = etat_led(32.0, 30.0)   # "HIGH"
# Côté matériel : GPIO.output(PIN_LED, etat == "HIGH")`,
      explanation:
        "On isole la DÉCISION (etat_led) du contrôle matériel (GPIO.output). Cette " +
        "séparation permet de tester la logique sans Raspberry Pi, puis de la brancher aux " +
        "vraies broches.",
    },
    commonErrors: [
      {
        mistake: 'Mélanger logique métier et appels GPIO',
        why: "Impossible à tester sans le matériel branché.",
        fix: 'Sépare la décision (testable) du contrôle des broches.',
      },
      {
        mistake: 'Oublier de nettoyer les broches (GPIO.cleanup)',
        why: "Les broches restent dans un état indéfini, sources de bugs.",
        fix: 'Nettoie les GPIO à la fin du programme.',
      },
      {
        mistake: 'Se tromper de numérotation de broches (BCM vs BOARD)',
        why: "On pilote la mauvaise broche.",
        fix: 'Choisis un mode (BCM) et reste cohérent.',
      },
    ],
    exercise: {
      type: 'python',
      brief: 'Décide l\'état d\'une LED d\'alerte selon la température et un seuil.',
      instructions: [
        'La fonction reçoit une température et un seuil (float).',
        'Renvoie "HIGH" si la température dépasse le seuil, sinon "LOW".',
        'Garde la logique séparée du matériel.',
      ],
      language: 'python',
      starterCode: `def etat_led(temperature, seuil):
    """Complète cette fonction."""
    pass
`,
      hints: [
        'Compare temperature et seuil.',
        'Utilise un ternaire : "HIGH" if ... else "LOW".',
        'Type hints : (temperature: float, seuil: float) -> str.',
      ],
      solution: `def etat_led(temperature: float, seuil: float) -> str:
    """Décide l'état d'une LED d'alerte selon la température.

    Args:
        temperature: la température mesurée.
        seuil: le seuil de déclenchement.

    Returns:
        "HIGH" si la température dépasse le seuil, sinon "LOW".
    """
    return "HIGH" if temperature > seuil else "LOW"
`,
      tests: `def test_alerte():
    assert etat_led(32.0, 30.0) == "HIGH"


def test_normal():
    assert etat_led(25.0, 30.0) == "LOW"


def test_sur_le_seuil():
    assert etat_led(30.0, 30.0) == "LOW"
`,
    },
    miniProject: {
      title: 'Monitoring de température avec alerte',
      goal: "Lire un capteur de température sur Raspberry Pi et allumer une LED si trop chaud.",
      steps: [
        'Lis la température via un capteur (I2C/SPI).',
        'Sépare la logique de décision (testable) du contrôle GPIO.',
        'Allume une LED d\'alerte au-dessus d\'un seuil.',
        'Nettoie les broches à la fin.',
        'Ajoute des tests sur la logique de décision.',
      ],
    },
    checklist: [
      { id: 'separation', label: 'La logique est séparée du contrôle GPIO' },
      { id: 'cleanup', label: 'Les broches sont nettoyées en fin de programme' },
      { id: 'mode', label: 'La numérotation des broches est cohérente (BCM)' },
      { id: 'tests', label: 'La logique de décision est testée' },
    ],
  },

  // ─────────────────────────────────────────────────────────────────────────
  'py-arduino': {
    lesson: {
      analogy:
        "L'Arduino est un microcontrôleur simple et robuste. Souvent, il mesure et envoie " +
        "ses données à un PC par un câble USB (le port série), comme un talkie-walkie qui " +
        "envoie des lignes de texte. Côté PC, Python (pyserial) écoute et décode ces lignes.",
      paragraphs: [
        "L'Arduino envoie des mesures sur le port série, souvent sous forme de lignes de texte (« T:23.4;H:60 »).",
        "Côté PC, la librairie pyserial lit ces lignes ; on les parse pour en extraire les valeurs.",
        "Comme pour les sockets, on définit un format de message convenu entre l'Arduino et le PC.",
        "Le parsing (transformer la ligne de texte en données exploitables) est le cœur de l'intégration.",
      ],
    },
    why: {
      intro:
        "Beaucoup de projets combinent un Arduino (capteurs, robuste, temps réel) avec un " +
        "PC ou Raspberry Pi (puissance, réseau) via le port série.",
      cases: [
        "Capteurs : l'Arduino lit, le PC stocke et analyse.",
        "Robotique : envoyer des commandes au robot depuis le PC.",
        "Acquisition : enregistrer un flux de mesures sur l'ordinateur.",
        "Pont : l'Arduino mesure, le PC envoie vers le cloud.",
      ],
    },
    codeExample: {
      title: 'Parser une trame série de l\'Arduino',
      language: 'python',
      code: `def parser_trame(ligne: str) -> dict:
    """Transforme une trame "T:23.4;H:60" en dictionnaire."""
    resultat = {}
    for paire in ligne.strip().split(";"):
        cle, valeur = paire.split(":")
        resultat[cle] = valeur
    return resultat


# Côté PC, pyserial fournirait cette ligne via serial.readline()
print(parser_trame("T:23.4;H:60"))   # {'T': '23.4', 'H': '60'}`,
      explanation:
        "On découpe la trame sur « ; » puis chaque paire sur « : ». Le résultat est un " +
        "dictionnaire clé→valeur. Avec pyserial, la ligne viendrait de serial.readline().",
    },
    commonErrors: [
      {
        mistake: 'Ne pas gérer les lignes incomplètes',
        why: "Une lecture série peut renvoyer une ligne coupée, qui plante le parsing.",
        fix: 'Valide la trame avant de la découper ; ignore les lignes mal formées.',
      },
      {
        mistake: 'Oublier de configurer le bon débit (baud rate)',
        why: "Si le baud rate du PC ≠ celui de l'Arduino, on lit du charabia.",
        fix: 'Configure le même baud rate des deux côtés (ex: 9600).',
      },
      {
        mistake: 'Ne pas fermer le port série',
        why: "Le port reste occupé : le programme suivant ne peut pas l'ouvrir.",
        fix: 'Ferme le port (ou utilise with).',
      },
    ],
    exercise: {
      type: 'python',
      brief: 'Parse une trame série "T:23.4;H:60" en dictionnaire.',
      instructions: [
        'La fonction reçoit une ligne (str) et renvoie un dict.',
        'Découpe sur ";" pour obtenir les paires, puis sur ":".',
        'Construis un dictionnaire clé→valeur.',
      ],
      language: 'python',
      starterCode: `def parser_trame(ligne):
    """Complète cette fonction."""
    pass
`,
      hints: [
        'Découpe les paires : ligne.strip().split(";").',
        'Pour chaque paire, sépare clé et valeur sur ":".',
        'Range-les dans un dictionnaire.',
      ],
      solution: `def parser_trame(ligne: str) -> dict:
    """Transforme une trame "T:23.4;H:60" en dictionnaire.

    Args:
        ligne: la trame reçue de l'Arduino.

    Returns:
        Un dictionnaire {cle: valeur}.
    """
    resultat = {}
    for paire in ligne.strip().split(";"):
        cle, valeur = paire.split(":")
        resultat[cle] = valeur
    return resultat
`,
      tests: `def test_parse_deux_champs():
    assert parser_trame("T:23.4;H:60") == {"T": "23.4", "H": "60"}


def test_parse_un_champ():
    assert parser_trame("T:18.0") == {"T": "18.0"}
`,
    },
    miniProject: {
      title: 'Pont Arduino → PC',
      goal: "Lire en continu les mesures d'un Arduino sur le port série et les enregistrer.",
      steps: [
        'Ouvre le port série avec pyserial (bon baud rate).',
        'Lis les lignes en continu.',
        'Parse chaque trame en données exploitables.',
        'Ignore les lignes mal formées.',
        'Enregistre les mesures dans un fichier CSV.',
      ],
    },
    checklist: [
      { id: 'partial', label: 'Les trames incomplètes sont ignorées' },
      { id: 'baud', label: 'Le baud rate est cohérent des deux côtés' },
      { id: 'close', label: 'Le port série est fermé proprement' },
      { id: 'tests', label: 'Le parsing est testé' },
    ],
  },

  // ─────────────────────────────────────────────────────────────────────────
  'py-mqtt': {
    lesson: {
      analogy:
        "MQTT, c'est une messagerie par « sujets » pour objets connectés : un capteur " +
        "PUBLIE ses mesures sur un sujet (« maison/salon/temperature »), et tous ceux qui " +
        "se sont ABONNÉS à ce sujet les reçoivent. Léger, parfait pour des milliers de " +
        "petits appareils.",
      paragraphs: [
        "MQTT fonctionne en publish/subscribe via un « broker » central (Mosquitto) : les appareils ne se parlent pas directement.",
        "Un « topic » est une adresse hiérarchique (maison/salon/temperature) où l'on publie/s'abonne.",
        "En Python, paho-mqtt publie et s'abonne ; c'est très léger, idéal pour les réseaux contraints.",
        "Bien nommer ses topics (hiérarchie claire) est essentiel pour s'y retrouver à grande échelle.",
      ],
    },
    why: {
      intro:
        "MQTT est LE protocole de l'IoT : léger, fiable, économe. C'est la colonne " +
        "vertébrale de la plupart des projets d'objets connectés — central pour ton objectif.",
      cases: [
        "Capteurs : publier des mesures vers un broker central.",
        "Domotique : un interrupteur publie, une lampe s'abonne.",
        "Tableau de bord : s'abonner à tous les capteurs d'une maison.",
        "Échelle : gérer des milliers d'appareils sans les coupler entre eux.",
      ],
    },
    codeExample: {
      title: 'Construire un topic MQTT hiérarchique',
      language: 'python',
      code: `def construire_topic(maison: str, piece: str, mesure: str) -> str:
    """Construit un topic MQTT hiérarchique (maison/piece/mesure)."""
    return f"{maison}/{piece}/{mesure}"


topic = construire_topic("maison1", "salon", "temperature")
print(topic)   # "maison1/salon/temperature"

# Avec paho-mqtt :
# client.publish(topic, "23.4")          # un capteur publie
# client.subscribe("maison1/salon/#")    # un dashboard s'abonne à tout le salon`,
      explanation:
        "Un topic bien structuré (maison/piece/mesure) permet de s'abonner finement (un " +
        "capteur précis) ou largement (tout le salon avec le joker #). On publie une valeur " +
        "sur ce topic, et les abonnés la reçoivent.",
    },
    commonErrors: [
      {
        mistake: 'Des topics incohérents ou mal structurés',
        why: "Impossible de s'abonner proprement à grande échelle.",
        fix: 'Adopte une hiérarchie claire et cohérente (maison/piece/mesure).',
      },
      {
        mistake: 'Ne pas gérer la reconnexion au broker',
        why: "Un appareil déconnecté arrête de publier sans le savoir.",
        fix: 'Gère les événements on_disconnect et la reconnexion automatique.',
      },
      {
        mistake: 'Publier des charges utiles non structurées',
        why: "Les abonnés ne savent pas interpréter la valeur.",
        fix: 'Définis un format de payload (ex: JSON) clair et constant.',
      },
    ],
    exercise: {
      type: 'python',
      brief: 'Construis un topic MQTT hiérarchique à partir de trois niveaux.',
      instructions: [
        'La fonction reçoit maison, piece et mesure (str).',
        'Renvoie le topic "maison/piece/mesure".',
        'Ajoute type hints et docstring.',
      ],
      language: 'python',
      starterCode: `def construire_topic(maison, piece, mesure):
    """Complète cette fonction."""
    pass
`,
      hints: [
        'Assemble avec des "/" : f"{maison}/{piece}/{mesure}".',
        'Type hints : (maison: str, piece: str, mesure: str) -> str.',
      ],
      solution: `def construire_topic(maison: str, piece: str, mesure: str) -> str:
    """Construit un topic MQTT hiérarchique.

    Args:
        maison: identifiant de la maison/site.
        piece: la pièce concernée.
        mesure: le type de mesure (temperature, humidite…).

    Returns:
        Le topic "maison/piece/mesure".
    """
    return f"{maison}/{piece}/{mesure}"
`,
      tests: `def test_topic():
    assert construire_topic("maison1", "salon", "temperature") == "maison1/salon/temperature"


def test_topic_humidite():
    assert construire_topic("m", "cave", "humidite") == "m/cave/humidite"
`,
    },
    miniProject: {
      title: 'Capteurs IoT via MQTT',
      goal: "Publier des relevés de capteurs sur un broker MQTT et les afficher en temps réel.",
      steps: [
        'Installe un broker Mosquitto (local ou cloud).',
        'Publie des mesures avec paho-mqtt sur des topics structurés.',
        'Abonne un script « dashboard » à ces topics.',
        'Utilise un payload JSON cohérent.',
        'Gère la reconnexion au broker.',
      ],
    },
    checklist: [
      { id: 'topics', label: 'Les topics suivent une hiérarchie claire' },
      { id: 'reconnect', label: 'La reconnexion au broker est gérée' },
      { id: 'payload', label: 'Le format du payload est défini (JSON)' },
      { id: 'tests', label: 'La construction des topics est testée' },
    ],
  },

  // ─────────────────────────────────────────────────────────────────────────
  'py-protocoles-iot': {
    lesson: {
      analogy:
        "Choisir un protocole IoT, c'est choisir le bon moyen de transport selon le " +
        "besoin : MQTT (léger, publish/subscribe) pour des capteurs nombreux, HTTP (simple, " +
        "universel) pour des échanges ponctuels, WebSockets pour du temps réel bidirectionnel, " +
        "CoAP pour des appareils très contraints.",
      paragraphs: [
        "HTTP : universel et simple, mais lourd pour de petits messages fréquents.",
        "MQTT : léger, publish/subscribe, idéal pour beaucoup de capteurs sur un réseau contraint.",
        "WebSockets : canal bidirectionnel persistant, bon pour le temps réel (dashboard live).",
        "CoAP : pensé pour les appareils minuscules, proche d'HTTP mais ultra-léger (UDP).",
      ],
    },
    why: {
      intro:
        "Chaque protocole a ses forces. Savoir choisir évite de gaspiller batterie, bande " +
        "passante ou puissance — crucial pour des objets contraints.",
      cases: [
        "Beaucoup de capteurs → MQTT.",
        "Échange ponctuel avec un service web → HTTP.",
        "Dashboard temps réel → WebSockets.",
        "Appareil minuscule sur pile → CoAP.",
      ],
    },
    codeExample: {
      title: 'Recommander un protocole selon le besoin',
      language: 'python',
      code: `def protocole_recommande(beaucoup_de_capteurs: bool, temps_reel: bool) -> str:
    """Recommande un protocole IoT selon le contexte."""
    if temps_reel:
        return "WebSockets"
    if beaucoup_de_capteurs:
        return "MQTT"
    return "HTTP"


print(protocole_recommande(True, False))   # "MQTT"
print(protocole_recommande(False, True))    # "WebSockets"`,
      explanation:
        "On encode une règle de décision simple : temps réel → WebSockets, sinon beaucoup " +
        "de capteurs → MQTT, sinon HTTP. En vrai, le choix dépend aussi de la batterie, du " +
        "réseau et de la fiabilité voulue.",
    },
    commonErrors: [
      {
        mistake: 'Utiliser HTTP pour des centaines de petits messages fréquents',
        why: "L'overhead HTTP épuise batterie et bande passante.",
        fix: 'Préfère MQTT pour des publications fréquentes et nombreuses.',
      },
      {
        mistake: 'Choisir un protocole « par habitude » sans analyser le besoin',
        why: "On gaspille des ressources sur des appareils contraints.",
        fix: 'Analyse fréquence, taille, contraintes avant de choisir.',
      },
      {
        mistake: 'Ignorer la sécurité du transport',
        why: "Des données IoT en clair sont interceptables.",
        fix: 'Chiffre (TLS) et authentifie quel que soit le protocole.',
      },
    ],
    exercise: {
      type: 'python',
      brief: 'Recommande un protocole IoT selon le contexte (temps réel / nombre de capteurs).',
      instructions: [
        'La fonction reçoit deux booléens : beaucoup_de_capteurs, temps_reel.',
        'Si temps_reel : renvoie "WebSockets".',
        'Sinon si beaucoup_de_capteurs : renvoie "MQTT".',
        'Sinon : renvoie "HTTP".',
      ],
      language: 'python',
      starterCode: `def protocole_recommande(beaucoup_de_capteurs, temps_reel):
    """Complète cette fonction."""
    pass
`,
      hints: [
        'Teste temps_reel en premier (cas le plus prioritaire).',
        'Puis beaucoup_de_capteurs.',
        'Sinon, renvoie "HTTP".',
      ],
      solution: `def protocole_recommande(beaucoup_de_capteurs: bool, temps_reel: bool) -> str:
    """Recommande un protocole IoT selon le contexte.

    Args:
        beaucoup_de_capteurs: True s'il y a de nombreux appareils.
        temps_reel: True si le temps réel bidirectionnel est requis.

    Returns:
        Le nom du protocole recommandé.
    """
    if temps_reel:
        return "WebSockets"
    if beaucoup_de_capteurs:
        return "MQTT"
    return "HTTP"
`,
      tests: `def test_temps_reel():
    assert protocole_recommande(True, True) == "WebSockets"


def test_beaucoup_de_capteurs():
    assert protocole_recommande(True, False) == "MQTT"


def test_simple():
    assert protocole_recommande(False, False) == "HTTP"
`,
    },
    miniProject: {
      title: 'Comparatif de protocoles IoT',
      goal: "Comparer HTTP, MQTT et WebSockets sur un même cas (envoi de mesures).",
      steps: [
        'Envoie une mesure via HTTP (requests).',
        'Publie la même mesure via MQTT (paho-mqtt).',
        'Pousse-la via WebSocket.',
        'Compare taille, latence et complexité.',
        'Conclus sur le protocole adapté à ton projet.',
      ],
    },
    checklist: [
      { id: 'fit', label: 'Le protocole est choisi selon le besoin réel' },
      { id: 'efficiency', label: 'L\'efficacité (batterie/réseau) est prise en compte' },
      { id: 'security', label: 'Le transport est sécurisé (TLS)' },
      { id: 'tests', label: 'La logique de choix est testée' },
    ],
  },

  // ─────────────────────────────────────────────────────────────────────────
  'py-capteurs': {
    lesson: {
      analogy:
        "Les données d'un capteur, c'est une série de mesures dans le temps (une " +
        "« série temporelle »). Brutes, elles sont bruitées. Une moyenne glissante lisse " +
        "ces variations, comme on ferait une moyenne mobile pour voir la tendance d'un cours.",
      paragraphs: [
        "Une série temporelle est une suite de mesures horodatées (température toutes les minutes).",
        "Les données brutes sont bruitées ; on les lisse (moyenne glissante) pour dégager la tendance.",
        "pandas excelle pour les séries temporelles (rééchantillonnage, moyennes mobiles).",
        "matplotlib permet de visualiser ces séries pour repérer tendances et anomalies.",
      ],
    },
    why: {
      intro:
        "Traiter et visualiser les données de capteurs transforme des chiffres bruts en " +
        "informations utiles : tendances, alertes, anomalies.",
      cases: [
        "Tendance : lisser la température pour ignorer le bruit du capteur.",
        "Anomalies : détecter un pic anormal.",
        "Visualisation : tracer l'évolution sur la journée.",
        "Décision : déclencher une action sur une tendance, pas un pic isolé.",
      ],
    },
    codeExample: {
      title: 'Moyenne glissante (lissage de série)',
      language: 'python',
      code: `def moyenne_glissante(valeurs: list[float], fenetre: int) -> list[float]:
    """Calcule la moyenne glissante sur une fenêtre donnée."""
    resultat = []
    for i in range(len(valeurs) - fenetre + 1):
        bloc = valeurs[i:i + fenetre]
        resultat.append(sum(bloc) / fenetre)
    return resultat


print(moyenne_glissante([1, 2, 3, 4], 2))   # [1.5, 2.5, 3.5]`,
      explanation:
        "On glisse une fenêtre de taille fixe sur la série et on calcule la moyenne de " +
        "chaque bloc. Ça lisse les variations brutes. pandas offre .rolling(fenetre).mean() " +
        "pour la même chose sur de gros volumes.",
    },
    commonErrors: [
      {
        mistake: 'Réagir à une mesure brute isolée',
        why: "Un pic de bruit déclenche une fausse alerte.",
        fix: 'Lisse les données (moyenne glissante) avant de décider.',
      },
      {
        mistake: 'Choisir une fenêtre inadaptée',
        why: "Trop petite : encore bruité ; trop grande : on rate les vrais changements.",
        fix: 'Ajuste la taille de fenêtre selon la dynamique du signal.',
      },
      {
        mistake: 'Ignorer les valeurs manquantes',
        why: "Un trou de données fausse les moyennes.",
        fix: 'Gère les valeurs manquantes (interpolation, exclusion).',
      },
    ],
    exercise: {
      type: 'python',
      brief: 'Calcule la moyenne glissante d\'une série de relevés.',
      instructions: [
        'La fonction reçoit une liste de valeurs et une taille de fenêtre (int).',
        'Renvoie la liste des moyennes de chaque fenêtre successive.',
        'Ajoute type hints et docstring.',
      ],
      language: 'python',
      starterCode: `def moyenne_glissante(valeurs, fenetre):
    """Complète cette fonction."""
    pass
`,
      hints: [
        'Il y a len(valeurs) - fenetre + 1 fenêtres possibles.',
        'Pour chaque i, prends le bloc valeurs[i:i+fenetre].',
        'Ajoute sum(bloc) / fenetre au résultat.',
      ],
      solution: `def moyenne_glissante(valeurs: list[float], fenetre: int) -> list[float]:
    """Calcule la moyenne glissante sur une fenêtre donnée.

    Args:
        valeurs: la série de mesures.
        fenetre: la taille de la fenêtre.

    Returns:
        La liste des moyennes successives.
    """
    resultat = []
    for i in range(len(valeurs) - fenetre + 1):
        bloc = valeurs[i:i + fenetre]
        resultat.append(sum(bloc) / fenetre)
    return resultat
`,
      tests: `def test_fenetre_2():
    assert moyenne_glissante([1, 2, 3, 4], 2) == [1.5, 2.5, 3.5]


def test_fenetre_3():
    assert moyenne_glissante([2, 4, 6], 3) == [4.0]
`,
    },
    miniProject: {
      title: 'Tableau de bord de séries temporelles',
      goal: "Lisser et visualiser une journée de relevés de capteurs.",
      steps: [
        'Charge les relevés horodatés (pandas).',
        'Calcule une moyenne glissante pour lisser.',
        'Gère les valeurs manquantes.',
        'Trace la série brute et lissée (matplotlib).',
        'Repère les anomalies sur le graphique.',
      ],
    },
    checklist: [
      { id: 'smooth', label: 'Je lisse avant de décider' },
      { id: 'window', label: 'La fenêtre est adaptée au signal' },
      { id: 'missing', label: 'Les valeurs manquantes sont gérées' },
      { id: 'tests', label: 'Le calcul est testé' },
    ],
  },

  // ─────────────────────────────────────────────────────────────────────────
  'py-iot-cloud': {
    lesson: {
      analogy:
        "Envoyer ses données dans le cloud, c'est confier ses relevés à un grand " +
        "entrepôt en ligne (AWS IoT, ThingSpeak) qui les stocke, les affiche et les " +
        "partage. On prépare un « colis » (le payload) au format attendu, puis on l'envoie.",
      paragraphs: [
        "Les plateformes IoT cloud (AWS IoT, Azure IoT Hub, ThingSpeak) reçoivent, stockent et visualisent les données.",
        "On envoie les mesures via HTTP ou MQTT, dans un format de payload précis (souvent JSON ou champs nommés).",
        "Une clé d'API authentifie l'appareil ; elle doit rester secrète (.env).",
        "Construire correctement le payload (les bons champs) est la clé d'une intégration réussie.",
      ],
    },
    why: {
      intro:
        "Le cloud rend les données accessibles partout, les conserve et les visualise sans " +
        "gérer soi-même de serveur. C'est l'aboutissement d'une chaîne IoT.",
      cases: [
        "Visualisation : tableaux de bord en ligne de tes capteurs.",
        "Historique : stockage durable des mesures.",
        "Alertes : déclencher des notifications dans le cloud.",
        "Partage : rendre les données accessibles à distance.",
      ],
    },
    codeExample: {
      title: 'Construire un payload pour le cloud (ThingSpeak)',
      language: 'python',
      code: `def construire_payload(cle_api: str, mesures: list[float]) -> dict:
    """Construit le payload attendu par ThingSpeak (api_key + field1, field2…)."""
    payload = {"api_key": cle_api}
    for i, valeur in enumerate(mesures, start=1):
        payload[f"field{i}"] = valeur
    return payload


print(construire_payload("ABC", [23.4, 60]))
# {'api_key': 'ABC', 'field1': 23.4, 'field2': 60}`,
      explanation:
        "On prépare le dictionnaire au format attendu : la clé d'API (depuis .env en vrai) " +
        "et chaque mesure dans un champ fieldN. enumerate(..., start=1) numérote les champs. " +
        "Ce payload serait ensuite envoyé via HTTP ou MQTT.",
    },
    commonErrors: [
      {
        mistake: 'Mettre la clé d\'API dans le code',
        why: "Elle peut être volée et permettre d'envoyer/lire en ton nom.",
        fix: 'Charge-la depuis .env (jamais commitée).',
      },
      {
        mistake: 'Ne pas respecter le format de payload attendu',
        why: "La plateforme rejette ou ignore les données.",
        fix: 'Respecte exactement les noms de champs attendus.',
      },
      {
        mistake: 'Envoyer trop souvent (dépasser les quotas)',
        why: "Les plateformes gratuites limitent la fréquence d'envoi.",
        fix: 'Respecte l\'intervalle minimal imposé.',
      },
    ],
    exercise: {
      type: 'python',
      brief: 'Construis un payload cloud (clé d\'API + champs field1, field2…).',
      instructions: [
        'La fonction reçoit une clé d\'API (str) et une liste de mesures.',
        'Renvoie un dict avec "api_key" et un champ fieldN par mesure (numéroté à partir de 1).',
        'Ajoute type hints et docstring.',
      ],
      language: 'python',
      starterCode: `def construire_payload(cle_api, mesures):
    """Complète cette fonction."""
    pass
`,
      hints: [
        'Commence par {"api_key": cle_api}.',
        'Numérote les champs avec enumerate(mesures, start=1).',
        'Ajoute payload[f"field{i}"] = valeur.',
      ],
      solution: `def construire_payload(cle_api: str, mesures: list[float]) -> dict:
    """Construit le payload attendu par une plateforme IoT (type ThingSpeak).

    Args:
        cle_api: la clé d'API (depuis .env en production).
        mesures: les valeurs à envoyer.

    Returns:
        Un dict {"api_key": ..., "field1": ..., "field2": ...}.
    """
    payload = {"api_key": cle_api}
    for i, valeur in enumerate(mesures, start=1):
        payload[f"field{i}"] = valeur
    return payload
`,
      tests: `def test_payload():
    assert construire_payload("ABC", [23.4, 60]) == {
        "api_key": "ABC",
        "field1": 23.4,
        "field2": 60,
    }


def test_payload_un_champ():
    assert construire_payload("K", [10]) == {"api_key": "K", "field1": 10}
`,
    },
    miniProject: {
      title: 'Station météo connectée au cloud',
      goal: "Collecter des mesures et les envoyer vers une plateforme IoT cloud, avec dashboard.",
      steps: [
        'Lis les mesures (capteur ou simulation).',
        'Construis le payload au format de la plateforme.',
        'Envoie via HTTP ou MQTT (clé d\'API depuis .env).',
        'Respecte l\'intervalle d\'envoi imposé.',
        'Configure un tableau de bord en ligne.',
      ],
    },
    checklist: [
      { id: 'env', label: 'La clé d\'API est dans .env' },
      { id: 'format', label: 'Le payload respecte le format attendu' },
      { id: 'rate', label: 'La fréquence d\'envoi respecte les quotas' },
      { id: 'tests', label: 'La construction du payload est testée' },
    ],
  },
}
