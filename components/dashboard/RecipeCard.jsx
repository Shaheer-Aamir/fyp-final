"use client";

import { useState } from "react";
import { Clock, Bookmark, BookmarkCheck } from "lucide-react";

export default function RecipeCard({ recipe }) {
  const [isBookmarked, setIsBookmarked] = useState(recipe.isBookmarked || false);

  const handleBookmark = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsBookmarked(!isBookmarked);
    // TODO: Implement actual bookmark functionality
  };

  return (
    <div className="bg-white dark:bg-theme-secondary rounded-xl shadow-sm hover:shadow-md transition-shadow duration-200 overflow-hidden group cursor-pointer">
      {/* Recipe Image */}
      <div className="relative aspect-[4/3] overflow-hidden">
        <img
          src={recipe.image}
          alt={recipe.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
        
        {/* Bookmark button */}
        <button
          onClick={handleBookmark}
          className="absolute top-3 right-3 p-2 bg-white/90 dark:bg-theme-secondary/90 backdrop-blur-sm rounded-full hover:bg-white dark:hover:bg-theme-secondary transition-colors duration-200"
        >
          {isBookmarked ? (
            <BookmarkCheck className="w-4 h-4 text-red-500" />
          ) : (
            <Bookmark className="w-4 h-4 text-gray-600 dark:text-gray-400" />
          )}
        </button>

        {/* Cook time badge */}
        <div className="absolute bottom-3 left-3 bg-black/70 backdrop-blur-sm text-white px-2 py-1 rounded-md text-xs font-medium flex items-center space-x-1">
          <Clock className="w-3 h-3" />
          <span>{recipe.cookTime}</span>
        </div>
      </div>

      {/* Recipe Info */}
      <div className="p-4">
        <h3 className="font-semibold text-gray-900 dark:text-white text-sm mb-1 line-clamp-2">
          {recipe.name}
        </h3>
        <p className="text-xs text-gray-500 dark:text-gray-400 mb-2">
          {recipe.type}
        </p>
        
        {/* Additional info */}
        <div className="flex items-center justify-between text-xs text-gray-400 dark:text-gray-500">
          <span>{recipe.servings} servings</span>
          <span className="flex items-center space-x-1">
            <div className="w-2 h-2 bg-green-500 rounded-full"></div>
            <span>Easy</span>
          </span>
        </div>
      </div>
    </div>
  );
}
