import { useEffect, useMemo } from 'react'
import { useParams, Link } from 'react-router-dom'
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Briefcase,
  Code2,
  AlertTriangle,
  CheckCircle2,
  Rocket,
  Clock,
  XCircle,
  Check,
} from 'lucide-react'
import { getSkillContext } from '../data/tracks/index.js'
import { ACCENT_CLASSES } from '../data/accents.js'
import { useProgress } from '../context/ProgressContext.jsx'
import Section from '../components/Section.jsx'
import CodeEditor from '../components/CodeEditor.jsx'
import ExerciseSection from '../components/ExerciseSection.jsx'
import QualityChecklist from '../components/QualityChecklist.jsx'

export default function SkillPage() {
  const { skillId } = useParams()
  const context = getSkillContext(skillId)
  const { getStatus, setSkillStatus, currentTrackId, setCurrentTrack } = useProgress()

  // Si on atterrit directement sur un skill d'un autre parcours, on synchronise
  // le parcours actif pour que la barre latérale corresponde.
  useEffect(() => {
    if (context && context.track.id !== currentTrackId) {
      setCurrentTrack(context.track.id)
    }
  }, [context, currentTrackId, setCurrentTrack])

  // Remonter en haut quand on change de skill.
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [skillId])

  // Skill précédent / suivant DANS le même parcours.
  const { prev, next } = useMemo(() => {
    if (!context) return { prev: null, next: null }
    const ordered = [...context.track.skills].sort((a, b) => a.num - b.num)
    const i = ordered.findIndex((s) => s.id === skillId)
    return { prev: ordered[i - 1] ?? null, next: ordered[i + 1] ?? null }
  }, [context, skillId])

  // Cas : l'id n'existe dans aucun parcours.
  if (!context) {
    return (
      <div className="py-20 text-center">
        <p className="text-lg text-slate-300">Ce skill est introuvable.</p>
        <Link to="/" className="mt-4 inline-block text-brand-400 hover:underline">
          ← Retour au tableau de bord
        </Link>
      </div>
    )
  }

  const { skill, track } = context
  const level = track.levels.find((l) => l.id === skill.level)
  const accent = ACCENT_CLASSES[level.accent]
  const status = getStatus(skill.id)
  const content = skill.content

  return (
    <div className="space-y-12">
      {/* Fil d'Ariane + en-tête du skill */}
      <header>
        <Link
          to="/"
          className="inline-flex items-center gap-1.5 text-sm text-slate-400 transition hover:text-white"
        >
          <ArrowLeft size={15} /> Tableau de bord
        </Link>

        <div className="mt-4 flex flex-wrap items-start justify-between gap-4">
          <div>
            <span
              className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium ${accent.bgSoft} ${accent.text}`}
            >
              {level.emoji} {level.title} · Skill {skill.num}
            </span>
            <h1 className="mt-3 text-3xl font-bold tracking-tight text-white">
              {skill.title}
            </h1>
            <p className="mt-1 text-slate-400">{skill.subtitle}</p>
          </div>

          {/* Contrôle manuel du statut */}
          <div className="flex shrink-0 items-center gap-2">
            {status === 'done' ? (
              <span className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-500/15 px-3 py-2 text-sm font-medium text-emerald-400">
                <Check size={16} /> Terminé
              </span>
            ) : (
              <button
                type="button"
                onClick={() =>
                  setSkillStatus(
                    skill.id,
                    status === 'in_progress' ? 'todo' : 'in_progress',
                  )
                }
                className="rounded-lg border border-white/10 px-3 py-2 text-sm text-slate-300 transition hover:bg-white/5"
              >
                {status === 'in_progress' ? 'En cours ✓' : 'Commencer'}
              </button>
            )}
          </div>
        </div>
      </header>

      {/* Contenu pas encore rédigé → message « à venir ». */}
      {!content ? (
        <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-10 text-center">
          <span className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-white/5">
            <Clock size={24} className="text-slate-400" />
          </span>
          <h2 className="mt-4 text-xl font-semibold text-white">
            Contenu bientôt disponible
          </h2>
          <p className="mx-auto mt-2 max-w-md text-slate-400">
            Ce module est <strong className="text-slate-200">librement accessible</strong> :
            aucun blocage, tu peux naviguer dans l'ordre que tu veux. Son contenu
            détaillé suivra la même structure complète que les skills déjà rédigés
            (leçon, exemple commenté, erreurs courantes, exercice corrigé,
            mini-projet et checklist qualité).
          </p>
        </div>
      ) : (
        <>
          {/* 1) LEÇON */}
          <Section
            step={1}
            icon={<BookOpen size={20} />}
            title="La leçon"
            accentText={accent.text}
          >
            <div className={`rounded-xl border ${accent.border} ${accent.bgSoft} p-5`}>
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                💡 L'analogie
              </p>
              <p className="mt-2 text-[15px] leading-relaxed text-slate-200">
                {content.lesson.analogy}
              </p>
            </div>
            <div className="mt-4 space-y-3">
              {content.lesson.paragraphs.map((paragraph, i) => (
                <p key={i} className="leading-relaxed text-slate-300">
                  {paragraph}
                </p>
              ))}
            </div>
          </Section>

          {/* 2) POURQUOI C'EST IMPORTANT */}
          <Section
            step={2}
            icon={<Briefcase size={20} />}
            title="Pourquoi c'est important"
            accentText={accent.text}
          >
            <p className="leading-relaxed text-slate-300">{content.why.intro}</p>
            <ul className="mt-4 space-y-2">
              {content.why.cases.map((useCase, i) => (
                <li key={i} className="flex gap-2.5 text-slate-300">
                  <CheckCircle2
                    size={18}
                    className={`mt-0.5 shrink-0 ${accent.text}`}
                  />
                  <span>{useCase}</span>
                </li>
              ))}
            </ul>
          </Section>

          {/* 3) EXEMPLE DE CODE */}
          <Section
            step={3}
            icon={<Code2 size={20} />}
            title="Exemple de code commenté"
            accentText={accent.text}
          >
            <p className="mb-3 text-sm font-medium text-slate-400">
              {content.codeExample.title}
            </p>
            <CodeEditor
              value={content.codeExample.code}
              language={content.codeExample.language}
              readOnly
              height={`${Math.min(620, content.codeExample.code.split('\n').length * 22 + 16)}px`}
            />
            <div className="mt-3 rounded-lg border border-white/10 bg-white/[0.02] p-4 text-sm leading-relaxed text-slate-300">
              {content.codeExample.explanation}
            </div>
          </Section>

          {/* 4) ERREURS COMMUNES */}
          <Section
            step={4}
            icon={<AlertTriangle size={20} />}
            title="Erreurs communes des débutants"
            accentText={accent.text}
          >
            <div className="space-y-3">
              {content.commonErrors.map((error, i) => (
                <div
                  key={i}
                  className="rounded-xl border border-rose-500/20 bg-rose-500/[0.04] p-4"
                >
                  <p className="flex items-start gap-2 font-medium text-rose-300">
                    <XCircle size={17} className="mt-0.5 shrink-0" /> {error.mistake}
                  </p>
                  <p className="mt-2 text-sm text-slate-400">
                    <span className="font-medium text-slate-300">Pourquoi : </span>
                    {error.why}
                  </p>
                  <p className="mt-1.5 text-sm text-emerald-300/90">
                    <span className="font-medium">✓ La bonne pratique : </span>
                    {error.fix}
                  </p>
                </div>
              ))}
            </div>
          </Section>

          {/* 5) EXERCICE + 6) CORRECTION (gérés ensemble, selon le type d'exo) */}
          <ExerciseSection
            key={skill.id}
            exercise={content.exercise}
            accentText={accent.text}
            accentBg={accent.bg}
            onSolved={() => setSkillStatus(skill.id, 'done')}
          />

          {/* 7) MINI-PROJET */}
          <Section
            step={7}
            icon={<Rocket size={20} />}
            title="Mini-projet final"
            accentText={accent.text}
          >
            <div className={`rounded-xl border ${accent.border} ${accent.bgSoft} p-5`}>
              <h3 className="font-semibold text-white">
                {content.miniProject.title}
              </h3>
              <p className="mt-1 text-sm text-slate-300">{content.miniProject.goal}</p>
              <ol className="mt-4 space-y-2">
                {content.miniProject.steps.map((step, i) => (
                  <li key={i} className="flex gap-3 text-sm text-slate-300">
                    <span
                      className={`grid h-6 w-6 shrink-0 place-items-center rounded-full text-xs font-bold ${accent.bg} text-white`}
                    >
                      {i + 1}
                    </span>
                    <span className="pt-0.5">{step}</span>
                  </li>
                ))}
              </ol>
            </div>
          </Section>

          {/* CHECKLIST QUALITÉ */}
          <QualityChecklist items={content.checklist} />
        </>
      )}

      {/* Navigation précédent / suivant */}
      <nav className="flex items-center justify-between gap-4 border-t border-white/5 pt-6">
        {prev ? (
          <Link
            to={`/skill/${prev.id}`}
            className="group flex items-center gap-2 text-sm text-slate-400 transition hover:text-white"
          >
            <ArrowLeft size={16} />
            <span>
              <span className="block text-xs text-slate-600">Précédent</span>
              {prev.title}
            </span>
          </Link>
        ) : (
          <span />
        )}
        {next ? (
          <Link
            to={`/skill/${next.id}`}
            className="group flex items-center gap-2 text-right text-sm text-slate-400 transition hover:text-white"
          >
            <span>
              <span className="block text-xs text-slate-600">Suivant</span>
              {next.title}
            </span>
            <ArrowRight size={16} />
          </Link>
        ) : (
          <span />
        )}
      </nav>
    </div>
  )
}
