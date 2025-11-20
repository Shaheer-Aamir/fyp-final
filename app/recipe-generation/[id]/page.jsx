import Image from "next/image";

// Function to fetch recipe details
export async function getRecipeById(id) {
  const apiKey = process.env.NEXT_PUBLIC_SPOONACULAR_API_KEY;
  const response = await fetch(
    `https://api.spoonacular.com/recipes/${id}/information?includeNutrition=true&apiKey=${apiKey}`
  );

  if (!response.ok) {
    throw new Error("Failed to fetch recipe details");
  }

  return response.json();
}

// Function to fetch the most viewed YouTube video related to the recipe title
// Function to fetch the most relevant YouTube video for a recipe title
export async function getYouTubeVideo(recipeTitle) {
  const apiKey = process.env.NEXT_PUBLIC_YOUTUBE_API_KEY;
  const query = `"${recipeTitle} recipe"`; // makes the search more strict

  const response = await fetch(
    `https://www.googleapis.com/youtube/v3/search?part=snippet&maxResults=1&q=${encodeURIComponent(
      query
    )}&type=video&key=${apiKey}`
  );

  if (!response.ok) {
    throw new Error("Failed to fetch YouTube video");
  }

  const data = await response.json();
  return data.items[0];
}


const RecipeDetailPage = async ({ params }) => {
  const { id } = params;
  let recipe;
  let video;

  try {
    recipe = await getRecipeById(id);
    video = await getYouTubeVideo(recipe.title);
  } catch (err) {
    return (
      <div className="text-red-500 text-center mt-10">
        Error fetching recipe details or YouTube video. Please try again later.
      </div>
    );
  }

  return (
    <div className="pt-[140px] px-5 pb-20 text-white bg-[#151515] min-h-screen">
      <div className="max-w-4xl mx-auto">
        {/* Title + Image */}
        <h1 className="text-4xl font-bold mb-6 text-center">{recipe.title}</h1>
        <Image
          src={recipe.image}
          alt={recipe.title}
          width={800}
          height={500}
          className="rounded-xl mx-auto mb-8 object-cover"
        />

        {/* YouTube Video */}
        {video && (
          <div className="mb-8">
            <h2 className="text-2xl font-semibold mb-4">🎥 Video Tutorial</h2>
            <div className="aspect-w-16 aspect-h-9">
              <iframe
                width="100%"
                height="500"
                src={`https://www.youtube.com/embed/${video.id.videoId}`}
                title={video.snippet.title}
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="w-full h-[500px] rounded-xl"
              ></iframe>
            </div>
          </div>
        )}

        {/* Ingredients */}
        <h2 className="text-2xl font-semibold mb-4">🛒 Ingredients</h2>
        <ul className="list-disc list-inside space-y-2 mb-8">
          {recipe.extendedIngredients.map((ingredient) => (
            <li key={ingredient.id}>{ingredient.original}</li>
          ))}
        </ul>

        {/* Instructions */}
        <h2 className="text-2xl font-semibold mb-4">🍳 Instructions</h2>
        {recipe.analyzedInstructions.length > 0 ? (
          <ol className="list-decimal list-inside space-y-4 mb-8">
            {recipe.analyzedInstructions[0].steps.map((step) => (
              <li key={step.number} className="bg-[#202020] p-4 rounded-lg">
                {step.step}
              </li>
            ))}
          </ol>
        ) : (
          <p className="text-yellow-300 mb-8">
            No instructions found for this recipe.
          </p>
        )}

        {/* Nutrition Facts */}
        <h2 className="text-2xl font-semibold mb-4">📊 Nutrition Facts</h2>
        <div className="grid grid-cols-2 gap-4">
          {recipe.nutrition?.nutrients?.slice(0, 6).map((nutrient) => (
            <div
              key={nutrient.name}
              className="bg-[#202020] p-4 rounded-lg text-center"
            >
              <p className="font-bold">{nutrient.name}</p>
              <p>
                {nutrient.amount} {nutrient.unit}
              </p>
            </div>
          ))}
        </div>
      </div>


      
    </div>


    
  );
};

export default RecipeDetailPage;
