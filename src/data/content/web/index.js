// Fusionne le contenu Web de tous les niveaux en une seule map WEB_CONTENT.
import { webFondations } from './fondations.js'
import { webFrontend } from './frontend.js'
import { webBackend } from './backend.js'
import { webAvance } from './avance.js'
import { webDevops } from './devops.js'
import { webMobile } from './mobile.js'

export const WEB_CONTENT = {
  ...webFondations,
  ...webFrontend,
  ...webBackend,
  ...webAvance,
  ...webDevops,
  ...webMobile,
}
