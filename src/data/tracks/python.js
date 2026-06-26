// ============================================================================
//  Parcours « Python & IoT ».
//  ----------------------------------------------------------------------------
//  40 compétences sur 6 niveaux. Le niveau IoT est mis en avant (highlight).
//  Ce fichier ne contient que les métadonnées + niveaux + badges ; le contenu
//  pédagogique détaillé vit dans content/python.js (un objet par skill, avec des
//  exercices `type: 'python'` exécutés via Pyodide).
// ============================================================================
import { PYTHON_CONTENT } from '../content/python/index.js'

const SKILLS_META = [
  // 🟢 FONDATIONS PYTHON
  { id: 'py-env', num: 1, level: 'py-fondations', title: 'Environnement Python', subtitle: 'Installation, pip, environnements virtuels (venv), pyenv', points: 100 },
  { id: 'py-types', num: 2, level: 'py-fondations', title: 'Variables & types de base', subtitle: 'int, float, str, bool, None, typage dynamique', points: 90 },
  { id: 'py-operateurs', num: 3, level: 'py-fondations', title: 'Opérateurs', subtitle: 'Arithmétiques, comparaison, logiques, assignation', points: 90 },
  { id: 'py-conditions', num: 4, level: 'py-fondations', title: 'Conditions', subtitle: 'if, elif, else, opérateur ternaire', points: 90 },
  { id: 'py-boucles', num: 5, level: 'py-fondations', title: 'Boucles', subtitle: 'for, while, break, continue, range(), enumerate()', points: 100 },
  { id: 'py-fonctions', num: 6, level: 'py-fondations', title: 'Fonctions', subtitle: 'def, paramètres, défaut, *args, **kwargs, type hints', points: 110 },
  { id: 'py-structures', num: 7, level: 'py-fondations', title: 'Structures de données', subtitle: 'Listes, tuples, dictionnaires, sets, compréhensions', points: 120 },

  // 🟡 PYTHON INTERMÉDIAIRE
  { id: 'py-strings', num: 8, level: 'py-inter', title: 'Chaînes de caractères', subtitle: 'Méthodes str, f-strings, formatage, regex (re)', points: 110 },
  { id: 'py-fichiers', num: 9, level: 'py-inter', title: 'Fichiers & I/O', subtitle: 'Lecture/écriture, CSV, JSON, pathlib', points: 120 },
  { id: 'py-modules', num: 10, level: 'py-inter', title: 'Modules & packages', subtitle: 'import, création de modules, __init__.py', points: 120 },
  { id: 'py-erreurs', num: 11, level: 'py-inter', title: 'Gestion des erreurs', subtitle: 'try/except/finally, exceptions perso, logging', points: 120 },
  { id: 'py-poo', num: 12, level: 'py-inter', title: 'Programmation orientée objet', subtitle: 'Classes, objets, attributs, méthodes, __init__', points: 140 },
  { id: 'py-poo-avance', num: 13, level: 'py-inter', title: 'POO avancée', subtitle: 'Héritage, polymorphisme, __str__, __repr__', points: 150 },
  { id: 'py-decorateurs', num: 14, level: 'py-inter', title: 'Décorateurs', subtitle: '@property, @staticmethod, @classmethod, perso', points: 150 },
  { id: 'py-generateurs', num: 15, level: 'py-inter', title: 'Générateurs & itérateurs', subtitle: 'yield, expressions génératrices, protocole itérateur', points: 150 },

  // 🟠 PYTHON AVANCÉ
  { id: 'py-fonctionnel', num: 16, level: 'py-avance', title: 'Programmation fonctionnelle', subtitle: 'map, filter, reduce, lambda, ordre supérieur', points: 150 },
  { id: 'py-context', num: 17, level: 'py-avance', title: 'Context managers', subtitle: 'with, __enter__, __exit__, contextlib', points: 140 },
  { id: 'py-typing', num: 18, level: 'py-avance', title: 'Typage avancé', subtitle: 'typing: Optional, Union, Callable, TypeVar', points: 150 },
  { id: 'py-concurrence', num: 19, level: 'py-avance', title: 'Concurrence', subtitle: 'threading, multiprocessing, asyncio, aiohttp', points: 180 },
  { id: 'py-tests', num: 20, level: 'py-avance', title: 'Tests', subtitle: 'pytest, fixtures, mocking, coverage, TDD', points: 170 },
  { id: 'py-debug', num: 21, level: 'py-avance', title: 'Débogage & profiling', subtitle: 'pdb, cProfile, memory_profiler, optimisation', points: 160 },

  // 🔴 PYTHON APPLIQUÉ
  { id: 'py-scripting', num: 22, level: 'py-applique', title: 'Scripting & automatisation', subtitle: 'Scripts système, automatisation, cron jobs', points: 160 },
  { id: 'py-scraping', num: 23, level: 'py-applique', title: 'Web scraping', subtitle: 'requests, BeautifulSoup, Selenium, robots.txt', points: 170 },
  { id: 'py-fastapi', num: 24, level: 'py-applique', title: 'API REST avec FastAPI', subtitle: 'Routes, Pydantic, validation, Swagger', points: 190 },
  { id: 'py-bdd', num: 25, level: 'py-applique', title: 'Base de données avec Python', subtitle: 'SQLAlchemy, Alembic, PostgreSQL, SQLite', points: 190 },
  { id: 'py-data', num: 26, level: 'py-applique', title: 'Data & fichiers avancés', subtitle: 'pandas, openpyxl (Excel), PyPDF2', points: 180 },
  { id: 'py-sockets', num: 27, level: 'py-applique', title: 'Réseau & sockets', subtitle: 'socket, TCP/UDP, client/serveur', points: 170 },
  { id: 'py-securite', num: 28, level: 'py-applique', title: 'Sécurité Python', subtitle: 'hashlib, bcrypt, secrets, JWT (PyJWT)', points: 190 },
  { id: 'py-integrations', num: 29, level: 'py-applique', title: 'Intégrations API', subtitle: 'Consommer des API, OAuth2, rate limits', points: 170 },

  // 🟣 IOT & EMBARQUÉ (objectif pro)
  { id: 'py-micropython', num: 30, level: 'py-iot', title: 'MicroPython', subtitle: 'Python sur microcontrôleurs, différences', points: 200 },
  { id: 'py-raspberry', num: 31, level: 'py-iot', title: 'Raspberry Pi avec Python', subtitle: 'GPIO, capteurs, caméra, I2C/SPI', points: 220 },
  { id: 'py-arduino', num: 32, level: 'py-iot', title: 'Arduino + Python', subtitle: 'Communication série (pyserial), contrôle PC', points: 200 },
  { id: 'py-mqtt', num: 33, level: 'py-iot', title: 'MQTT avec Python', subtitle: 'paho-mqtt, publish/subscribe, Mosquitto', points: 210 },
  { id: 'py-protocoles-iot', num: 34, level: 'py-iot', title: 'Protocoles IoT', subtitle: 'HTTP, MQTT, CoAP, WebSockets', points: 190 },
  { id: 'py-capteurs', num: 35, level: 'py-iot', title: 'Traitement de données capteurs', subtitle: 'pandas séries temporelles, matplotlib', points: 200 },
  { id: 'py-iot-cloud', num: 36, level: 'py-iot', title: 'API IoT Cloud', subtitle: 'AWS IoT, Azure IoT Hub, ThingSpeak', points: 210 },

  // 🟤 DEVOPS PYTHON
  { id: 'py-packaging', num: 37, level: 'py-devops', title: 'Packaging', subtitle: 'setup.py, pyproject.toml, publier sur PyPI', points: 170 },
  { id: 'py-docker', num: 38, level: 'py-devops', title: 'Docker avec Python', subtitle: 'Dockerfile, docker-compose, image légère', points: 190 },
  { id: 'py-cicd', num: 39, level: 'py-devops', title: 'CI/CD', subtitle: 'GitHub Actions, flake8, black', points: 180 },
  { id: 'py-deploiement', num: 40, level: 'py-devops', title: 'Déploiement', subtitle: 'Gunicorn + Nginx, Railway, Render, Heroku', points: 190 },
]

const pythonSkills = SKILLS_META.map((skill) => ({
  ...skill,
  content: PYTHON_CONTENT[skill.id] ?? null,
}))

const pythonLevels = [
  { id: 'py-fondations', emoji: '🟢', title: 'Fondations Python', tagline: 'La syntaxe et les bases à maîtriser en premier.', accent: 'emerald' },
  { id: 'py-inter', emoji: '🟡', title: 'Python intermédiaire', tagline: 'Fichiers, erreurs, objets : du vrai code structuré.', accent: 'amber' },
  { id: 'py-avance', emoji: '🟠', title: 'Python avancé', tagline: 'Fonctionnel, typage, concurrence, tests.', accent: 'orange' },
  { id: 'py-applique', emoji: '🔴', title: 'Python appliqué', tagline: 'Web, API, bases de données, sécurité.', accent: 'rose' },
  { id: 'py-iot', emoji: '🟣', title: 'IoT & embarqué', tagline: 'Ton objectif pro 🎯 : Raspberry Pi, capteurs, MQTT.', accent: 'violet', highlight: true },
  { id: 'py-devops', emoji: '🟤', title: 'DevOps Python', tagline: 'Packaging, Docker, CI/CD, déploiement.', accent: 'stone' },
]

const pythonBadges = [
  { id: 'py-first-step', emoji: '🐍', title: 'Premiers pas', description: 'Terminer ton premier skill Python.', earned: (s) => s.doneCount >= 1 },
  { id: 'py-fondations-pro', emoji: '🧱', title: 'Bases solides', description: 'Terminer les 7 skills des Fondations Python.', earned: (s) => (s.levelDone['py-fondations'] ?? 0) >= 7 },
  { id: 'py-collector', emoji: '⭐', title: 'Collectionneur', description: 'Accumuler 600 points.', earned: (s) => s.points >= 600 },
  { id: 'py-applique-1', emoji: '🚀', title: 'Python appliqué', description: 'Terminer un skill du niveau « Python appliqué ».', earned: (s) => (s.levelDone['py-applique'] ?? 0) >= 1 },
  { id: 'py-iot-ready', emoji: '📡', title: "Cap sur l'IoT", description: 'Terminer un skill du niveau « IoT & embarqué ».', earned: (s) => (s.levelDone['py-iot'] ?? 0) >= 1 },
  { id: 'py-champion', emoji: '🏆', title: 'Champion Python', description: 'Terminer les 40 skills du parcours.', earned: (s) => s.doneCount >= 40 },
]

export const pythonTrack = {
  id: 'python',
  name: 'Python & IoT',
  emoji: '🐍',
  tagline: 'De la syntaxe aux objets connectés (Raspberry Pi, MQTT).',
  levels: pythonLevels,
  skills: pythonSkills,
  badges: pythonBadges,
}
