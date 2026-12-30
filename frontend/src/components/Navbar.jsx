import { useState } from 'react'
import {
  Menu,
  X,
  ArrowUpRight,
  ArrowRight,
} from 'lucide-react'

const links = [
  {
    name: 'Home',
    href: '#home',
  },
  {
    name: 'Prediction',
    href: '#prediction',
  },
  {
    name: 'Analytics',
    href: '#overview',
  },
  {
    name: 'Model Insights',
    href: '#how-it-works',
  },
  {
    name: 'API Docs',
    href: 'https://heart-disease-fastapi-gij8.onrender.com/docs',
    external: true,
  },
]

function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [activeLink, setActiveLink] = useState(
    () => window.location.hash || '#home'
  )

  function handleNavigation(link) {
    if (!link.external) {
      setActiveLink(link.href)
    }

    setIsOpen(false)
  }

  return (
    <header
      className="sticky top-0 z-50
      border-b border-white/10
      bg-midnight/90 backdrop-blur-xl"
      onKeyDown={(event) => {
        if (event.key === 'Escape') {
          setIsOpen(false)
        }
      }}
    >

      <div className="mx-auto max-w-7xl px-5 sm:px-8">

        <div className="flex h-20 items-center justify-between">

          {/* Brand Logo */}

          <a
            href="#home"
            onClick={() => {
              setActiveLink('#home')
              setIsOpen(false)
            }}
            className="flex items-center gap-2"
          >

            <img
              src="/cardioinfera.svg"
              alt=""
              className="h-10 w-10"
            />

            <span className="font-heading text-2xl
              font-extrabold tracking-tight text-white">

              Cardio
              <span className="text-brand">
                Infera
              </span>

            </span>

          </a>

          {/* Desktop Navigation */}

          <nav
            aria-label="Main navigation"
            className="hidden items-center gap-7 lg:flex"
          >

            {links.map((link) => (

              <a
                key={link.name}
                href={link.href}
                target={link.external ? '_blank' : undefined}
                rel={
                  link.external
                    ? 'noopener noreferrer'
                    : undefined
                }
                onClick={() => handleNavigation(link)}
                aria-current={
                  activeLink === link.href
                    ? 'location'
                    : undefined
                }
                className={`relative flex items-center
                  gap-1 text-sm font-medium
                  transition-colors duration-300
                  hover:text-brand
                  ${
                    activeLink === link.href
                      ? 'text-brand'
                      : 'text-slate-300'
                  }`}
              >

                {link.name}

                {link.external && (
                  <ArrowUpRight size={15} />
                )}

              </a>

            ))}

          </nav>

          {/* Action Buttons */}

          <div className="flex items-center gap-4">

            <a
              href="#prediction"
              onClick={() => {
                setActiveLink('#prediction')
                setIsOpen(false)
              }}
              className="hidden items-center gap-2
              rounded-xl bg-brand px-5 py-3
              text-sm font-semibold text-midnight
              transition-all duration-300
              hover:-translate-y-0.5
              hover:bg-teal-300
              hover:shadow-lg
              hover:shadow-teal-500/20
              lg:inline-flex"
            >

              Get Started

              <ArrowRight size={17} />

            </a>

            {/* Mobile Menu Button */}

            <button
              type="button"
              aria-label={
                isOpen ? 'Close menu' : 'Open menu'
              }
              aria-expanded={isOpen}
              aria-controls="mobile-menu"
              onClick={() => setIsOpen(!isOpen)}
              className="rounded-lg border
              border-white/10 p-2.5 text-white
              transition-colors hover:bg-white/10
              lg:hidden"
            >

              {isOpen ? (
                <X size={24} />
              ) : (
                <Menu size={24} />
              )}

            </button>

          </div>

        </div>

        {/* Mobile Navigation */}

        <nav
          id="mobile-menu"
          aria-label="Mobile navigation"
          className={`space-y-2 border-t
            border-white/10 py-5 lg:hidden
            ${isOpen ? 'block' : 'hidden'}`}
        >

          {links.map((link) => (

            <a
              key={link.name}
              href={link.href}
              target={link.external ? '_blank' : undefined}
              rel={
                link.external
                  ? 'noopener noreferrer'
                  : undefined
              }
              onClick={() => handleNavigation(link)}
              className={`flex items-center
                justify-between rounded-lg
                px-4 py-3 text-sm font-medium
                transition-colors
                hover:bg-white/5 hover:text-brand
                ${
                  activeLink === link.href
                    ? 'bg-teal-400/10 text-brand'
                    : 'text-slate-200'
                }`}
            >

              {link.name}

              {link.external && (
                <ArrowUpRight size={16} />
              )}

            </a>

          ))}

          <a
            href="#prediction"
            onClick={() => {
              setActiveLink('#prediction')
              setIsOpen(false)
            }}
            className="flex items-center
            justify-center gap-2 rounded-xl
            bg-brand px-5 py-3 font-semibold
            text-midnight transition-colors
            hover:bg-teal-300"
          >

            Get Started

            <ArrowRight size={18} />

          </a>

        </nav>

      </div>

    </header>
  )
}

export default Navbar