"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";

const containerVariants = {
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.35, ease: "easeOut" } },
  exit: { opacity: 0, y: -16, transition: { duration: 0.25, ease: "easeIn" } },
};

const buttonBase =
  "inline-flex items-center justify-center rounded-lg border border-transparent bg-[#2a2a2a] px-5 py-3 text-sm font-medium text-white shadow-sm transition hover:bg-black focus:outline-none focus:ring-2 focus:ring-black/40 disabled:opacity-50";
const optionBtn =
  "rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white hover:bg-white/10 transition focus:outline-none focus:ring-2 focus:ring-white/20";

export default function MealPlannerOnboardingPage() {
  const [stepIndex, setStepIndex] = useState(0);
  const [userAnswers, setUserAnswers] = useState({});

  const questions = useMemo(
    () => [
      {
        key: "name",
        title: "What's your name?",
        type: "input",
        placeholder: "Type your name",
      },
      {
        key: "gender",
        title: "Select your gender",
        type: "options-image",
        options: [
          { label: "Male", value: "male", img: "/img/male-pfp.png" },
          { label: "Female", value: "female", img: "/img/female-pfp.png" },
        ],
      },
      {
        key: "ageRange",
        title: "Adjust the plan to your age",
        type: "options",
        options: [
          { label: "18–26", value: "18-26" },
          { label: "27–38", value: "27-38" },
          { label: "39–50", value: "39-50" },
          { label: "51+", value: "51+" },
        ],
      },
      {
        key: "goal",
        title: "What is your goal?",
        type: "options",
        options: [
          { label: "Lose weight", value: "lose_weight" },
          { label: "Muscle gain", value: "muscle_gain" },
          { label: "Improve health", value: "improve_health" },
        ],
      },
      {
        key: "pastMuscleGain",
        title:
          "Have you successfully gained muscle in the past but couldn’t maintain the results?",
        type: "options",
        options: [
          { label: "Yes", value: "yes" },
          { label: "No", value: "no" },
        ],
      },
      {
        key: "hungryTime",
        title: "What time of day do you usually feel hungry?",
        type: "options",
        options: [
          { label: "Morning", value: "morning" },
          { label: "Afternoon", value: "afternoon" },
          { label: "Evening", value: "evening" },
        ],
      },
      {
        key: "favoriteMeal",
        title: "What's your favorite meal?",
        type: "options",
        options: [
          { label: "Breakfast", value: "breakfast" },
          { label: "Lunch", value: "lunch" },
          { label: "Dinner", value: "dinner" },
        ],
      },
      {
        key: "height",
        title: "How tall are you?",
        type: "input",
        placeholder: "e.g. 175 cm",
        inputMode: "numeric",
        suffix: "cm",
      },
      {
        key: "weight",
        title: "What's your current weight?",
        type: "input",
        placeholder: "e.g. 70 kg",
        inputMode: "numeric",
        suffix: "kg",
      },
      {
        key: "desiredWeight",
        title: "Desired weight?",
        type: "input",
        placeholder: "e.g. 65 kg",
        inputMode: "numeric",
        suffix: "kg",
      },
      {
        key: "dietPref",
        title: "Do you have any dietary preferences?",
        type: "options",
        options: [
          { label: "No preference", value: "none" },
          { label: "Vegetarian", value: "vegetarian" },
          { label: "Vegan", value: "vegan" },
          { label: "Keto", value: "keto" },
          { label: "Paleo", value: "paleo" },
          { label: "Gluten-free", value: "gluten_free" },
          { label: "Low-carb", value: "low_carb" },
          { label: "Mediterranean", value: "mediterranean" },
        ],
      },
      {
        key: "cuisinePref",
        title: "What's your preferred cuisine?",
        type: "options",
        options: [
          { label: "🇵🇰 Pakistani", value: "pakistani" },
          { label: "Indian", value: "indian" },
          { label: "Italian", value: "italian" },
          { label: "French", value: "french" },
          { label: "Chinese", value: "chinese" },
          { label: "Mexican", value: "mexican" },
          { label: "Thai", value: "thai" },
          { label: "Japanese", value: "japanese" },
          { label: "American", value: "american" },
          { label: "Mediterranean", value: "mediterranean" },
        ],
      },
      {
        key: "allergies",
        title: "Any allergies or foods to avoid?",
        type: "options",
        options: [
          { label: "None", value: "none" },
          { label: "Lactose/Dairy", value: "lactose" },
          { label: "Gluten/Wheat", value: "gluten" },
          { label: "Nuts (peanuts, tree nuts)", value: "nuts" },
          { label: "Eggs", value: "eggs" },
          { label: "Fish", value: "fish" },
          { label: "Shellfish", value: "shellfish" },
          { label: "Soy", value: "soy" },
          { label: "Sesame", value: "sesame" },
          { label: "Other", value: "other" },
        ],
      },
      {
        key: "activityLevel",
        title: "What's your activity level?",
        type: "options",
        options: [
          { label: "Sedentary (little or no exercise)", value: "sedentary" },
          { label: "Lightly active (light exercise 1-3 days/week)", value: "lightly_active" },
          { label: "Moderately active (moderate exercise 3-5 days/week)", value: "moderately_active" },
          { label: "Very active (hard exercise 6-7 days/week)", value: "very_active" },
          { label: "Super active (very hard exercise or physical job)", value: "super_active" },
        ],
      },
      {
        key: "exerciseFrequency",
        title: "How often do you exercise?",
        type: "options",
        options: [
          { label: "Daily", value: "daily" },
          { label: "4-5 times a week", value: "4-5_week" },
          { label: "2-3 times a week", value: "2-3_week" },
          { label: "Once a week", value: "once_week" },
          { label: "Rarely or never", value: "rarely" },
        ],
      },
      {
        key: "mealsPerDay",
        title: "How many meals do you prefer per day?",
        type: "options",
        options: [
          { label: "3 main meals", value: "3" },
          { label: "3 meals + 1 snack", value: "3_plus_snack" },
          { label: "3 meals + 2 snacks", value: "3_plus_2_snacks" },
          { label: "4-5 smaller meals", value: "4-5" },
        ],
      },
      {
        key: "cookingTime",
        title: "How much time can you spend cooking per meal?",
        type: "options",
        options: [
          { label: "<15 minutes", value: "under_15" },
          { label: "15-30 minutes", value: "15-30" },
          { label: "30-60 minutes", value: "30-60" },
          { label: ">60 minutes", value: "over_60" },
        ],
      },
      {
        key: "budget",
        title: "What's your weekly grocery budget range?",
        type: "options",
        options: [
          { label: "Low (<$50)", value: "low" },
          { label: "Medium ($50-100)", value: "medium" },
          { label: "High (>$100)", value: "high" },
        ],
      },
      {
        key: "favoriteProteins",
        title: "What are your favorite protein sources?",
        type: "input",
        placeholder: "e.g. chicken, tofu, eggs",
      },
      {
        key: "dislikedFoods",
        title: "Any foods you dislike (besides allergies)?",
        type: "input",
        placeholder: "e.g. broccoli, seafood",
      },
      {
        key: "medicalConditions",
        title: "Any medical conditions we should consider?",
        type: "input",
        placeholder: "e.g. diabetes, hypertension",
      },
      {
        key: "sleepHours",
        title: "How many hours do you sleep on average?",
        type: "options",
        options: [
          { label: "<6 hours", value: "under_6" },
          { label: "6-7 hours", value: "6-7" },
          { label: "7-8 hours", value: "7-8" },
          { label: ">8 hours", value: "over_8" },
        ],
      },
      {
        key: "snackingHabits",
        title: "Do you snack between meals?",
        type: "options",
        options: [
          { label: "Yes, frequently", value: "frequently" },
          { label: "Occasionally", value: "occasionally" },
          { label: "Rarely", value: "rarely" },
          { label: "Never", value: "never" },
        ],
      },
      {
        key: "weeklySchedule",
        title: "Do you have different eating habits on weekdays vs weekends?",
        type: "options",
        options: [
          { label: "Yes", value: "yes" },
          { label: "No", value: "no" },
        ],
      },
      {
        key: "waterIntake",
        title: "How much water do you currently drink daily?",
        type: "input",
        placeholder: "e.g. 2 liters",
      },
    ],
    []
  );

  const totalSteps = questions.length + 1; // questions + final screen
  const isFinalKnownQuestion = stepIndex === questions.length;
  const isLastStep = stepIndex >= totalSteps; // safety cap

  function setAnswerAndContinue(key, value) {
    setUserAnswers((prev) => ({ ...prev, [key]: value }));
    goNext();
  }

  async function goNext() {
    const next = stepIndex + 1;
    if (next === questions.length + 1) {
      // Submit screen reached - submit answers and redirect
      await submitAnswers();
    }
    setStepIndex(next);
  }

  async function submitAnswers() {
    try {
      // Encode answers for URL parameter
      const encodedAnswers = encodeURIComponent(JSON.stringify(userAnswers));
      
      // Redirect to results page with answers as URL parameter
      window.location.href = `/meal-planner/result?answers=${encodedAnswers}`;
    } catch (error) {
      console.error("Error submitting answers:", error);
      alert("Failed to submit answers. Please try again.");
    }
  }

  function goBack() {
    setStepIndex((s) => Math.max(0, s - 1));
  }

  function renderQuestion(q) {
    if (!q) return null;

    if (q.type === "options") {
      return (
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {q.options?.map((opt) => (
            <button
              key={opt.value}
              className={`${optionBtn} text-left`}
              onClick={() => setAnswerAndContinue(q.key, opt.value)}
            >
              {opt.label}
            </button>
          ))}
        </div>
      );
    }

    if (q.type === "options-image") {
      return (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {q.options?.map((opt) => (
            <button
              key={opt.value}
              className="group overflow-hidden rounded-2xl border border-white/10 bg-white/5 transition hover:bg-white/10 focus:outline-none focus:ring-2 focus:ring-white/20"
              onClick={() => setAnswerAndContinue(q.key, opt.value)}
            >
              <div className="relative h-48 w-full">
                <Image
                  src={opt.img}
                  alt={opt.label}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 50vw"
                  priority={false}
                />
              </div>
              <div className="px-4 py-3 text-left text-white">{opt.label}</div>
            </button>
          ))}
        </div>
      );
    }

    if (q.type === "input") {
      return (
        <div className="flex w-full max-w-md flex-col gap-3">
          <input
            className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-white placeholder-white/50 outline-none ring-white/20 focus:ring-2"
            placeholder={q.placeholder}
            inputMode={q.inputMode}
            defaultValue={userAnswers[q.key] ?? ""}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                const input = e.currentTarget.value?.trim();
                if (input) setAnswerAndContinue(q.key, input);
              }
            }}
          />
          <div className="flex gap-3">
            <button
              className={`${buttonBase} bg-gradient-to-r from-[#FF8A00] to-[#FF3D00] text-white hover:from-[#FF3D00] hover:to-[#FF8A00]`}
              onClick={() => {
                const el = document.querySelector("input");
                const val = el?.value?.trim();
                if (val) setAnswerAndContinue(q.key, val);
              }}
            >
              Continue
            </button>
            <button className="px-4 text-sm text-white/70 hover:text-white" onClick={goBack}>
              Back
            </button>
          </div>
        </div>
      );
    }

    return null;
  }

  const currentQuestion = questions[stepIndex];

  const progressCurrent = Math.min(stepIndex + 1, totalSteps);
  const progressPercent = Math.min(((stepIndex + 1) / totalSteps) * 100, 100);

  return (
    <main className="relative min-h-[calc(100vh-0px)] w-full bg-theme-dark">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(255,255,255,0.06),transparent_50%)]" />

      <div className="mx-auto flex min-h-screen max-w-3xl flex-col px-4 pt-[110px] pb-6 sm:px-6 lg:px-8">
        <div className="mb-8 mt-4 flex items-center justify-between">
          <div>
            <p className="text-xs uppercase tracking-widest text-white/60">Meal Planner</p>
            <h1 className="text-2xl font-semibold text-white">Onboarding</h1>
          </div>
          <div className="w-40 sm:w-64">
            <div className="mb-1 flex items-center justify-between text-[11px] text-white/70">
              <span>
                Step {progressCurrent} of {totalSteps}
              </span>
              <span>{Math.round(progressPercent)}%</span>
            </div>
            <div className="h-2 w-full overflow-hidden rounded-full bg-white/10">
              <div
                className="h-full rounded-full bg-gradient-to-r from-[#FF8A00] to-[#FF3D00]"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </div>
        </div>

        <div className="flex flex-1 items-center justify-center">
          <div className="w-full max-w-2xl">
            <div className="mb-6 text-center">
              {!isFinalKnownQuestion ? (
                <h2 className="text-2xl font-medium text-white sm:text-3xl">
                  {currentQuestion?.title}
                </h2>
              ) : (
                <h2 className="text-2xl font-medium text-white sm:text-3xl">
                  Your Personal Meal Plan will be Ready Soon!
                </h2>
              )}
              <p className="mt-2 text-sm text-white/60">
                Answer a few quick questions so Yummy AI can personalize your plan.
              </p>
            </div>

            <div className="relative">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={stepIndex}
                  variants={containerVariants}
                  initial="initial"
                  animate="animate"
                  exit="exit"
                  className="rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur-sm sm:p-8"
                >
                  {!isFinalKnownQuestion ? (
                    <div className="flex flex-col items-center gap-6">
                      {renderQuestion(currentQuestion)}

                      {currentQuestion?.type !== "input" && (
                        <div className="flex w-full items-center justify-between">
                          <button
                            className="px-4 text-sm text-white/70 hover:text-white"
                            onClick={goBack}
                            disabled={stepIndex === 0}
                          >
                            Back
                          </button>
                          <button
                            className={`${buttonBase} bg-gradient-to-r from-[#FF8A00] to-[#FF3D00] text-white hover:from-[#FF3D00] hover:to-[#FF8A00]`}
                            onClick={goNext}
                          >
                            Continue
                          </button>
                        </div>
                      )}
                    </div>
                  ) : (
                    <div className="flex flex-col items-center gap-6 text-center">
                      <div className="relative h-28 w-28">
                        <Image
                          src="/img/yummyai-chatbot-icon.svg"
                          alt="Yummy AI"
                          fill
                          className="object-contain"
                        />
                      </div>
                      <p className="max-w-md text-white/80">
                        We’re analyzing your preferences and goals. Your personalized plan will be
                        generated in a moment.
                      </p>
                       <button
                         className={`${buttonBase} bg-gradient-to-r from-[#FF8A00] to-[#FF3D00] text-white hover:from-[#FF3D00] hover:to-[#FF8A00]`}
                         onClick={submitAnswers}
                       >
                         Generate My Meal Plan
                       </button>
                    </div>
                  )}
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="mt-6 text-center text-xs text-white/50">
              By continuing, you agree to the processing of your data to generate a meal plan.
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}