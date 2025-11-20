import React from 'react';
import Image from 'next/image';

const features = [
  {
    title: 'Recipe Generator',
    desc: 'Get personalized recipes instantly based on what you have.',
    icon: '/img/recipe.png',
  },
  {
    title: 'Meal Planner',
    desc: 'Generate customized meal plans based on your preferences and pantry',
    icon: '/img/planning.png',
  },
  {
    title: 'Nutrition Tracker',
    desc: 'Track calories and nutrients effortlessly with every meal.',
    icon: '/img/nutrition-plan.png',
  },
];

const Features = () => {
  return (
    <section id="features" className="bg-[var(--color-darkblue-black)] text-[var(--color-lightyellow)] py-20 px-6 mt-0">
      <div className="max-w-7xl mx-auto text-center">
        <h2 className="text-4xl font-bold mb-4">Core Features</h2>
        <p className="text-gray-200 text-lg mb-12">
          What makes <span className="text-[var(--color-lightyellow)]">Yummy AI</span> your perfect kitchen sidekick?
        </p>

        <div className="grid md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="backdrop-blur-md bg-white/5 border border-white/10 rounded-2xl p-6 shadow-lg hover:scale-105 transition duration-300 flex flex-col items-center"
            >
              <Image
                src={feature.icon}
                alt={feature.title}
                width={90}
                height={90}
                className="mb-4 d-flex justify-center items-center"
              />
              <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
              <p className="text-gray-300">{feature.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
