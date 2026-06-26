import { useState } from 'react'
import { Outlet } from 'react-router-dom'
import Sidebar from './Sidebar.jsx'
import Header from './Header.jsx'

// Gabarit commun à toutes les pages : une barre latérale (menu des skills) à
// gauche et la zone de contenu à droite. <Outlet /> est l'emplacement où React
// Router injecte la page courante (Dashboard, SkillPage…).
export default function Layout() {
  // Sur mobile, la barre latérale est masquée par défaut et ouverte au clic.
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <div className="min-h-screen lg:flex">
      <Sidebar mobileOpen={mobileOpen} onClose={() => setMobileOpen(false)} />

      {/* Colonne de droite : en-tête + contenu de la page. */}
      <div className="flex min-w-0 flex-1 flex-col">
        <Header onMenuClick={() => setMobileOpen(true)} />
        <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-8 sm:px-6 lg:px-10">
          <Outlet />
        </main>
        <footer className="border-t border-white/5 px-6 py-6 text-center text-xs text-slate-500">
          DevPath · Parcours d'apprentissage web · Conçu pour apprendre en
          construisant des projets réels.
        </footer>
      </div>
    </div>
  )
}
