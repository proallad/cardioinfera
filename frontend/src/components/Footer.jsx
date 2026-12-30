import {
  ArrowUp,
  ArrowUpRight,
  ShieldCheck,
  Code2,
  HeartPulse,
  BookOpen,
  ExternalLink,
  UserRound,
  FolderGit2,
} from 'lucide-react'

// Navigation links

const quickLinks = [
  {
    name: 'Home',
    href: '#home',
  },
  {
    name: 'Model Performance',
    href: '#overview',
  },
  {
    name: 'How It Works',
    href: '#how-it-works',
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
]

// External resources

const resources = [
  {
    name: 'GitHub Repository',
    href: 'https://github.com/proallad/cardioinfera',
    icon: FolderGit2,
  },
  {
    name: 'API Documentation',
    href: 'https://heart-disease-fastapi-gij8.onrender.com/docs',
    icon: BookOpen,
  },
  {
    name: 'GitHub Profile',
    href: 'https://github.com/proallad',
    icon: Code2,
  },
  {
    name: 'LinkedIn Profile',
    href: 'https://www.linkedin.com/in/proallad-chandra-day/',
    icon: UserRound,
  },
]

// Technology stack

const technologies = [
  'React',
  'FastAPI',
  'Python',
  'Scikit-learn',
  'Tailwind CSS',
  'Recharts',
  'Docker',
]

function Footer() {
  const currentYear = new Date().getFullYear()

  // Smooth section navigation

  function handleNavigation(event, href) {
    if (
      event.ctrlKey ||
      event.metaKey ||
      event.shiftKey ||
      event.altKey
    ) {
      return
    }

    const target = document.getElementById(
      href.slice(1)
    )

    if (!target) return

    event.preventDefault()

    const reducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches

    const navbarHeight =
      document.querySelector('header')?.offsetHeight || 80

    const targetPosition =
      href === '#home'
        ? 0
        : target.getBoundingClientRect().top +
          window.scrollY -
          navbarHeight

    if (window.location.hash !== href) {
      window.history.pushState(null, '', href)
    }

    window.scrollTo({
      top: Math.max(0, targetPosition),
      behavior: reducedMotion ? 'instant' : 'smooth',
    })
  }

  return (
    <footer
      id="footer"
      className="
        relative overflow-hidden
        border-t border-white/10
        bg-[#06131F]
      "
    >

      {/* Decorative top border */}

      <div
        aria-hidden="true"
        className="
          absolute left-1/2 top-0
          h-px w-4/5
          -translate-x-1/2
          bg-gradient-to-r
          from-transparent
          via-teal-400/50
          to-transparent
        "
      />

      {/* Background glow */}

      <div
        aria-hidden="true"
        className="
          pointer-events-none
          absolute -left-40 -top-40
          h-[450px] w-[450px]
          rounded-full
          bg-teal-500/5
          blur-[140px]
        "
      />

      <div
        aria-hidden="true"
        className="
          pointer-events-none
          absolute -bottom-40 right-0
          h-96 w-96 rounded-full
          bg-blue-500/5
          blur-[130px]
        "
      />

      <div
        className="
          relative z-10
          mx-auto max-w-7xl
          px-5 sm:px-8
        "
      >

        {/* Main footer content */}

        <div
          className="
            grid grid-cols-1
            gap-12 py-16
            sm:grid-cols-2
            lg:grid-cols-12
            lg:gap-10
            lg:py-20
          "
        >

          {/* Brand section */}

          <div className="lg:col-span-4">

            <a
              href="#home"
              onClick={(event) =>
                handleNavigation(event, '#home')
              }
              className="
                group inline-flex
                items-center gap-3
              "
            >

              <img
                src="/cardioinfera.svg"
                alt=""
                className="
                  h-12 w-12
                  transition-transform
                  duration-300
                  motion-safe:group-hover:scale-110
                "
              />

              <span
                className="
                  font-heading
                  text-3xl font-extrabold
                  tracking-tight text-white
                "
              >
                Cardio<span className="text-brand">
                  Infera
                </span>
              </span>

            </a>

            <p
              className="
                mt-5 text-sm
                font-semibold
                text-teal-400
              "
            >
              From Data to Heart Health Insights.
            </p>

            <p
              className="
                mt-4 max-w-sm
                text-sm leading-7
                text-slate-400
              "
            >
              An interactive machine learning project
              for exploring cardiovascular data,
              binary classification and model evaluation.
            </p>

            {/* Project repository button */}

            <a
              href="https://github.com/proallad/cardioinfera"
              target="_blank"
              rel="noopener noreferrer"
              className="
                group mt-7 inline-flex
                items-center gap-3
                rounded-xl border
                border-teal-400/20
                bg-teal-400/5
                px-5 py-3
                text-sm font-semibold
                text-teal-400
                transition-all duration-300
                hover:-translate-y-1
                hover:border-teal-400/50
                hover:bg-teal-400/10
              "
            >

              <FolderGit2 size={19} />

              View Source Code

              <ArrowUpRight
                size={17}
                className="
                  transition-transform
                  duration-300
                  motion-safe:group-hover:-translate-y-1
                  motion-safe:group-hover:translate-x-1
                "
              />

            </a>

          </div>

          {/* Quick navigation */}

          <nav
            aria-label="Footer navigation"
            className="lg:col-span-2"
          >

            <h3
              className="
                mb-6 text-base
                font-bold text-white
              "
            >
              Quick Links
            </h3>

            <ul className="space-y-4">

              {quickLinks.map((link) => (

                <li key={link.name}>

                  <a
                    href={link.href}
                    onClick={(event) =>
                      handleNavigation(event, link.href)
                    }
                    className="
                      group inline-flex
                      items-center gap-2
                      text-sm text-slate-400
                      transition-all duration-300
                      hover:text-teal-400
                      motion-safe:hover:translate-x-1
                    "
                  >

                    <span
                      aria-hidden="true"
                      className="
                        h-1.5 w-1.5
                        rounded-full
                        bg-slate-600
                        transition-colors
                        group-hover:bg-teal-400
                      "
                    />

                    {link.name}

                  </a>

                </li>

              ))}

            </ul>

          </nav>

          {/* Resources */}

          <div className="lg:col-span-3">

            <h3
              className="
                mb-6 text-base
                font-bold text-white
              "
            >
              Resources
            </h3>

            <ul className="space-y-5">

              {resources.map((resource) => {
                const Icon = resource.icon

                return (
                  <li key={resource.name}>

                    <a
                      href={resource.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="
                        group inline-flex
                        items-center gap-3
                        text-sm text-slate-400
                        transition-all duration-300
                        hover:text-teal-400
                      "
                    >

                      <Icon
                        size={17}
                        className="
                          shrink-0 text-slate-500
                          transition-colors
                          group-hover:text-teal-400
                        "
                      />

                      {resource.name}

                      <ExternalLink
                        size={13}
                        className="
                          shrink-0
                          text-slate-500
                          transition-all duration-300
                          group-hover:text-teal-400
                          motion-safe:group-hover:-translate-y-0.5
                        "
                      />

                    </a>

                  </li>
                )
              })}

            </ul>

          </div>

          {/* Technology stack */}

          <div className="lg:col-span-3">

            <h3
              className="
                mb-6 text-base
                font-bold text-white
              "
            >
              Built With
            </h3>

            <div className="flex flex-wrap gap-2.5">

              {technologies.map((technology) => (

                <span
                  key={technology}
                  className="
                    rounded-lg
                    border border-white/10
                    bg-white/[0.03]
                    px-3 py-2
                    text-xs font-medium
                    text-slate-300
                    transition-all duration-300
                    hover:border-teal-400/30
                    hover:bg-teal-400/5
                    hover:text-teal-400
                  "
                >

                  {technology}

                </span>

              ))}

            </div>

            <div
              className="
                mt-7 flex items-center
                gap-2 text-xs
                font-medium text-teal-400
              "
            >

              <HeartPulse
                size={17}
                className="motion-safe:animate-pulse"
              />

              Machine Learning & Analytics

            </div>

          </div>

        </div>

        {/* Educational disclaimer */}

        <div
          className="
            mb-10 flex
            flex-col items-start
            gap-4 rounded-2xl
            border border-teal-400/15
            bg-teal-400/[0.035]
            p-5 sm:flex-row
            sm:items-center
            md:p-6
          "
        >

          <div
            className="
              flex h-12 w-12
              shrink-0 items-center
              justify-center rounded-xl
              bg-teal-400/10
              text-teal-400
            "
          >

            <ShieldCheck size={25} />

          </div>

          <div>

            <h4
              className="
                mb-2 text-sm
                font-semibold
                text-teal-400
              "
            >
              Educational Use Only
            </h4>

            <p
              className="
                text-sm leading-6
                text-slate-400
              "
            >
              CardioInfera is an educational machine
              learning demonstration. Its predictions
              do not establish a medical diagnosis.
              Use sample data and avoid submitting
              personal medical information.
            </p>

          </div>

        </div>

        {/* Bottom copyright section */}

        <div
          className="
            flex flex-col
            items-center justify-between
            gap-6 border-t
            border-white/10
            py-8 text-center
            lg:flex-row lg:text-left
          "
        >

          {/* Copyright */}

          <p
            className="
              text-sm text-slate-400
            "
          >
            © {currentYear} CardioInfera.
            All rights reserved.
          </p>

          {/* Developer credit */}

          <div
            className="
              flex flex-wrap items-center
              justify-center gap-2
              text-sm text-slate-400
            "
          >

            <Code2
              size={17}
              className="text-teal-400"
            />

            <span>Designed & Developed by</span>

            <a
              href="https://www.linkedin.com/in/proallad-chandra-day/"
              target="_blank"
              rel="noopener noreferrer"
              className="
                inline-flex items-center
                gap-1 font-semibold
                text-teal-400
                transition-colors
                hover:text-teal-300
              "
            >

              Proallad Chandra Day

              <ArrowUpRight size={14} />

            </a>

          </div>

          {/* Back to top */}

          <a
            href="#home"
            onClick={(event) =>
              handleNavigation(event, '#home')
            }
            aria-label="Back to top"
            className="
              group inline-flex
              items-center gap-3
              rounded-xl border
              border-white/10
              bg-white/[0.03]
              px-4 py-3
              text-sm font-medium
              text-slate-300
              transition-all duration-300
              hover:border-teal-400/40
              hover:bg-teal-400/10
              hover:text-teal-400
              motion-safe:hover:-translate-y-1
            "
          >

            Back to Top

            <ArrowUp
              size={17}
              className="
                transition-transform
                duration-300
                motion-safe:group-hover:-translate-y-1
              "
            />

          </a>

        </div>

      </div>

    </footer>
  )
}

export default Footer