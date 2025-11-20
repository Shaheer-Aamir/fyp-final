"use client";

import { useRouter } from "next/navigation";
import { Suspense } from "react";

function DashboardClientContent({ user }) {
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
    <main className="relative min-h-screen w-full bg-theme-dark">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(255,255,255,0.06),transparent_50%)]" />
      <div className="mx-auto max-w-5xl px-4 py-10">
        <h1 className="text-3xl font-bold text-white">Meal Planner Dashboard</h1>
        <p className="mt-2 text-white/70">
          Welcome back, {user.email}! Start or continue your personalized meal planning.
        </p>
        <div className="mt-8 grid gap-4 md:grid-cols-2">
          <a 
            href="/meal-planner" 
            className="rounded-xl border border-white/10 bg-white/5 p-6 text-white hover:bg-white/10 transition"
          >
            <h3 className="text-lg font-semibold mb-2">Start New Meal Plan</h3>
            <p className="text-white/60">Create a personalized meal plan based on your preferences</p>
          </a>
          <button
            onClick={handleLogout}
            className="rounded-xl border border-white/10 bg-white/5 p-6 text-left text-white hover:bg-white/10 transition"
          >
            <h3 className="text-lg font-semibold mb-2">Logout</h3>
            <p className="text-white/60">Sign out of your account</p>
          </button>
        </div>
      </div>
    </main>
  );
}

export default function DashboardClient({ user }) {
  return (
    <Suspense fallback={
      <main className="relative min-h-screen w-full bg-theme-dark">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(255,255,255,0.06),transparent_50%)]" />
        <div className="mx-auto max-w-5xl px-4 py-10">
          <div className="animate-pulse">
            <div className="h-8 bg-gray-300 dark:bg-gray-600 rounded w-1/3 mb-4"></div>
            <div className="h-4 bg-gray-300 dark:bg-gray-600 rounded w-1/2 mb-8"></div>
            <div className="grid gap-4 md:grid-cols-2">
              <div className="h-32 bg-gray-300 dark:bg-gray-600 rounded"></div>
              <div className="h-32 bg-gray-300 dark:bg-gray-600 rounded"></div>
            </div>
          </div>
        </div>
      </main>
    }>
      <DashboardClientContent user={user} />
    </Suspense>
  );
}

