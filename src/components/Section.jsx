// Section numérotée avec une icône et un titre.
// Réutilisée par la page d'un skill et par le bloc d'exercice.
export default function Section({ icon, step, title, children, accentText }) {
  return (
    <section className="scroll-mt-20">
      <div className="mb-4 flex items-center gap-3">
        <span className={`flex items-center gap-2 ${accentText}`}>{icon}</span>
        <h2 className="text-xl font-semibold text-white">
          <span className="text-slate-500">{step}.</span> {title}
        </h2>
      </div>
      {children}
    </section>
  )
}
