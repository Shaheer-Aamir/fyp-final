"use client";

import { useEffect, useState, useRef, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Image from "next/image";
import { motion } from "framer-motion";

const containerVariants = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
};

const cardVariants = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.4, ease: "easeOut" } },
  hover: { y: -4, transition: { duration: 0.2 } }
};

function MealPlanResultContent() {
  const [mealPlan, setMealPlan] = useState(null);
  const [userAnswers, setUserAnswers] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isGeneratingPDF, setIsGeneratingPDF] = useState(false);
  const router = useRouter();
  const searchParams = useSearchParams();
  const mealPlanRef = useRef(null);

  useEffect(() => {
    const fetchMealPlan = async () => {
      try {
        const answers = searchParams.get('answers');
        if (!answers) {
          setError("No meal plan data found. Please complete the questionnaire first.");
          setLoading(false);
          return;
        }

        const parsedAnswers = JSON.parse(decodeURIComponent(answers));
        setUserAnswers(parsedAnswers);
        
        const response = await fetch('/api/meal-plan', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(parsedAnswers),
        });

        const data = await response.json();
        
        if (data.success) {
          setMealPlan(data.plan);
        } else {
          setError(data.error || "Failed to generate meal plan");
        }
      } catch (err) {
        console.error("Error fetching meal plan:", err);
        setError("Failed to load meal plan. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchMealPlan();
  }, [searchParams]);

  const generatePDF = async () => {
    if (!mealPlanRef.current) return;

    setIsGeneratingPDF(true);
    try {
      // Dynamic imports to avoid SSR issues
      const [{ default: jsPDF }, { default: html2canvas }] = await Promise.all([
        import('jspdf'),
        import('html2canvas')
      ]);

      const canvas = await html2canvas(mealPlanRef.current, {
        scale: 2,
        useCORS: true,
        allowTaint: true,
        backgroundColor: '#151515',
        logging: false,
        width: mealPlanRef.current.scrollWidth,
        height: mealPlanRef.current.scrollHeight
      });

      const imgData = canvas.toDataURL('image/png', 1.0);
      const pdf = new jsPDF('p', 'mm', 'a4');
      
      const imgWidth = 210;
      const pageHeight = 295;
      const imgHeight = (canvas.height * imgWidth) / canvas.width;
      let heightLeft = imgHeight;

      let position = 0;

      pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
      heightLeft -= pageHeight;

      while (heightLeft >= 0) {
        position = heightLeft - imgHeight;
        pdf.addPage();
        pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
        heightLeft -= pageHeight;
      }

      const fileName = `meal-plan-${new Date().toISOString().split('T')[0]}.pdf`;
      pdf.save(fileName);
    } catch (error) {
      console.error("Error generating PDF:", error);
      alert("Failed to generate PDF. Please try again.");
    } finally {
      setIsGeneratingPDF(false);
    }
  };

  const goBackToQuestionnaire = () => {
    router.push('/meal-planner');
  };

  const getCuisineFlag = (cuisine) => {
    const flags = {
      'pakistani': '🇵🇰',
      'indian': '🇮🇳',
      'italian': '🇮🇹',
      'chinese': '🇨🇳',
      'mexican': '🇲🇽',
      'thai': '🇹🇭',
      'japanese': '🇯🇵',
      'french': '🇫🇷',
      'mediterranean': '🇬🇷',
      'american': '🇺🇸'
    };
    return flags[cuisine] || '🌍';
  };

  const getGoalDisplay = (goal) => {
    const goals = {
      'lose_weight': 'Weight Loss',
      'muscle_gain': 'Muscle Gain',
      'improve_health': 'Health Improvement',
      'maintain_weight': 'Weight Maintenance'
    };
    return goals[goal] || 'Health & Wellness';
  };

  const getCuisineDisplay = (cuisine) => {
    const cuisines = {
      'pakistani': 'Pakistani',
      'indian': 'Indian',
      'italian': 'Italian',
      'chinese': 'Chinese',
      'mexican': 'Mexican',
      'thai': 'Thai',
      'japanese': 'Japanese',
      'french': 'French',
      'mediterranean': 'Mediterranean',
      'american': 'American'
    };
    return cuisines[cuisine] || 'International';
  };

  if (loading) {
    return (
      <main className="relative min-h-screen w-full bg-theme-dark">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(255,255,255,0.06),transparent_50%)]" />
        
        <div className="flex min-h-screen items-center justify-center">
          <div className="text-center">
            <div className="relative h-20 w-20 mx-auto mb-6">
              <Image
                src="/img/yummyai-chatbot-icon.svg"
                alt="Yummy AI"
                fill
                className="object-contain animate-pulse"
              />
            </div>
            <h2 className="text-2xl font-semibold text-white mb-2">Generating Your Meal Plan</h2>
            <p className="text-white/60">Our AI nutritionist is creating your personalized meal plan...</p>
            <p className="text-white/40 text-sm mt-2">This may take a few moments</p>
            <div className="mt-6 flex justify-center">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[#FF8A00]"></div>
            </div>
          </div>
        </div>
      </main>
    );
  }

  if (error) {
    return (
      <main className="relative min-h-screen w-full bg-theme-dark">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(255,255,255,0.06),transparent_50%)]" />
        
        <div className="flex min-h-screen items-center justify-center">
          <div className="text-center max-w-md mx-auto px-4">
            <div className="text-red-400 text-6xl mb-4">⚠️</div>
            <h2 className="text-2xl font-semibold text-white mb-2">Error</h2>
            <p className="text-white/60 mb-6">{error}</p>
            <button
              onClick={goBackToQuestionnaire}
              className="inline-flex items-center justify-center rounded-lg bg-gradient-to-r from-[#FF8A00] to-[#FF3D00] px-6 py-3 text-white font-medium hover:from-[#FF3D00] hover:to-[#FF8A00] transition-all"
            >
              Go Back to Questionnaire
            </button>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="relative min-h-screen w-full bg-theme-dark">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(255,255,255,0.06),transparent_50%)]" />
      
      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          variants={containerVariants}
          initial="initial"
          animate="animate"
          className="mb-8 text-center"
        >
          <div className="relative h-16 w-16 mx-auto mb-4">
            <Image
              src="/img/yummyai-chatbot-icon.svg"
              alt="Yummy AI"
              fill
              className="object-contain"
            />
          </div>
          <h1 className="text-3xl font-bold text-white mb-2">
            {userAnswers?.name ? `${userAnswers.name}'s` : 'Your'} Personal Meal Plan
          </h1>
          {mealPlan && (
            <div className="mb-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gradient-to-r from-green-500/20 to-blue-500/20 border border-green-400/30">
                <span className="text-green-400">🤖</span>
                <span className="text-green-200 text-sm font-medium">AI-Generated Meal Plan</span>
              </div>
            </div>
          )}
          {userAnswers?.cuisinePref === 'pakistani' && (
            <div className="mb-4 px-6 py-3 rounded-xl bg-gradient-to-r from-green-500/20 to-white/10 border border-green-400/30">
              <h2 className="text-xl font-semibold text-white flex items-center justify-center gap-2">
                <span className="text-2xl">🇵🇰</span>
                Your Personalized Pakistani Meal Plan
                <span className="text-2xl">🇵🇰</span>
              </h2>
              <p className="text-green-200 text-sm mt-1">Authentic Pakistani dishes with traditional flavors</p>
            </div>
          )}
          <div className="flex items-center justify-center gap-4 mb-2">
            <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/20">
              <span className="text-2xl">{getCuisineFlag(userAnswers?.cuisinePref)}</span>
              <span className="text-white font-medium">{getCuisineDisplay(userAnswers?.cuisinePref)}</span>
            </div>
            <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/20">
              <span className="text-2xl">🎯</span>
              <span className="text-white font-medium">{getGoalDisplay(userAnswers?.goal)}</span>
            </div>
          </div>
          <p className="text-white/60">Generated specifically for your goals and preferences</p>
        </motion.div>

        {/* Action Buttons */}
        <motion.div
          variants={containerVariants}
          initial="initial"
          animate="animate"
          className="mb-8 flex flex-col sm:flex-row gap-4 justify-center"
        >
          <button
            onClick={generatePDF}
            disabled={isGeneratingPDF}
            className="inline-flex items-center justify-center rounded-lg bg-gradient-to-r from-[#FF8A00] to-[#FF3D00] px-6 py-3 text-white font-medium hover:from-[#FF3D00] hover:to-[#FF8A00] transition-all disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isGeneratingPDF ? (
              <>
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                Generating PDF...
              </>
            ) : (
              <>
                📄 Download as PDF
              </>
            )}
          </button>
          <button
            onClick={goBackToQuestionnaire}
            className="inline-flex items-center justify-center rounded-lg border border-white/20 bg-white/5 px-6 py-3 text-white font-medium hover:bg-white/10 transition-all"
          >
            ← Go Back
          </button>
        </motion.div>

        {/* Personalized Summary */}
        {userAnswers && (
          <motion.div
            variants={containerVariants}
            initial="initial"
            animate="animate"
            className="mb-8 rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm"
          >
            <h3 className="text-xl font-semibold text-white mb-4">Your Profile Summary</h3>
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3 text-sm">
              <div>
                <span className="text-white/60">Age Range:</span>
                <span className="text-white ml-2">{userAnswers.ageRange || 'Not specified'}</span>
              </div>
              <div>
                <span className="text-white/60">Activity Level:</span>
                <span className="text-white ml-2 capitalize">{userAnswers.activityLevel?.replace('_', ' ') || 'Not specified'}</span>
              </div>
              <div>
                <span className="text-white/60">Dietary Preference:</span>
                <span className="text-white ml-2 capitalize">{userAnswers.dietPref?.replace('_', ' ') || 'No restrictions'}</span>
              </div>
              <div>
                <span className="text-white/60">Cooking Time:</span>
                <span className="text-white ml-2">{userAnswers.cookingTime || 'Not specified'}</span>
              </div>
              <div>
                <span className="text-white/60">Budget Range:</span>
                <span className="text-white ml-2 capitalize">{userAnswers.budget || 'Not specified'}</span>
              </div>
              <div>
                <span className="text-white/60">Favorite Meal:</span>
                <span className="text-white ml-2 capitalize">{userAnswers.favoriteMeal || 'Not specified'}</span>
              </div>
            </div>
            {userAnswers.favoriteProteins && (
              <div className="mt-4">
                <span className="text-white/60">Favorite Proteins:</span>
                <span className="text-white ml-2">{userAnswers.favoriteProteins}</span>
              </div>
            )}
            {userAnswers.allergies && userAnswers.allergies !== 'none' && (
              <div className="mt-4">
                <span className="text-white/60">Allergies/Foods to Avoid:</span>
                <span className="text-white ml-2">{userAnswers.allergies}</span>
              </div>
            )}
          </motion.div>
        )}

        {/* Meal Plan Cards */}
        <div ref={mealPlanRef} className="space-y-6">
          {mealPlan?.map((day, index) => (
            <motion.div
              key={day.day}
              variants={cardVariants}
              initial="initial"
              animate="animate"
              whileHover="hover"
              className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm"
            >
              <div className="mb-6 flex items-center justify-between">
                <h2 className="text-2xl font-semibold text-white">{day.day}</h2>
                <div className="text-right">
                  <div className="text-sm text-white/60">Total Calories</div>
                  <div className="text-xl font-bold text-[#FF8A00]">{day.totalCalories}</div>
                </div>
              </div>

              <div className="grid gap-4 md:grid-cols-3">
                {day.meals.map((meal, mealIndex) => (
                  <div
                    key={mealIndex}
                    className="rounded-xl border border-white/10 bg-white/5 p-4"
                  >
                    <div className="mb-3">
                      <h3 className="text-lg font-medium text-white">{meal.type}</h3>
                      <p className="text-white/80 font-medium">{meal.name}</p>
                      {meal.description && (
                        <p className="text-white/60 text-sm mt-1">{meal.description}</p>
                      )}
                    </div>
                    
                    <div className="space-y-2 mb-4">
                      <div className="flex justify-between text-sm">
                        <span className="text-white/60">Calories:</span>
                        <span className="text-white font-medium">{meal.calories}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-white/60">Protein:</span>
                        <span className="text-white font-medium">{meal.protein}g</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-white/60">Carbs:</span>
                        <span className="text-white font-medium">{meal.carbs}g</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-white/60">Fats:</span>
                        <span className="text-white font-medium">{meal.fats}g</span>
                      </div>
                    </div>

                    {meal.ingredients && meal.ingredients.length > 0 && (
                      <div className="mb-3">
                        <h4 className="text-sm font-medium text-white/80 mb-2">Ingredients:</h4>
                        <div className="flex flex-wrap gap-1">
                          {meal.ingredients.map((ingredient, idx) => (
                            <span
                              key={idx}
                              className="px-2 py-1 bg-white/10 rounded-full text-xs text-white/70"
                            >
                              {ingredient}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}

                    {meal.instructions && (
                      <div>
                        <h4 className="text-sm font-medium text-white/80 mb-1">Instructions:</h4>
                        <p className="text-xs text-white/60">{meal.instructions}</p>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Footer */}
        <motion.div
          variants={containerVariants}
          initial="initial"
          animate="animate"
          className="mt-12 text-center"
        >
          <div className="rounded-xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm">
            <h3 className="text-lg font-semibold text-white mb-2">💡 Tips for Success</h3>
            <div className="grid gap-4 md:grid-cols-2 text-sm text-white/80">
              <div>
                <strong className="text-white">Stay Hydrated:</strong> Drink plenty of water throughout the day
              </div>
              <div>
                <strong className="text-white">Meal Prep:</strong> Prepare meals in advance for busy days
              </div>
              <div>
                <strong className="text-white">Listen to Your Body:</strong> Adjust portions based on your hunger
              </div>
              <div>
                <strong className="text-white">Stay Consistent:</strong> Follow the plan for best results
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </main>
  );
}

export default function MealPlanResultPage() {
  return (
    <Suspense fallback={
      <main className="relative min-h-screen w-full bg-theme-dark">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(255,255,255,0.06),transparent_50%)]" />
        
        <div className="flex min-h-screen items-center justify-center">
          <div className="text-center">
            <div className="relative h-20 w-20 mx-auto mb-6">
              <Image
                src="/img/yummyai-chatbot-icon.svg"
                alt="Yummy AI"
                fill
                className="object-contain animate-pulse"
              />
            </div>
            <h2 className="text-2xl font-semibold text-white mb-2">Loading Meal Plan</h2>
            <p className="text-white/60">Please wait while we load your meal plan...</p>
            <div className="mt-6 flex justify-center">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[#FF8A00]"></div>
            </div>
          </div>
        </div>
      </main>
    }>
      <MealPlanResultContent />
    </Suspense>
  );
}
