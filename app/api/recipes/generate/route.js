import { GoogleGenerativeAI } from "@google/generative-ai";

// Initialize Gemini AI
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

export async function POST(request) {
  try {
    const { ingredients, additionalText, imageData, mimeType = "image/jpeg" } = await request.json();

    // Validate input
    if (!ingredients && !imageData) {
      return Response.json(
        { success: false, error: "Please provide ingredients or upload an image" },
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

    let prompt = `Create a detailed recipe based on the following information:

INGREDIENTS: ${ingredients || 'Not specified'}

ADDITIONAL REQUIREMENTS: ${additionalText || 'None'}

Please provide a structured recipe response in the following JSON format:
{
  "name": "Recipe Name",
  "description": "Brief description of the dish",
  "ingredients": [
    {"name": "ingredient name", "amount": "quantity", "unit": "unit of measurement"}
  ],
  "instructions": [
    "Step 1: ...",
    "Step 2: ...",
    "Step 3: ..."
  ],
  "cookTime": "X minutes",
  "prepTime": "X minutes", 
  "totalTime": "X minutes",
  "servings": X,
  "difficulty": "Easy/Medium/Hard",
  "cuisine": "Cuisine type",
  "nutrition": {
    "calories": X,
    "protein": "Xg",
    "carbs": "Xg", 
    "fat": "Xg",
    "fiber": "Xg"
  },
  "tags": ["tag1", "tag2", "tag3"]
}

Make sure the recipe is practical, uses the provided ingredients, and includes realistic cooking times and nutritional information.`;

    // If image data is provided, use Gemini Vision
    if (imageData) {
      const imagePart = {
        inlineData: {
          data: imageData,
          mimeType: mimeType
        }
      };

      const result = await model.generateContent([prompt, imagePart]);
      const response = await result.response;
      const text = response.text();

      // Extract JSON from response
      const jsonMatch = text.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        const recipeData = JSON.parse(jsonMatch[0]);
        return Response.json({
          success: true,
          recipe: recipeData,
          source: "gemini-vision"
        });
      } else {
        throw new Error("No valid JSON found in Gemini response");
      }
    } else {
      // Text-only generation
      const result = await model.generateContent(prompt);
      const response = await result.response;
      const text = response.text();

      // Extract JSON from response
      const jsonMatch = text.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        const recipeData = JSON.parse(jsonMatch[0]);
        return Response.json({
          success: true,
          recipe: recipeData,
          source: "gemini-text"
        });
      } else {
        throw new Error("No valid JSON found in Gemini response");
      }
    }

  } catch (error) {
    console.error("Recipe generation error:", error);
    return Response.json(
      {
        success: false,
        error: "Failed to generate recipe. Please try again.",
        details: error.message
      },
      { status: 500 }
    );
  }
}
