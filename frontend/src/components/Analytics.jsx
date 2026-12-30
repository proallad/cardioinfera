import { useEffect, useState } from 'react'

import {
  BarChart3,
  Database,
  Target,
  CheckCircle2,
  XCircle,
  BrainCircuit,
  Activity,
  Info,
  Layers,
  PieChart as PieIcon,
  ShieldCheck,
  ArrowUpRight,
} from 'lucide-react'

import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Tooltip,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
} from 'recharts'

// Actual model evaluation metadata

const stats = import.meta.env.MODEL_STATS

const [
  [trueNegative, falsePositive],
  [falseNegative, truePositive],
] = stats.confusionMatrix

const correct = truePositive + trueNegative

const incorrect = falsePositive + falseNegative

const total = stats.training + stats.testing

const precision =
  truePositive + falsePositive > 0
    ? truePositive / (truePositive + falsePositive)
    : 0

const recall =
  truePositive + falseNegative > 0
    ? truePositive / (truePositive + falseNegative)
    : 0

// Chart data

const datasetData = [
  {
    name: 'Training',
    value: stats.training,
    fill: '#2DD4BF',
  },
  {
    name: 'Testing',
    value: stats.testing,
    fill: '#60A5FA',
  },
]

const predictionData = [
  {
    name: 'Correct',
    value: correct,
    fill: '#2DD4BF',
  },
  {
    name: 'Incorrect',
    value: incorrect,
    fill: '#FBBF24',
  },
]

const performanceData = [
  {
    name: 'Accuracy',
    value: Number((stats.accuracy * 100).toFixed(2)),
    fill: '#2DD4BF',
  },
  {
    name: 'Precision',
    value: Number((precision * 100).toFixed(2)),
    fill: '#60A5FA',
  },
  {
    name: 'Recall',
    value: Number((recall * 100).toFixed(2)),
    fill: '#A78BFA',
  },
  {
    name: 'F1 Score',
    value: Number((stats.f1 * 100).toFixed(2)),
    fill: '#FBBF24',
  },
  {
    name: 'ROC-AUC',
    value: Number((stats.auc * 100).toFixed(2)),
    fill: '#22D3EE',
  },
]

// Confusion matrix details

const matrixData = [
  {
    title: 'True Negative',
    short: 'TN',
    value: trueNegative,
    correct: true,
    description:
      'Samples with an absence label that the model correctly classified as absence.',
  },

  {
    title: 'False Positive',
    short: 'FP',
    value: falsePositive,
    correct: false,
    description:
      'Samples with an absence label that the model incorrectly classified as presence.',
  },

  {
    title: 'False Negative',
    short: 'FN',
    value: falseNegative,
    correct: false,
    description:
      'Samples with a presence label that the model incorrectly classified as absence.',
  },

  {
    title: 'True Positive',
    short: 'TP',
    value: truePositive,
    correct: true,
    description:
      'Samples with a presence label that the model correctly classified as presence.',
  },
]

// Summary cards

const summaryCards = [
  {
    title: 'Total Samples',
    value: total,
    icon: Database,
    color: '#2DD4BF',
    description: 'Unique dataset records',
  },

  {
    title: 'Training Samples',
    value: stats.training,
    icon: BrainCircuit,
    color: '#60A5FA',
    description: 'Used to train the model',
  },

  {
    title: 'Testing Samples',
    value: stats.testing,
    icon: Activity,
    color: '#A78BFA',
    description: 'Held-out evaluation data',
  },

  {
    title: 'Correct Predictions',
    value: correct,
    icon: CheckCircle2,
    color: '#4ADE80',
    description: 'Correctly classified samples',
  },
]

// Animated number

function AnimatedNumber({ value }) {
  const [count, setCount] = useState(0)

  useEffect(() => {
    let frame

    const reduceMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches

    const duration = reduceMotion ? 0 : 1200

    const start = performance.now()

    function animate(time) {
      const progress =
        duration === 0
          ? 1
          : Math.min((time - start) / duration, 1)

      const eased = 1 - Math.pow(1 - progress, 3)

      setCount(Math.round(value * eased))

      if (progress < 1) {
        frame = requestAnimationFrame(animate)
      }
    }

    frame = requestAnimationFrame(animate)

    return () => cancelAnimationFrame(frame)
  }, [value])

  return <span>{count}</span>
}

// Custom chart tooltip

function ChartTooltip({
  active,
  payload,
  percentage = false,
}) {
  if (!active || !payload?.length) {
    return null
  }

  const item = payload[0]

  return (
    <div
      className="
        rounded-xl border border-white/15
        bg-[#071725] px-5 py-4
        shadow-2xl
      "
    >
      <p className="mb-2 text-sm text-slate-300">
        {item.payload.name}
      </p>

      <p
        className="text-xl font-bold"
        style={{
          color: item.payload.fill || '#2DD4BF',
        }}
      >
        {item.value}
        {percentage ? '%' : ' samples'}
      </p>
    </div>
  )
}

// Main analytics component

function Analytics() {
  const [chartMode, setChartMode] = useState('dataset')

  const [selectedCell, setSelectedCell] = useState(0)

  const chartData =
    chartMode === 'dataset'
      ? datasetData
      : predictionData

  const chartTotal =
    chartMode === 'dataset'
      ? total
      : stats.testing

  const selected = matrixData[selectedCell]

  const animateCharts = !window.matchMedia(
    '(prefers-reduced-motion: reduce)'
  ).matches

  return (
    <section
      id="analytics"
      className="
        relative overflow-hidden
        scroll-mt-20
        bg-[#071725]
        py-20 md:py-28
      "
    >

      {/* Background effects */}

      <div
        aria-hidden="true"
        className="
          pointer-events-none absolute
          left-0 top-40
          h-96 w-96 rounded-full
          bg-teal-500/5 blur-[140px]
        "
      />

      <div
        aria-hidden="true"
        className="
          pointer-events-none absolute
          bottom-20 right-0
          h-96 w-96 rounded-full
          bg-blue-500/5 blur-[140px]
        "
      />

      <div
        className="
          relative z-10 mx-auto
          max-w-7xl px-5 sm:px-8
        "
      >

        {/* Section heading */}

        <div className="mb-14 text-center">

          <div
            className="
              mb-5 inline-flex items-center
              gap-2 rounded-full
              border border-teal-400/20
              bg-teal-400/5
              px-4 py-2 text-sm
              font-semibold text-teal-400
            "
          >
            <BarChart3 size={18} />

            Interactive Analytics
          </div>

          <h2
            className="
              text-3xl font-bold
              tracking-tight text-white
              sm:text-4xl md:text-5xl
            "
          >
            Explore Model{' '}

            <span
              className="
                bg-gradient-to-r
                from-teal-400 to-cyan-400
                bg-clip-text text-transparent
              "
            >
              Analytics
            </span>
          </h2>

          <p
            className="
              mx-auto mt-5 max-w-2xl
              text-base leading-7
              text-slate-400
            "
          >
            Explore dataset distribution, classification
            performance and evaluation results from the
            trained {stats.algorithm} model.
          </p>

        </div>

        {/* Summary cards */}

        <div
          className="
            mb-8 grid grid-cols-1
            gap-5 sm:grid-cols-2
            lg:grid-cols-4
          "
        >

          {summaryCards.map((card) => {
            const Icon = card.icon

            return (
              <div
                key={card.title}
                className="
                  group relative overflow-hidden
                  rounded-2xl border border-white/10
                  bg-[#0D2233] p-6
                  transition-all duration-300
                  hover:-translate-y-1
                  hover:border-teal-400/30
                  hover:shadow-xl
                  hover:shadow-teal-500/5
                "
              >

                <div
                  className="
                    mb-6 flex items-center
                    justify-between
                  "
                >

                  <div
                    className="
                      flex h-12 w-12
                      items-center justify-center
                      rounded-xl
                    "
                    style={{
                      backgroundColor: `${card.color}15`,
                      color: card.color,
                    }}
                  >
                    <Icon size={24} />
                  </div>

                  <ArrowUpRight
                    size={19}
                    className="
                      text-slate-500
                      transition-all
                      group-hover:text-teal-400
                    "
                  />

                </div>

                <p className="text-sm text-slate-300">
                  {card.title}
                </p>

                <h3
                  className="
                    mt-3 text-4xl
                    font-bold tracking-tight
                  "
                  style={{ color: card.color }}
                >
                  <AnimatedNumber value={card.value} />
                </h3>

                <p className="mt-3 text-xs text-slate-400">
                  {card.description}
                </p>

              </div>
            )
          })}

        </div>

        {/* Main charts */}

        <div
          className="
            grid grid-cols-1
            gap-6 lg:grid-cols-2
          "
        >

          {/* Donut chart */}

          <div
            className="
              min-w-0 rounded-3xl
              border border-white/10
              bg-[#0D2233] p-5 md:p-8
            "
          >

            <div className="mb-6">

              <div className="flex items-center gap-3">

                <PieIcon
                  size={23}
                  className="text-teal-400"
                />

                <h3 className="text-xl font-bold text-white">
                  Data Distribution
                </h3>

              </div>

              <p className="mt-3 text-sm text-slate-400">
                Switch between dataset and prediction results.
              </p>

            </div>

            {/* Chart toggle */}

            <div
              className="
                mb-4 flex gap-2
                rounded-xl bg-[#071725] p-1.5
              "
            >

              <button
                type="button"
                aria-pressed={chartMode === 'dataset'}
                onClick={() => setChartMode('dataset')}
                className={`
                  flex-1 rounded-lg px-3 py-3
                  text-sm font-semibold
                  transition-all duration-300
                  ${
                    chartMode === 'dataset'
                      ? 'bg-teal-400 text-[#071725]'
                      : 'text-slate-400 hover:text-white'
                  }
                `}
              >
                Dataset
              </button>

              <button
                type="button"
                aria-pressed={chartMode === 'predictions'}
                onClick={() => setChartMode('predictions')}
                className={`
                  flex-1 rounded-lg px-3 py-3
                  text-sm font-semibold
                  transition-all duration-300
                  ${
                    chartMode === 'predictions'
                      ? 'bg-teal-400 text-[#071725]'
                      : 'text-slate-400 hover:text-white'
                  }
                `}
              >
                Predictions
              </button>

            </div>

            {/* Donut visualization */}

            <div className="relative h-72 w-full">

              <ResponsiveContainer width="100%" height="100%">

                <PieChart>

                  <Pie
                    key={chartMode}
                    data={chartData}
                    dataKey="value"
                    nameKey="name"
                    cx="50%"
                    cy="50%"
                    innerRadius="66%"
                    outerRadius="88%"
                    paddingAngle={4}
                    stroke="none"
                    cornerRadius={7}
                    animationDuration={1200}
                    isAnimationActive={animateCharts}
                  />

                  <Tooltip content={<ChartTooltip />} />

                </PieChart>

              </ResponsiveContainer>

              <div
                className="
                  pointer-events-none
                  absolute inset-0
                  flex flex-col
                  items-center justify-center
                "
              >

                <p className="text-4xl font-bold text-white">
                  <AnimatedNumber
                    key={chartMode}
                    value={chartTotal}
                  />
                </p>

                <p className="mt-1 text-xs text-slate-400">
                  {chartMode === 'dataset'
                    ? 'Total Samples'
                    : 'Test Samples'}
                </p>

              </div>

            </div>

            {/* Chart legend */}

            <div className="grid grid-cols-2 gap-3">

              {chartData.map((item) => (

                <div
                  key={item.name}
                  className="
                    rounded-xl border border-white/5
                    bg-[#071725] p-4
                  "
                >

                  <div className="flex items-center gap-2">

                    <span
                      className="h-2.5 w-2.5 rounded-full"
                      style={{
                        backgroundColor: item.fill,
                      }}
                    />

                    <span className="text-sm text-slate-300">
                      {item.name}
                    </span>

                  </div>

                  <p
                    className="mt-3 text-2xl font-bold"
                    style={{ color: item.fill }}
                  >
                    {item.value}
                  </p>

                  <p className="mt-1 text-xs text-slate-400">
                    {chartTotal > 0
                      ? ((item.value / chartTotal) * 100)
                          .toFixed(2)
                      : '0.00'}%
                  </p>

                </div>

              ))}

            </div>

          </div>

          {/* Performance bar chart */}

          <div
            className="
              min-w-0 rounded-3xl
              border border-white/10
              bg-[#0D2233] p-5 md:p-8
            "
          >

            <div className="flex items-center gap-3">

              <Target
                size={23}
                className="text-blue-400"
              />

              <h3 className="text-xl font-bold text-white">
                Performance Metrics
              </h3>

            </div>

            <p className="mt-3 text-sm text-slate-400">
              Evaluation scores from the held-out test set.
            </p>

            <div className="mt-8 h-72 w-full">

              <ResponsiveContainer width="100%" height="100%">

                <BarChart
                  data={performanceData}
                  layout="vertical"
                  margin={{
                    top: 5,
                    right: 15,
                    left: 0,
                    bottom: 5,
                  }}
                >

                  <CartesianGrid
                    stroke="#ffffff10"
                    strokeDasharray="4 4"
                    horizontal={false}
                  />

                  <XAxis
                    type="number"
                    domain={[0, 100]}
                    tickFormatter={(value) => `${value}%`}
                    axisLine={false}
                    tickLine={false}
                    tick={{
                      fill: '#94A3B8',
                      fontSize: 11,
                    }}
                  />

                  <YAxis
                    type="category"
                    dataKey="name"
                    width={76}
                    axisLine={false}
                    tickLine={false}
                    tick={{
                      fill: '#CBD5E1',
                      fontSize: 12,
                    }}
                  />

                  <Tooltip
                    cursor={{
                      fill: '#ffffff05',
                    }}
                    content={
                      <ChartTooltip percentage />
                    }
                  />

                  <Bar
                    dataKey="value"
                    radius={[0, 7, 7, 0]}
                    barSize={22}
                    animationDuration={1300}
                    isAnimationActive={animateCharts}
                  />

                </BarChart>

              </ResponsiveContainer>

            </div>

            {/* Metric values */}

            <div
              className="
                mt-6 grid grid-cols-2
                gap-3 sm:grid-cols-3
              "
            >

              {performanceData.map((metric) => (

                <div
                  key={metric.name}
                  className="
                    rounded-xl border border-white/5
                    bg-[#071725] p-3
                  "
                >

                  <p className="text-xs text-slate-400">
                    {metric.name}
                  </p>

                  <p
                    className="mt-2 text-lg font-bold"
                    style={{ color: metric.fill }}
                  >
                    {metric.value.toFixed(2)}%
                  </p>

                </div>

              ))}

            </div>

          </div>

        </div>

        {/* Confusion matrix */}

        <div
          className="
            mt-7 rounded-3xl
            border border-white/10
            bg-[#0D2233] p-5 md:p-9
          "
        >

          <div className="mb-9">

            <div className="flex items-center gap-3">

              <Layers
                size={24}
                className="text-purple-400"
              />

              <h3
                className="
                  text-xl font-bold
                  text-white md:text-2xl
                "
              >
                Confusion Matrix
              </h3>

            </div>

            <p className="mt-3 text-sm leading-6 text-slate-400">
              Select a cell to explore how the model
              classified the test samples.
            </p>

          </div>

          <div
            className="
              grid grid-cols-1
              items-center gap-9
              lg:grid-cols-2
            "
          >

            {/* Interactive matrix */}

            <div>

              <p
                className="
                  mb-5 text-center
                  text-xs font-semibold uppercase
                  tracking-[0.2em] text-teal-400
                "
              >
                Predicted Class
              </p>

              <div
                className="
                  grid
                  grid-cols-[65px_1fr_1fr]
                  items-center gap-2
                  sm:grid-cols-[100px_1fr_1fr]
                  sm:gap-3
                "
              >

                <div className="text-xs text-slate-400">
                  Actual
                </div>

                <div
                  className="
                    text-center text-xs
                    font-semibold text-slate-300
                    sm:text-sm
                  "
                >
                  Absence
                </div>

                <div
                  className="
                    text-center text-xs
                    font-semibold text-slate-300
                    sm:text-sm
                  "
                >
                  Presence
                </div>

                {[0, 1].map((row) => (

                  <div
                    key={row}
                    className="contents"
                  >

                    <div
                      className="
                        text-xs font-semibold
                        text-slate-300 sm:text-sm
                      "
                    >
                      {row === 0 ? 'Absence' : 'Presence'}
                    </div>

                    {[0, 1].map((column) => {
                      const index = row * 2 + column

                      const cell = matrixData[index]

                      return (

                        <button
                          key={cell.short}
                          type="button"
                          aria-label={`${cell.title}: ${cell.value}`}
                          aria-pressed={selectedCell === index}
                          onClick={() => setSelectedCell(index)}
                          className={`
                            flex min-h-28 flex-col
                            items-center justify-center
                            rounded-xl border p-3
                            transition-all duration-300
                            hover:-translate-y-1
                            focus-visible:outline-2
                            focus-visible:outline-teal-400
                            sm:min-h-36
                            ${
                              cell.correct
                                ? 'border-teal-400/25 bg-teal-400/10 text-teal-400'
                                : 'border-amber-400/25 bg-amber-400/10 text-amber-400'
                            }
                            ${
                              selectedCell === index
                                ? 'ring-2 ring-white/60'
                                : ''
                            }
                          `}
                        >

                          <span
                            className="
                              text-3xl font-bold
                              sm:text-4xl
                            "
                          >
                            {cell.value}
                          </span>

                          <span
                            className="
                              mt-2 text-xs font-semibold
                              tracking-wider
                            "
                          >
                            {cell.short}
                          </span>

                        </button>

                      )
                    })}

                  </div>

                ))}

              </div>

            </div>

            {/* Dynamic matrix explanation */}

            <div
              aria-live="polite"
              className="
                rounded-2xl border border-white/10
                bg-[#071725] p-6 md:p-8
              "
            >

              <div
                className="
                  mb-5 flex items-center
                  gap-2 text-sm text-slate-400
                "
              >
                <Info size={18} />

                Classification Details
              </div>

              <div
                className={`
                  mb-5 flex h-14 w-14
                  items-center justify-center
                  rounded-2xl
                  ${
                    selected.correct
                      ? 'bg-teal-400/10 text-teal-400'
                      : 'bg-amber-400/10 text-amber-400'
                  }
                `}
              >

                {selected.correct ? (
                  <CheckCircle2 size={30} />
                ) : (
                  <XCircle size={30} />
                )}

              </div>

              <h4 className="text-2xl font-bold text-white">
                {selected.title}
              </h4>

              <p
                className={`
                  mt-4 text-4xl font-bold
                  ${
                    selected.correct
                      ? 'text-teal-400'
                      : 'text-amber-400'
                  }
                `}
              >
                {selected.value}

                <span
                  className="
                    ml-2 text-sm font-medium
                    text-slate-400
                  "
                >
                  samples
                </span>

              </p>

              <p
                className="
                  mt-5 text-sm leading-7
                  text-slate-300
                "
              >
                {selected.description}
              </p>

              <div
                className="
                  mt-6 border-t
                  border-white/10 pt-5
                "
              >

                <div
                  className="
                    flex items-center
                    justify-between gap-4
                    text-sm
                  "
                >

                  <span className="text-slate-400">
                    Share of test samples
                  </span>

                  <span className="font-bold text-white">
                    {stats.testing > 0
                      ? ((selected.value / stats.testing) * 100)
                          .toFixed(2)
                      : '0.00'}%
                  </span>

                </div>

                <div
                  className="
                    mt-4 h-2 overflow-hidden
                    rounded-full bg-white/5
                  "
                >

                  <div
                    className={`
                      h-full rounded-full
                      transition-all duration-700
                      motion-reduce:transition-none
                      ${
                        selected.correct
                          ? 'bg-teal-400'
                          : 'bg-amber-400'
                      }
                    `}
                    style={{
                      width: `${
                        stats.testing > 0
                          ? (selected.value / stats.testing) * 100
                          : 0
                      }%`,
                    }}
                  />

                </div>

              </div>

            </div>

          </div>

          {/* Classification summary */}

          <div
            className="
              mt-9 grid grid-cols-1
              gap-4 sm:grid-cols-2
            "
          >

            <div
              className="
                flex items-center justify-between
                rounded-2xl border border-teal-400/20
                bg-teal-400/5 p-5
              "
            >

              <div className="flex items-center gap-3">

                <CheckCircle2
                  size={23}
                  className="text-teal-400"
                />

                <span className="text-sm text-slate-300">
                  Correct Predictions
                </span>

              </div>

              <span className="text-2xl font-bold text-teal-400">
                {correct}
              </span>

            </div>

            <div
              className="
                flex items-center justify-between
                rounded-2xl border border-amber-400/20
                bg-amber-400/5 p-5
              "
            >

              <div className="flex items-center gap-3">

                <XCircle
                  size={23}
                  className="text-amber-400"
                />

                <span className="text-sm text-slate-300">
                  Incorrect Predictions
                </span>

              </div>

              <span className="text-2xl font-bold text-amber-400">
                {incorrect}
              </span>

            </div>

          </div>

        </div>

        {/* Educational note */}

        <div
          className="
            mx-auto mt-9 flex max-w-3xl
            items-start justify-center gap-3
            text-slate-400
          "
        >

          <ShieldCheck
            size={19}
            className="mt-0.5 shrink-0 text-teal-400"
          />

          <p className="text-center text-xs leading-6 sm:text-sm">
            Results are based on a single held-out test
            set of {stats.testing} samples. Clinical performance
            has not been established. For educational use only.
          </p>

        </div>

      </div>

    </section>
  )
}

export default Analytics