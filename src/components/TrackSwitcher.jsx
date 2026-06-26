import { useNavigate } from 'react-router-dom'
import { useProgress } from '../context/ProgressContext.jsx'

// Sélecteur de parcours (Web / Python…).
// Changer de parcours met à jour la barre latérale et le tableau de bord, et
// ramène l'utilisateur à l'accueil pour éviter d'afficher un skill d'un autre
// parcours.
export default function TrackSwitcher() {
  const { tracks, currentTrackId, setCurrentTrack } = useProgress()
  const navigate = useNavigate()

  function choose(trackId) {
    setCurrentTrack(trackId)
    navigate('/')
  }

  return (
    <div className="flex gap-1 rounded-lg bg-white/5 p-1">
      {tracks.map((track) => {
        const active = track.id === currentTrackId
        return (
          <button
            key={track.id}
            type="button"
            onClick={() => choose(track.id)}
            aria-pressed={active}
            className={[
              'flex flex-1 items-center justify-center gap-1.5 rounded-md px-2 py-1.5 text-sm font-medium transition',
              active
                ? 'bg-brand-600 text-white shadow'
                : 'text-slate-400 hover:text-white',
            ].join(' ')}
          >
            <span>{track.emoji}</span>
            <span className="truncate">{track.name}</span>
          </button>
        )
      })}
    </div>
  )
}
