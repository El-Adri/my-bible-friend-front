import { NavLink } from 'react-router-dom'

export function Footer() {
  return (
    <footer className="mt-auto w-full border-t border-white/40 bg-white/35 py-10 backdrop-blur-md">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-8 px-4 sm:px-6 lg:flex-row lg:items-start lg:justify-between lg:px-8">
        <div className="space-y-2">
          <p className="text-lg font-extrabold tracking-tight text-sanctuary-blue">My Bible Friend</p>
          <p className="max-w-sm text-sm leading-relaxed text-sanctuary-text-soft">
            Votre ami dans la foi — échanger, écouter et grandir ensemble.
          </p>
        </div>

        <nav className="flex flex-col gap-2 text-sm font-semibold text-sanctuary-blue">
          <NavLink to="/" className="transition hover:text-sanctuary-gold-deep">
            Accueil
          </NavLink>
          <NavLink to="/conseil-spirituel" className="transition hover:text-sanctuary-gold-deep">
            Parler avec la Bible
          </NavLink>
          <NavLink to="/creator" className="transition hover:text-sanctuary-gold-deep">
            Créateur
          </NavLink>
        </nav>

        <div className="space-y-2 text-sm text-sanctuary-text-soft">
          <p className="font-semibold text-sanctuary-text">Contact</p>
          <a
            href="mailto:eliottholel@gmail.com"
            className="block cursor-pointer text-sanctuary-blue underline-offset-4 transition hover:underline"
          >
            eliottholel@gmail.com
          </a>
        </div>
      </div>

      <div className="mx-auto mt-8 max-w-6xl border-t border-white/30 px-4 pt-6 text-center text-xs text-sanctuary-text-soft sm:px-6 lg:px-8">
        © {new Date().getFullYear()} My Bible Friend — Eliott Elisée HOLEL
      </div>
    </footer>
  )
}
