import CodeMirror from '@uiw/react-codemirror'
import { javascript } from '@codemirror/lang-javascript'
import { python } from '@codemirror/lang-python'

// On choisit l'extension de coloration selon le langage demandé.
const LANGUAGE_EXTENSIONS = {
  python: python,
  javascript: javascript,
  bash: javascript, // pas d'extension bash dédiée : JS reste lisible pour du shell
}

// Éditeur de code intégré, basé sur CodeMirror.
// Props :
//  - value    : le contenu actuel (string)
//  - onChange : appelé avec le nouveau texte à chaque frappe
//  - language : 'python' | 'javascript' | 'bash' (défaut : javascript)
//  - readOnly : true pour afficher du code non modifiable (ex: la solution)
//  - height   : hauteur de l'éditeur
export default function CodeEditor({
  value,
  onChange,
  language = 'javascript',
  readOnly = false,
  height = '220px',
}) {
  const buildExtension = LANGUAGE_EXTENSIONS[language] ?? javascript

  return (
    <div className="overflow-hidden rounded-lg border border-white/10">
      <CodeMirror
        value={value}
        height={height}
        theme="dark"
        readOnly={readOnly}
        extensions={[buildExtension()]}
        onChange={onChange}
        basicSetup={{
          lineNumbers: true,
          highlightActiveLine: !readOnly,
          foldGutter: false,
        }}
      />
    </div>
  )
}
