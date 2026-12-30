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

import PredictionResult from './PredictionResult'

// Sample input data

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

// Prediction form configuration

const steps = [
  {
    title: 'Basic Information',
    description: 'Enter basic sample information.',
    icon: ClipboardList,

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
    description:
      'Provide cardiovascular measurements for the sample.',
    icon: Activity,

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
    description:
      'Complete the remaining clinical feature inputs.',
    icon: Stethoscope,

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
    description: 'Review all 13 input features.',
    icon: FileCheck,
    fields: [],
  },
]

const allFields = steps.flatMap((step) => step.fields)

// Shared input styles

const inputStyle = `
  w-full
  rounded-xl
  border
  border-white/15
  bg-[#071725]
  px-4
  py-3.5
  text-white
  outline-none
  transition-all
  duration-300
  placeholder:text-slate-500
  hover:border-teal-400/40
  focus:border-teal-400
  focus:ring-4
  focus:ring-teal-400/10
  [color-scheme:dark]
`

// Main prediction form

function PredictionForm() {
  const [currentStep, setCurrentStep] = useState(0)

  const [formData, setFormData] = useState({})

  const current = steps[currentStep]

  const CurrentIcon = current.icon

  const progress =
    ((currentStep + 1) / steps.length) * 100

  const isReview = currentStep === steps.length - 1

  // Input change handler

  function handleChange(event) {
    const { name, value } = event.target

    setFormData((previous) => ({
      ...previous,
      [name]: value === '' ? '' : Number(value),
    }))
  }

  // Move to next step

  function handleNext(event) {
    event.preventDefault()

    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1)
    }
  }

  // Move to previous step

  function handlePrevious() {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1)
    }
  }

  // Reset form

  function handleReset() {
    setFormData({})
    setCurrentStep(0)
  }

  // Load sample data

  function loadSample() {
    setFormData({ ...sampleData })
    setCurrentStep(0)
  }

  // Format values for review

  function getDisplayValue(field) {
    const value = formData[field.name]

    if (value === undefined || value === '') {
      return 'Not provided'
    }

    if (field.options) {
      const selected = field.options.find(
        ([optionValue]) => optionValue === value
      )

      return selected ? selected[1] : value
    }

    return field.unit
      ? `${value} ${field.unit}`
      : value
  }

  return (
    <section
      id="prediction"
      className="
        relative
        overflow-hidden
        scroll-mt-20
        bg-[#0A1C2B]
        py-20
        md:py-28
      "
    >

      {/* Background Glow */}

      <div
        aria-hidden="true"
        className="
          pointer-events-none
          absolute
          left-1/2
          top-20
          h-[500px]
          w-[700px]
          -translate-x-1/2
          rounded-full
          bg-teal-500/5
          blur-[130px]
        "
      />

      <div
        className="
          relative
          z-10
          mx-auto
          max-w-6xl
          px-5
          sm:px-8
          lg:px-16
        "
      >

        {/* Section Heading */}

        <div className="mb-12 text-center">

          <div
            className="
              mb-5
              inline-flex
              items-center
              gap-2
              rounded-full
              border
              border-teal-400/20
              bg-teal-400/5
              px-4
              py-2
              text-sm
              font-semibold
              text-teal-400
            "
          >

            <HeartPulse size={18} />

            Interactive Prediction

          </div>

          <h2
            className="
              text-3xl
              font-bold
              tracking-tight
              text-white
              sm:text-4xl
              md:text-5xl
            "
          >

            Heart Disease{' '}

            <span
              className="
                bg-gradient-to-r
                from-teal-400
                to-cyan-400
                bg-clip-text
                text-transparent
              "
            >
              Prediction
            </span>

          </h2>

          <p
            className="
              mx-auto
              mt-5
              max-w-xl
              text-base
              leading-7
              text-slate-400
            "
          >
            Explore the trained machine learning model
            using sample cardiovascular data.
          </p>

        </div>

        {/* Main Form Card */}

        <div
          className="
            overflow-hidden
            rounded-3xl
            border
            border-white/10
            bg-[#0F2537]
            shadow-2xl
            shadow-black/10
          "
        >

          {/* Form Header */}

          <div
            className="
              flex
              flex-col
              gap-5
              border-b
              border-white/10
              p-6
              sm:flex-row
              sm:items-center
              sm:justify-between
              md:p-8
            "
          >

            <div className="flex items-center gap-4">

              <div
                className="
                  flex
                  h-12
                  w-12
                  shrink-0
                  items-center
                  justify-center
                  rounded-xl
                  bg-teal-400/10
                  text-teal-400
                "
              >
                <CurrentIcon size={25} />
              </div>

              <div>

                <h3
                  className="
                    text-lg
                    font-bold
                    text-white
                    md:text-xl
                  "
                >
                  {current.title}
                </h3>

                <p className="mt-1 text-sm text-slate-400">
                  Step {currentStep + 1} of {steps.length}
                </p>

              </div>

            </div>

            {/* Header Buttons */}

            <div className="flex flex-wrap gap-3">

              <button
                type="button"
                onClick={loadSample}
                className="
                  flex
                  items-center
                  justify-center
                  gap-2
                  rounded-xl
                  border
                  border-teal-400/30
                  bg-teal-400/5
                  px-4
                  py-3
                  text-sm
                  font-medium
                  text-teal-400
                  transition-all
                  duration-300
                  hover:bg-teal-400/15
                "
              >

                <Database size={17} />

                Load Sample

              </button>

              <button
                type="button"
                onClick={handleReset}
                className="
                  flex
                  items-center
                  justify-center
                  gap-2
                  rounded-xl
                  border
                  border-white/10
                  px-4
                  py-3
                  text-sm
                  text-slate-300
                  transition-all
                  duration-300
                  hover:border-white/20
                  hover:bg-white/5
                  hover:text-white
                "
              >

                <RotateCcw size={17} />

                Reset

              </button>

            </div>

          </div>

          {/* Animated Progress Bar */}

          <div
            role="progressbar"
            aria-label="Form progress"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={progress}
            className="h-1.5 w-full bg-white/5"
          >

            <div
              className="
                h-full
                rounded-r-full
                bg-gradient-to-r
                from-teal-500
                to-cyan-400
                transition-all
                duration-700
                ease-out
                motion-reduce:transition-none
              "
              style={{ width: `${progress}%` }}
            />

          </div>

          {/* Step Indicators */}

          <div
            className="
              grid
              grid-cols-4
              gap-2
              px-3
              pt-8
              sm:px-8
            "
          >

            {steps.map((step, index) => (

              <div
                key={step.title}
                aria-current={
                  index === currentStep
                    ? 'step'
                    : undefined
                }
                className="
                  flex
                  flex-col
                  items-center
                  text-center
                "
              >

                <div
                  className={`
                    flex
                    h-10
                    w-10
                    items-center
                    justify-center
                    rounded-full
                    border
                    text-sm
                    font-bold
                    transition-all
                    duration-500
                    sm:h-11
                    sm:w-11
                    ${
                      index <= currentStep
                        ? 'border-teal-400 bg-teal-400 text-[#071725] shadow-lg shadow-teal-400/10'
                        : 'border-white/10 bg-white/5 text-slate-400'
                    }
                  `}
                >

                  {index < currentStep ? (
                    <Check size={20} />
                  ) : (
                    index + 1
                  )}

                </div>

                <p
                  className={`
                    mt-3
                    text-[10px]
                    font-medium
                    sm:text-xs
                    ${
                      index <= currentStep
                        ? 'text-teal-400'
                        : 'text-slate-400'
                    }
                  `}
                >
                  {step.title}
                </p>

              </div>

            ))}

          </div>

          {/* Form Content */}

          <form
            onSubmit={handleNext}
            className="p-6 md:p-10"
          >

            <p
              aria-live="polite"
              className="
                mb-7
                text-sm
                leading-6
                text-slate-400
              "
            >
              {current.description}
            </p>

            {/* Input Fields */}

            {!isReview && (

              <div
                className="
                  grid
                  grid-cols-1
                  gap-6
                  md:grid-cols-2
                "
              >

                {current.fields.map((field) => (

                  <div key={field.name}>

                    <label
                      htmlFor={field.name}
                      className="
                        mb-3
                        block
                        text-sm
                        font-semibold
                        text-slate-200
                      "
                    >

                      {field.label}

                      <span className="ml-1 text-teal-400">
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

                        <option value="" disabled>
                          Select an option
                        </option>

                        {field.options.map(
                          ([value, label]) => (

                            <option
                              key={value}
                              value={value}
                              className="bg-[#071725] text-white"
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

                      <p
                        className="
                          mt-2
                          text-xs
                          text-slate-400
                        "
                      >
                        Unit: {field.unit}
                      </p>

                    )}

                  </div>

                ))}

              </div>

            )}

            {/* Review Section */}

            {isReview && (

              <div>

                <div
                  className="
                    mb-6
                    flex
                    items-center
                    gap-3
                  "
                >

                  <FileCheck
                    size={23}
                    className="text-teal-400"
                  />

                  <h3
                    className="
                      text-lg
                      font-bold
                      text-white
                      md:text-xl
                    "
                  >
                    Review Your Sample Data
                  </h3>

                </div>

                {/* Review Data Grid */}

                <div
                  className="
                    grid
                    grid-cols-1
                    gap-3
                    md:grid-cols-2
                  "
                >

                  {allFields.map((field) => (

                    <div
                      key={field.name}
                      className="
                        flex
                        items-center
                        justify-between
                        gap-4
                        rounded-xl
                        border
                        border-white/5
                        bg-[#071725]/60
                        px-4
                        py-4
                        transition-all
                        duration-300
                        hover:border-teal-400/20
                        hover:bg-teal-400/5
                      "
                    >

                      <span
                        className="
                          text-sm
                          text-slate-400
                        "
                      >
                        {field.label}
                      </span>

                      <span
                        className="
                          shrink-0
                          text-right
                          text-sm
                          font-semibold
                          text-teal-400
                        "
                      >
                        {getDisplayValue(field)}
                      </span>

                    </div>

                  ))}

                </div>

                {/* Validation Success */}

                <div
                  className="
                    mt-6
                    flex
                    items-center
                    gap-3
                    rounded-xl
                    border
                    border-teal-400/20
                    bg-teal-400/5
                    p-4
                  "
                >

                  <Check
                    size={19}
                    className="shrink-0 text-teal-400"
                  />

                  <p
                    className="
                      text-sm
                      font-medium
                      text-teal-400
                    "
                  >
                    All 13 input features are ready
                    for prediction.
                  </p>

                </div>

              </div>

            )}

            {/* Navigation Buttons */}

            <div
              className="
                mt-10
                flex
                items-center
                justify-between
                gap-4
                border-t
                border-white/10
                pt-7
              "
            >

              <button
                type="button"
                onClick={handlePrevious}
                disabled={currentStep === 0}
                className="
                  group
                  flex
                  items-center
                  justify-center
                  gap-2
                  rounded-xl
                  border
                  border-white/10
                  px-4
                  py-3
                  text-sm
                  font-medium
                  text-slate-300
                  transition-all
                  duration-300
                  hover:border-teal-400/30
                  hover:text-teal-400
                  disabled:cursor-not-allowed
                  disabled:opacity-30
                  sm:px-6
                "
              >

                <ArrowLeft
                  size={18}
                  className="
                    transition-transform
                    group-hover:-translate-x-1
                  "
                />

                Previous

              </button>

              {!isReview && (

                <button
                  type="submit"
                  className="
                    group
                    flex
                    items-center
                    justify-center
                    gap-2
                    rounded-xl
                    bg-teal-400
                    px-4
                    py-3
                    text-sm
                    font-bold
                    text-[#071725]
                    transition-all
                    duration-300
                    hover:-translate-y-0.5
                    hover:bg-teal-300
                    hover:shadow-lg
                    hover:shadow-teal-400/20
                    sm:px-7
                  "
                >

                  {currentStep === 2
                    ? 'Review Data'
                    : 'Continue'}

                  <ArrowRight
                    size={18}
                    className="
                      transition-transform
                      group-hover:translate-x-1
                    "
                  />

                </button>

              )}

              {isReview && (

                <div
                  className="
                    flex
                    items-center
                    gap-2
                    text-xs
                    font-medium
                    text-teal-400
                    sm:text-sm
                  "
                >

                  <ShieldCheck size={18} />

                  Ready to Predict

                </div>

              )}

            </div>

          </form>

          {/* Real FastAPI Prediction Integration */}

          {isReview && (

            <div className="px-6 pb-8 md:px-10 md:pb-10">

              <PredictionResult
                key={JSON.stringify(formData)}
                formData={formData}
              />

            </div>

          )}

        </div>

        {/* Educational Disclaimer */}

        <div
          className="
            mx-auto
            mt-7
            flex
            max-w-2xl
            items-start
            justify-center
            gap-3
            text-slate-400
          "
        >

          <ShieldCheck
            size={18}
            className="mt-0.5 shrink-0 text-teal-400"
          />

          <p
            className="
              text-center
              text-xs
              leading-6
              sm:text-sm
            "
          >
            For educational and demonstration purposes only.
            Use sample data and avoid entering personal
            medical information.
          </p>

        </div>

      </div>

    </section>
  )
}

export default PredictionForm