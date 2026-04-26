import { Compass, Sparkles } from 'lucide-react'
import { Link } from 'react-router-dom'

const cartes = [
  {
    to: '/conseil-spirituel',
    titre: 'Parler avec la Bible',
    description:
      'Un guide personnalisé basé sur les textes, pour éclairer vos décisions avec douceur et clarté.',
    cta: 'Recevoir un conseil',
    icone: Compass,
    variante: 'clair' as const,
  },
  {
    to: '/creator',
    titre: 'Espace Créateur',
    description: 'Découvrez qui conçoit cette expérience et les services proposés autour du produit.',
    cta: 'Accéder à l’espace',
    icone: Sparkles,
    variante: 'fonce' as const,
  },
] as const

export function QuickActionCards() {
  return (
    <section className="grid grid-cols-1 gap-5 md:grid-cols-2">
      {cartes.map((carte) => {
        const Icone = carte.icone
        const estFonce = carte.variante === 'fonce'
        return (
          <Link
            key={carte.titre}
            to={carte.to}
            className={[
              'group flex min-h-[280px] flex-col rounded-3xl p-8 transition hover:-translate-y-0.5',
              estFonce
                ? 'bg-gradient-to-br from-[#03232f] to-[#0f5f79] text-white shadow-[0_20px_40px_rgba(3,35,47,0.22)]'
                : 'glass-card text-sanctuary-text',
            ].join(' ')}
          >
            <span
              className={[
                'mb-5 inline-flex w-fit rounded-xl p-2.5',
                estFonce ? 'bg-white/15 text-white' : 'bg-sanctuary-gold/45 text-sanctuary-blue',
              ].join(' ')}
            >
              <Icone size={20} />
            </span>
            <h3
              className={['text-2xl font-bold leading-tight', estFonce ? 'text-white' : 'text-sanctuary-text'].join(
                ' ',
              )}
            >
              {carte.titre}
            </h3>
            <p
              className={[
                'mt-4 flex-1 text-sm leading-relaxed',
                estFonce ? 'text-white/80' : 'text-sanctuary-text-soft',
              ].join(' ')}
            >
              {carte.description}
            </p>
            <span
              className={[
                'mt-8 inline-flex cursor-pointer text-sm font-semibold transition group-hover:translate-x-0.5',
                estFonce ? 'text-sanctuary-gold' : 'text-sanctuary-blue',
              ].join(' ')}
            >
              {carte.cta} →
            </span>
          </Link>
        )
      })}
    </section>
  )
}
