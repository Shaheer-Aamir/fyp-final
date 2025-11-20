"use client";

import { useState } from "react";
import { Search, Bell, Settings, User, Share2, Menu, Filter, SortAsc } from "lucide-react";
import DarkModeToggle from "./DarkModeToggle";

export default function Topbar({ onMenuClick }) {
  const [searchQuery, setSearchQuery] = useState("");

  return (
    <header className="bg-white dark:bg-theme-secondary border-b border-gray-200 dark:border-gray-700 px-4 py-4">
      <div className="flex items-center justify-between">
        {/* Left side - Mobile menu button and search */}
        <div className="flex items-center space-x-4 flex-1">
          {/* Mobile menu button */}
          <button
            onClick={onMenuClick}
            className="lg:hidden p-2 rounded-md hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors duration-200"
          >
            <Menu className="w-5 h-5 text-gray-600 dark:text-gray-400" />
          </button>

          {/* Search bar */}
          <div className="flex-1 max-w-md">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400 dark:text-gray-500" />
              <input
                type="text"
                placeholder="What would you like to cook?"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 rounded-lg focus:ring-2 focus:ring-theme-accent focus:border-theme-accent transition-colors duration-200"
              />
            </div>
          </div>
        </div>

        {/* Right side - Navigation tabs and user actions */}
        <div className="flex items-center space-x-4">
          {/* Navigation tabs */}
          <div className="hidden md:flex items-center space-x-1 bg-gray-100 dark:bg-gray-700 rounded-lg p-1">
            <button className="px-3 py-1 text-sm font-medium text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white hover:bg-white dark:hover:bg-gray-600 rounded-md transition-colors duration-200">
              Grocery List
            </button>
            <button className="px-3 py-1 text-sm font-medium text-theme-accent dark:text-yellow-400 bg-white dark:bg-gray-600 rounded-md shadow-sm">
              Recipe Box
            </button>
          </div>

          {/* Action buttons */}
          <div className="flex items-center space-x-2">
            <DarkModeToggle />
            <button className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors duration-200">
              <Bell className="w-5 h-5 text-gray-600 dark:text-gray-400" />
            </button>
            <button className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors duration-200">
              <Settings className="w-5 h-5 text-gray-600 dark:text-gray-400" />
            </button>
            <button className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors duration-200">
              <Share2 className="w-5 h-5 text-gray-600 dark:text-gray-400" />
            </button>
            
            {/* User avatar */}
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-theme-accent rounded-full flex items-center justify-center">
                <User className="w-4 h-4 text-white" />
              </div>
              <div className="hidden sm:block">
                <div className="w-2 h-2 bg-gray-400 rounded-full"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
