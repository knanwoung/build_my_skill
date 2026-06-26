// Fusionne le contenu Python de tous les niveaux en une seule map PYTHON_CONTENT.
import { pythonFondations } from './fondations.js'
import { pythonInter } from './inter.js'
import { pythonAvance } from './avance.js'
import { pythonApplique } from './applique.js'
import { pythonIot } from './iot.js'
import { pythonDevops } from './devops.js'

export const PYTHON_CONTENT = {
  ...pythonFondations,
  ...pythonInter,
  ...pythonAvance,
  ...pythonApplique,
  ...pythonIot,
  ...pythonDevops,
}
