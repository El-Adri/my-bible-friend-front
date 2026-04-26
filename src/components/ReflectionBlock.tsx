import { Link } from 'react-router-dom'
import reflexionLac from '../assets/reflexion-lac.png'

export function ReflectionBlock() {
  return (
    <section className="glass-card rounded-[2rem] p-6 sm:p-8 lg:p-10">
      <div className="grid items-center gap-8 lg:grid-cols-[minmax(0,1fr)_auto] lg:gap-12">
        <article className="space-y-4 px-0 lg:pr-4">
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-sanctuary-gold-deep">
            Réflexion du jour
          </p>
          <h2 className="text-4xl font-extrabold leading-tight text-sanctuary-blue sm:text-5xl">
            La paix qui surpasse toute intelligence.
          </h2>
          <p className="max-w-xl text-lg leading-relaxed text-sanctuary-text-soft">
            « Ne vous inquiétez de rien ; mais en toute chose faites connaître vos besoins à Dieu par des
            prières et des supplications, avec des actions de grâces. »
          </p>
          <span className="block h-1 w-20 rounded-full bg-sanctuary-gold/70" />
          <Link
            to="/conseil-spirituel"
            className="primary-cta inline-flex cursor-pointer rounded-full px-6 py-3 text-sm font-semibold transition hover:brightness-105"
          >
            Commencer une discussion
          </Link>
        </article>

        <div className="mx-auto w-full max-w-[min(100%,20rem)] shrink-0 lg:mx-0 lg:max-w-[22rem]">
          <div className="overflow-hidden rounded-[1.75rem] shadow-[0_20px_45px_rgba(12,103,128,0.18)] ring-1 ring-white/60">
            <img
              src={reflexionLac}
              alt="Lac au coucher du soleil, ambiance paisible"
              className="aspect-[3/4] h-auto max-h-[26rem] w-full object-cover object-center"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
