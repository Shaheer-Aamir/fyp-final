"use client";
import React from "react";
import {
  VerticalTimeline,
  VerticalTimelineElement,
} from "react-vertical-timeline-component";
import { TfiLayoutLineSolid } from "react-icons/tfi";
import {
  RiNumber1,
  RiNumber2,
  RiNumber3,
  RiNumber4,
  RiNumber5,
  RiNumber6,
} from "react-icons/ri";

import "react-vertical-timeline-component/style.min.css";

const experiences = [
  {
    id: "1",
    name: "🥕Step 1: Input Ingredients",
    description:
      "Tell Yummy AI what’s in your fridge — whether it’s eggs, spinach, or just instant noodles. No ingredient is too random.",
    logo: <RiNumber1 />,
  },
  {
    id: "2",
    name: "🍳Step 2: Get Recipes Instantly",
    description:
      "Our smart kitchen assistant cooks up recipes tailored to your ingredients, preferences, and diet — all in seconds.",
    logo: <RiNumber2 />,
  },
  {
    id: "3",
    name: "📋Step 3: Follow Easy Steps",
    description:
      "Get step-by-step cooking instructions with timers, portion control, and substitutions. No chef skills required.",
    logo: <RiNumber3 />,
  },
  {
    id: "4",
    name: "🤤Step 4: Enjoy & Save Your Faves",
    description:
      "Cook, taste, and save your favorite dishes. Yummy AI learns what you like for even smarter suggestions next time.",
    logo: <RiNumber4 />,
  },
];

const BlueprintCard = ({ experience }) => {
  return (
    <VerticalTimelineElement
      contentStyle={{
        background: "#151515",
        color: "#fff",
      }}
      contentArrowStyle={{
        borderRight: "7px solid #d78628",
      }}
      iconStyle={{
        background: "#151515",
        color: "white",
      }}
      icon={experience.logo}
    >
      <div className="font-raleway">
        <h3 className="text-[17px] sm:text-[19px] md:text-[22px] lg:text-[25px] font-bold text-lightyellow">
          {experience.name}
        </h3>
        <p>{experience.description}</p>
      </div>
    </VerticalTimelineElement>
  );
};

const Blueprint = () => {
  return (
    <>
      <div className="w-full flex flex-col items-center justify-center py-20 font-poppins text-[var(--color-lightyellow)] py-20 px-6 mt-0">
        <div className="w-full px-5 sm:px-16 md:px-20 lg:px-24 flex flex-col text-center">
          <h2 className="text-4xl font-bold mb-4">How It Works</h2>
          <p className="text-gray-200 text-lg mb-12">
            Learn How <span className="text-[var(--color-lightyellow)]">Yummy AI</span> works in many different ways?
          </p>
        </div>

        <div className="mt-10 w-full px-5 sm:px-16 md:px-20 lg:px-24 ">
          <VerticalTimeline>
            {experiences.map((experience, index) => (
              <BlueprintCard
                key={`experience-${index}`}
                experience={experience}
              />
            ))}
          </VerticalTimeline>
        </div>
      </div>
    </>
  );
};

export default Blueprint;
