// Contenu Web — niveau 📱 Mobile (React Native).
import { makeValidator, contains } from '../validators.js'

export const webMobile = {
  // ─────────────────────────────────────────────────────────────────────────
  'react-native': {
    lesson: {
      analogy:
        "React Native, c'est React qui parle au téléphone : tu écris des composants " +
        "comme pour le web, mais au lieu de <div> et <p>, tu utilises <View> et <Text>, " +
        "et React Native les traduit en vrais éléments natifs iOS et Android.",
      paragraphs: [
        "On réutilise tout ce qu'on connaît de React (composants, props, hooks), mais avec des composants mobiles : View (conteneur), Text (texte), Image, etc.",
        "Le style se fait avec StyleSheet (proche du CSS, en objets JavaScript) plutôt qu'avec des classes.",
        "La navigation entre écrans passe par une librairie (React Navigation).",
        "On accède aux capteurs et fonctions natives (caméra, GPS, notifications) via des modules dédiés (Expo en fournit beaucoup).",
      ],
    },
    why: {
      intro:
        "React Native permet de créer une app iOS ET Android avec une seule base de code " +
        "JavaScript — un énorme gain de temps quand on vient déjà de React.",
      cases: [
        "Une base de code : iOS et Android partagent le même code.",
        "Réutilisation : tes compétences React se transposent directement.",
        "Accès natif : caméra, GPS, capteurs, notifications push.",
        "Rapidité : Expo permet de tester sur son téléphone en minutes.",
      ],
    },
    codeExample: {
      title: 'Un écran simple en React Native',
      language: 'javascript',
      code: `import { View, Text, StyleSheet } from 'react-native'

// Comme en React, mais avec des composants natifs
function Accueil() {
  return (
    <View style={styles.conteneur}>
      <Text style={styles.titre}>Bonjour 👋</Text>
    </View>
  )
}

// Le style : des objets JS plutôt que du CSS
const styles = StyleSheet.create({
  conteneur: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  titre: { fontSize: 24, fontWeight: 'bold' },
})

export default Accueil`,
      explanation:
        "View remplace div, Text remplace p. StyleSheet.create définit les styles en " +
        "objets JavaScript. La logique React (composant, props, hooks) reste identique.",
    },
    commonErrors: [
      {
        mistake: 'Mettre du texte directement dans une View',
        why: "En React Native, tout texte DOIT être dans un composant <Text>.",
        fix: 'Enveloppe toujours le texte : <Text>Bonjour</Text>.',
      },
      {
        mistake: 'Réutiliser des balises web (div, p, span)',
        why: "Elles n'existent pas en React Native et font planter le rendu.",
        fix: 'Utilise les composants natifs : View, Text, Image, ScrollView…',
      },
      {
        mistake: 'Croire que tout le CSS web fonctionne',
        why: "React Native ne supporte qu'un sous-ensemble de propriétés de style.",
        fix: 'Vérifie les propriétés supportées et utilise StyleSheet.',
      },
    ],
    exercise: {
      brief: 'Écris un composant React Native qui affiche un titre.',
      instructions: [
        'Importe View, Text et StyleSheet depuis react-native.',
        'Renvoie une View contenant un Text.',
        'Définis les styles avec StyleSheet.create.',
      ],
      language: 'javascript',
      starterCode: `import { View, Text, StyleSheet } from 'react-native'

function Accueil() {
  // À toi de jouer
}

export default Accueil
`,
      hints: [
        'Renvoie <View><Text>...</Text></View>.',
        'const styles = StyleSheet.create({ ... }).',
        'Applique le style avec style={styles.xxx}.',
      ],
      solution: `import { View, Text, StyleSheet } from 'react-native'

function Accueil() {
  return (
    <View style={styles.conteneur}>
      <Text style={styles.titre}>Bonjour</Text>
    </View>
  )
}

const styles = StyleSheet.create({
  conteneur: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  titre: { fontSize: 24, fontWeight: 'bold' },
})

export default Accueil`,
      validate: makeValidator([
        { label: 'Importe depuis react-native', test: contains('react-native') },
        { label: 'Utilise une View', test: contains('<view') },
        { label: 'Met le texte dans un Text', test: contains('<text') },
        { label: 'Définit les styles (StyleSheet.create)', test: contains('stylesheet.create') },
      ]),
    },
    miniProject: {
      title: 'App mobile du chat',
      goal: "Porter le chat temps réel en application mobile React Native (Expo).",
      steps: [
        'Crée un projet Expo et un écran de liste de messages.',
        'Réutilise la logique React (state, hooks) du chat web.',
        'Connecte-toi au serveur Socket.io existant.',
        'Ajoute la navigation entre écrans (React Navigation).',
        'Teste sur ton téléphone via l\'app Expo Go.',
      ],
    },
    checklist: [
      { id: 'text', label: 'Tout texte est dans un composant <Text>' },
      { id: 'native', label: 'J\'utilise les composants natifs (View, Text…)' },
      { id: 'stylesheet', label: 'Les styles passent par StyleSheet' },
      { id: 'reuse', label: 'La logique React est réutilisée du web' },
    ],
  },
}
