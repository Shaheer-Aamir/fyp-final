"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { 
  History, 
  Clock, 
  Eye, 
  Trash2, 
  Search,
  Filter,
  Calendar,
  TrendingUp
} from "lucide-react";

// Mock data for recently viewed recipes
const mockRecentRecipes = [
  {
    id: 1,
    name: "Mediterranean Quinoa Bowl",
    image: "https://images.unsplash.com/photo-1512058564366-18510be2db19?w=400&h=300&fit=crop",
    cookTime: "25 mins",
    servings: 2,
    difficulty: "Easy",
    cuisine: "Mediterranean",
    viewedAt: "2024-01-15T10:30:00Z",
    viewCount: 3
  },
  {
    id: 2,
    name: "Asian Stir Fry Noodles",
    image: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=400&h=300&fit=crop",
    cookTime: "18 mins",
    servings: 4,
    difficulty: "Medium",
    cuisine: "Asian",
    viewedAt: "2024-01-15T09:15:00Z",
    viewCount: 1
  },
  {
    id: 3,
    name: "Classic Margherita Pizza",
    image: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=400&h=300&fit=crop",
    cookTime: "35 mins",
    servings: 6,
    difficulty: "Medium",
    cuisine: "Italian",
    viewedAt: "2024-01-14T16:45:00Z",
    viewCount: 2
  },
  {
    id: 4,
    name: "Chocolate Chip Cookies",
    image: "https://images.unsplash.com/photo-1499636136210-6f4ee915583e?w=400&h=300&fit=crop",
    cookTime: "12 mins",
    servings: 24,
    difficulty: "Easy",
    cuisine: "Dessert",
    viewedAt: "2024-01-14T14:20:00Z",
    viewCount: 1
  },
  {
    id: 5,
    name: "Grilled Salmon with Herbs",
    image: "https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=400&h=300&fit=crop",
    cookTime: "22 mins",
    servings: 2,
    difficulty: "Easy",
    cuisine: "Seafood",
    viewedAt: "2024-01-13T19:30:00Z",
    viewCount: 4
  },
  {
    id: 6,
    name: "Tuscan Panzanella Salad",
    image: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=400&h=300&fit=crop",
    cookTime: "20 mins",
    servings: 2,
    difficulty: "Easy",
    cuisine: "Italian",
    viewedAt: "2024-01-13T12:10:00Z",
    viewCount: 1
  }
];

export default function RecentPage() {
  const [recipes, setRecipes] = useState(mockRecentRecipes);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterCuisine, setFilterCuisine] = useState("All");
  const [sortBy, setSortBy] = useState("recent"); // recent, popular, name
  const [timeFilter, setTimeFilter] = useState("all"); // all, today, week, month

  // Get unique cuisines for filter
  const cuisines = ["All", ...new Set(recipes.map(recipe => recipe.cuisine))];

  // Filter recipes by time
  const filterByTime = (recipe) => {
    const now = new Date();
    const viewedAt = new Date(recipe.viewedAt);
    const diffTime = now - viewedAt;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    switch (timeFilter) {
      case "today":
        return diffDays <= 1;
      case "week":
        return diffDays <= 7;
      case "month":
        return diffDays <= 30;
      default:
        return true;
    }
  };

  // Filter and sort recipes
  const filteredRecipes = recipes
    .filter(recipe => 
      recipe.name.toLowerCase().includes(searchTerm.toLowerCase()) &&
      (filterCuisine === "All" || recipe.cuisine === filterCuisine) &&
      filterByTime(recipe)
    )
    .sort((a, b) => {
      switch (sortBy) {
        case "recent":
          return new Date(b.viewedAt) - new Date(a.viewedAt);
        case "popular":
          return b.viewCount - a.viewCount;
        case "name":
          return a.name.localeCompare(b.name);
        default:
          return 0;
      }
    });

  const removeFromHistory = (recipeId) => {
    setRecipes(recipes.filter(recipe => recipe.id !== recipeId));
  };

  const clearAllHistory = () => {
    setRecipes([]);
  };

  const formatTimeAgo = (dateString) => {
    const now = new Date();
    const viewedAt = new Date(dateString);
    const diffTime = now - viewedAt;
    const diffMinutes = Math.floor(diffTime / (1000 * 60));
    const diffHours = Math.floor(diffTime / (1000 * 60 * 60));
    const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));

    if (diffMinutes < 60) {
      return `${diffMinutes} minutes ago`;
    } else if (diffHours < 24) {
      return `${diffHours} hours ago`;
    } else if (diffDays < 7) {
      return `${diffDays} days ago`;
    } else {
      return viewedAt.toLocaleDateString();
    }
  };

  const RecipeCard = ({ recipe }) => (
    <div className="bg-white dark:bg-theme-secondary rounded-xl shadow-md hover:shadow-lg transition-all duration-300 overflow-hidden">
      <div className="relative">
        <Image
          src={recipe.image}
          alt={recipe.name}
          width={400}
          height={250}
          className="w-full h-48 object-cover"
        />
        <div className="absolute top-3 left-3">
          <span className="bg-theme-accent text-white px-2 py-1 rounded-full text-xs font-medium">
            {recipe.cuisine}
          </span>
        </div>
        <div className="absolute top-3 right-3">
          <span className="bg-black/50 text-white px-2 py-1 rounded-full text-xs font-medium">
            {recipe.difficulty}
          </span>
        </div>
        <div className="absolute bottom-3 left-3 right-3">
          <div className="bg-black/50 text-white px-2 py-1 rounded-full text-xs">
            Viewed {recipe.viewCount} time{recipe.viewCount > 1 ? 's' : ''}
          </div>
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
            <TrendingUp className="w-4 h-4 mr-1" />
            {recipe.servings} servings
          </div>
        </div>
        
        <div className="flex items-center justify-between text-sm text-gray-500 dark:text-gray-400 mb-4">
          <div className="flex items-center">
            <Calendar className="w-4 h-4 mr-1" />
            {formatTimeAgo(recipe.viewedAt)}
          </div>
        </div>
        
        <div className="flex space-x-2">
          <Link
            href={`/recipe-generation/${recipe.id}`}
            className="flex-1 bg-theme-accent hover:bg-yellow-600 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors duration-200 flex items-center justify-center"
          >
            <Eye className="w-4 h-4 mr-2" />
            View Again
          </Link>
          <button
            onClick={() => removeFromHistory(recipe.id)}
            className="bg-red-100 hover:bg-red-200 dark:bg-red-900/20 dark:hover:bg-red-900/40 text-red-600 dark:text-red-400 p-2 rounded-lg transition-colors duration-200"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );

  const getTimeFilterCount = (filter) => {
    const now = new Date();
    return recipes.filter(recipe => {
      const viewedAt = new Date(recipe.viewedAt);
      const diffTime = now - viewedAt;
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

      switch (filter) {
        case "today":
          return diffDays <= 1;
        case "week":
          return diffDays <= 7;
        case "month":
          return diffDays <= 30;
        default:
          return true;
      }
    }).length;
  };

  return (
    <div className="p-6">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white flex items-center">
              <History className="w-8 h-8 mr-3 text-theme-accent" />
              Recently Viewed
            </h1>
            <p className="text-gray-600 dark:text-gray-400 mt-2">
              {recipes.length} recipes viewed recently
            </p>
          </div>
          {recipes.length > 0 && (
            <button
              onClick={clearAllHistory}
              className="bg-red-100 hover:bg-red-200 dark:bg-red-900/20 dark:hover:bg-red-900/40 text-red-600 dark:text-red-400 px-4 py-2 rounded-lg font-medium transition-colors duration-200 flex items-center"
            >
              <Trash2 className="w-4 h-4 mr-2" />
              Clear All
            </button>
          )}
        </div>

        {/* Time Filter Tabs */}
        <div className="flex space-x-1 mb-6 bg-gray-100 dark:bg-gray-800 rounded-lg p-1">
          {[
            { key: "all", label: "All Time", count: getTimeFilterCount("all") },
            { key: "today", label: "Today", count: getTimeFilterCount("today") },
            { key: "week", label: "This Week", count: getTimeFilterCount("week") },
            { key: "month", label: "This Month", count: getTimeFilterCount("month") }
          ].map(tab => (
            <button
              key={tab.key}
              onClick={() => setTimeFilter(tab.key)}
              className={`flex-1 px-4 py-2 rounded-md text-sm font-medium transition-colors duration-200 ${
                timeFilter === tab.key
                  ? "bg-white dark:bg-theme-secondary text-theme-accent shadow-sm"
                  : "text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white"
              }`}
            >
              {tab.label} ({tab.count})
            </button>
          ))}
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
              <option value="recent">Most Recent</option>
              <option value="popular">Most Viewed</option>
              <option value="name">Name A-Z</option>
            </select>
          </div>
        </div>
      </div>

      {/* Recipes Grid */}
      {filteredRecipes.length === 0 ? (
        <div className="text-center py-12">
          <History className="w-16 h-16 text-gray-400 mx-auto mb-4" />
          <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
            {searchTerm || filterCuisine !== "All" || timeFilter !== "all"
              ? "No recipes found"
              : "No recent activity"
            }
          </h3>
          <p className="text-gray-600 dark:text-gray-400 mb-6">
            {searchTerm || filterCuisine !== "All" || timeFilter !== "all"
              ? "Try adjusting your search or filter criteria"
              : "Start browsing recipes to see them appear here"
            }
          </p>
          <Link
            href="/recipe-generation"
            className="bg-theme-accent hover:bg-yellow-600 text-white px-6 py-3 rounded-lg font-medium transition-colors duration-200"
          >
            Browse Recipes
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredRecipes.map(recipe => (
            <RecipeCard key={recipe.id} recipe={recipe} />
          ))}
        </div>
      )}
    </div>
  );
}