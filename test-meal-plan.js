// Test script for meal plan API
const testData = {
  name: "Test User",
  gender: "male",
  ageRange: "18-26",
  goal: "muscle_gain",
  height: "172",
  weight: "58",
  desiredWeight: "64",
  dietPref: "none",
  cuisinePref: "pakistani",
  allergies: "none",
  activityLevel: "moderately_active",
  exerciseFrequency: "4-5_week",
  mealsPerDay: "3",
  cookingTime: "under_15",
  budget: "low",
  favoriteProteins: "chicken",
  dislikedFoods: "fish",
  medicalConditions: "none",
  sleepHours: "under_6",
  snackingHabits: "frequently",
  weeklySchedule: "yes",
  waterIntake: "3liters",
  hungryTime: "morning",
  favoriteMeal: "breakfast"
};

async function testMealPlanAPI() {
  try {
    console.log("Testing meal plan API...");
    console.log("Test data:", JSON.stringify(testData, null, 2));
    
    const response = await fetch('http://localhost:3000/api/meal-plan', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(testData),
    });

    const result = await response.json();
    
    console.log("API Response:");
    console.log("Success:", result.success);
    console.log("Source:", result.source);
    console.log("Cuisine:", result.cuisine);
    console.log("Plan length:", result.plan ? result.plan.length : 0);
    
    if (result.plan && result.plan.length > 0) {
      console.log("First day sample:");
      console.log(JSON.stringify(result.plan[0], null, 2));
    }
    
    if (result.error) {
      console.log("Error:", result.error);
    }
    
  } catch (error) {
    console.error("Test failed:", error);
  }
}

// Run the test
testMealPlanAPI();
