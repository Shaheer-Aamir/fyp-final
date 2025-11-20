const apiKey = process.env.NEXT_PUBLIC_SPOONACULAR_API_KEY;

const getRecipes = async (query) => {
  const response = await fetch(
    `https://api.spoonacular.com/recipes/complexSearch?query=${encodeURIComponent(query)}&number=6&addRecipeInformation=true&apiKey=${apiKey}`
  );

  if (!response.ok) {
    throw new Error("Failed to fetch recipes");
  }

  const data = await response.json();
  return data.results;
};

// 🔥 This is what was missing!
export default getRecipes;
