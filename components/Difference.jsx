import { TfiLayoutLineSolid } from "react-icons/tfi";
import { FaCheckCircle } from "react-icons/fa";
import { TbXboxXFilled } from "react-icons/tb";
import Image from "next/image";
import 'animate.css';

const Difference = () => {
  const evBenefits = [
  { opt: "All-in-One Platform (Recipes, Meal Plans, Tracking)" },
  { opt: "AI-Powered Personalized Recommendations" },
  { opt: "Interactive Step-by-Step Cooking Guides" },
  { opt: "Built-in Calorie & Nutrition Tracker" },
  { opt: "Real-Time Ingredient-Based Recipe Generation" },
  { opt: "User-Friendly & Intuitive Design" },
  { opt: "No Ads or Hidden Costs" },
];

const others = [
  { opt: "Limited to One (Just Recipes or Just Tracking)" },
  { opt: "Generic Suggestions, Not Tailored to You" },
  { opt: "No Guidance During Cooking Process" },
  { opt: "No Built-in Nutritional or Calorie Tracking" },
  { opt: "Manual Recipe Searching by Users" },
  { opt: "Cluttered Interfaces with Learning Curve" },
  { opt: "Freemium Models with Annoying Ads or Paywalls" },
];


  return (
    <div className="w-full flex flex-col items-center justify-center py-20 font-poppins text-[var(--color-lightyellow)]">
      <div className="max-w-7xl mx-auto text-center w-full px-5 sm:px-16 md:px-20 lg:px-24 flex flex-col">
        <h2 className="text-4xl font-bold mb-4">How Yummy AI is Different?</h2>
        <p className="text-gray-200 text-lg mb-12">
          What makes <span className="text-[var(--color-lightyellow)]">Yummy AI</span> your perfect kitchen sidekick?
        </p>
      </div>

      <div className="w-full flex flex-col lg:flex-row items-center gap-10 px-24 justify-center animate__animated animate__zoomIn animate-delay-1s">
        <div className="mt-10 px-10 w-[350px] sm:w-[600px] lg:w-[500px] py-10 bg-[var(--color-darkblue-black)] rounded-3xl hover:shadow-yellow-600 hover:-translate-y-2 transition-all duration-300">
          <div className="flex items-center justify-center">
            <Image
              src="/img/yummyAI - navLogo (1).png"
              alt="vs"
              height={200}
              width={200}
            />
          </div>
          <ul className="flex flex-col gap-7 mt-10 py-5  text-[13px]">
            {evBenefits.map((bf, index) => (
              <li key={index} className="flex gap-3 items-center">
                <FaCheckCircle color="#d78628" /> {bf.opt}
              </li>
            ))}
          </ul>
        </div>

        <div className="flex justify-center items-center mt-10">
          <Image src="/img/versus.png" alt="human" height={150} width={150} />
        </div>

        <div className="py-10 bg-[var(--color-darkblue-black)] rounded-3xl mt-10 px-10 w-[350px] sm:w-[600px] lg:w-[500px]">
          <div className="flex flex-col items-center justify-center">
            <Image src="/img/human.png" alt="vs" height={90} width={90} />
            <p className="font-bold">Other Softwares</p>
          </div>
          <ul className="flex flex-col gap-7 mt-10 py-5 text-[13px]">
            {others.map((others, index) => (
              <li key={index} className="flex gap-3 items-center">
                <TbXboxXFilled color="#a71212" size={17} /> {others.opt}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Difference;
