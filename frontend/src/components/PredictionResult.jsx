import { useEffect, useRef, useState } from 'react'

import {
  Activity,
  ArrowRight,
  BrainCircuit,
  CircleCheck,
  CircleAlert,
  LoaderCircle,
  RefreshCw,
  ShieldCheck,
  Database,
} from 'lucide-react'

function PredictionResult({ formData }) {
  const [result, setResult] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const requestRef = useRef(null)
  const resultRef = useRef(null)

  useEffect(() => {
    return () => {
      requestRef.current?.abort()
      requestRef.current = null
    }
  }, [])

  useEffect(() => {
    if (result !== null || error) {
      resultRef.current?.scrollIntoView({
        behavior: window.matchMedia(
          '(prefers-reduced-motion: reduce)'
        ).matches
          ? 'auto'
          : 'smooth',
        block: 'center',
      })
    }
  }, [result, error])

  async function handlePrediction() {
    if (requestRef.current) return

    const features = [
      'age',
      'sex',
      'cp',
      'trestbps',
      'chol',
      'fbs',
      'restecg',
      'thalach',
      'exang',
      'oldpeak',
      'slope',
      'ca',
      'thal',
    ]

    const valid = features.every(
      (key) => Number.isFinite(formData?.[key])
    )

    if (!valid) {
      setError('Please complete all 13 input features.')
      return
    }

    const payload = Object.fromEntries(
      features.map((key) => [key, formData[key]])
    )

    const controller = new AbortController()
    requestRef.current = controller

    const timeout = setTimeout(() => {
      controller.abort()
    }, 120000)

    setLoading(true)
    setError('')
    setResult(null)

    try {
      const response = await fetch('/api/predict', {
        method: 'POST',

        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },

        body: JSON.stringify(payload),

        signal: controller.signal,
      })

      if (response.status === 422) {
        throw new Error(
          'Invalid input data. Please review your values.'
        )
      }

      if (!response.ok) {
        throw new Error(
          `Prediction service unavailable (${response.status}). Please try again.`
        )
      }

      const data = await response.json()

      if (typeof data?.heart_disease !== 'boolean') {
        throw new Error('Unexpected prediction response.')
      }

      if (requestRef.current === controller) {
        setResult(data.heart_disease)
      }
    } catch (err) {
      if (requestRef.current !== controller) return

      if (err.name === 'AbortError') {
        setError(
          'The server took too long to respond. Please try again.'
        )
      } else if (err instanceof TypeError || err instanceof SyntaxError) {
        setError(
          'Unable to reach the prediction service. Please try again.'
        )
      } else {
        setError(err.message)
      }
    } finally {
      clearTimeout(timeout)

      if (requestRef.current === controller) {
        requestRef.current = null
        setLoading(false)
      }
    }
  }

  return (
    <div className="w-full space-y-6">

      {/* Prediction Button */}

      {result === null && !error && (
        <div className="flex flex-col items-center gap-4">

          <button
            type="button"
            onClick={handlePrediction}
            disabled={loading}
            className="
              group flex w-full items-center justify-center
              gap-3 rounded-xl bg-gradient-to-r
              from-teal-400 to-cyan-400
              px-8 py-4 font-bold text-[#071725]
              shadow-lg shadow-teal-500/10
              transition-all duration-300
              hover:-translate-y-1
              hover:shadow-teal-400/25
              disabled:cursor-wait disabled:opacity-70
              disabled:translate-y-0
              sm:w-auto
            "
          >

            {loading ? (
              <>
                <LoaderCircle
                  size={22}
                  className="animate-spin"
                />

                Analyzing Sample Data...
              </>
            ) : (
              <>
                <BrainCircuit size={22} />

                Predict Now

                <ArrowRight
                  size={20}
                  className="
                    transition-transform
                    group-hover:translate-x-1
                  "
                />
              </>
            )}

          </button>

          <p className="text-center text-xs text-slate-400">
            Powered by Logistic Regression
          </p>

        </div>
      )}

      {/* Loading State */}

      {loading && (
        <div
          role="status"
          className="
            rounded-2xl border border-teal-400/20
            bg-teal-400/5 p-6 text-center
          "
        >

          <Activity
            size={38}
            className="
              mx-auto mb-4 text-teal-400
              motion-safe:animate-pulse
            "
          />

          <h3 className="font-semibold text-white">
            Processing your sample
          </h3>

          <p className="mt-2 text-sm text-slate-400">
            The machine learning model is analyzing
            13 cardiovascular features.
          </p>

          <p className="mt-3 text-xs text-slate-400">
            The first request may take a minute
            while the server starts.
          </p>

        </div>
      )}

      {/* Error State */}

      {error && (
        <div
          ref={resultRef}
          role="alert"
          className="
            rounded-2xl border border-red-400/25
            bg-red-400/5 p-7 text-center
          "
        >

          <CircleAlert
            size={40}
            className="mx-auto mb-4 text-red-400"
          />

          <h3 className="text-xl font-bold text-white">
            Prediction Unavailable
          </h3>

          <p className="mt-3 text-sm text-slate-300">
            {error}
          </p>

          <button
            type="button"
            onClick={handlePrediction}
            className="
              mx-auto mt-6 flex items-center gap-2
              rounded-xl border border-red-400/30
              px-6 py-3 text-sm font-semibold
              text-red-300 transition
              hover:bg-red-400/10
            "
          >
            <RefreshCw size={17} />
            Try Again
          </button>

        </div>
      )}

      {/* Prediction Result */}

      {result !== null && (
        <div
          ref={resultRef}
          aria-live="polite"
          className="
            overflow-hidden rounded-3xl
            border border-white/10
            bg-[#071725]
            shadow-xl
          "
        >

          <div
            className={`h-1.5 w-full ${
              result
                ? 'bg-gradient-to-r from-amber-400 to-orange-400'
                : 'bg-gradient-to-r from-teal-400 to-cyan-400'
            }`}
          />

          <div className="p-6 md:p-10">

            <div className="mb-8 text-center">

              <div
                className="
                  mb-4 flex items-center
                  justify-center gap-2
                  text-sm font-semibold text-teal-400
                "
              >
                <BrainCircuit size={20} />
                Model Output
              </div>

              <h2
                className="
                  text-2xl font-bold text-white
                  md:text-4xl
                "
              >
                Prediction
                <span className="text-teal-400">
                  {' '}Result
                </span>
              </h2>

            </div>

            <div
              className={`rounded-2xl border p-7 text-center ${
                result
                  ? 'border-amber-400/25 bg-amber-400/5'
                  : 'border-teal-400/25 bg-teal-400/5'
              }`}
            >

              {result ? (
                <CircleAlert
                  size={56}
                  className="mx-auto mb-5 text-amber-400"
                />
              ) : (
                <CircleCheck
                  size={56}
                  className="mx-auto mb-5 text-teal-400"
                />
              )}

              <h3
                className={`text-xl font-bold md:text-2xl ${
                  result
                    ? 'text-amber-400'
                    : 'text-teal-400'
                }`}
              >
                {result
                  ? 'Predicted Class: Presence'
                  : 'Predicted Class: Absence'}
              </h3>

              <p
                className="
                  mx-auto mt-4 max-w-lg
                  text-sm leading-7 text-slate-300
                  md:text-base
                "
              >
                {result
                  ? 'The model classified this sample into the heart disease presence category.'
                  : 'The model classified this sample into the heart disease absence category.'}
              </p>

            </div>

            {/* Model Information */}

            <div
              className="
                mt-6 grid grid-cols-1
                gap-4 sm:grid-cols-3
              "
            >

              <div
                className="
                  rounded-xl border border-white/10
                  bg-white/[0.03] p-5 text-center
                "
              >

                <BrainCircuit
                  size={23}
                  className="mx-auto mb-3 text-teal-400"
                />

                <p className="text-xs text-slate-400">
                  Algorithm
                </p>

                <p className="mt-2 font-semibold text-white">
                  Logistic Regression
                </p>

              </div>

              <div
                className="
                  rounded-xl border border-white/10
                  bg-white/[0.03] p-5 text-center
                "
              >

                <Database
                  size={23}
                  className="mx-auto mb-3 text-blue-400"
                />

                <p className="text-xs text-slate-400">
                  Input Features
                </p>

                <p className="mt-2 font-semibold text-white">
                  13 Features
                </p>

              </div>

              <div
                className="
                  rounded-xl border border-white/10
                  bg-white/[0.03] p-5 text-center
                "
              >

                <Activity
                  size={23}
                  className="mx-auto mb-3 text-purple-400"
                />

                <p className="text-xs text-slate-400">
                  Output Class
                </p>

                <p className="mt-2 font-semibold text-white">
                  {result ? '1 — Presence' : '0 — Absence'}
                </p>

              </div>

            </div>

            {/* Educational Disclaimer */}

            <div
              className="
                mt-6 flex items-start gap-3
                rounded-xl border border-blue-400/20
                bg-blue-400/5 p-5
              "
            >

              <ShieldCheck
                size={22}
                className="shrink-0 text-blue-400"
              />

              <div>

                <h4 className="font-semibold text-blue-300">
                  Educational Use Only
                </h4>

                <p
                  className="
                    mt-2 text-sm leading-6
                    text-slate-400
                  "
                >
                  This prediction is a machine learning
                  demonstration. It does not establish a
                  medical diagnosis. Use sample data only.
                </p>

              </div>

            </div>

            {/* Run Again */}

            <button
              type="button"
              onClick={handlePrediction}
              className="
                mt-7 flex w-full items-center
                justify-center gap-2 rounded-xl
                border border-teal-400/30
                px-6 py-4 font-semibold
                text-teal-400 transition-all
                duration-300 hover:bg-teal-400/10
              "
            >
              <RefreshCw size={18} />

              Run Prediction Again
            </button>

          </div>

        </div>
      )}

    </div>
  )
}

export default PredictionResult