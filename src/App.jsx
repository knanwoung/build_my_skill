import { Routes, Route } from 'react-router-dom'
import Layout from './components/layout/Layout.jsx'
import Dashboard from './pages/Dashboard.jsx'
import SkillPage from './pages/SkillPage.jsx'
import NotFound from './pages/NotFound.jsx'

// Composant racine : il déclare les « routes » de l'application.
// Une route = une URL associée à une page (un composant React).
// Toutes les pages sont rendues à l'intérieur de <Layout /> (barre latérale + en-tête).
export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        {/* Page d'accueil : le tableau de bord */}
        <Route path="/" element={<Dashboard />} />
        {/* Page d'un skill précis, ex : /skill/git-github */}
        <Route path="/skill/:skillId" element={<SkillPage />} />
        {/* N'importe quelle autre URL : page 404 */}
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}
