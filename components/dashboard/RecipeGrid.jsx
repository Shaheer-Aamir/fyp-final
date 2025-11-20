"use client";

import { useState } from "react";
import RecipeCard from "./RecipeCard";
import { Filter, SortAsc, MoreHorizontal, Share2 } from "lucide-react";

const recipeCategories = [
  { name: "All Recipes", icon: "📚", count: 8 },
  { name: "Breakfast", icon: "☕", count: 2 },
  { name: "Lunch", icon: "🥪", count: 3 },
  { name: "Dinner", icon: "🍽️", count: 2 },
  { name: "Desserts", icon: "🍰", count: 1 },
  { name: "Sides", icon: "🥗", count: 0 },
  { name: "Snacks", icon: "🍿", count: 0 },
  { name: "Soups", icon: "🍲", count: 0 },
  { name: "Vegan", icon: "🌱", count: 0 },
];

export default function RecipeGrid({ recipes, title = "Saved Recipes" }) {
  const [selectedCategory, setSelectedCategory] = useState("All Recipes");

  return (
    <div className="p-6">
      {/* Header */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white">{title}</h1>
            <p className="text-gray-500 dark:text-gray-400">{recipes.length} recipes</p>
          </div>
          
          {/* Action buttons */}
          <div className="flex items-center space-x-2">
            <button className="flex items-center space-x-2 px-3 py-2 text-sm font-medium text-gray-700 dark:text-gray-300 bg-white dark:bg-theme-secondary border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors duration-200">
              <Filter className="w-4 h-4" />
              <span>Filters</span>
            </button>
            <button className="flex items-center space-x-2 px-3 py-2 text-sm font-medium text-gray-700 dark:text-gray-300 bg-white dark:bg-theme-secondary border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors duration-200">
              <SortAsc className="w-4 h-4" />
              <span>Sort</span>
            </button>
            <button className="p-2 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors duration-200">
              <MoreHorizontal className="w-4 h-4" />
            </button>
            <button className="flex items-center space-x-2 px-3 py-2 text-sm font-medium text-gray-700 dark:text-gray-300 bg-white dark:bg-theme-secondary border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors duration-200">
              <Share2 className="w-4 h-4" />
              <span>Share</span>
            </button>
          </div>
        </div>

        {/* Category filters */}
        <div className="flex space-x-2 overflow-x-auto pb-2">
          {recipeCategories.map((category) => (
            <button
              key={category.name}
              onClick={() => setSelectedCategory(category.name)}
              className={`
                flex items-center space-x-2 px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors duration-200
                ${selectedCategory === category.name
                  ? 'bg-yellow-100 dark:bg-yellow-900/20 text-theme-accent dark:text-yellow-400 border border-theme-accent dark:border-yellow-800'
                  : 'bg-white dark:bg-theme-secondary text-gray-700 dark:text-gray-300 border border-gray-200 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700'
                }
              `}
            >
              <span className="text-base">{category.icon}</span>
              <span>{category.name}</span>
              {category.count > 0 && (
                <span className="bg-gray-200 dark:bg-gray-600 text-gray-600 dark:text-gray-300 px-2 py-0.5 rounded-full text-xs">
                  {category.count}
                </span>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Recipe Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {recipes.map((recipe, index) => (
          <RecipeCard key={index} recipe={recipe} />
        ))}
      </div>

      {/* Empty state */}
      {recipes.length === 0 && (
        <div className="text-center py-12">
          <div className="w-16 h-16 bg-gray-100 dark:bg-gray-700 rounded-full flex items-center justify-center mx-auto mb-4">
            <span className="text-2xl">🍽️</span>
          </div>
          <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">No recipes found</h3>
          <p className="text-gray-500 dark:text-gray-400 mb-4">
            {selectedCategory === "All Recipes" 
              ? "Start by adding your first recipe!" 
              : `No ${selectedCategory.toLowerCase()} recipes yet.`
            }
          </p>
          <button className="bg-theme-accent hover:bg-yellow-600 text-white font-medium py-2 px-4 rounded-lg transition-colors duration-200">
            Add Recipe
          </button>
        </div>
      )}
    </div>
  );
}
