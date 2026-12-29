import { useState } from 'react'
import {
  ClipboardList,
  ShieldCheck,
  BrainCircuit,
  ChartNoAxesCombined,
  ArrowRight,
  Workflow,
  CodeXml,
} from 'lucide-react'

const steps = [
  {
    id: 1,
    title: 'Input Data',
    icon: ClipboardList,
    color: '#2DD4BF',
    description: 'Provide 13 cardiovascular features.',
    details:
      'The model accepts 13 numerical and categorical features, including age, resting blood pressure, cholesterol and maximum heart rate. Only sample data should be used.',
    technology: 'React & JSON',
    example: '13 input features',
  },
  {
    id: 2,
    title: 'Data Validation',
    icon: ShieldCheck,
    color: '#60A5FA',
    description: 'Validate the submitted information.',
    details:
      'FastAPI and Pydantic check the submitted data against the expected schema. Invalid requests are rejected before model inference.',
    technology: 'FastAPI & Pydantic',
    example: 'POST /predict',
  },
  {
    id: 3,
    title: 'ML Processing',
    icon: BrainCircuit,
    color: '#A78BFA',
    description: 'Process data through the trained model.',
    details:
      'The trained Logistic Regression pipeline applies preprocessing and evaluates the input features to generate a binary classification.',
    technology: 'Scikit-learn & Joblib',
    example: 'Logistic Regression',
  },
  {
    id: 4,
    title: 'Prediction Result',
    icon: ChartNoAxesCombined,
    color: '#FBBF24',
    description: 'Explore the model output.',
    details:
      'The API returns a Boolean prediction indicating the model classification. This output is intended for educational demonstration and cannot establish a clinical diagnosis.',
    technology: 'REST API & JSON',
    example: '{"heart_disease": true}',
  },
]

function HowItWorks() {
  const [activeStep, setActiveStep] = useState(0)

  const selected = steps[activeStep]
  const SelectedIcon = selected.icon

  return (
    <section
      id="how-it-works"
      className="relative scroll-mt-20 overflow-hidden
      bg-midnight py-24 lg:py-32"
    >

      {/* Background glow */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2
        top-1/2 h-96 w-96 -translate-x-1/2
        -translate-y-1/2 rounded-full
        bg-teal-500/5 blur-[120px]"
      />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">

        {/* Section heading */}

        <div className="mb-16 text-center">

          <div className="mb-5 inline-flex items-center
            gap-2 text-sm font-semibold text-brand">

            <Workflow size={19} />
            Prediction Pipeline

          </div>

          <h2 className="text-3xl font-extrabold
            tracking-tight text-white md:text-5xl">

            How It
            <span className="text-brand"> Works</span>

          </h2>

          <p className="mx-auto mt-5 max-w-2xl
            text-base leading-7 text-slate-400">

            Follow the journey from sample data to a
            machine learning prediction. Select a step
            to explore its technical details.

          </p>

        </div>

        {/* Interactive steps */}

        <div className="relative">

          <div
            aria-hidden="true"
            className="absolute left-[12.5%] right-[12.5%]
            top-10 hidden h-px bg-white/10 lg:block"
          >

            <div
              className="h-full bg-gradient-to-r
              from-teal-400 to-cyan-400
              transition-all duration-700 motion-reduce:transition-none"
              style={{
                width: `${(activeStep / 3) * 100}%`,
              }}
            />

          </div>

          <div className="grid grid-cols-1 gap-5
            sm:grid-cols-2 lg:grid-cols-4">

            {steps.map((step, index) => {
              const Icon = step.icon
              const active = activeStep === index

              return (
                <button
                  key={step.id}
                  type="button"
                  aria-pressed={active}
                  aria-controls="step-details"
                  onClick={() => setActiveStep(index)}
                  className={`group relative flex flex-col
                    items-center rounded-2xl border p-6
                    text-center transition-all duration-300
                    hover:-translate-y-1
                    focus-visible:outline-2
                    focus-visible:outline-teal-400
                    motion-reduce:transform-none
                    ${
                      active
                        ? 'border-teal-400/40 bg-teal-400/5'
                        : 'border-white/5 bg-white/[0.02] hover:border-white/20'
                    }`}
                >

                  <div
                    className="relative mb-6 flex h-16 w-16
                    items-center justify-center rounded-2xl
                    border bg-midnight transition-all
                    duration-300 group-hover:scale-105"
                    style={{
                      color: step.color,
                      borderColor: `${step.color}45`,
                      boxShadow: active
                        ? `0 0 30px ${step.color}20`
                        : 'none',
                    }}
                  >

                    <Icon size={29} strokeWidth={1.8} />

                    <span
                      className="absolute -right-2 -top-2
                      flex h-6 w-6 items-center justify-center
                      rounded-full text-xs font-bold
                      text-midnight"
                      style={{
                        backgroundColor: step.color,
                      }}
                    >
                      {step.id}
                    </span>

                  </div>

                  <h3 className="mb-3 text-lg
                    font-bold text-white">

                    {step.title}

                  </h3>

                  <p className="text-sm leading-6
                    text-slate-400">

                    {step.description}

                  </p>

                  <span
                    className="mt-5 flex items-center
                    gap-2 text-xs font-medium"
                    style={{
                      color: step.color,
                    }}
                  >

                    {active ? 'Selected' : 'View details'}

                    <ArrowRight size={14} />

                  </span>

                </button>
              )
            })}

          </div>

        </div>

        {/* Dynamic technical information */}

        <div
          id="step-details"
          aria-live="polite"
          className="mt-10 rounded-3xl border
          border-white/10 bg-[#0D2435] p-6 md:p-10"
        >

          <div className="grid items-center gap-8
            lg:grid-cols-[1.5fr_1fr]">

            <div>

              <div
                className="mb-5 inline-flex items-center
                gap-2 text-sm font-semibold"
                style={{
                  color: selected.color,
                }}
              >

                <SelectedIcon size={21} />

                Step 0{selected.id}

              </div>

              <h3 className="mb-4 text-2xl
                font-bold text-white md:text-3xl">

                {selected.title}

              </h3>

              <p className="max-w-xl text-sm
                leading-7 text-slate-300 md:text-base">

                {selected.details}

              </p>

            </div>

            <div className="rounded-2xl border
              border-white/10 bg-[#071725] p-6">

              <div className="mb-5 flex items-center
                gap-2 text-sm font-medium text-slate-400">

                <CodeXml size={18} />
                Technical Overview

              </div>

              <div className="mb-5">

                <p className="mb-2 text-xs text-slate-400">
                  Technology
                </p>

                <p className="font-medium text-white">
                  {selected.technology}
                </p>

              </div>

              <div className="border-t border-white/10 pt-5">

                <p className="mb-2 text-xs text-slate-400">
                  Example
                </p>

                <code className="break-words text-sm text-brand">
                  {selected.example}
                </code>

              </div>

            </div>

          </div>

        </div>

      </div>

    </section>
  )
}

export default HowItWorks