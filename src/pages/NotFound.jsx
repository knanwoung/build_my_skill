import { Link } from 'react-router-dom'
import { Compass } from 'lucide-react'

// Page affichée pour toute URL inconnue (route « * »).
export default function NotFound() {
  return (
    <div className="grid place-items-center py-24 text-center">
      <span className="grid h-16 w-16 place-items-center rounded-full bg-white/5">
        <Compass size={28} className="text-brand-400" />
      </span>
      <h1 className="mt-6 text-3xl font-bold text-white">Page introuvable</h1>
      <p className="mt-2 text-slate-400">
        Cette page n'existe pas (ou pas encore).
      </p>
      <Link
        to="/"
        className="mt-6 inline-block rounded-lg bg-brand-600 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-brand-700"
      >
        Retour au tableau de bord
      </Link>
    </div>
  )
}
