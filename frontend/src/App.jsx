import Navbar from './components/Navbar'
import Hero from './components/Hero'
import ModelStats from './components/ModelStats'
import HowItWorks from './components/HowItWorks'
import PredictionForm from './components/PredictionForm'

function App() {
  return (
    <div id="home" className="min-h-screen bg-midnight">

      <Navbar />

      <main>

        <Hero />

        <ModelStats />

        <HowItWorks />

        <PredictionForm />

      </main>

    </div>
  )
}

export default App