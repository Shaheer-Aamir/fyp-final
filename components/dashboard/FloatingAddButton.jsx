"use client";

import { Plus } from "lucide-react";

export default function FloatingAddButton() {
  return (
    <button className="fixed bottom-6 right-6 z-40 bg-theme-accent hover:bg-yellow-600 text-white p-4 rounded-full shadow-lg hover:shadow-xl transition-all duration-200 transform hover:scale-105">
      <Plus className="w-6 h-6" />
    </button>
  );
}
