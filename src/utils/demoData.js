// Demo data for testing the nutrition analyzer
// This simulates what the backend API would return

export const demoResults = {
  // Sample result 1: Grilled Chicken Salad
  chickenSalad: {
    calories: 350,
    protein: 25,
    carbs: 45,
    fats: 12,
    fiber: 8,
    sugar: 15,
    sodium: 450,
    foodName: "Grilled Chicken Salad",
    confidence: 0.92
  },
  
  // Sample result 2: Pasta with Tomato Sauce
  pasta: {
    calories: 420,
    protein: 12,
    carbs: 78,
    fats: 8,
    fiber: 6,
    sugar: 12,
    sodium: 680,
    foodName: "Pasta with Tomato Sauce",
    confidence: 0.88
  },
  
  // Sample result 3: Grilled Salmon with Vegetables
  salmon: {
    calories: 380,
    protein: 32,
    carbs: 18,
    fats: 22,
    fiber: 7,
    sugar: 8,
    sodium: 320,
    foodName: "Grilled Salmon with Vegetables",
    confidence: 0.95
  },
  
  // Sample result 4: Fruit Smoothie Bowl
  smoothieBowl: {
    calories: 280,
    protein: 8,
    carbs: 52,
    fats: 6,
    fiber: 9,
    sugar: 38,
    sodium: 45,
    foodName: "Fruit Smoothie Bowl",
    confidence: 0.87
  }
}

// Function to get random demo result
export const getRandomDemoResult = () => {
  const results = Object.values(demoResults)
  const randomIndex = Math.floor(Math.random() * results.length)
  return results[randomIndex]
}

// Function to simulate API delay
export const simulateApiCall = (delay = 2000) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(getRandomDemoResult())
    }, delay)
  })
} 