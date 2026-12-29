import Navbar from './components/Navbar'

function App() {
  return (
    <div id="home" className="min-h-screen bg-midnight">

      <Navbar />

      <main>
        <section
          className="relative flex min-h-[calc(100vh-80px)]
          items-center justify-center overflow-hidden px-6"
        >
          <div
            aria-hidden="true"
            className="absolute h-96 w-96 rounded-full
            bg-teal-500/10 blur-[120px]"
          />

          <div className="relative text-center">

            <img
              src="/cardioinfera.svg"
              alt=""
              className="mx-auto mb-7 h-24 w-24
              md:h-32 md:w-32"
            />

            <h1 className="font-heading text-4xl font-extrabold
              tracking-tight sm:text-6xl md:text-7xl">
              Cardio<span className="text-brand">Infera</span>
            </h1>

            <p className="mt-5 text-base text-slate-300
              md:text-xl">
              From Data to Heart Health Insights.
            </p>

            <div className="mx-auto mt-8 h-px w-24
              bg-gradient-to-r from-transparent
              via-teal-400 to-transparent" />

            <p className="mt-6 text-xs font-medium
              uppercase tracking-[0.2em] text-teal-300">
              Machine Learning & Analytics
            </p>

          </div>
        </section>

        <section
          id="overview"
          className="scroll-mt-20 border-t border-white/10
          px-6 py-24 text-center"
        >
          <h2 className="text-3xl font-bold text-white">
            Explore the prediction model
          </h2>

          <p className="mx-auto mt-5 max-w-xl leading-7
            text-slate-300">
            Explore how a machine learning model uses
            13 input features to generate a prediction.
            For educational use only. Use sample data.
          </p>

          <a
            href="https://heart-disease-fastapi-gij8.onrender.com/docs"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-7 inline-block rounded-xl
            border border-brand/40 px-6 py-3
            font-semibold text-brand
            transition-colors hover:bg-brand/10"
          >
            Explore API Documentation
          </a>
        </section>

      </main>
    </div>
  )
}

export default App