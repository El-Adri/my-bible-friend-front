import { Code2, Mail, Smartphone, Globe, Workflow } from 'lucide-react'
import photoCreateur from '../assets/photo-createur.jpg'
import qrcodeWhatsApp from '../assets/qrcode-whatsapp.png'
import { Footer } from '../components/Footer'
import { Navbar } from '../components/Navbar'

const services = [
  { label: 'Applications Web', icon: Globe },
  { label: 'Applications Mobile', icon: Smartphone },
  { label: 'APIs et architecture backend', icon: Workflow },
]

export function Creator() {
  return (
    <div className="flex min-h-screen flex-col">
      <main className="mx-auto flex w-full max-w-5xl flex-1 flex-col gap-8 px-4 py-4 sm:px-6 sm:py-6 lg:px-8">
        <Navbar />

        <section className="glass-card overflow-hidden rounded-[2rem] p-6 sm:p-8 lg:p-10">
          {/* Ligne principale : identité + portrait */}
          <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_min(100%,17.5rem)] lg:items-start lg:gap-12">
            <article className="space-y-5 lg:pt-1">
              <p className="text-xs font-semibold uppercase tracking-[0.26em] text-sanctuary-gold-deep">
                Profil créateur
              </p>
              <h1 className="text-4xl font-extrabold leading-tight text-sanctuary-blue sm:text-5xl">
                Eliott Elisée HOLEL
              </h1>
              <p className="text-xl font-semibold text-sanctuary-text">Développeur d’applications</p>
              <p className="max-w-2xl text-base leading-relaxed text-sanctuary-text-soft sm:text-lg">
                Je conçois des produits numériques élégants, rapides et robustes avec une approche orientée expérience
                utilisateur premium et architecture durable.
              </p>

              <a
                href="mailto:eliottholel@gmail.com"
                className="primary-cta inline-flex w-fit cursor-pointer items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition hover:brightness-105"
              >
                <Mail size={16} />
                Contacter : eliottholel@gmail.com
              </a>

              <div className="w-full max-w-[12.5rem] rounded-[1.25rem] bg-white/90 p-4 shadow-[0_12px_28px_rgba(12,103,128,0.1)] ring-1 ring-white/90">
                <p className="text-center text-[0.65rem] font-semibold uppercase tracking-[0.2em] text-sanctuary-gold-deep">
                  WhatsApp
                </p>
                <div className="mx-auto mt-2 rounded-lg bg-white p-2 shadow-[inset_0_1px_2px_rgba(12,103,128,0.06)]">
                  <img
                    src={qrcodeWhatsApp}
                    alt="QR code pour ouvrir une discussion WhatsApp avec le créateur"
                    className="aspect-square w-full max-w-[9.5rem] object-contain"
                    width={152}
                    height={152}
                  />
                </div>
                <p className="mt-2 text-center text-[0.65rem] leading-relaxed text-sanctuary-text-soft">
                  Scannez pour écrire sur WhatsApp
                </p>
              </div>
            </article>

            <div className="mx-auto w-full max-w-[17.5rem] shrink-0 lg:mx-0">
              <div className="overflow-hidden rounded-[1.75rem] shadow-[0_22px_48px_rgba(12,103,128,0.2)] ring-1 ring-white/70">
                <img
                  src={photoCreateur}
                  alt="Eliott Elisée HOLEL, développeur d’applications"
                  className="aspect-[3/4] w-full object-cover object-top"
                />
              </div>
            </div>
          </div>

          {/* Services : pleine largeur, séparé visuellement */}
          <aside className="mt-10 rounded-[1.6rem] border-t border-white/55 bg-gradient-to-br from-sanctuary-blue to-[#083f51] p-6 pt-10 text-white sm:p-8">
            <div className="mb-5 inline-flex rounded-xl bg-white/15 p-2.5">
              <Code2 size={22} />
            </div>
            <h2 className="text-2xl font-bold">Services</h2>
            <ul className="mt-5 flex flex-row flex-wrap justify-center gap-3 lg:justify-start">
              {services.map((service) => {
                const Icone = service.icon
                return (
                  <li
                    key={service.label}
                    className="flex min-w-[10.5rem] max-w-[15rem] flex-1 cursor-default items-center gap-3 rounded-xl bg-white/10 px-4 py-3 transition hover:bg-white/15 sm:min-w-[11.5rem] sm:max-w-none sm:flex-[1_1_0]"
                  >
                    <Icone size={16} className="shrink-0" />
                    <span className="text-sm font-medium leading-snug">{service.label}</span>
                  </li>
                )
              })}
            </ul>
          </aside>
        </section>
      </main>
      <Footer />
    </div>
  )
}
