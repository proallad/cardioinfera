import { useState } from 'react'

import {
  BrainCircuit,
  Database,
  Activity,
  Layers,
  ShieldCheck,
  ArrowRight,
  CheckCircle2,
  Code2,
  HeartPulse,
  Cpu,
  BookOpen,
  Search,
} from 'lucide-react'

import {
  ResponsiveContainer,
  LineChart,
  Line,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  ReferenceLine,
  ReferenceDot,
} from 'recharts'

// Actual model metadata

const stats = import.meta.env.MODEL_STATS

// Model input feature information

const featureDetails = {
  age: {
    title: 'Age',
    type: 'Numerical',
    unit: 'Years',
    description:
      'Age recorded for the sample in years.',
  },

  sex: {
    title: 'Sex',
    type: 'Categorical',
    unit: 'Binary code',
    description:
      'The dataset encodes sex using two categories.',
  },

  cp: {
    title: 'Chest Pain Category',
    type: 'Categorical',
    unit: 'Codes 0–3',
    description:
      'A categorical representation of the recorded chest pain type.',
  },

  trestbps: {
    title: 'Resting Blood Pressure',
    type: 'Numerical',
    unit: 'mmHg',
    description:
      'Blood pressure recorded while the individual was at rest.',
  },

  chol: {
    title: 'Serum Cholesterol',
    type: 'Numerical',
    unit: 'mg/dL',
    description:
      'The serum cholesterol measurement recorded in the dataset.',
  },

  fbs: {
    title: 'Fasting Blood Sugar',
    type: 'Binary',
    unit: '0 or 1',
    description:
      'Indicates whether fasting blood sugar exceeds 120 mg/dL.',
  },

  restecg: {
    title: 'Resting ECG',
    type: 'Categorical',
    unit: 'Codes 0–2',
    description:
      'The encoded result of a resting electrocardiogram.',
  },

  thalach: {
    title: 'Maximum Heart Rate',
    type: 'Numerical',
    unit: 'BPM',
    description:
      'The maximum heart rate achieved during the recorded test.',
  },

  exang: {
    title: 'Exercise-Induced Angina',
    type: 'Binary',
    unit: '0 or 1',
    description:
      'Indicates whether exercise-induced angina was recorded.',
  },

  oldpeak: {
    title: 'ST Depression',
    type: 'Numerical',
    unit: 'Decimal value',
    description:
      'ST depression induced by exercise relative to rest.',
  },

  slope: {
    title: 'ST Slope',
    type: 'Categorical',
    unit: 'Codes 0–2',
    description:
      'The encoded slope of the peak exercise ST segment.',
  },

  ca: {
    title: 'Major Vessel Count',
    type: 'Discrete',
    unit: 'Codes 0–4',
    description:
      'A dataset code representing major vessels observed through fluoroscopy.',
  },

  thal: {
    title: 'Thal Category',
    type: 'Categorical',
    unit: 'Codes 0–3',
    description:
      'A categorical test-result code represented in the dataset.',
  },
}

// Technology stack

const technologies = [
  'React',
  'Vite',
  'Tailwind CSS',
  'Recharts',
  'FastAPI',
  'Python',
  'Scikit-learn',
  'Docker',
  'Render',
  'GitHub',
]

// Model pipeline

const pipeline = [
  {
    title: 'Input Features',
    description: '13 structured feature values',
    icon: Database,
    color: '#2DD4BF',
  },

  {
    title: 'Validation',
    description: 'FastAPI request validation',
    icon: ShieldCheck,
    color: '#60A5FA',
  },

  {
    title: 'ML Inference',
    description: 'Trained classification model',
    icon: BrainCircuit,
    color: '#A78BFA',
  },

  {
    title: 'Model Output',
    description: 'Binary classification result',
    icon: Activity,
    color: '#FBBF24',
  },
]

// General sigmoid function demonstration

function sigmoid(value) {
  return 1 / (1 + Math.exp(-value))
}

const sigmoidData = Array.from(
  { length: 121 },
  (_, index) => {
    const x = Number((-6 + index * 0.1).toFixed(1))

    return {
      x,
      y: sigmoid(x),
    }
  }
)

// Custom tooltip

function CurveTooltip({ active, payload }) {
  if (!active || !payload?.length) {
    return null
  }

  const point = payload[0].payload

  return (
    <div
      className="
        rounded-xl border border-white/15
        bg-[#071725] px-5 py-4
        shadow-xl
      "
    >

      <p className="text-sm text-slate-300">
        Input z = {point.x}
      </p>

      <p className="mt-2 font-bold text-teal-400">
        Output = {point.y.toFixed(4)}
      </p>

    </div>
  )
}

function ModelInsights() {
  const [selectedFeature, setSelectedFeature] =
    useState('age')

  const [search, setSearch] = useState('')

  const [score, setScore] = useState(0)

  const selected = featureDetails[selectedFeature]

  const probability = sigmoid(score)

  const features = (
    stats.featureNames || Object.keys(featureDetails)
  ).filter((name) => featureDetails[name])

  const filteredFeatures = features.filter((name) => {
    const query = search.toLowerCase().trim()

    return (
      name.toLowerCase().includes(query) ||
      featureDetails[name].title
        .toLowerCase()
        .includes(query)
    )
  })

  const overviewCards = [
    {
      title: 'Algorithm',
      value: stats.algorithm,
      icon: BrainCircuit,
      color: '#2DD4BF',
    },

    {
      title: 'Model Type',
      value: 'Binary Classification',
      icon: Layers,
      color: '#60A5FA',
    },

    {
      title: 'Input Features',
      value: stats.features,
      icon: Database,
      color: '#A78BFA',
    },

    {
      title: 'Scikit-learn',
      value: stats.sklearnVersion
        ? `v${stats.sklearnVersion}`
        : 'Model Library',
      icon: Cpu,
      color: '#FBBF24',
    },
  ]

  return (
    <section
      id="model-insights"
      className="
        relative scroll-mt-20
        overflow-hidden
        bg-[#0A1C2B]
        py-20 md:py-28
      "
    >

      {/* Background glow */}

      <div
        aria-hidden="true"
        className="
          pointer-events-none absolute
          left-1/2 top-20
          h-[500px] w-[700px]
          -translate-x-1/2
          rounded-full bg-teal-500/5
          blur-[150px]
        "
      />

      <div
        className="
          relative z-10 mx-auto
          max-w-7xl px-5 sm:px-8
        "
      >

        {/* Section title */}

        <div className="mb-14 text-center">

          <div
            className="
              mb-5 inline-flex items-center
              gap-2 rounded-full
              border border-teal-400/20
              bg-teal-400/5 px-4 py-2
              text-sm font-semibold
              text-teal-400
            "
          >

            <BrainCircuit size={18} />

            Machine Learning

          </div>

          <h2
            className="
              text-3xl font-bold
              tracking-tight text-white
              sm:text-4xl md:text-5xl
            "
          >

            Model{' '}

            <span
              className="
                bg-gradient-to-r
                from-teal-400 to-cyan-400
                bg-clip-text text-transparent
              "
            >
              Insights
            </span>

          </h2>

          <p
            className="
              mx-auto mt-5 max-w-2xl
              text-base leading-7
              text-slate-400
            "
          >
            Explore the algorithm, input features and
            technology behind CardioInfera.
          </p>

        </div>

        {/* Overview cards */}

        <div
          className="
            mb-8 grid grid-cols-1
            gap-5 sm:grid-cols-2
            lg:grid-cols-4
          "
        >

          {overviewCards.map((card) => {
            const Icon = card.icon

            return (
              <div
                key={card.title}
                className="
                  rounded-2xl border
                  border-white/10
                  bg-[#0F2537] p-6
                  transition-all duration-300
                  hover:-translate-y-1
                  hover:border-teal-400/30
                  hover:shadow-xl
                  hover:shadow-teal-500/5
                "
              >

                <div
                  className="
                    mb-6 flex h-12 w-12
                    items-center justify-center
                    rounded-xl
                  "
                  style={{
                    color: card.color,
                    backgroundColor: `${card.color}15`,
                  }}
                >
                  <Icon size={24} />
                </div>

                <p className="text-sm text-slate-400">
                  {card.title}
                </p>

                <h3
                  className="
                    mt-3 text-xl font-bold
                    tracking-tight
                  "
                  style={{ color: card.color }}
                >
                  {card.value}
                </h3>

              </div>
            )
          })}

        </div>

        {/* Model architecture */}

        <div
          className="
            mb-8 rounded-3xl border
            border-white/10
            bg-[#0F2537] p-6 md:p-9
          "
        >

          <div className="mb-8">

            <div className="flex items-center gap-3">

              <Cpu
                size={24}
                className="text-teal-400"
              />

              <h3 className="text-2xl font-bold text-white">
                Model Architecture
              </h3>

            </div>

            <p className="mt-3 text-sm text-slate-400">
              Follow the request from input to prediction.
            </p>

          </div>

          <div
            className="
              grid grid-cols-1
              gap-5 md:grid-cols-2
              lg:grid-cols-4
            "
          >

            {pipeline.map((item, index) => {
              const Icon = item.icon

              return (
                <div
                  key={item.title}
                  className="
                    relative flex flex-col
                    items-center rounded-2xl
                    border border-white/10
                    bg-[#071725] p-6
                    text-center transition-all
                    duration-300
                    hover:border-teal-400/30
                  "
                >

                  <span
                    className="
                      absolute left-4 top-4
                      text-xs font-semibold
                      text-slate-500
                    "
                  >
                    0{index + 1}
                  </span>

                  <div
                    className="
                      mb-5 flex h-14 w-14
                      items-center justify-center
                      rounded-2xl
                    "
                    style={{
                      color: item.color,
                      backgroundColor: `${item.color}15`,
                    }}
                  >
                    <Icon size={28} />
                  </div>

                  <h4 className="font-bold text-white">
                    {item.title}
                  </h4>

                  <p
                    className="
                      mt-3 text-sm leading-6
                      text-slate-400
                    "
                  >
                    {item.description}
                  </p>

                  {index < pipeline.length - 1 && (
                    <div
                      className="
                        absolute -right-4 top-1/2
                        z-10 hidden h-8 w-8
                        -translate-y-1/2
                        items-center justify-center
                        rounded-full border
                        border-white/10
                        bg-[#0F2537] lg:flex
                      "
                    >
                      <ArrowRight
                        size={16}
                        className="text-teal-400"
                      />
                    </div>
                  )}

                </div>
              )
            })}

          </div>

        </div>

        {/* Feature explorer */}

        <div
          className="
            mb-8 rounded-3xl
            border border-white/10
            bg-[#0F2537] p-6 md:p-9
          "
        >

          <div
            className="
              mb-8 flex flex-col
              justify-between gap-5
              md:flex-row md:items-center
            "
          >

            <div>

              <div className="flex items-center gap-3">

                <Database
                  size={24}
                  className="text-blue-400"
                />

                <h3
                  className="
                    text-xl font-bold
                    text-white md:text-2xl
                  "
                >
                  Feature Explorer
                </h3>

              </div>

              <p
                className="
                  mt-3 text-sm leading-6
                  text-slate-400
                "
              >
                Select a feature to understand its meaning
                and data format.
              </p>

            </div>

            {/* Search */}

            <div className="relative">

              <Search
                size={18}
                className="
                  absolute left-4 top-1/2
                  -translate-y-1/2
                  text-slate-400
                "
              />

              <input
                type="search"
                aria-label="Search features"
                placeholder="Search features..."
                value={search}
                onChange={(event) =>
                  setSearch(event.target.value)
                }
                className="
                  w-full rounded-xl
                  border border-white/10
                  bg-[#071725]
                  py-3 pl-11 pr-4
                  text-sm text-white
                  outline-none
                  placeholder:text-slate-500
                  focus:border-teal-400
                  focus:ring-2
                  focus:ring-teal-400/10
                  md:w-64
                "
              />

            </div>

          </div>

          <div
            className="
              grid grid-cols-1 gap-7
              lg:grid-cols-2
            "
          >

            {/* Feature buttons */}

            <div>

              <div
                className="
                  grid grid-cols-2
                  gap-3 sm:grid-cols-3
                "
              >

                {filteredFeatures.map((name) => (

                  <button
                    key={name}
                    type="button"
                    aria-pressed={selectedFeature === name}
                    onClick={() => setSelectedFeature(name)}
                    className={`
                      rounded-xl border
                      px-4 py-4
                      text-left transition-all
                      duration-300
                      ${
                        selectedFeature === name
                          ? 'border-teal-400/50 bg-teal-400/10 text-teal-400'
                          : 'border-white/10 bg-[#071725] text-slate-300 hover:border-teal-400/30'
                      }
                    `}
                  >

                    <span
                      className="
                        block font-mono
                        text-sm font-bold
                      "
                    >
                      {name}
                    </span>

                    <span
                      className="
                        mt-2 block
                        text-xs text-slate-400
                      "
                    >
                      {featureDetails[name].type}
                    </span>

                  </button>

                ))}

              </div>

              {filteredFeatures.length === 0 && (

                <div
                  className="
                    rounded-xl border
                    border-white/10
                    p-5 text-center
                    text-sm text-slate-400
                  "
                >
                  No matching features found.
                </div>

              )}

              <p className="mt-5 text-xs text-slate-400">
                Showing {filteredFeatures.length} of{' '}
                {features.length} features
              </p>

            </div>

            {/* Selected feature information */}

            <div
              aria-live="polite"
              className="
                rounded-2xl border
                border-teal-400/15
                bg-[#071725] p-6 md:p-8
              "
            >

              <div
                className="
                  mb-6 flex h-14 w-14
                  items-center justify-center
                  rounded-2xl bg-teal-400/10
                  text-teal-400
                "
              >

                <HeartPulse size={28} />

              </div>

              <div
                className="
                  mb-4 inline-flex rounded-lg
                  border border-teal-400/20
                  bg-teal-400/5
                  px-3 py-1.5
                  font-mono text-sm
                  text-teal-400
                "
              >
                {selectedFeature}
              </div>

              <h4
                className="
                  text-2xl font-bold
                  text-white
                "
              >
                {selected.title}
              </h4>

              <p
                className="
                  mt-4 text-sm
                  leading-7 text-slate-400
                "
              >
                {selected.description}
              </p>

              <div className="mt-7 space-y-5">

                <div
                  className="
                    flex items-center
                    justify-between gap-4
                    border-t border-white/10
                    pt-5
                  "
                >

                  <span className="text-sm text-slate-400">
                    Data Type
                  </span>

                  <span className="font-semibold text-white">
                    {selected.type}
                  </span>

                </div>

                <div
                  className="
                    flex items-center
                    justify-between gap-4
                    border-t border-white/10
                    pt-5
                  "
                >

                  <span className="text-sm text-slate-400">
                    Unit / Format
                  </span>

                  <span
                    className="
                      text-right font-semibold
                      text-teal-400
                    "
                  >
                    {selected.unit}
                  </span>

                </div>

              </div>

            </div>

          </div>

        </div>

        {/* Logistic regression demonstration */}

        <div
          className="
            mb-8 grid grid-cols-1
            gap-6 lg:grid-cols-2
          "
        >

          <div
            className="
              min-w-0 rounded-3xl
              border border-white/10
              bg-[#0F2537] p-6 md:p-8
            "
          >

            <div className="flex items-center gap-3">

              <Activity
                size={24}
                className="text-teal-400"
              />

              <h3
                className="
                  text-xl font-bold
                  text-white
                "
              >
                Interactive Sigmoid Curve
              </h3>

            </div>

            <p
              className="
                mt-4 text-sm leading-6
                text-slate-400
              "
            >
              Move the slider to see how logistic
              regression transforms a linear score into
              a value between zero and one.
            </p>

            <div className="mt-7 h-64 w-full">

              <ResponsiveContainer
                width="100%"
                height="100%"
              >

                <LineChart
                  data={sigmoidData}
                  margin={{
                    top: 12,
                    right: 16,
                    bottom: 10,
                    left: 0,
                  }}
                >

                  <CartesianGrid
                    stroke="#ffffff10"
                    strokeDasharray="4 4"
                  />

                  <XAxis
                    dataKey="x"
                    type="number"
                    domain={[-6, 6]}
                    ticks={[-6, -3, 0, 3, 6]}
                    stroke="#64748B"
                    tick={{
                      fill: '#94A3B8',
                      fontSize: 12,
                    }}
                  />

                  <YAxis
                    width={38}
                    domain={[0, 1]}
                    ticks={[0, 0.25, 0.5, 0.75, 1]}
                    stroke="#64748B"
                    tick={{
                      fill: '#94A3B8',
                      fontSize: 11,
                    }}
                  />

                  <Tooltip content={<CurveTooltip />} />

                  <ReferenceLine
                    y={0.5}
                    stroke="#FBBF24"
                    strokeDasharray="5 5"
                  />

                  <ReferenceLine
                    x={score}
                    stroke="#60A5FA"
                    strokeDasharray="4 4"
                  />

                  <Line
                    type="monotone"
                    dataKey="y"
                    stroke="#2DD4BF"
                    strokeWidth={3}
                    dot={false}
                    activeDot={{
                      r: 5,
                      fill: '#2DD4BF',
                    }}
                    animationDuration={1200}
                    isAnimationActive={
                      !window.matchMedia(
                        '(prefers-reduced-motion: reduce)'
                      ).matches
                    }
                  />

                  <ReferenceDot
                    x={score}
                    y={probability}
                    r={7}
                    fill="#2DD4BF"
                    stroke="#ffffff"
                    strokeWidth={2}
                  />

                </LineChart>

              </ResponsiveContainer>

            </div>

            {/* Interactive slider */}

            <div className="mt-6">

              <div
                className="
                  mb-4 flex items-center
                  justify-between
                "
              >

                <label
                  htmlFor="model-score"
                  className="text-sm text-slate-300"
                >
                  Linear Score (z)
                </label>

                <span
                  className="
                    rounded-lg bg-teal-400/10
                    px-3 py-1 font-mono
                    text-sm text-teal-400
                  "
                >
                  {score.toFixed(1)}
                </span>

              </div>

              <input
                id="model-score"
                type="range"
                min="-6"
                max="6"
                step="0.1"
                value={score}
                onChange={(event) =>
                  setScore(Number(event.target.value))
                }
                className="
                  w-full cursor-pointer
                  accent-teal-400
                "
              />

              <div
                className="
                  mt-2 flex justify-between
                  text-xs text-slate-400
                "
              >
                <span>-6</span>
                <span>0</span>
                <span>+6</span>
              </div>

            </div>

            <div
              className="
                mt-6 rounded-xl border
                border-teal-400/20
                bg-teal-400/5 p-5
              "
            >

              <p className="text-sm text-slate-400">
                Sigmoid Output
              </p>

              <p
                className="
                  mt-2 text-3xl font-bold
                  text-teal-400
                "
              >
                {probability.toFixed(4)}
              </p>

              <p
                className="
                  mt-3 text-xs leading-5
                  text-slate-400
                "
              >
                Mathematical demonstration only.
                This value does not represent an
                individual prediction or health risk.
              </p>

            </div>

          </div>

          {/* Algorithm explanation */}

          <div
            className="
              rounded-3xl border
              border-white/10
              bg-[#0F2537] p-6 md:p-8
            "
          >

            <div className="flex items-center gap-3">

              <BookOpen
                size={24}
                className="text-purple-400"
              />

              <h3 className="text-xl font-bold text-white">
                Understanding the Algorithm
              </h3>

            </div>

            <p
              className="
                mt-5 text-sm leading-7
                text-slate-400
              "
            >
              Logistic Regression is a supervised machine
              learning algorithm used for classification.
              It combines input features using learned
              coefficients and applies a sigmoid function.
            </p>

            {/* Formula */}

            <div
              className="
                my-7 rounded-2xl
                border border-white/10
                bg-[#071725] p-6
                text-center
              "
            >

              <p
                className="
                  mb-4 text-xs uppercase
                  tracking-widest text-slate-400
                "
              >
                Sigmoid Function
              </p>

              <p
                className="
                  font-mono text-xl font-bold
                  text-teal-400 sm:text-2xl
                "
              >
                σ(z) = 1 / (1 + e<sup>−z</sup>)
              </p>

            </div>

            <div className="space-y-5">

              {[
                {
                  title: 'Feature Input',
                  text: 'The model receives structured numerical and categorical inputs.',
                },
                {
                  title: 'Linear Combination',
                  text: 'Learned coefficients combine the input values into a linear score.',
                },
                {
                  title: 'Sigmoid Transformation',
                  text: 'The sigmoid function converts the score into a value between zero and one.',
                },
                {
                  title: 'Classification',
                  text: 'The trained classifier returns one of two output classes.',
                },
              ].map((item, index) => (

                <div
                  key={item.title}
                  className="flex items-start gap-4"
                >

                  <div
                    className="
                      flex h-9 w-9 shrink-0
                      items-center justify-center
                      rounded-xl bg-teal-400/10
                      text-sm font-bold
                      text-teal-400
                    "
                  >
                    {index + 1}
                  </div>

                  <div>

                    <h4 className="font-semibold text-white">
                      {item.title}
                    </h4>

                    <p
                      className="
                        mt-1 text-sm leading-6
                        text-slate-400
                      "
                    >
                      {item.text}
                    </p>

                  </div>

                </div>

              ))}

            </div>

          </div>

        </div>

        {/* Technology stack */}

        <div
          className="
            mb-8 rounded-3xl
            border border-white/10
            bg-[#0F2537] p-6 md:p-9
          "
        >

          <div className="flex items-center gap-3">

            <Code2
              size={24}
              className="text-teal-400"
            />

            <h3 className="text-2xl font-bold text-white">
              Technology Stack
            </h3>

          </div>

          <p className="mt-3 text-sm text-slate-400">
            Technologies used to build CardioInfera.
          </p>

          <div className="mt-7 flex flex-wrap gap-3">

            {technologies.map((technology) => (

              <div
                key={technology}
                className="
                  flex items-center gap-2
                  rounded-xl border border-white/10
                  bg-[#071725] px-5 py-3
                  text-sm font-medium
                  text-slate-300
                  transition-all duration-300
                  hover:-translate-y-1
                  hover:border-teal-400/40
                  hover:text-teal-400
                "
              >

                <CheckCircle2
                  size={16}
                  className="text-teal-400"
                />

                {technology}

              </div>

            ))}

          </div>

        </div>

        {/* Responsible AI */}

        <div
          className="
            rounded-3xl border
            border-blue-400/20
            bg-blue-400/5 p-6 md:p-9
          "
        >

          <div className="flex items-center gap-3">

            <ShieldCheck
              size={26}
              className="shrink-0 text-blue-400"
            />

            <h3
              className="
                text-xl font-bold
                text-white md:text-2xl
              "
            >
              Responsible AI & Limitations
            </h3>

          </div>

          <div
            className="
              mt-7 grid grid-cols-1
              gap-5 md:grid-cols-2
            "
          >

            {[
              {
                title: 'Educational Purpose',
                text: 'This application demonstrates machine learning concepts using sample data.',
              },

              {
                title: 'Limited Dataset',
                text: `The model was evaluated on ${stats.testing} held-out samples from a single dataset split.`,
              },

              {
                title: 'Privacy Awareness',
                text: 'Use sample inputs only. Do not submit personal or identifiable medical information.',
              },

              {
                title: 'Clinical Limitations',
                text: 'Clinical reliability has not been established. Predictions cannot replace professional medical evaluation.',
              },
            ].map((item) => (

              <div
                key={item.title}
                className="
                  rounded-2xl border
                  border-white/5
                  bg-[#071725]/70 p-5
                "
              >

                <h4 className="font-semibold text-blue-300">
                  {item.title}
                </h4>

                <p
                  className="
                    mt-3 text-sm leading-6
                    text-slate-400
                  "
                >
                  {item.text}
                </p>

              </div>

            ))}

          </div>

        </div>

      </div>

    </section>
  )
}

export default ModelInsights