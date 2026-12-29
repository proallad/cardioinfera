import Navbar from './components/Navbar'
import Hero from './components/Hero'

function App() {
  return (
    <div id="home" className="min-h-screen bg-midnight">

      <Navbar />

      <main>

        <Hero />

        <section
          id="overview"
          className="scroll-mt-20 border-t
          border-white/10 px-6 py-24 text-center"
        >

          <h2 className="text-3xl font-bold
            text-white md:text-4xl">

            Explore the prediction model

          </h2>

          <p className="mx-auto mt-5 max-w-xl
            leading-7 text-slate-300">

            Explore how a machine learning model uses
            13 input features to generate a prediction.
            This application is intended for educational
            purposes only and cannot provide a medical diagnosis.

          </p>

          <a
            href="https://heart-disease-fastapi-gij8.onrender.com/docs"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-7 inline-block rounded-xl
            border border-brand/40 px-6 py-3
            font-semibold text-brand transition-colors
            hover:bg-brand/10"
          >

            Explore API Documentation

          </a>

        </section>

      </main>

    </div>
  )
}

export default App