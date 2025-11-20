"use client";
import NavbarOnly from "@/components/NavbarOnly";
import Footer from "@/components/Footer";
import Image from "next/image";
import { useState, useRef } from "react";
import { FaSearch, FaUpload, FaTimes, FaCamera } from "react-icons/fa";
import Link from "next/link";

const ingredientsList = ["Eggs", "Milk", "Bread", "Tomato", "Cheese", "Chicken", "Rice", "Garlic", "Onion"];

const RecipeGenerationPage = () => {
  const [query, setQuery] = useState("");
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [uploadedImage, setUploadedImage] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [detectedIngredients, setDetectedIngredients] = useState("");
  const [isDetectingIngredients, setIsDetectingIngredients] = useState(false);
  const [isGeneratingRecipe, setIsGeneratingRecipe] = useState(false);
  const [generatedRecipe, setGeneratedRecipe] = useState(null);
  const fileInputRef = useRef(null);

  // Handle image upload
  const handleImageUpload = (event) => {
    const file = event.target.files[0];
    if (file) {
      // Validate file type
      if (!file.type.startsWith('image/')) {
        setError('Please upload a valid image file (JPG, PNG, JPEG)');
        return;
      }
      
      // Validate file size (max 5MB)
      if (file.size > 5 * 1024 * 1024) {
        setError('Image size should be less than 5MB');
        return;
      }

      setUploadedImage(file);
      const reader = new FileReader();
      reader.onload = (e) => {
        setImagePreview(e.target.result);
      };
      reader.readAsDataURL(file);
      setError(null);
    }
  };

  // Remove uploaded image
  const removeImage = () => {
    setUploadedImage(null);
    setImagePreview(null);
    setDetectedIngredients("");
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  // Convert image to base64
  const convertToBase64 = (file) => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => {
        const base64 = reader.result.split(',')[1]; // Remove data:image/jpeg;base64, prefix
        resolve({ data: base64, mimeType: file.type });
      };
      reader.onerror = error => reject(error);
    });
  };

  // Detect ingredients from image
  const detectIngredients = async () => {
    if (!uploadedImage) return;
    
    setIsDetectingIngredients(true);
    setError(null);
    
    try {
      const { data: base64Image, mimeType } = await convertToBase64(uploadedImage);
      
      const response = await fetch('/api/recipes/detect-ingredients', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ imageData: base64Image, mimeType }),
      });

      const data = await response.json();
      
      if (data.success) {
        setDetectedIngredients(data.ingredients.join(', '));
        setQuery(data.ingredients.join(', '));
      } else {
        setError(data.error || 'Failed to detect ingredients');
      }
    } catch (err) {
      console.error('Error detecting ingredients:', err);
      setError('Failed to detect ingredients. Please try again.');
    } finally {
      setIsDetectingIngredients(false);
    }
  };

  // Generate recipe using Gemini AI
  const generateRecipe = async () => {
    if (!query.trim()) return;
    
    setIsGeneratingRecipe(true);
    setError(null);
    setGeneratedRecipe(null);
    
    try {
      let imageData = null;
      let mimeType = "image/jpeg";
      
      if (uploadedImage) {
        const imageResult = await convertToBase64(uploadedImage);
        imageData = imageResult.data;
        mimeType = imageResult.mimeType;
      }
      
      const response = await fetch('/api/recipes/generate', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ 
          ingredients: query.trim(),
          additionalText: '',
          imageData,
          mimeType
        }),
      });

      const data = await response.json();
      
      if (data.success) {
        setGeneratedRecipe(data.recipe);
        setRecipes([]); // Clear old recipes
      } else {
        setError(data.error || 'Failed to generate recipe');
      }
    } catch (err) {
      console.error('Error generating recipe:', err);
      setError('Failed to generate recipe. Please try again.');
    } finally {
      setIsGeneratingRecipe(false);
    }
  };

  // Legacy search function (keeping for backward compatibility)
  const handleSearch = async () => {
    if (!query.trim()) return;
    setLoading(true);
    setError(null);
    try {
      // Try new Gemini API first
      await generateRecipe();
    } catch (err) {
      console.error("Error fetching recipes:", err);
      setError("Failed to fetch recipes. Try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="pt-[100px]">
      <NavbarOnly />

      {/* Hero Section */}
      <section className="bg-gradient-to-b from-[#202020] to-[#151515] text-white py-20 px-5 text-center min-h-[100vh] flex flex-col justify-center items-center">
        <h1 className="text-4xl md:text-5xl font-extrabold mb-6">What are we cooking today?</h1>
        <p className="text-lg md:text-xl max-w-2xl mx-auto mb-8">
          Yummy AI can generate delicious recipes and meal plans on demand. Upload an image of your ingredients or enter them manually.
        </p>
        
        {/* Image Upload Section */}
        <div className="max-w-2xl mx-auto mb-8">
          <div className="bg-[#2a2a2a] rounded-2xl p-6 border-2 border-dashed border-gray-400 hover:border-yellow-400 transition-colors">
            <input
              ref={fileInputRef}
              type="file"
              accept="image/jpeg,image/jpg,image/png"
              onChange={handleImageUpload}
              className="hidden"
              id="image-upload"
            />
            <label
              htmlFor="image-upload"
              className="cursor-pointer flex flex-col items-center justify-center py-8"
            >
              <FaCamera className="text-4xl text-gray-400 mb-4" />
              <p className="text-lg font-semibold mb-2">Upload an image of your ingredients</p>
              <p className="text-sm text-gray-400">JPG, PNG, JPEG up to 5MB</p>
            </label>
          </div>
          
          {/* Image Preview */}
          {imagePreview && (
            <div className="mt-4 relative">
              <Image
                src={imagePreview}
                alt="Uploaded ingredients"
                width={300}
                height={200}
                className="rounded-lg mx-auto object-cover"
              />
              <button
                onClick={removeImage}
                className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full p-1 hover:bg-red-600"
              >
                <FaTimes size={12} />
              </button>
              <div className="mt-2 text-center">
                <button
                  onClick={detectIngredients}
                  disabled={isDetectingIngredients}
                  className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 disabled:opacity-50"
                >
                  {isDetectingIngredients ? "Analyzing..." : "Detect Ingredients"}
                </button>
              </div>
            </div>
          )}
          
          {/* Detected Ingredients */}
          {detectedIngredients && (
            <div className="mt-4 p-4 bg-green-900/30 border border-green-500 rounded-lg">
              <p className="text-green-400 font-semibold mb-2">Detected Ingredients:</p>
              <p className="text-white">{detectedIngredients}</p>
            </div>
          )}
        </div>

        {/* Text Input Section */}
        <div className="max-w-2xl mx-auto flex flex-col md:flex-row items-center gap-3 w-full">
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            type="text"
            placeholder="e.g. a healthy breakfast with oats and banana"
            className="w-full p-6 rounded-full bg-white text-black placeholder:text-gray-500 text-lg"
          />
          <button
            onClick={handleSearch}
            disabled={isGeneratingRecipe || loading}
            className="bg-lightyellow text-black px-6 py-3 rounded-full font-bold hover:bg-yellow-300 mt-3 md:mt-0 disabled:opacity-50"
          >
            {isGeneratingRecipe ? (
              "Generating..."
            ) : (
              <>
                <FaSearch className="inline mr-2" /> Generate Recipe
              </>
            )}
          </button>
        </div>
        <div className="text-sm text-yellow-300 mt-4">🍽️ Try: French Dinner with Chicken, Rice & Broccoli</div>
      </section>

      {/* Ingredient Tags */}
      <section className="bg-[#202020] text-white py-10 px-5 text-center">
        <h2 className="text-2xl font-bold mb-4">Or choose ingredients:</h2>
        <div className="flex flex-wrap justify-center gap-3">
          {ingredientsList.map((item) => (
            <span
              key={item}
              className="bg-[#151515] px-5 py-2 rounded-full cursor-pointer hover:bg-[#e7b231]"
              onClick={() => setQuery(query ? `${query}, ${item}` : item)}
            >
              {item}
            </span>
          ))}
        </div>
      </section>

      {/* Recipe Results */}
      <section className="bg-[#151515] text-white py-10 px-5">
        <h2 className="text-3xl font-bold mb-6 text-center">Your Recipe</h2>
        
        {/* Loading States */}
        {(isGeneratingRecipe || loading) && (
          <div className="text-center py-8">
            <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-yellow-400 mb-4"></div>
            <p className="text-yellow-400 text-lg">
              {isGeneratingRecipe ? "Generating your custom recipe..." : "Generating tasty ideas..."}
            </p>
          </div>
        )}
        
        {/* Error Display */}
        {error && (
          <div className="max-w-2xl mx-auto bg-red-900/30 border border-red-500 rounded-lg p-6 mb-8">
            <p className="text-red-400 font-semibold mb-2">Error:</p>
            <p className="text-white">{error}</p>
          </div>
        )}
        
        {/* Generated Recipe Display */}
        {generatedRecipe && !isGeneratingRecipe && (
          <div className="max-w-4xl mx-auto">
            <div className="bg-[#202020] rounded-2xl p-8 shadow-2xl">
              {/* Recipe Header */}
              <div className="text-center mb-8">
                <h3 className="text-3xl font-bold text-yellow-400 mb-4">{generatedRecipe.name}</h3>
                <p className="text-gray-300 text-lg mb-4">{generatedRecipe.description}</p>
                <div className="flex flex-wrap justify-center gap-4 text-sm">
                  <span className="bg-blue-600 px-3 py-1 rounded-full">⏱️ {generatedRecipe.totalTime || generatedRecipe.cookTime}</span>
                  <span className="bg-green-600 px-3 py-1 rounded-full">👥 {generatedRecipe.servings} servings</span>
                  <span className="bg-purple-600 px-3 py-1 rounded-full">📊 {generatedRecipe.difficulty}</span>
                  <span className="bg-orange-600 px-3 py-1 rounded-full">🍽️ {generatedRecipe.cuisine}</span>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-8">
                {/* Ingredients */}
                <div>
                  <h4 className="text-xl font-bold text-yellow-400 mb-4">Ingredients</h4>
                  <ul className="space-y-2">
                    {generatedRecipe.ingredients?.map((ingredient, index) => (
                      <li key={index} className="flex items-center bg-[#2a2a2a] p-3 rounded-lg">
                        <span className="text-yellow-400 mr-3">•</span>
                        <span className="font-semibold text-white">{ingredient.amount} {ingredient.unit}</span>
                        <span className="text-gray-300 ml-2">{ingredient.name}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Instructions */}
                <div>
                  <h4 className="text-xl font-bold text-yellow-400 mb-4">Instructions</h4>
                  <ol className="space-y-3">
                    {generatedRecipe.instructions?.map((instruction, index) => (
                      <li key={index} className="flex items-start bg-[#2a2a2a] p-3 rounded-lg">
                        <span className="bg-yellow-400 text-black font-bold rounded-full w-6 h-6 flex items-center justify-center text-sm mr-3 mt-0.5 flex-shrink-0">
                          {index + 1}
                        </span>
                        <span className="text-gray-300">{instruction}</span>
                      </li>
                    ))}
                  </ol>
                </div>
              </div>

              {/* Nutrition Facts */}
              {generatedRecipe.nutrition && (
                <div className="mt-8 bg-[#2a2a2a] rounded-lg p-6">
                  <h4 className="text-xl font-bold text-yellow-400 mb-4">Nutrition Facts (per serving)</h4>
                  <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
                    <div className="text-center">
                      <div className="text-2xl font-bold text-white">{generatedRecipe.nutrition.calories}</div>
                      <div className="text-sm text-gray-400">Calories</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-white">{generatedRecipe.nutrition.protein}</div>
                      <div className="text-sm text-gray-400">Protein</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-white">{generatedRecipe.nutrition.carbs}</div>
                      <div className="text-sm text-gray-400">Carbs</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-white">{generatedRecipe.nutrition.fat}</div>
                      <div className="text-sm text-gray-400">Fat</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-white">{generatedRecipe.nutrition.fiber}</div>
                      <div className="text-sm text-gray-400">Fiber</div>
                    </div>
                  </div>
                </div>
              )}

              {/* Tags */}
              {generatedRecipe.tags && generatedRecipe.tags.length > 0 && (
                <div className="mt-6">
                  <h4 className="text-lg font-bold text-yellow-400 mb-3">Tags</h4>
                  <div className="flex flex-wrap gap-2">
                    {generatedRecipe.tags.map((tag, index) => (
                      <span key={index} className="bg-yellow-400/20 text-yellow-300 px-3 py-1 rounded-full text-sm">
                        #{tag}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Legacy Recipe Grid (for backward compatibility) */}
        {!generatedRecipe && !isGeneratingRecipe && !loading && recipes.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {recipes.map((recipe) => (
            <div key={recipe.id} className="bg-[#202020] rounded-xl p-5 shadow-md">
              <Image
                src={recipe.image}
                alt={recipe.title}
                width={300}
                height={200}
                className="rounded-md w-full h-[200px] object-cover"
              />
              <h3 className="mt-4 text-lg font-bold">{recipe.title}</h3>
              <Link
                href={`/recipe-generation/${recipe.id}`}
                className="text-sm text-yellow-300 hover:underline mt-2 block"
              >
                View Recipe →
              </Link>
            </div>
          ))}
        </div>
        )}

        {/* Empty State */}
        {!generatedRecipe && !isGeneratingRecipe && !loading && recipes.length === 0 && !error && (
          <div className="text-center py-8">
            <p className="text-yellow-300 text-lg">Upload an image or enter ingredients to generate a recipe!</p>
          </div>
        )}
      </section>

      {/* Feature Cards */}
      <section className="bg-[#151515] text-white py-16 px-5 text-center">
        <h2 className="text-3xl font-bold mb-12">Your AI Kitchen Copilot</h2>
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-[#202020] backdrop-blur-md bg-white/5 border border-white/10 rounded-2xl p-6 shadow-lg hover:scale-105 transition duration-300 flex flex-col items-center">
            <Image
              src="/img/recipe.png"
              alt="Feature Icon"
              width={90}
              height={90}
              className="mb-4 d-flex justify-center items-center"
            />
            <h3 className="text-xl font-bold mb-4">AI Recipe Generator</h3>
            <p>Describe your idea or ingredients and let Yummy AI instantly cook up a recipe. No more boring meals.</p>
          </div>
          <div className="bg-[#202020] backdrop-blur-md bg-white/5 border border-white/10 rounded-2xl p-6 shadow-lg hover:scale-105 transition duration-300 flex flex-col items-center">
            <Image
              src="/img/planning.png"
              alt="Feature Icon"
              width={90}
              height={90}
              className="mb-4 d-flex justify-center items-center"
            />
            <h3 className="text-xl font-bold mb-4">Custom Meal Plans</h3>
            <p>Whether you're meal prepping, building muscle, or just wingin' it — we got you.</p>
          </div>
          <div className="bg-[#202020] backdrop-blur-md bg-white/5 border border-white/10 rounded-2xl p-6 shadow-lg hover:scale-105 transition duration-300 flex flex-col items-center">
            <Image
              src="/img/nutrition-plan.png"
              alt="Feature Icon"
              width={90}
              height={90}
              className="mb-4 d-flex justify-center items-center"
            />
            <h3 className="text-xl font-bold mb-4">Reduce Waste, Save Time</h3>
            <p>Use what you’ve got in your fridge already. Cut waste and stress.</p>
          </div>
        </div>
      </section>

      {/* <Footer /> */}
    </div>
  );
};

export default RecipeGenerationPage;
