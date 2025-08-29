import React from 'react'

const Hero = ({ onUploadClick }) => {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-primary-50 to-secondary-50 py-20 lg:py-32">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6 animate-fade-in">
            Calories AI
          </h1>
          <p className="text-xl md:text-2xl text-gray-600 mb-8 max-w-3xl mx-auto animate-fade-in">
            Snap. Analyze. Track your nutrition.
          </p>
          <p className="text-lg text-gray-500 mb-12 max-w-2xl mx-auto animate-fade-in">
            Upload a photo of your meal and get instant AI-powered nutrition analysis. 
            Track calories, protein, carbs, and fats with precision.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center animate-slide-up">
            <button 
              onClick={onUploadClick}
              className="btn-primary text-lg px-8 py-4"
            >
              Upload Your Meal
            </button>
          </div>
        </div>
        
        {/* Decorative elements */}
        <div className="absolute top-10 left-10 w-20 h-20 bg-primary-200 rounded-full opacity-20 animate-pulse"></div>
        <div className="absolute bottom-20 right-20 w-32 h-32 bg-secondary-200 rounded-full opacity-20 animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/4 w-16 h-16 bg-primary-300 rounded-full opacity-30 animate-pulse delay-500"></div>
      </div>
    </section>
  )
}

export default Hero 