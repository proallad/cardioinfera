import { useState } from 'react'
import {
  ArrowRight,
  ArrowUpRight,
  Activity,
  Pause,
  Play,
  ShieldCheck,
} from 'lucide-react'

function Hero() {
  const [paused, setPaused] = useState(false)

  return (
    <section className="hero-section relative overflow-hidden">

      <div className="hero-grid" aria-hidden="true" />
      <div className="hero-glow" aria-hidden="true" />

      <div className="relative z-10 mx-auto grid max-w-7xl
        items-center gap-12 px-6 py-20 lg:grid-cols-2
        lg:px-8 lg:py-28">

        {/* LEFT CONTENT */}

        <div className="text-center lg:text-left">

          <div className="mb-7 inline-flex items-center gap-2
            rounded-full border border-teal-400/20
            bg-teal-400/5 px-4 py-2 text-xs font-medium
            text-teal-300">

            <Activity size={16} />
            Machine Learning Analytics

          </div>

          <h1 className="font-heading text-4xl font-extrabold
            leading-[1.12] tracking-tight text-white
            sm:text-5xl lg:text-6xl xl:text-7xl">

            Explore the data
            <br />

            behind

            <span className="hero-gradient">
              {' '}heart
              <br />
              health.
            </span>

          </h1>

          <p className="mx-auto mt-7 max-w-xl text-base
            leading-8 text-slate-300 sm:text-lg lg:mx-0">

            Discover how machine learning transforms
            13 cardiovascular features into predictions
            through an interactive, educational experience.

          </p>

          <div className="mt-9 flex flex-col justify-center
            gap-4 sm:flex-row lg:justify-start">

            <a
              href="#overview"
              className="group inline-flex items-center
              justify-center gap-3 rounded-xl bg-brand
              px-7 py-4 font-semibold text-midnight
              transition-all duration-300
              hover:-translate-y-1 hover:bg-teal-300
              hover:shadow-lg hover:shadow-teal-500/20"
            >
              Explore Model

              <ArrowRight
                size={19}
                className="transition-transform
                group-hover:translate-x-1"
              />
            </a>

            <a
              href="https://heart-disease-fastapi-gij8.onrender.com/docs"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center
              justify-center gap-3 rounded-xl
              border border-white/15 bg-white/5
              px-7 py-4 font-medium text-white
              transition-all duration-300
              hover:border-brand/60 hover:bg-white/10"
            >
              API Documentation

              <ArrowUpRight size={18} />
            </a>

          </div>

          <div className="mt-7 flex items-center
            justify-center gap-2 text-xs text-slate-400
            lg:justify-start">

            <ShieldCheck size={16} />

            Educational use only. Use sample data.

          </div>

        </div>

        {/* RIGHT VISUALIZATION */}

        <div
          className={`heart-stage relative mx-auto
          aspect-square w-full max-w-[530px]
          ${paused ? 'is-paused' : ''}`}
        >

          <div className="heart-aura" />

          <svg
            viewBox="0 0 500 500"
            className="relative h-full w-full"
            role="img"
            aria-label="Illustrative animated heart and ECG waveform"
          >

            <defs>

              <linearGradient
                id="heartGradient"
                x1="0%"
                y1="0%"
                x2="100%"
                y2="100%"
              >
                <stop offset="0%" stopColor="#99F6E4" />
                <stop offset="50%" stopColor="#2DD4BF" />
                <stop offset="100%" stopColor="#0891B2" />
              </linearGradient>

              <radialGradient id="heartFill">
                <stop
                  offset="0%"
                  stopColor="#2DD4BF"
                  stopOpacity="0.22"
                />
                <stop
                  offset="100%"
                  stopColor="#0F766E"
                  stopOpacity="0.02"
                />
              </radialGradient>

              <filter
                id="ecgGlow"
                x="-50%"
                y="-50%"
                width="200%"
                height="200%"
              >
                <feGaussianBlur
                  stdDeviation="3"
                  result="blur"
                />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>

            </defs>

            {/* ORBIT RINGS */}

            <circle
              cx="250"
              cy="250"
              r="223"
              fill="none"
              stroke="#2DD4BF"
              strokeOpacity="0.13"
            />

            <circle
              cx="250"
              cy="250"
              r="198"
              fill="none"
              stroke="#2DD4BF"
              strokeOpacity="0.22"
              strokeDasharray="3 9"
              className="orbit-ring"
            />

            <circle
              cx="250"
              cy="250"
              r="174"
              fill="none"
              stroke="#2DD4BF"
              strokeOpacity="0.12"
            />

            {/* ANIMATED HEART */}

            <g className="heart-beat">

              <path
                d="M250 396
                C208 362 92 283 92 193
                C92 111 190 82 250 158
                C310 82 408 111 408 193
                C408 283 292 362 250 396Z"
                fill="url(#heartFill)"
                stroke="url(#heartGradient)"
                strokeWidth="3"
              />

              {Array.from({ length: 12 }, (_, i) => (
                <path
                  key={i}
                  d="M250 396
                  C208 362 92 283 92 193
                  C92 111 190 82 250 158
                  C310 82 408 111 408 193
                  C408 283 292 362 250 396Z"
                  fill="none"
                  stroke="url(#heartGradient)"
                  strokeWidth="1.2"
                  opacity={0.42 - i * 0.025}
                  transform={
                    `translate(250 250)
                    scale(${0.94 - i * 0.06})
                    translate(-250 -250)`
                  }
                />
              ))}

            </g>

            {/* ECG WAVE */}

            <path
              d="M30 249
              H130
              L150 249
              L165 230
              L181 249
              H202
              L220 273
              L242 177
              L263 307
              L281 234
              L297 249
              H323
              L343 228
              L362 249
              H470"
              fill="none"
              stroke="#5EEAD4"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
              opacity="0.32"
            />

            <path
              d="M30 249
              H130
              L150 249
              L165 230
              L181 249
              H202
              L220 273
              L242 177
              L263 307
              L281 234
              L297 249
              H323
              L343 228
              L362 249
              H470"
              className="ecg-wave"
              fill="none"
              stroke="#99F6E4"
              strokeWidth="3.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              filter="url(#ecgGlow)"
            />

            {/* DATA NODES */}

            <g className="orbit-ring">

              <circle
                cx="250"
                cy="52"
                r="5"
                fill="#2DD4BF"
              />

              <circle
                cx="448"
                cy="250"
                r="4"
                fill="#5EEAD4"
              />

              <circle
                cx="52"
                cy="250"
                r="4"
                fill="#2DD4BF"
              />

              <circle
                cx="250"
                cy="448"
                r="5"
                fill="#5EEAD4"
              />

            </g>

          </svg>

          <button
            type="button"
            aria-label={paused ? 'Play animation' : 'Pause animation'}
            onClick={() => setPaused(!paused)}
            className="absolute bottom-3 right-3
            rounded-full border border-white/15
            bg-white/5 p-3 text-teal-300
            transition-colors hover:bg-white/10
            motion-reduce:hidden"
          >
            {paused ? <Play size={17} /> : <Pause size={17} />}
          </button>

        </div>

      </div>

    </section>
  )
}

export default Hero