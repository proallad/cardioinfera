import { useState } from 'react'
import {
  Menu,
  X,
  ArrowUpRight,
  ArrowRight,
} from 'lucide-react'

const links = [
  { name: 'Home', href: '#home' },
  { name: 'Prediction', upcoming: true },
  { name: 'Analytics', upcoming: true },
  { name: 'Model Insights', upcoming: true },
  {
    name: 'API Docs',
    href: 'https://heart-disease-fastapi-gij8.onrender.com/docs',
    external: true,
  },
]

function Navbar() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <header
      className="sticky top-0 z-50 border-b border-white/10
      bg-midnight/90 backdrop-blur-xl"
      onKeyDown={(event) => {
        if (event.key === 'Escape') setIsOpen(false)
      }}
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">

        <div className="flex h-20 items-center justify-between">

          <a
            href="#home"
            className="flex items-center gap-2"
            onClick={() => setIsOpen(false)}
          >
            <img
              src="/cardioinfera.svg"
              alt=""
              className="h-10 w-10"
            />

            <span className="font-heading text-2xl font-extrabold
              tracking-tight text-white">
              Cardio<span className="text-brand">Infera</span>
            </span>
          </a>

          <nav
            aria-label="Main navigation"
            className="hidden items-center gap-7 lg:flex"
          >
            {links.map((link) =>
              link.upcoming ? (
                <span
                  key={link.name}
                  title="Coming soon"
                  aria-disabled="true"
                  className="cursor-default text-sm text-slate-400"
                >
                  {link.name}
                </span>
              ) : (
                <a
                  key={link.name}
                  href={link.href}
                  target={link.external ? '_blank' : undefined}
                  rel={link.external ? 'noopener noreferrer' : undefined}
                  className={`flex items-center gap-1 text-sm
                    font-medium transition-colors duration-300
                    hover:text-brand ${
                      link.name === 'Home'
                        ? 'text-brand'
                        : 'text-slate-200'
                    }`}
                >
                  {link.name}

                  {link.external && <ArrowUpRight size={15} />}
                </a>
              )
            )}
          </nav>

          <div className="flex items-center gap-4">

            <a
              href="#overview"
              className="hidden items-center gap-2 rounded-xl
              bg-brand px-5 py-3 text-sm font-semibold
              text-midnight transition-all duration-300
              hover:-translate-y-0.5 hover:bg-teal-300
              hover:shadow-lg hover:shadow-teal-500/20
              lg:inline-flex"
            >
              Get Started
              <ArrowRight size={17} />
            </a>

            <button
              type="button"
              aria-label={isOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={isOpen}
              aria-controls="mobile-menu"
              onClick={() => setIsOpen(!isOpen)}
              className="rounded-lg border border-white/10
              p-2.5 text-white transition-colors
              hover:bg-white/10 lg:hidden"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>

          </div>
        </div>

        {isOpen && (
          <nav
            id="mobile-menu"
            aria-label="Mobile navigation"
            className="space-y-2 border-t border-white/10
            py-5 lg:hidden"
          >
            {links.map((link) =>
              link.upcoming ? (
                <div
                  key={link.name}
                  className="flex justify-between px-4 py-3
                  text-sm text-slate-400"
                >
                  {link.name}
                  <span className="text-xs">Coming soon</span>
                </div>
              ) : (
                <a
                  key={link.name}
                  href={link.href}
                  target={link.external ? '_blank' : undefined}
                  rel={link.external ? 'noopener noreferrer' : undefined}
                  onClick={() => setIsOpen(false)}
                  className="flex items-center justify-between
                  rounded-lg px-4 py-3 text-sm text-slate-200
                  transition-colors hover:bg-white/5 hover:text-brand"
                >
                  {link.name}
                  {link.external && <ArrowUpRight size={16} />}
                </a>
              )
            )}

            <a
              href="#overview"
              onClick={() => setIsOpen(false)}
              className="flex items-center justify-center gap-2
              rounded-xl bg-brand px-5 py-3 font-semibold
              text-midnight"
            >
              Get Started
              <ArrowRight size={18} />
            </a>
          </nav>
        )}

      </div>
    </header>
  )
}

export default Navbar