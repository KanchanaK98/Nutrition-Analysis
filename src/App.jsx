import React, { useState } from 'react'
import Header from './components/Header'
import Hero from './components/Hero'
import Features from './components/Features'
import NutritionAnalyzer from './components/NutritionAnalyzer'
import Footer from './components/Footer'

function App() {
  const [showAnalyzer, setShowAnalyzer] = useState(false)

  const handleUploadClick = () => {
    setShowAnalyzer(true)
    // Smooth scroll to analyzer section
    setTimeout(() => {
      document.getElementById('analyzer-section')?.scrollIntoView({ 
        behavior: 'smooth' 
      })
    }, 100)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <Header />
      <Hero onUploadClick={handleUploadClick} />
      <Features />
      <div id="analyzer-section">
        <NutritionAnalyzer show={showAnalyzer} />
      </div>
      <Footer />
    </div>
  )
}

export default App 