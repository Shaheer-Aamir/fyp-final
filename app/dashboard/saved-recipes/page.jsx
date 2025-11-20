"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { 
  BookOpen, 
  Clock, 
  Users, 
  Trash2, 
  Eye, 
  Search,
  Filter,
  Grid,
  List,
  Plus
} from "lucide-react";

// Mock data for saved recipes
const mockRecipes = [
  {
    id: 1,
    name: "Mediterranean Quinoa Bowl",
    image: "https://images.unsplash.com/photo-1512058564366-18510be2db19?w=400&h=300&fit=crop",
    cookTime: "25 mins",
    servings: 2,
    difficulty: "Easy",
    cuisine: "Mediterranean",
    isBookmarked: true,
    dateAdded: "2024-01-15"
  },
  {
    id: 2,
    name: "Asian Stir Fry Noodles",
    image: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=400&h=300&fit=crop",
    cookTime: "18 mins",
    servings: 4,
    difficulty: "Medium",
    cuisine: "Asian",
    isBookmarked: true,
    dateAdded: "2024-01-14"
  },
  {
    id: 3,
    name: "Classic Margherita Pizza",
    image: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=400&h=300&fit=crop",
    cookTime: "35 mins",
    servings: 6,
    difficulty: "Medium",
    cuisine: "Italian",
    isBookmarked: true,
    dateAdded: "2024-01-13"
  },
  {
    id: 4,
    name: "Chocolate Chip Cookies",
    image: "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=400&h=300&fit=crop",
    cookTime: "12 mins",
    servings: 24,
    difficulty: "Easy",
    cuisine: "Dessert",
    isBookmarked: true,
    dateAdded: "2024-01-12"
  },
  {
    id: 5,
    name: "Grilled Salmon with Herbs",
    image: "https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=400&h=300&fit=crop",
    cookTime: "22 mins",
    servings: 2,
    difficulty: "Easy",
    cuisine: "Seafood",
    isBookmarked: true,
    dateAdded: "2024-01-11"
  },
  {
    id: 6,
    name: "Tuscan Panzanella Salad",
    image: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=400&h=300&fit=crop",
    cookTime: "20 mins",
    servings: 2,
    difficulty: "Easy",
    cuisine: "Italian",
    isBookmarked: true,
    dateAdded: "2024-01-10"
  }
];

export default function SavedRecipesPage() {
  const [recipes, setRecipes] = useState(mockRecipes);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterCuisine, setFilterCuisine] = useState("All");
  const [viewMode, setViewMode] = useState("grid");
  const [sortBy, setSortBy] = useState("dateAdded");

  // Get unique cuisines for filter
  const cuisines = ["All", ...new Set(recipes.map(recipe => recipe.cuisine))];

  // Filter and sort recipes
  const filteredRecipes = recipes
    .filter(recipe => 
      recipe.name.toLowerCase().includes(searchTerm.toLowerCase()) &&
      (filterCuisine === "All" || recipe.cuisine === filterCuisine)
    )
    .sort((a, b) => {
      switch (sortBy) {
        case "name":
          return a.name.localeCompare(b.name);
        case "cookTime":
          return parseInt(a.cookTime) - parseInt(b.cookTime);
        case "dateAdded":
          return new Date(b.dateAdded) - new Date(a.dateAdded);
        default:
          return 0;
      }
    });

  const removeRecipe = (recipeId) => {
    setRecipes(recipes.filter(recipe => recipe.id !== recipeId));
  };

  const RecipeCard = ({ recipe }) => (
    <div className="bg-white dark:bg-theme-secondary rounded-xl shadow-md hover:shadow-lg transition-shadow duration-300 overflow-hidden">
      <div className="relative">
        <Image
          src={recipe.image}
          alt={recipe.name}
          width={400}
          height={250}
          className="w-full h-48 object-cover"
        />
        <div className="absolute top-3 right-3">
          <span className="bg-theme-accent text-white px-2 py-1 rounded-full text-xs font-medium">
            {recipe.cuisine}
          </span>
        </div>
      </div>
      
      <div className="p-4">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2 line-clamp-2">
          {recipe.name}
        </h3>
        
        <div className="flex items-center space-x-4 text-sm text-gray-600 dark:text-gray-400 mb-3">
          <div className="flex items-center">
            <Clock className="w-4 h-4 mr-1" />
            {recipe.cookTime}
          </div>
          <div className="flex items-center">
            <Users className="w-4 h-4 mr-1" />
            {recipe.servings}
          </div>
          <span className="px-2 py-1 bg-gray-100 dark:bg-gray-700 rounded text-xs">
            {recipe.difficulty}
          </span>
        </div>
        
        <div className="flex space-x-2">
          <Link
            href={`/recipe-generation/${recipe.id}`}
            className="flex-1 bg-theme-accent hover:bg-yellow-600 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors duration-200 flex items-center justify-center"
          >
            <Eye className="w-4 h-4 mr-2" />
            View Recipe
          </Link>
          <button
            onClick={() => removeRecipe(recipe.id)}
            className="bg-red-100 hover:bg-red-200 dark:bg-red-900/20 dark:hover:bg-red-900/40 text-red-600 dark:text-red-400 p-2 rounded-lg transition-colors duration-200"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );

  const RecipeListItem = ({ recipe }) => (
    <div className="bg-white dark:bg-theme-secondary rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300 p-4 flex items-center space-x-4">
      <Image
        src={recipe.image}
        alt={recipe.name}
        width={80}
        height={80}
        className="w-20 h-20 object-cover rounded-lg"
      />
      
      <div className="flex-1 min-w-0">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-1">
          {recipe.name}
        </h3>
        <div className="flex items-center space-x-4 text-sm text-gray-600 dark:text-gray-400">
          <div className="flex items-center">
            <Clock className="w-4 h-4 mr-1" />
            {recipe.cookTime}
          </div>
          <div className="flex items-center">
            <Users className="w-4 h-4 mr-1" />
            {recipe.servings}
          </div>
          <span className="px-2 py-1 bg-gray-100 dark:bg-gray-700 rounded text-xs">
            {recipe.cuisine}
          </span>
          <span className="px-2 py-1 bg-blue-100 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 rounded text-xs">
            {recipe.difficulty}
          </span>
        </div>
      </div>
      
      <div className="flex space-x-2">
        <Link
          href={`/recipe-generation/${recipe.id}`}
          className="bg-theme-accent hover:bg-yellow-600 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors duration-200 flex items-center"
        >
          <Eye className="w-4 h-4 mr-2" />
          View
        </Link>
        <button
          onClick={() => removeRecipe(recipe.id)}
          className="bg-red-100 hover:bg-red-200 dark:bg-red-900/20 dark:hover:bg-red-900/40 text-red-600 dark:text-red-400 p-2 rounded-lg transition-colors duration-200"
        >
          <Trash2 className="w-4 h-4" />
        </button>
      </div>
    </div>
  );

  return (
    <div className="p-6">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white flex items-center">
              <BookOpen className="w-8 h-8 mr-3 text-theme-accent" />
              Saved Recipes
            </h1>
            <p className="text-gray-600 dark:text-gray-400 mt-2">
              {recipes.length} recipes saved
            </p>
          </div>
          <button className="bg-theme-accent hover:bg-yellow-600 text-white px-6 py-3 rounded-lg font-medium transition-colors duration-200 flex items-center">
            <Plus className="w-5 h-5 mr-2" />
            Add Recipe
          </button>
        </div>

        {/* Search and Filters */}
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0 lg:space-x-4">
          <div className="flex-1 max-w-md">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Search recipes..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-theme-secondary text-gray-900 dark:text-white focus:ring-2 focus:ring-theme-accent focus:border-transparent"
              />
            </div>
          </div>

          <div className="flex flex-wrap items-center space-x-4">
            <select
              value={filterCuisine}
              onChange={(e) => setFilterCuisine(e.target.value)}
              className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-theme-secondary text-gray-900 dark:text-white focus:ring-2 focus:ring-theme-accent"
            >
              {cuisines.map(cuisine => (
                <option key={cuisine} value={cuisine}>{cuisine}</option>
              ))}
            </select>

            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-theme-secondary text-gray-900 dark:text-white focus:ring-2 focus:ring-theme-accent"
            >
              <option value="dateAdded">Date Added</option>
              <option value="name">Name</option>
              <option value="cookTime">Cook Time</option>
            </select>

            <div className="flex border border-gray-300 dark:border-gray-600 rounded-lg overflow-hidden">
              <button
                onClick={() => setViewMode("grid")}
                className={`p-2 ${viewMode === "grid" ? "bg-theme-accent text-white" : "bg-white dark:bg-theme-secondary text-gray-600 dark:text-gray-400"}`}
              >
                <Grid className="w-5 h-5" />
              </button>
              <button
                onClick={() => setViewMode("list")}
                className={`p-2 ${viewMode === "list" ? "bg-theme-accent text-white" : "bg-white dark:bg-theme-secondary text-gray-600 dark:text-gray-400"}`}
              >
                <List className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Recipes Grid/List */}
      {filteredRecipes.length === 0 ? (
        <div className="text-center py-12">
          <BookOpen className="w-16 h-16 text-gray-400 mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
            No recipes found
          </h3>
          <p className="text-gray-600 dark:text-gray-400 mb-6">
            {searchTerm || filterCuisine !== "All" 
              ? "Try adjusting your search or filter criteria"
              : "Start by adding some recipes to your collection"
            }
          </p>
          <button className="bg-theme-accent hover:bg-yellow-600 text-white px-6 py-3 rounded-lg font-medium transition-colors duration-200">
            Browse Recipes
          </button>
        </div>
      ) : (
        <div className={
          viewMode === "grid" 
            ? "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            : "space-y-4"
        }>
          {filteredRecipes.map(recipe => (
            viewMode === "grid" ? (
              <RecipeCard key={recipe.id} recipe={recipe} />
            ) : (
              <RecipeListItem key={recipe.id} recipe={recipe} />
            )
          ))}
        </div>
      )}
    </div>
  );
}