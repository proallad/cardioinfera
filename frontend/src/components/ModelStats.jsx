import { useEffect, useRef, useState } from 'react'
import {
  Target,
  Activity,
  ChartNoAxesCombined,
  Layers,
  Database,
  BrainCircuit,
} from 'lucide-react'

const model = import.meta.env.MODEL_STATS

const stats = [
  {
    title: 'Model Accuracy',
    value: model.accuracy * 100,
    suffix: '%',
    decimals: 2,
    icon: Target,
    description: 'Correctly classified test samples',
    color: '#2DD4BF',
  },
  {
    title: 'F1 Score',
    value: model.f1 * 100,
    suffix: '%',
    decimals: 2,
    icon: Activity,
    description: 'Balance of precision and recall',
    color: '#60A5FA',
  },
  {
    title: 'ROC-AUC',
    value: model.auc,
    suffix: '',
    decimals: 4,
    icon: ChartNoAxesCombined,
    description: 'Class discrimination performance',
    color: '#A78BFA',
  },
  {
    title: 'Input Features',
    value: model.features,
    suffix: '',
    decimals: 0,
    icon: Layers,
    description: 'Features used by the model',
    color: '#FBBF24',
  },
]

function AnimatedNumber({ value, decimals, suffix }) {
  const [count, setCount] = useState(0)
  const element = useRef(null)

  useEffect(() => {
    let frame

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return

        observer.disconnect()

        const reducedMotion = window.matchMedia(
          '(prefers-reduced-motion: reduce)'
        ).matches

        if (reducedMotion) {
          setCount(value)
          return
        }

        const start = performance.now()
        const duration = 1500

        function animate(time) {
          const progress = Math.min(
            (time - start) / duration,
            1
          )

          const eased = 1 - Math.pow(1 - progress, 3)

          setCount(value * eased)

          if (progress < 1) {
            frame = requestAnimationFrame(animate)
          }
        }

        frame = requestAnimationFrame(animate)
      },
      { threshold: 0.3 }
    )

    if (element.current) {
      observer.observe(element.current)
    }

    return () => {
      observer.disconnect()
      cancelAnimationFrame(frame)
    }
  }, [value])

  return (
    <span ref={element} className="tabular-nums">
      <span aria-hidden="true">
        {count.toFixed(decimals)}{suffix}
      </span>

      <span className="sr-only">
        {value.toFixed(decimals)}{suffix}
      </span>
    </span>
  )
}

function ModelStats() {
  return (
    <section
      id="overview"
      className="relative scroll-mt-20 overflow-hidden
      border-y border-white/5 bg-[#091C2B] py-24"
    >

      <div className="mx-auto max-w-7xl px-6 lg:px-8">

        <div className="mb-14 text-center">

          <div className="mb-4 inline-flex items-center
            gap-2 text-sm font-semibold text-brand">

            <BrainCircuit size={20} />
            Model Evaluation

          </div>

          <h2 className="text-3xl font-extrabold
            tracking-tight text-white md:text-5xl">

            Model
            <span className="text-brand"> Performance</span>

          </h2>

          <p className="mx-auto mt-5 max-w-2xl
            text-base leading-7 text-slate-400">

            Explore the evaluation results of our
            trained {model.algorithm} model on
            {` ${model.testing} `}held-out test samples.

          </p>

        </div>

        {/* STATISTICS CARDS */}

        <div className="grid grid-cols-1 gap-5
          sm:grid-cols-2 lg:grid-cols-4">

          {stats.map((stat) => {
            const Icon = stat.icon

            return (
              <article
                key={stat.title}
                className="group relative overflow-hidden
                rounded-2xl border border-white/10
                bg-[#0D2435] p-7
                transition-all duration-300
                hover:-translate-y-2
                hover:border-teal-400/40
                hover:shadow-xl hover:shadow-teal-950/30"
              >

                <div
                  className="absolute -right-12 -top-12
                  h-32 w-32 rounded-full opacity-10
                  blur-3xl transition-opacity
                  group-hover:opacity-20"
                  style={{ backgroundColor: stat.color }}
                />

                <div
                  className="mb-7 flex h-12 w-12
                  items-center justify-center rounded-xl"
                  style={{
                    color: stat.color,
                    backgroundColor: `${stat.color}15`,
                  }}
                >
                  <Icon size={25} />
                </div>

                <h3 className="text-sm font-medium
                  text-slate-300">

                  {stat.title}

                </h3>

                <div
                  className="mt-3 text-4xl font-extrabold
                  tracking-tight"
                  style={{ color: stat.color }}
                >

                  <AnimatedNumber
                    value={stat.value}
                    decimals={stat.decimals}
                    suffix={stat.suffix}
                  />

                </div>

                <p className="mt-4 text-sm leading-6
                  text-slate-400">

                  {stat.description}

                </p>

              </article>
            )
          })}

        </div>

        {/* MODEL DETAILS */}

        <div className="mt-8 flex flex-wrap
          items-center justify-center gap-6
          text-sm text-slate-300">

          <div className="flex items-center gap-2">

            <BrainCircuit size={17} className="text-brand" />
            {model.algorithm}

          </div>

          <div className="flex items-center gap-2">

            <Database size={17} className="text-brand" />
            {model.training} Training Samples

          </div>

          <div className="flex items-center gap-2">

            <Database size={17} className="text-brand" />
            {model.testing} Testing Samples

          </div>

        </div>

        <p className="mx-auto mt-7 max-w-2xl
          text-center text-xs leading-6 text-slate-400">

          Results reflect a single dataset split.
          Clinical performance has not been established.
          For educational use only.

        </p>

      </div>

    </section>
  )
}

export default ModelStats