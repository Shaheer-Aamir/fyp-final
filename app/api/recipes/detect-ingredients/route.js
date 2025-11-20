import { GoogleGenerativeAI } from "@google/generative-ai";

// Initialize Gemini AI with v1 endpoint
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

export async function POST(request) {
  try {
    const { imageData, mimeType = "image/jpeg" } = await request.json();

    // Validate input
    if (!imageData) {
      return Response.json(
        { success: false, error: "No image data provided" },
        { status: 400 }
      );
    }

    // Check if Gemini API key is available
    if (!process.env.GEMINI_API_KEY) {
      return Response.json(
        { success: false, error: "Gemini API key not configured" },
        { status: 500 }
      );
    }

    const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash" });

    const prompt = `Analyze this image and identify all the food ingredients visible. 
    
    Please return ONLY a comma-separated list of ingredient names in this exact format:
    "Ingredient1, Ingredient2, Ingredient3, Ingredient4"
    
    Examples:
    - "Banana, Oats, Milk, Honey"
    - "Tomato, Onion, Garlic, Basil, Olive Oil"
    - "Chicken, Rice, Broccoli, Carrot"
    
    Be specific and accurate. Only include ingredients that are clearly visible in the image.`;

    const imagePart = {
      inlineData: {
        data: imageData,
        mimeType: mimeType
      }
    };

    const result = await model.generateContent([prompt, imagePart]);
    const response = await result.response;
    const text = response.text().trim();

    // Clean up the response to extract just the ingredient list
    const ingredients = text
      .replace(/^["']|["']$/g, '') // Remove quotes
      .split(',')
      .map(ingredient => ingredient.trim())
      .filter(ingredient => ingredient.length > 0);

    return Response.json({
      success: true,
      ingredients: ingredients,
      rawResponse: text
    });

  } catch (error) {
    console.error("Ingredient detection error:", error);
    return Response.json(
      {
        success: false,
        error: "Failed to detect ingredients from image. Please try again.",
        details: error.message
      },
      { status: 500 }
    );
  }
}
