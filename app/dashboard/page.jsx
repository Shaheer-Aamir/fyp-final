import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/auth";
import RecipeGrid from "@/components/dashboard/RecipeGrid";

// Dummy recipe data
const dummyRecipes = [
  {
    id: 1,
    name: "Salad Caprese Pasta Spaghetti",
    type: "Fresh Salad",
    cookTime: "30 mins",
    servings: 4,
    image: "https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=400&h=300&fit=crop",
    isBookmarked: true
  },
  {
    id: 2,
    name: "Tuscan Panzanella Cherry",
    type: "Sashimi Special",
    cookTime: "20 mins",
    servings: 2,
    image: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=400&h=300&fit=crop",
    isBookmarked: false
  },
  {
    id: 3,
    name: "Ketogenic Diet Dinner with Eggs",
    type: "Traditional Homemade",
    cookTime: "15 mins",
    servings: 3,
    image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=400&h=300&fit=crop",
    isBookmarked: true
  },
  {
    id: 4,
    name: "Mediterranean Quinoa Bowl",
    type: "Healthy Bowl",
    cookTime: "25 mins",
    servings: 2,
    image: "https://images.unsplash.com/photo-1512058564366-18510be2db19?w=400&h=300&fit=crop",
    isBookmarked: false
  },
  {
    id: 5,
    name: "Asian Stir Fry Noodles",
    type: "Asian Cuisine",
    cookTime: "18 mins",
    servings: 4,
    image: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=400&h=300&fit=crop",
    isBookmarked: true
  },
  {
    id: 6,
    name: "Classic Margherita Pizza",
    type: "Italian Classic",
    cookTime: "35 mins",
    servings: 6,
    image: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=400&h=300&fit=crop",
    isBookmarked: false
  },
  {
    id: 7,
    name: "Chocolate Chip Cookies",
    type: "Sweet Treat",
    cookTime: "12 mins",
    servings: 24,
    image: "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=400&h=300&fit=crop",
    isBookmarked: true
  },
  {
    id: 8,
    name: "Grilled Salmon with Herbs",
    type: "Seafood Delight",
    cookTime: "22 mins",
    servings: 2,
    image: "https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=400&h=300&fit=crop",
    isBookmarked: false
  }
];

export default async function DashboardPage() {
  const user = await getCurrentUser();
  
  if (!user) {
    redirect("/auth");
  }

  return <RecipeGrid recipes={dummyRecipes} title="Saved Recipes" />;
}







