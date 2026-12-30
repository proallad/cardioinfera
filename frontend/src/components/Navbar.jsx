import { useEffect, useRef, useState } from 'react'

import {
  Menu,
  X,
  ArrowUpRight,
  ArrowRight,
} from 'lucide-react'

// Navigation links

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
    href: '#analytics',
  },
  {
    name: 'Model Insights',
    href: '#model-insights',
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

  const [isScrolled, setIsScrolled] = useState(false)

  const navbarRef = useRef(null)

  const menuButtonRef = useRef(null)

  // Automatic active navigation

  useEffect(() => {
    let frame

    function updateNavigation() {
      const scrollPosition = window.scrollY

      setIsScrolled(scrollPosition > 20)

      const sections = links
        .filter((link) => !link.external)
        .map((link) => ({
          href: link.href,
          element: document.getElementById(
            link.href.slice(1)
          ),
        }))
        .filter((section) => section.element)

      let currentSection = '#home'

      let closestTop = -Infinity

      const offset = 130

      sections.forEach((section) => {
        const top =
          section.element.getBoundingClientRect().top

        if (top <= offset && top > closestTop) {
          closestTop = top
          currentSection = section.href
        }
      })

      setActiveLink(currentSection)
    }

    function handleScroll() {
      cancelAnimationFrame(frame)

      frame = requestAnimationFrame(updateNavigation)
    }

    handleScroll()

    window.addEventListener('scroll', handleScroll, {
      passive: true,
    })

    window.addEventListener('resize', handleScroll)

    window.addEventListener('hashchange', handleScroll)

    window.addEventListener('load', handleScroll)

    return () => {
      cancelAnimationFrame(frame)

      window.removeEventListener('scroll', handleScroll)

      window.removeEventListener('resize', handleScroll)

      window.removeEventListener(
        'hashchange',
        handleScroll
      )

      window.removeEventListener('load', handleScroll)
    }
  }, [])

  // Close mobile menu when clicking outside

  useEffect(() => {
    if (!isOpen) return

    function handleOutsideClick(event) {
      if (
        navbarRef.current &&
        !navbarRef.current.contains(event.target)
      ) {
        setIsOpen(false)
      }
    }

    function handleEscape(event) {
      if (event.key === 'Escape') {
        setIsOpen(false)

        menuButtonRef.current?.focus()
      }
    }

    function handleResize() {
      if (window.innerWidth >= 1024) {
        setIsOpen(false)
      }
    }

    document.addEventListener(
      'pointerdown',
      handleOutsideClick
    )

    document.addEventListener(
      'keydown',
      handleEscape
    )

    window.addEventListener('resize', handleResize)

    return () => {
      document.removeEventListener(
        'pointerdown',
        handleOutsideClick
      )

      document.removeEventListener(
        'keydown',
        handleEscape
      )

      window.removeEventListener(
        'resize',
        handleResize
      )
    }
  }, [isOpen])

  // Smooth navigation

  function handleNavigation(event, link) {
    setIsOpen(false)

    if (
      link.external ||
      event.ctrlKey ||
      event.metaKey ||
      event.shiftKey ||
      event.altKey
    ) {
      return
    }

    const target = document.getElementById(
      link.href.slice(1)
    )

    if (!target) return

    event.preventDefault()

    setActiveLink(link.href)

    if (window.location.hash !== link.href) {
      window.history.pushState(null, '', link.href)
    }

    const reduceMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches

    const navbarHeight =
      navbarRef.current?.offsetHeight || 80

    const targetPosition =
      link.href === '#home'
        ? 0
        : target.getBoundingClientRect().top +
          window.scrollY -
          navbarHeight

    window.scrollTo({
      top: Math.max(0, targetPosition),
      behavior: reduceMotion ? 'instant' : 'smooth',
    })
  }

  return (
    <header
      ref={navbarRef}
      className={`
        sticky top-0 z-50
        border-b backdrop-blur-xl
        transition-all duration-300
        ${
          isScrolled
            ? 'border-white/10 bg-midnight/95 shadow-lg shadow-black/10'
            : 'border-white/10 bg-midnight/90'
        }
      `}
    >

      <div className="mx-auto max-w-7xl px-5 sm:px-8">

        <div
          className="
            flex h-20 items-center
            justify-between
          "
        >

          {/* Brand Logo */}

          <a
            href="#home"
            onClick={(event) =>
              handleNavigation(event, {
                href: '#home',
              })
            }
            className="
              group flex items-center gap-2
              rounded-lg
              focus-visible:outline-2
              focus-visible:outline-teal-400
            "
          >

            <img
              src="/cardioinfera.svg"
              alt=""
              className="
                h-10 w-10
                transition-transform duration-300
                motion-safe:group-hover:scale-110
              "
            />

            <span
              className="
                font-heading text-xl
                font-extrabold tracking-tight
                text-white sm:text-2xl
              "
            >
              Cardio<span className="text-brand">
                Infera
              </span>
            </span>

          </a>

          {/* Desktop Navigation */}

          <nav
            aria-label="Main navigation"
            className="
              hidden items-center
              gap-7 lg:flex
            "
          >

            {links.map((link) => {
              const isActive = activeLink === link.href

              return (
                <a
                  key={link.name}
                  href={link.href}
                  target={
                    link.external ? '_blank' : undefined
                  }
                  rel={
                    link.external
                      ? 'noopener noreferrer'
                      : undefined
                  }
                  onClick={(event) =>
                    handleNavigation(event, link)
                  }
                  aria-current={
                    isActive ? 'location' : undefined
                  }
                  className={`
                    group relative flex
                    items-center gap-1
                    py-3 text-sm font-medium
                    transition-colors duration-300
                    hover:text-brand
                    focus-visible:outline-2
                    focus-visible:outline-teal-400
                    ${
                      isActive
                        ? 'text-brand'
                        : 'text-slate-300'
                    }
                  `}
                >

                  {link.name}

                  {link.external && (
                    <ArrowUpRight
                      size={15}
                      className="
                        transition-transform
                        duration-300
                        motion-safe:group-hover:translate-x-0.5
                        motion-safe:group-hover:-translate-y-0.5
                      "
                    />
                  )}

                  {/* Animated underline */}

                  {!link.external && (
                    <span
                      aria-hidden="true"
                      className={`
                        absolute bottom-1 left-0
                        h-0.5 w-full
                        origin-left rounded-full
                        bg-gradient-to-r
                        from-teal-400 to-cyan-400
                        transition-transform duration-300
                        motion-reduce:transition-none
                        ${
                          isActive
                            ? 'scale-x-100'
                            : 'scale-x-0 group-hover:scale-x-100'
                        }
                      `}
                    />
                  )}

                </a>
              )
            })}

          </nav>

          {/* Action Buttons */}

          <div className="flex items-center gap-4">

            <a
              href="#prediction"
              onClick={(event) =>
                handleNavigation(event, {
                  href: '#prediction',
                })
              }
              className="
                group hidden items-center
                gap-2 rounded-xl
                bg-brand px-5 py-3
                text-sm font-semibold
                text-midnight
                transition-all duration-300
                hover:-translate-y-0.5
                hover:bg-teal-300
                hover:shadow-lg
                hover:shadow-teal-500/20
                focus-visible:outline-2
                focus-visible:outline-teal-300
                focus-visible:outline-offset-4
                lg:inline-flex
              "
            >

              Get Started

              <ArrowRight
                size={17}
                className="
                  transition-transform duration-300
                  motion-safe:group-hover:translate-x-1
                "
              />

            </a>

            {/* Mobile Menu Button */}

            <button
              ref={menuButtonRef}
              type="button"
              aria-label={
                isOpen ? 'Close menu' : 'Open menu'
              }
              aria-expanded={isOpen}
              aria-controls="mobile-menu"
              onClick={() =>
                setIsOpen((previous) => !previous)
              }
              className={`
                rounded-xl border
                p-2.5 transition-all
                duration-300 lg:hidden
                ${
                  isOpen
                    ? 'border-teal-400/30 bg-teal-400/10 text-brand'
                    : 'border-white/10 text-white hover:bg-white/10'
                }
              `}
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
          className={`
            absolute left-0 right-0
            top-full max-h-[calc(100dvh-5rem)]
            overflow-y-auto
            border-b border-white/10
            bg-[#071725]
            shadow-2xl shadow-black/30
            lg:hidden
            ${isOpen ? 'block' : 'hidden'}
          `}
        >

          <div
            className="
              mx-auto max-w-7xl
              space-y-2 px-5
              pb-6 pt-4 sm:px-8
            "
          >

            {links.map((link) => {
              const isActive = activeLink === link.href

              return (
                <a
                  key={link.name}
                  href={link.href}
                  target={
                    link.external ? '_blank' : undefined
                  }
                  rel={
                    link.external
                      ? 'noopener noreferrer'
                      : undefined
                  }
                  onClick={(event) =>
                    handleNavigation(event, link)
                  }
                  aria-current={
                    isActive ? 'location' : undefined
                  }
                  className={`
                    flex items-center
                    justify-between rounded-xl
                    px-4 py-3.5
                    text-sm font-medium
                    transition-all duration-300
                    hover:bg-white/5
                    hover:text-brand
                    ${
                      isActive
                        ? 'bg-teal-400/10 text-brand'
                        : 'text-slate-200'
                    }
                  `}
                >

                  <div className="flex items-center gap-3">

                    {isActive && (
                      <span
                        aria-hidden="true"
                        className="
                          h-2 w-2 rounded-full
                          bg-brand
                          shadow-lg shadow-teal-400/30
                        "
                      />
                    )}

                    {link.name}

                  </div>

                  {link.external && (
                    <ArrowUpRight size={17} />
                  )}

                </a>
              )
            })}

            {/* Mobile Get Started Button */}

            <div className="pt-3">

              <a
                href="#prediction"
                onClick={(event) =>
                  handleNavigation(event, {
                    href: '#prediction',
                  })
                }
                className="
                  flex w-full items-center
                  justify-center gap-2
                  rounded-xl bg-brand
                  px-5 py-3.5
                  font-semibold text-midnight
                  transition-all duration-300
                  hover:bg-teal-300
                "
              >

                Get Started

                <ArrowRight size={18} />

              </a>

            </div>

          </div>

        </nav>

      </div>

    </header>
  )
}

export default Navbar