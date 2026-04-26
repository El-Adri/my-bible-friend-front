import { Menu, Share2 } from 'lucide-react'
import { NavLink } from 'react-router-dom'

const liens = [
  { to: '/', label: 'Accueil' },
  { to: '/conseil-spirituel', label: 'Parler avec la Bible' },
  { to: '/creator', label: 'Créateur' },
]

export function Navbar() {
  return (
    <header className="glass-card sticky top-3 z-30 rounded-full px-4 py-3 sm:px-6">
      <div className="flex items-center justify-between gap-3">
        <NavLink
          to="/"
          className="cursor-pointer text-sm font-extrabold tracking-tight text-sanctuary-blue transition hover:opacity-85 sm:text-lg"
        >
          My Bible Friend
        </NavLink>

        <nav className="hidden items-center gap-2 md:flex">
          {liens.map((lien) => (
            <NavLink
              key={lien.to}
              to={lien.to}
              className={({ isActive }) =>
                [
                  'cursor-pointer rounded-full px-4 py-2 text-sm font-medium transition',
                  isActive
                    ? 'bg-sanctuary-blue text-white'
                    : 'bg-white/60 text-sanctuary-blue hover:bg-white/90',
                ].join(' ')
              }
            >
              {lien.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <span className="hidden rounded-full bg-sanctuary-gold/45 px-3 py-1 text-xs font-semibold text-sanctuary-text sm:inline-flex">
            Développé par Eliott
          </span>
          <button
            type="button"
            className="cursor-pointer rounded-full bg-white/75 p-2 text-sanctuary-blue transition hover:bg-white"
            aria-label="Partager"
          >
            <Share2 size={16} />
          </button>
          <button
            type="button"
            className="cursor-pointer rounded-full bg-white/75 p-2 text-sanctuary-blue transition hover:bg-white md:hidden"
            aria-label="Ouvrir le menu"
          >
            <Menu size={16} />
          </button>
        </div>
      </div>
    </header>
  )
}
