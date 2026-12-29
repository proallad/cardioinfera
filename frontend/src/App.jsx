import Navbar from './components/Navbar'
import Hero from './components/Hero'
import ModelStats from './components/ModelStats'
import HowItWorks from './components/HowItWorks'

function App() {
  return (
    <div id="home" className="min-h-screen bg-midnight">

      <Navbar />

      <main>

        <Hero />

        <ModelStats />

        <HowItWorks />

      </main>

    </div>
  )
}

export default App