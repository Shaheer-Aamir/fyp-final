"use server";

import { GoogleGenerativeAI } from "@google/generative-ai";

// Initialize Gemini AI (lazy initialization)
let genAI = null;
let model = null;

function initializeGemini() {
  if (!genAI && process.env.GEMINI_API_KEY) {
    genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
    model = genAI.getGenerativeModel({ model: "gemini-2.0-flash" });
  }
  return { genAI, model };
}

// Cuisine-specific mock data fallbacks
const mockMealPlans = {
  pakistani: [
    {
      day: "Monday",
      meals: [
        { type: "Breakfast", name: "Aloo Paratha with Dahi", calories: 420, protein: 18, carbs: 55, fats: 12 },
        { type: "Lunch", name: "Chicken Biryani with Raita", calories: 580, protein: 32, carbs: 70, fats: 18 },
        { type: "Dinner", name: "Daal Chawal with Achar", calories: 450, protein: 22, carbs: 60, fats: 8 }
      ],
      totalCalories: 1450
    },
    {
      day: "Tuesday",
      meals: [
        { type: "Breakfast", name: "Halwa Puri with Chana", calories: 480, protein: 15, carbs: 65, fats: 20 },
        { type: "Lunch", name: "Chicken Karahi with Naan", calories: 520, protein: 35, carbs: 45, fats: 22 },
        { type: "Dinner", name: "Beef Pulao with Salad", calories: 500, protein: 28, carbs: 55, fats: 15 }
      ],
      totalCalories: 1500
    },
    {
      day: "Wednesday",
      meals: [
        { type: "Breakfast", name: "Anda Paratha with Chai", calories: 380, protein: 20, carbs: 40, fats: 15 },
        { type: "Lunch", name: "Mutton Karahi with Roti", calories: 550, protein: 38, carbs: 35, fats: 25 },
        { type: "Dinner", name: "Chicken Pulao with Raita", calories: 480, protein: 30, carbs: 50, fats: 18 }
      ],
      totalCalories: 1410
    },
    {
      day: "Thursday",
      meals: [
        { type: "Breakfast", name: "Chana Chaat with Puri", calories: 400, protein: 16, carbs: 50, fats: 14 },
        { type: "Lunch", name: "Fish Curry with Rice", calories: 450, protein: 28, carbs: 45, fats: 16 },
        { type: "Dinner", name: "Daal Makhani with Naan", calories: 420, protein: 18, carbs: 55, fats: 12 }
      ],
      totalCalories: 1270
    },
    {
      day: "Friday",
      meals: [
        { type: "Breakfast", name: "Nihari with Kulcha", calories: 450, protein: 25, carbs: 40, fats: 20 },
        { type: "Lunch", name: "Chicken Tikka with Rice", calories: 500, protein: 35, carbs: 50, fats: 18 },
        { type: "Dinner", name: "Vegetable Pulao with Raita", calories: 380, protein: 12, carbs: 65, fats: 10 }
      ],
      totalCalories: 1330
    },
    {
      day: "Saturday",
      meals: [
        { type: "Breakfast", name: "Samosas with Chutney", calories: 350, protein: 12, carbs: 45, fats: 12 },
        { type: "Lunch", name: "Lamb Biryani with Salad", calories: 600, protein: 30, carbs: 75, fats: 20 },
        { type: "Dinner", name: "Chicken Handi with Roti", calories: 480, protein: 32, carbs: 40, fats: 22 }
      ],
      totalCalories: 1430
    },
    {
      day: "Sunday",
      meals: [
        { type: "Breakfast", name: "Paye with Naan", calories: 420, protein: 28, carbs: 35, fats: 18 },
        { type: "Lunch", name: "Chicken Korma with Rice", calories: 520, protein: 30, carbs: 55, fats: 20 },
        { type: "Dinner", name: "Daal Chawal with Achar", calories: 380, protein: 18, carbs: 60, fats: 8 }
      ],
      totalCalories: 1320
    }
  ],
  indian: [
    {
      day: "Monday",
      meals: [
        { type: "Breakfast", name: "Paneer Paratha with Yogurt", calories: 400, protein: 20, carbs: 45, fats: 15 },
        { type: "Lunch", name: "Vegetable Biryani with Raita", calories: 550, protein: 18, carbs: 65, fats: 22 },
        { type: "Dinner", name: "Dal Tadka with Brown Rice", calories: 500, protein: 25, carbs: 50, fats: 10 }
      ],
      totalCalories: 1450
    },
    {
      day: "Tuesday",
      meals: [
        { type: "Breakfast", name: "Idli with Sambar", calories: 350, protein: 15, carbs: 60, fats: 8 },
        { type: "Lunch", name: "Rajma Chawal", calories: 480, protein: 22, carbs: 70, fats: 12 },
        { type: "Dinner", name: "Chicken Curry with Roti", calories: 520, protein: 35, carbs: 45, fats: 18 }
      ],
      totalCalories: 1350
    },
    {
      day: "Wednesday",
      meals: [
        { type: "Breakfast", name: "Upma with Chutney", calories: 320, protein: 12, carbs: 55, fats: 6 },
        { type: "Lunch", name: "Chole Bhature", calories: 600, protein: 20, carbs: 80, fats: 25 },
        { type: "Dinner", name: "Fish Curry with Rice", calories: 450, protein: 30, carbs: 40, fats: 15 }
      ],
      totalCalories: 1370
    },
    {
      day: "Thursday",
      meals: [
        { type: "Breakfast", name: "Poha with Peanuts", calories: 300, protein: 10, carbs: 50, fats: 8 },
        { type: "Lunch", name: "Palak Paneer with Roti", calories: 420, protein: 25, carbs: 35, fats: 18 },
        { type: "Dinner", name: "Mutton Biryani", calories: 580, protein: 28, carbs: 60, fats: 22 }
      ],
      totalCalories: 1300
    },
    {
      day: "Friday",
      meals: [
        { type: "Breakfast", name: "Dosa with Coconut Chutney", calories: 350, protein: 12, carbs: 45, fats: 10 },
        { type: "Lunch", name: "Chicken Tikka Masala with Naan", calories: 520, protein: 32, carbs: 55, fats: 20 },
        { type: "Dinner", name: "Dal Makhani with Rice", calories: 480, protein: 20, carbs: 65, fats: 15 }
      ],
      totalCalories: 1350
    },
    {
      day: "Saturday",
      meals: [
        { type: "Breakfast", name: "Aloo Paratha with Pickle", calories: 380, protein: 15, carbs: 50, fats: 12 },
        { type: "Lunch", name: "Butter Chicken with Basmati Rice", calories: 550, protein: 30, carbs: 60, fats: 25 },
        { type: "Dinner", name: "Tandoori Chicken with Salad", calories: 450, protein: 40, carbs: 20, fats: 18 }
      ],
      totalCalories: 1380
    },
    {
      day: "Sunday",
      meals: [
        { type: "Breakfast", name: "Masala Omelette with Toast", calories: 320, protein: 18, carbs: 25, fats: 15 },
        { type: "Lunch", name: "Lamb Curry with Roti", calories: 500, protein: 35, carbs: 40, fats: 20 },
        { type: "Dinner", name: "Vegetable Pulao with Raita", calories: 420, protein: 15, carbs: 70, fats: 12 }
      ],
      totalCalories: 1240
    }
  ],
  italian: [
    {
      day: "Monday",
      meals: [
        { type: "Breakfast", name: "Cappuccino with Cornetto", calories: 350, protein: 12, carbs: 45, fats: 15 },
        { type: "Lunch", name: "Margherita Pizza", calories: 600, protein: 25, carbs: 70, fats: 20 },
        { type: "Dinner", name: "Spaghetti Carbonara", calories: 550, protein: 30, carbs: 60, fats: 25 }
      ],
      totalCalories: 1500
    },
    {
      day: "Tuesday",
      meals: [
        { type: "Breakfast", name: "Espresso with Biscotti", calories: 200, protein: 8, carbs: 30, fats: 6 },
        { type: "Lunch", name: "Risotto ai Funghi", calories: 480, protein: 18, carbs: 65, fats: 15 },
        { type: "Dinner", name: "Osso Buco with Polenta", calories: 520, protein: 35, carbs: 45, fats: 18 }
      ],
      totalCalories: 1200
    },
    {
      day: "Wednesday",
      meals: [
        { type: "Breakfast", name: "Frittata with Herbs", calories: 320, protein: 20, carbs: 8, fats: 22 },
        { type: "Lunch", name: "Caprese Salad with Focaccia", calories: 420, protein: 18, carbs: 35, fats: 25 },
        { type: "Dinner", name: "Chicken Parmigiana", calories: 580, protein: 40, carbs: 45, fats: 28 }
      ],
      totalCalories: 1320
    },
    {
      day: "Thursday",
      meals: [
        { type: "Breakfast", name: "Yogurt with Honey and Nuts", calories: 280, protein: 15, carbs: 25, fats: 12 },
        { type: "Lunch", name: "Minestrone Soup with Bread", calories: 380, protein: 12, carbs: 50, fats: 8 },
        { type: "Dinner", name: "Lasagna Bolognese", calories: 650, protein: 35, carbs: 55, fats: 30 }
      ],
      totalCalories: 1310
    },
    {
      day: "Friday",
      meals: [
        { type: "Breakfast", name: "Caffè Latte with Croissant", calories: 320, protein: 10, carbs: 35, fats: 15 },
        { type: "Lunch", name: "Penne Arrabbiata", calories: 450, protein: 15, carbs: 70, fats: 12 },
        { type: "Dinner", name: "Saltimbocca alla Romana", calories: 480, protein: 32, carbs: 25, fats: 22 }
      ],
      totalCalories: 1250
    },
    {
      day: "Saturday",
      meals: [
        { type: "Breakfast", name: "Panettone with Coffee", calories: 380, protein: 12, carbs: 55, fats: 18 },
        { type: "Lunch", name: "Gnocchi with Pesto", calories: 520, protein: 18, carbs: 65, fats: 20 },
        { type: "Dinner", name: "Branzino al Sale", calories: 420, protein: 35, carbs: 15, fats: 25 }
      ],
      totalCalories: 1320
    },
    {
      day: "Sunday",
      meals: [
        { type: "Breakfast", name: "Tiramisu Pancakes", calories: 450, protein: 15, carbs: 60, fats: 20 },
        { type: "Lunch", name: "Cacio e Pepe", calories: 480, protein: 20, carbs: 55, fats: 18 },
        { type: "Dinner", name: "Veal Marsala with Risotto", calories: 550, protein: 30, carbs: 45, fats: 22 }
      ],
      totalCalories: 1480
    }
  ],
  mediterranean: [
    {
      day: "Monday",
      meals: [
        { type: "Breakfast", name: "Greek Yogurt with Honey", calories: 300, protein: 20, carbs: 35, fats: 8 },
        { type: "Lunch", name: "Greek Salad with Feta", calories: 420, protein: 18, carbs: 25, fats: 28 },
        { type: "Dinner", name: "Grilled Fish with Olive Oil", calories: 450, protein: 35, carbs: 20, fats: 25 }
      ],
      totalCalories: 1170
    },
    {
      day: "Tuesday",
      meals: [
        { type: "Breakfast", name: "Mediterranean Omelette", calories: 320, protein: 18, carbs: 12, fats: 22 },
        { type: "Lunch", name: "Hummus with Pita Bread", calories: 380, protein: 15, carbs: 45, fats: 15 },
        { type: "Dinner", name: "Lamb Souvlaki with Rice", calories: 520, protein: 32, carbs: 40, fats: 20 }
      ],
      totalCalories: 1220
    },
    {
      day: "Wednesday",
      meals: [
        { type: "Breakfast", name: "Fresh Fruit with Nuts", calories: 280, protein: 8, carbs: 35, fats: 12 },
        { type: "Lunch", name: "Tabbouleh with Falafel", calories: 450, protein: 20, carbs: 55, fats: 18 },
        { type: "Dinner", name: "Stuffed Grape Leaves", calories: 380, protein: 15, carbs: 45, fats: 15 }
      ],
      totalCalories: 1110
    },
    {
      day: "Thursday",
      meals: [
        { type: "Breakfast", name: "Turkish Tea with Baklava", calories: 350, protein: 6, carbs: 50, fats: 15 },
        { type: "Lunch", name: "Moussaka", calories: 480, protein: 25, carbs: 35, fats: 28 },
        { type: "Dinner", name: "Grilled Octopus with Lemon", calories: 420, protein: 30, carbs: 15, fats: 22 }
      ],
      totalCalories: 1250
    },
    {
      day: "Friday",
      meals: [
        { type: "Breakfast", name: "Shakshuka with Bread", calories: 380, protein: 18, carbs: 35, fats: 20 },
        { type: "Lunch", name: "Caponata with Bruschetta", calories: 420, protein: 12, carbs: 45, fats: 22 },
        { type: "Dinner", name: "Seafood Paella", calories: 550, protein: 35, carbs: 60, fats: 18 }
      ],
      totalCalories: 1350
    },
    {
      day: "Saturday",
      meals: [
        { type: "Breakfast", name: "Feta and Olive Toast", calories: 320, protein: 15, carbs: 25, fats: 18 },
        { type: "Lunch", name: "Ratatouille with Rice", calories: 380, protein: 12, carbs: 50, fats: 15 },
        { type: "Dinner", name: "Grilled Lamb with Herbs", calories: 480, protein: 40, carbs: 20, fats: 25 }
      ],
      totalCalories: 1180
    },
    {
      day: "Sunday",
      meals: [
        { type: "Breakfast", name: "Mediterranean Pancakes", calories: 350, protein: 12, carbs: 45, fats: 15 },
        { type: "Lunch", name: "Bouillabaisse", calories: 450, protein: 30, carbs: 25, fats: 20 },
        { type: "Dinner", name: "Stuffed Bell Peppers", calories: 420, protein: 20, carbs: 35, fats: 18 }
      ],
      totalCalories: 1220
    }
  ]
};

function createGeminiPrompt(answers) {
  const {
    name,
    gender,
    ageRange,
    goal,
    height,
    weight,
    desiredWeight,
    dietPref,
    cuisinePref,
    allergies,
    activityLevel,
    exerciseFrequency,
    mealsPerDay,
    cookingTime,
    budget,
    favoriteProteins,
    dislikedFoods,
    medicalConditions,
    sleepHours,
    snackingHabits,
    weeklySchedule,
    waterIntake,
    hungryTime,
    favoriteMeal
  } = answers;

  // Calculate calorie needs based on goals and activity
  const currentWeight = parseFloat(weight) || 70;
  const targetWeight = parseFloat(desiredWeight) || currentWeight;
  const heightCm = parseFloat(height) || 170;

  // More accurate calorie calculation using Harris-Benedict equation
  let bmr;
  if (gender === 'male') {
    bmr = 88.362 + (13.397 * currentWeight) + (4.799 * heightCm) - (5.677 * 25); // Using 25 as average age
  } else {
    bmr = 447.593 + (9.247 * currentWeight) + (3.098 * heightCm) - (4.330 * 25);
  }

  // Adjust for activity level
  const activityMultipliers = {
    'sedentary': 1.2,
    'lightly_active': 1.375,
    'moderately_active': 1.55,
    'very_active': 1.725,
    'super_active': 1.9
  };

  const activityMultiplier = activityMultipliers[activityLevel] || 1.375;
  let targetCalories = Math.round(bmr * activityMultiplier);

  // Adjust for goals
  if (goal === 'lose_weight') {
    targetCalories = Math.round(targetCalories * 0.8); // 20% deficit
  } else if (goal === 'muscle_gain') {
    targetCalories = Math.round(targetCalories * 1.1); // 10% surplus
  }

  // Get cuisine-specific instructions
  const cuisineInstructions = getCuisineInstructions(cuisinePref);
  const goalInstructions = getGoalInstructions(goal);
  const dietaryInstructions = getDietaryInstructions(dietPref);

  return `You are an expert nutritionist and chef with 20+ years of experience creating personalized meal plans. Create a detailed 7-day meal plan for ${name || 'the user'} based on their specific preferences and goals.

PERSONAL PROFILE:
- Name: ${name || 'Not provided'}
- Gender: ${gender || 'Not specified'} 
- Age Range: ${ageRange || 'Not specified'}
- Height: ${height || 'Not specified'} cm
- Current Weight: ${weight || 'Not specified'} kg
- Target Weight: ${desiredWeight || 'Not specified'} kg
- Target Daily Calories: ${targetCalories} calories

GOALS & PREFERENCES:
- Primary Goal: ${goal || 'General health'}
- Cuisine Preference: ${cuisinePref || 'No preference'}
- Dietary Preference: ${dietPref || 'No restrictions'}
- Allergies/Foods to Avoid: ${allergies || 'None'}
- Activity Level: ${activityLevel || 'Moderate'}
- Exercise Frequency: ${exerciseFrequency || 'Regular'}
- Cooking Time Available: ${cookingTime || '30-60 minutes'}
- Budget Range: ${budget || 'Medium'}
- Favorite Proteins: ${favoriteProteins || 'Not specified'}
- Disliked Foods: ${dislikedFoods || 'None'}
- Medical Conditions: ${medicalConditions || 'None'}
- Hungry Time: ${hungryTime || 'Not specified'}
- Favorite Meal: ${favoriteMeal || 'Not specified'}

CUISINE REQUIREMENTS:
${cuisineInstructions}

GOAL REQUIREMENTS:
${goalInstructions}

DIETARY REQUIREMENTS:
${dietaryInstructions}

MEAL PLAN REQUIREMENTS:
1. Create exactly 7 days (Monday to Sunday)
2. Each day must have Breakfast, Lunch, and Dinner
3. Target ${targetCalories} calories per day (±100 calories)
4. Include realistic portion sizes for ${gender || 'the user'}
5. Use ingredients commonly available in grocery stores
6. Consider cooking time: ${cookingTime || '30-60 minutes'} per meal
7. Budget consideration: ${budget || 'Medium'} range
8. ${favoriteProteins ? `Prioritize these proteins: ${favoriteProteins}` : 'Use diverse protein sources'}
9. ${dislikedFoods ? `Avoid these foods: ${dislikedFoods}` : 'Include variety in all food groups'}

NUTRITIONAL BREAKDOWN:
- Protein: 20-30% of daily calories
- Carbohydrates: 45-65% of daily calories  
- Fats: 20-35% of daily calories
- Include fiber, vitamins, and minerals

RESPONSE FORMAT (VALID JSON ONLY):
{
  "success": true,
  "plan": [
    {
      "day": "Monday",
      "meals": [
        {
          "type": "Breakfast", 
          "name": "Specific meal name", 
          "calories": 400, 
          "protein": 20, 
          "carbs": 45, 
          "fats": 15,
          "description": "Brief description of the meal",
          "ingredients": ["ingredient1", "ingredient2", "ingredient3"],
          "instructions": "Quick prep instructions"
        },
        {
          "type": "Lunch", 
          "name": "Specific meal name", 
          "calories": 500, 
          "protein": 25, 
          "carbs": 50, 
          "fats": 18,
          "description": "Brief description of the meal",
          "ingredients": ["ingredient1", "ingredient2", "ingredient3"],
          "instructions": "Quick prep instructions"
        },
        {
          "type": "Dinner", 
          "name": "Specific meal name", 
          "calories": 450, 
          "protein": 30, 
          "carbs": 40, 
          "fats": 20,
          "description": "Brief description of the meal",
          "ingredients": ["ingredient1", "ingredient2", "ingredient3"],
          "instructions": "Quick prep instructions"
        }
      ],
      "totalCalories": 1350
    }
  ]
}

CRITICAL: Return ONLY valid JSON. No additional text, explanations, or markdown formatting.`;
}

function getCuisineInstructions(cuisine) {
  const instructions = {
    'pakistani': 'Use authentic Pakistani dishes with traditional spices (garam masala, cumin, coriander, turmeric, red chili). Include: biryani, karahi, pulao, daal, paratha, naan, roti, raita, achar, nihari, paye, samosas, halwa puri. Focus on rich, aromatic flavors with meat, rice, and bread combinations. Use ghee, yogurt, and traditional Pakistani cooking techniques.',
    'indian': 'Use authentic Indian dishes with traditional spices (turmeric, cumin, coriander, garam masala). Include: roti, naan, rice, dal, curry, biryani, tandoori, paneer, yogurt-based dishes. Use ghee, coconut oil, and traditional cooking methods.',
    'italian': 'Use authentic Italian dishes with olive oil, fresh herbs, tomatoes, cheese, pasta, risotto, pizza, focaccia. Include: parmesan, mozzarella, basil, oregano, garlic, wine-based sauces. Focus on regional specialties.',
    'chinese': 'Use authentic Chinese dishes with soy sauce, ginger, garlic, sesame oil, rice, noodles, stir-fries, dumplings, soups. Include: bok choy, mushrooms, tofu, seafood, traditional cooking techniques.',
    'mexican': 'Use authentic Mexican dishes with corn, beans, rice, peppers, cilantro, lime, avocado, tortillas, salsa, guacamole. Include: cumin, chili powder, traditional spices and cooking methods.',
    'thai': 'Use authentic Thai dishes with coconut milk, fish sauce, lime, basil, lemongrass, ginger, rice, noodles, curry paste. Include: balance of sweet, sour, salty, spicy flavors.',
    'japanese': 'Use authentic Japanese dishes with rice, miso, soy sauce, seaweed, fish, tofu, vegetables. Include: traditional preparation methods, minimal processing, fresh ingredients.',
    'french': 'Use authentic French dishes with butter, cream, wine, herbs, cheese, bread, traditional techniques. Include: regional specialties, classic sauces, elegant presentation.',
    'mediterranean': 'Use Mediterranean dishes with olive oil, fresh vegetables, fish, legumes, whole grains, herbs, citrus. Include: Greek, Italian, Spanish, Middle Eastern influences.',
    'american': 'Use American dishes with diverse influences, comfort foods, grilled items, salads, sandwiches, traditional American cooking methods and ingredients.'
  };
  return instructions[cuisine] || 'Use diverse international cuisine with balanced nutrition and cultural authenticity.';
}

function getGoalInstructions(goal) {
  const instructions = {
    'lose_weight': 'Focus on calorie deficit, high fiber, lean proteins, vegetables, whole grains. Avoid high-calorie, processed foods. Include metabolism-boosting foods.',
    'muscle_gain': 'Focus on high protein (1.6-2.2g per kg body weight), complex carbs, healthy fats. Include post-workout nutrition, protein timing, muscle-building foods.',
    'improve_health': 'Focus on nutrient-dense foods, antioxidants, omega-3s, whole foods, balanced macronutrients, variety, anti-inflammatory foods.',
    'maintain_weight': 'Focus on balanced nutrition, portion control, variety, sustainable eating patterns, maintenance calories.'
  };
  return instructions[goal] || 'Focus on balanced nutrition, variety, and sustainable eating patterns.';
}

function getDietaryInstructions(diet) {
  const instructions = {
    'vegetarian': 'Exclude all meat, fish, poultry. Include plant proteins: beans, lentils, tofu, tempeh, quinoa, nuts, seeds, dairy, eggs.',
    'vegan': 'Exclude all animal products. Include plant proteins: beans, lentils, tofu, tempeh, quinoa, nuts, seeds, nutritional yeast, plant milks.',
    'keto': 'Focus on high fat (70-80%), moderate protein (20-25%), very low carbs (5-10%). Include: meat, fish, eggs, cheese, nuts, avocados, low-carb vegetables.',
    'paleo': 'Include: meat, fish, eggs, vegetables, fruits, nuts, seeds. Exclude: grains, legumes, dairy, processed foods, refined sugars.',
    'gluten_free': 'Exclude wheat, barley, rye, triticale. Include: rice, quinoa, corn, potatoes, gluten-free grains, naturally gluten-free foods.',
    'low_carb': 'Limit carbohydrates to 50-100g per day. Focus on proteins, healthy fats, non-starchy vegetables, some fruits.',
    'mediterranean': 'Focus on olive oil, fish, vegetables, fruits, nuts, whole grains, moderate wine, limited red meat, dairy.'
  };
  return instructions[diet] || 'Include all food groups with emphasis on whole, unprocessed foods.';
}

export async function POST(request) {
  try {
    const answers = await request.json();

    if (!answers || Object.keys(answers).length === 0) {
      return Response.json(
        { success: false, error: "No answers provided" },
        { status: 400 }
      );
    }

    // Check if Gemini API key is available
    if (!process.env.GEMINI_API_KEY) {
      console.log("Gemini API key not found, using mock data");
      const cuisine = answers.cuisinePref || 'pakistani';
      const selectedMockPlan = mockMealPlans[cuisine] || mockMealPlans.pakistani;
      return Response.json({
        success: true,
        plan: selectedMockPlan,
        source: "mock",
        cuisine: cuisine
      });
    }

    try {
      const { model: geminiModel } = initializeGemini();

      if (!geminiModel) {
        throw new Error("Gemini API not initialized");
      }

      const prompt = createGeminiPrompt(answers);
      console.log("Sending prompt to Gemini API...");

      const result = await geminiModel.generateContent(prompt);
      const response = await result.response;
      const text = response.text();

      console.log("Gemini API response received:", text.substring(0, 200) + "...");

      // Try to extract JSON from the response - look for the JSON object
      let jsonMatch = text.match(/\{[\s\S]*\}/);

      // If no match found, try to find JSON after any markdown code blocks
      if (!jsonMatch) {
        jsonMatch = text.match(/```json\s*(\{[\s\S]*?\})\s*```/);
        if (jsonMatch) {
          jsonMatch = [jsonMatch[1]];
        }
      }

      // If still no match, try to find JSON after "```"
      if (!jsonMatch) {
        jsonMatch = text.match(/```\s*(\{[\s\S]*?\})\s*```/);
        if (jsonMatch) {
          jsonMatch = [jsonMatch[1]];
        }
      }

      if (jsonMatch) {
        try {
          const mealPlanData = JSON.parse(jsonMatch[0]);

          // Validate the response structure
          if (mealPlanData.plan && Array.isArray(mealPlanData.plan) && mealPlanData.plan.length === 7) {
            console.log("Successfully parsed Gemini response");
            return Response.json({
              success: true,
              plan: mealPlanData.plan,
              source: "gemini",
              cuisine: answers.cuisinePref || 'pakistani'
            });
          } else {
            throw new Error("Invalid meal plan structure in response");
          }
        } catch (parseError) {
          console.error("JSON parsing error:", parseError);
          throw new Error("Failed to parse Gemini response as JSON");
        }
      } else {
        throw new Error("No valid JSON found in Gemini response");
      }
    } catch (geminiError) {
      console.error("Gemini API error:", geminiError);
      console.log("Falling back to mock data");

      const cuisine = answers.cuisinePref || 'pakistani';
      const selectedMockPlan = mockMealPlans[cuisine] || mockMealPlans.pakistani;
      return Response.json({
        success: true,
        plan: selectedMockPlan,
        source: "mock",
        cuisine: cuisine,
        error: "Gemini API failed, using mock data"
      });
    }
  } catch (error) {
    console.error("API route error:", error);
    return Response.json(
      { success: false, error: "Internal server error" },
      { status: 500 }
    );
  }
}