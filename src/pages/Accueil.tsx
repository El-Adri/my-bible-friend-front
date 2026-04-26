import { MessageCircle, Mic } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Footer } from '../components/Footer'
import { Header } from '../components/Header'
import { Navbar } from '../components/Navbar'
import { QuickActionCards } from '../components/QuickActionCards'
import { ReflectionBlock } from '../components/ReflectionBlock'

export function Accueil() {
  return (
    <div className="flex min-h-screen flex-col">
      <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col gap-8 px-4 py-4 sm:px-6 sm:py-6 lg:gap-12 lg:px-8">
        <Navbar />
        <Header />

        <section className="glass-card rounded-[2rem] p-4 sm:p-6 lg:p-8">
          <div className="rounded-[1.75rem] bg-white/70 p-4 sm:p-6">
            <article className="mb-8 flex w-fit max-w-full items-center gap-3 rounded-full bg-white px-3 py-2 shadow-[0_8px_20px_rgba(12,103,128,0.08)]">
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-sanctuary-sky-soft text-sanctuary-blue">
                ✨
              </span>
              <p className="truncate text-sm text-sanctuary-text sm:text-base">
                Bonjour, sur quoi souhaitez-vous échanger aujourd&apos;hui ?
              </p>
            </article>

            <div className="flex justify-center">
              <Link
                to="/conseil-spirituel"
                className="group inline-flex cursor-pointer flex-col items-center gap-2 text-center text-xs font-semibold uppercase tracking-[0.22em] text-sanctuary-blue transition hover:opacity-90"
              >
                <span className="primary-cta inline-flex h-16 w-16 items-center justify-center rounded-full transition group-hover:scale-105">
                  <Mic size={24} />
                </span>
                Parler avec la Bible
              </Link>
            </div>

            <div className="mt-8 flex justify-center">
              <Link
                to="/conseil-spirituel"
                className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-white/85 px-5 py-2 text-sm font-semibold text-sanctuary-blue transition hover:bg-white"
              >
                <MessageCircle size={16} />
                Démarrer une conversation
              </Link>
            </div>
          </div>
        </section>

        <QuickActionCards />
        <ReflectionBlock />
      </main>
      <Footer />
    </div>
  )
}
