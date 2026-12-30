import Navbar from './components/Navbar'
import Hero from './components/Hero'
import ModelStats from './components/ModelStats'
import HowItWorks from './components/HowItWorks'
import PredictionForm from './components/PredictionForm'
import Analytics from './components/Analytics'

function App() {
  return (
    <div
      id="home"
      className="min-h-screen bg-[#071725] text-white"
    >

      <Navbar />

      <main>

        <Hero />

        <ModelStats />

        <HowItWorks />

        <PredictionForm />

        <Analytics />

      </main>

    </div>
  )
}

export default App