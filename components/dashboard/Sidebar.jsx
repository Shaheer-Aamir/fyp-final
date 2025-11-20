"use client";

import { useState, Suspense } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  Home,
  BookOpen,
  Calendar,
  ShoppingCart,
  Clock,
  GraduationCap,
  History,
  Heart,
  FileText,
  HelpCircle,
  LogOut,
  X,
  ChefHat
} from "lucide-react";

const menuItems = [
  { name: "Dashboard", href: "/dashboard", icon: Home },
  { name: "Saved Recipes", href: "/dashboard/saved-recipes", icon: BookOpen },
  { name: "Meal Planner", href: "/meal-planner", icon: Calendar },
  { name: "Grocery List", href: "/dashboard/grocery-list", icon: ShoppingCart },
  { name: "Weekly Prep", href: "/dashboard/weekly-prep", icon: Clock },
  { name: "Cooking Courses", href: "/dashboard/courses", icon: GraduationCap },
  { name: "Recently Viewed", href: "/dashboard/recent", icon: History },
];

const settingsItems = [
  { name: "My Favorites", href: "/dashboard/favorites", icon: Heart },
  { name: "Personal Recipes", href: "/dashboard/personal", icon: FileText },
  { name: "Help & FAQ", href: "/dashboard/help", icon: HelpCircle },
];

function SidebarContent({ isOpen, onClose }) {
  const pathname = usePathname();
  const router = useRouter();

  const handleLogout = async () => {
    try {
      await fetch("/api/auth/logout", { method: "POST" });
      router.replace("/auth");
    } catch (error) {
      console.error("Logout error:", error);
    }
  };

  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <div className={`
        fixed inset-y-0 left-0 z-50 w-64 bg-white dark:bg-theme-secondary shadow-lg transform transition-transform duration-300 ease-in-out
        lg:translate-x-0 lg:static lg:inset-0
        ${isOpen ? 'translate-x-0' : '-translate-x-full'}
      `}>
        <div className="flex flex-col h-full">
          {/* Header */}
          <div className="flex items-center justify-between px-6 py-4 border-b border-gray-200 dark:border-gray-700">
            <div className="flex items-center justify-center">
              <img
                src="/img/yummyAI-navLogo-bgRemoved.png"
                alt="Yummy AI Logo"
                className="h-10 w-auto object-contain"
              />
            </div>
            <button
              onClick={onClose}
              className="lg:hidden p-1 rounded-md hover:bg-gray-100 dark:hover:bg-gray-700"
            >
              <X className="w-5 h-5 text-gray-600 dark:text-gray-400" />
            </button>
          </div>

          {/* Add Recipe Button */}
          <div className="p-6">
            <button
              onClick={() => router.push("/recipe-generation")}
              className="w-full bg-theme-accent hover:bg-yellow-600 text-white font-medium py-3 px-4 rounded-lg transition-colors duration-200 flex items-center justify-center space-x-2"
            >
              <span className="text-lg">+</span>
              <span>Generate Recipe</span>
            </button>
          </div>

          {/* Menu Section */}
          <div className="flex-1 px-6">
            <div className="mb-6">
              <h3 className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-3">
                Menu
              </h3>
              <nav className="space-y-1">
                {menuItems.map((item) => {
                  const Icon = item.icon;
                  const isActive = pathname === item.href;

                  return (
                    <Link
                      key={item.name}
                      href={item.href}
                      className={`
                        flex items-center space-x-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors duration-200
                        ${isActive
                          ? 'bg-yellow-50 dark:bg-yellow-900/20 text-theme-accent dark:text-yellow-400 border-r-2 border-theme-accent'
                          : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 hover:text-gray-900 dark:hover:text-white'
                        }
                      `}
                    >
                      <Icon className="w-5 h-5" />
                      <span>{item.name}</span>
                    </Link>
                  );
                })}
              </nav>
            </div>

            {/* Settings Section */}
            <div>
              <h3 className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-3">
                Settings
              </h3>
              <nav className="space-y-1">
                {settingsItems.map((item) => {
                  const Icon = item.icon;
                  const isActive = pathname === item.href;

                  return (
                    <Link
                      key={item.name}
                      href={item.href}
                      className={`
                        flex items-center space-x-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors duration-200
                        ${isActive
                          ? 'bg-yellow-50 dark:bg-yellow-900/20 text-theme-accent dark:text-yellow-400 border-r-2 border-theme-accent'
                          : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 hover:text-gray-900 dark:hover:text-white'
                        }
                      `}
                    >
                      <Icon className="w-5 h-5" />
                      <span>{item.name}</span>
                    </Link>
                  );
                })}

                {/* Logout Button */}
                <button
                  onClick={handleLogout}
                  className="flex items-center space-x-3 px-3 py-2 rounded-lg text-sm font-medium text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 hover:text-gray-900 dark:hover:text-white transition-colors duration-200 w-full text-left"
                >
                  <LogOut className="w-5 h-5" />
                  <span>Logout</span>
                </button>
              </nav>
            </div>
          </div>

          {/* Bottom Illustration */}
          <div className="p-6">
            <div className="bg-gradient-to-br from-orange-50 to-yellow-50 dark:from-orange-900/20 dark:to-yellow-900/20 rounded-lg p-4 text-center">
              <div className="w-16 h-16 mx-auto mb-3 bg-orange-100 dark:bg-orange-900/30 rounded-full flex items-center justify-center">
                <ChefHat className="w-8 h-8 text-orange-500" />
              </div>
              <p className="text-sm text-gray-600 dark:text-gray-300 font-medium">
                Ready to cook something amazing?
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default function Sidebar({ isOpen, onClose }) {
  return (
    <Suspense fallback={
      <div className="fixed inset-y-0 left-0 z-50 w-64 bg-white dark:bg-theme-secondary shadow-lg">
        <div className="flex flex-col h-full">
          <div className="flex items-center justify-center px-6 py-4 border-b border-gray-200 dark:border-gray-700">
            <div className="animate-pulse">
              <div className="h-10 w-32 bg-gray-300 dark:bg-gray-600 rounded"></div>
            </div>
          </div>
          <div className="flex-1 p-6">
            <div className="animate-pulse space-y-4">
              <div className="h-12 bg-gray-300 dark:bg-gray-600 rounded"></div>
              <div className="space-y-2">
                {[...Array(7)].map((_, i) => (
                  <div key={i} className="h-8 bg-gray-300 dark:bg-gray-600 rounded"></div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    }>
      <SidebarContent isOpen={isOpen} onClose={onClose} />
    </Suspense>
  );
}
