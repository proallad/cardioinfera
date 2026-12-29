function App() {
  return (
    <main className="relative flex min-h-screen items-center
      justify-center overflow-hidden bg-midnight px-6">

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

        <p className="mt-5 text-base font-normal
          text-slate-300 md:text-xl">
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
    </main>
  )
}

export default App