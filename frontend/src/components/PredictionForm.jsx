import { useState } from 'react'
import {
  ArrowRight,
  ArrowLeft,
  RotateCcw,
  Database,
  HeartPulse,
  Check,
  ShieldCheck,
  ClipboardList,
  Activity,
  Stethoscope,
  FileCheck,
} from 'lucide-react'

const sampleData = {
  age: 55,
  sex: 1,
  cp: 2,
  trestbps: 130,
  chol: 240,
  fbs: 0,
  restecg: 1,
  thalach: 155,
  exang: 0,
  oldpeak: 1.1,
  slope: 2,
  ca: 0,
  thal: 2,
}

const steps = [
  {
    title: 'Basic Information',
    icon: ClipboardList,
    description: 'Enter basic sample information.',
    fields: [
      {
        name: 'age',
        label: 'Age',
        min: 1,
        max: 120,
        unit: 'Years',
      },
      {
        name: 'sex',
        label: 'Sex',
        options: [
          [0, 'Female'],
          [1, 'Male'],
        ],
      },
      {
        name: 'cp',
        label: 'Chest Pain Category',
        options: [
          [0, 'Category 0'],
          [1, 'Category 1'],
          [2, 'Category 2'],
          [3, 'Category 3'],
        ],
      },
    ],
  },

  {
    title: 'Measurements',
    icon: Activity,
    description: 'Enter cardiovascular measurements.',
    fields: [
      {
        name: 'trestbps',
        label: 'Resting Blood Pressure',
        min: 1,
        max: 300,
        unit: 'mmHg',
      },
      {
        name: 'chol',
        label: 'Serum Cholesterol',
        min: 1,
        max: 1000,
        unit: 'mg/dL',
      },
      {
        name: 'fbs',
        label: 'Fasting Blood Sugar > 120 mg/dL',
        options: [
          [0, 'No'],
          [1, 'Yes'],
        ],
      },
      {
        name: 'thalach',
        label: 'Maximum Heart Rate',
        min: 1,
        max: 300,
        unit: 'bpm',
      },
    ],
  },

  {
    title: 'Clinical Features',
    icon: Stethoscope,
    description: 'Select the dataset test features.',
    fields: [
      {
        name: 'restecg',
        label: 'Resting ECG Category',
        options: [
          [0, 'Category 0'],
          [1, 'Category 1'],
          [2, 'Category 2'],
        ],
      },
      {
        name: 'exang',
        label: 'Exercise-Induced Angina',
        options: [
          [0, 'No'],
          [1, 'Yes'],
        ],
      },
      {
        name: 'oldpeak',
        label: 'ST Depression (Oldpeak)',
        min: 0,
        max: 10,
        step: 'any',
      },
      {
        name: 'slope',
        label: 'ST Slope Category',
        options: [
          [0, 'Category 0'],
          [1, 'Category 1'],
          [2, 'Category 2'],
        ],
      },
      {
        name: 'ca',
        label: 'Vessel Count Code',
        options: [
          [0, 'Code 0'],
          [1, 'Code 1'],
          [2, 'Code 2'],
          [3, 'Code 3'],
          [4, 'Code 4'],
        ],
      },
      {
        name: 'thal',
        label: 'Thal Category',
        options: [
          [0, 'Category 0'],
          [1, 'Category 1'],
          [2, 'Category 2'],
          [3, 'Category 3'],
        ],
      },
    ],
  },

  {
    title: 'Review',
    icon: FileCheck,
    description: 'Review all 13 input features.',
    fields: [],
  },
]

const allFields = steps.flatMap((step) => step.fields)

const inputStyle = `
  w-full min-h-[52px] rounded-xl
  border border-white/15 bg-[#071725]
  px-4 py-3.5 text-base text-white
  outline-none transition-all duration-200
  placeholder:text-slate-500
  hover:border-teal-400/40
  focus:border-teal-400
  focus:ring-4 focus:ring-teal-400/10
  [color-scheme:dark]
`

function PredictionForm() {
  const [currentStep, setCurrentStep] = useState(0)
  const [formData, setFormData] = useState({})

  const current = steps[currentStep]
  const CurrentIcon = current.icon

  const progress =
    ((currentStep + 1) / steps.length) * 100

  function handleChange(event) {
    const { name, value } = event.target

    setFormData((previous) => ({
      ...previous,
      [name]: value === '' ? '' : Number(value),
    }))
  }

  function handleNext(event) {
    event.preventDefault()

    if (currentStep < steps.length - 1) {
      setCurrentStep((previous) => previous + 1)
    }
  }

  function handlePrevious() {
    setCurrentStep((previous) =>
      Math.max(previous - 1, 0)
    )
  }

  function handleReset() {
    setFormData({})
    setCurrentStep(0)
  }

  function loadSample() {
    setFormData({ ...sampleData })
    setCurrentStep(0)
  }

  return (
    <section
      id="prediction"
      className="relative scroll-mt-20 overflow-hidden
      border-y border-white/5 bg-[#091C2B]
      px-5 py-24 lg:py-32"
    >

      {/* Background Effect */}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute
        left-1/2 top-1/2 h-96 w-96
        -translate-x-1/2 -translate-y-1/2
        rounded-full bg-teal-500/5 blur-[120px]"
      />

      <div className="relative mx-auto max-w-5xl">

        {/* Section Heading */}

        <div className="mb-12 text-center">

          <div className="mb-5 inline-flex items-center
            gap-2 rounded-full border border-teal-400/20
            bg-teal-400/5 px-4 py-2
            text-sm font-medium text-brand">

            <HeartPulse size={18} />
            Interactive Prediction

          </div>

          <h2 className="text-3xl font-extrabold
            tracking-tight text-white md:text-5xl">

            Heart Disease
            <span className="text-brand">
              {' '}Prediction
            </span>

          </h2>

          <p className="mx-auto mt-5 max-w-xl
            text-base leading-7 text-slate-400">

            Explore the trained machine learning model
            using sample cardiovascular data.

          </p>

        </div>

        {/* Main Form */}

        <div className="overflow-hidden rounded-3xl
          border border-white/10 bg-[#0D2435]
          shadow-2xl shadow-black/10">

          {/* Form Header */}

          <div className="flex flex-col justify-between
            gap-5 border-b border-white/10
            p-6 sm:flex-row sm:items-center md:p-8">

            <div className="flex items-center gap-4">

              <div className="flex h-12 w-12
                shrink-0 items-center justify-center
                rounded-xl bg-teal-400/10 text-brand">

                <CurrentIcon size={25} />

              </div>

              <div aria-live="polite">

                <h3 className="text-xl font-bold
                  text-white">

                  {current.title}

                </h3>

                <p className="mt-1 text-sm
                  text-slate-400">

                  Step {currentStep + 1} of {steps.length}

                </p>

              </div>

            </div>

            <div className="flex flex-wrap gap-3">

              <button
                type="button"
                onClick={loadSample}
                className="inline-flex items-center
                gap-2 rounded-xl border border-teal-400/30
                bg-teal-400/10 px-4 py-3 text-sm
                font-medium text-brand transition-all
                hover:bg-teal-400/20"
              >

                <Database size={17} />
                Load Sample

              </button>

              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center
                gap-2 rounded-xl border border-white/10
                px-4 py-3 text-sm text-slate-300
                transition-colors hover:bg-white/10"
              >

                <RotateCcw size={17} />
                Reset

              </button>

            </div>

          </div>

          {/* Progress Bar */}

          <div
            className="h-1.5 w-full bg-white/5"
            role="progressbar"
            aria-label="Form progress"
            aria-valuenow={progress}
            aria-valuemin={0}
            aria-valuemax={100}
          >

            <div
              className="h-full bg-gradient-to-r
              from-teal-500 to-cyan-400
              transition-all duration-500
              motion-reduce:transition-none"
              style={{ width: `${progress}%` }}
            />

          </div>

          {/* Step Indicator */}

          <div className="grid grid-cols-4 gap-2
            px-4 pt-8 md:px-10">

            {steps.map((step, index) => (

              <div
                key={step.title}
                className="flex flex-col items-center"
                aria-current={
                  index === currentStep
                    ? 'step'
                    : undefined
                }
              >

                <div
                  className={`flex h-11 w-11 items-center
                    justify-center rounded-full
                    text-sm font-bold transition-all
                    duration-300
                    ${
                      index <= currentStep
                        ? 'bg-brand text-midnight'
                        : 'border border-white/10 bg-white/5 text-slate-400'
                    }`}
                >

                  {index < currentStep ? (
                    <Check size={20} />
                  ) : (
                    index + 1
                  )}

                </div>

                <span
                  className={`mt-3 hidden text-center
                    text-xs font-medium sm:block
                    ${
                      index === currentStep
                        ? 'text-brand'
                        : 'text-slate-400'
                    }`}
                >

                  {step.title}

                </span>

              </div>

            ))}

          </div>

          {/* Form Content */}

          <form
            onSubmit={handleNext}
            className="p-6 md:p-10"
          >

            <div className="mb-7">

              <p className="text-sm text-slate-400">
                {current.description}
              </p>

            </div>

            {currentStep < 3 ? (

              <div className="grid grid-cols-1
                gap-6 md:grid-cols-2">

                {current.fields.map((field) => (

                  <div key={field.name}>

                    <label
                      htmlFor={field.name}
                      className="mb-3 block text-sm
                      font-medium text-slate-200"
                    >

                      {field.label}

                      <span className="ml-1 text-brand">
                        *
                      </span>

                    </label>

                    {field.options ? (

                      <select
                        id={field.name}
                        name={field.name}
                        value={formData[field.name] ?? ''}
                        onChange={handleChange}
                        required
                        className={inputStyle}
                      >

                        <option value="">
                          Select an option
                        </option>

                        {field.options.map(
                          ([value, label]) => (

                            <option
                              key={value}
                              value={value}
                            >
                              {label}
                            </option>

                          )
                        )}

                      </select>

                    ) : (

                      <input
                        id={field.name}
                        name={field.name}
                        type="number"
                        value={formData[field.name] ?? ''}
                        onChange={handleChange}
                        min={field.min}
                        max={field.max}
                        step={field.step ?? 1}
                        placeholder={`${field.min} – ${field.max}`}
                        required
                        className={inputStyle}
                      />

                    )}

                    {field.unit && (

                      <p className="mt-2 text-xs
                        text-slate-400">

                        Unit: {field.unit}

                      </p>

                    )}

                  </div>

                ))}

              </div>

            ) : (

              <div>

                {/* Review Section */}

                <div className="mb-6 flex items-center
                  gap-3">

                  <FileCheck
                    size={23}
                    className="text-brand"
                  />

                  <h3 className="text-xl
                    font-semibold text-white">

                    Review Your Sample Data

                  </h3>

                </div>

                <div className="grid grid-cols-1
                  gap-3 sm:grid-cols-2">

                  {allFields.map((field) => {

                    const value = formData[field.name]

                    const displayValue =
                      field.options?.find(
                        ([code]) => code === value
                      )?.[1] ?? value

                    return (

                      <div
                        key={field.name}
                        className="flex items-center
                        justify-between gap-4 rounded-xl
                        border border-white/5
                        bg-midnight/60 p-4
                        transition-colors
                        hover:border-teal-400/20"
                      >

                        <span className="text-sm
                          text-slate-400">

                          {field.label}

                        </span>

                        <span className="text-right
                          text-sm font-semibold text-brand">

                          {displayValue} {field.unit}

                        </span>

                      </div>

                    )
                  })}

                </div>

                <div className="mt-6 flex items-center
                  gap-3 rounded-xl border border-teal-400/20
                  bg-teal-400/5 p-4">

                  <Check
                    size={20}
                    className="shrink-0 text-brand"
                  />

                  <p className="text-sm text-teal-300">
                    All 13 input features are ready for review.
                  </p>

                </div>

              </div>

            )}

            {/* Navigation Buttons */}

            <div className="mt-10 flex flex-wrap
              items-center justify-between gap-4
              border-t border-white/10 pt-7">

              <button
                type="button"
                disabled={currentStep === 0}
                onClick={handlePrevious}
                className="inline-flex items-center gap-2
                rounded-xl border border-white/10
                px-5 py-3 text-sm font-medium
                text-slate-300 transition-colors
                hover:bg-white/10
                disabled:cursor-not-allowed
                disabled:opacity-30"
              >

                <ArrowLeft size={17} />
                Previous

              </button>

              {currentStep < 3 ? (

                <button
                  type="submit"
                  className="inline-flex items-center gap-2
                  rounded-xl bg-brand px-6 py-3
                  text-sm font-bold text-midnight
                  transition-all duration-300
                  hover:-translate-y-0.5
                  hover:bg-teal-300
                  hover:shadow-lg
                  hover:shadow-teal-500/20"
                >

                  {currentStep === 2
                    ? 'Review Data'
                    : 'Continue'}

                  <ArrowRight size={17} />

                </button>

              ) : (

                <p className="flex items-center gap-2
                  text-sm font-medium text-brand">

                  <Check size={18} />

                  Ready for API integration

                </p>

              )}

            </div>

          </form>

        </div>

        {/* Educational Disclaimer */}

        <div className="mt-7 flex items-start
          justify-center gap-2 text-center
          text-xs leading-6 text-slate-400">

          <ShieldCheck
            size={17}
            className="mt-1 shrink-0 text-brand"
          />

          <p>

            Educational demonstration only.
            Use sample data and avoid entering
            personal medical information.

          </p>

        </div>

      </div>

    </section>
  )
}

export default PredictionForm