import { Code, Briefcase, TrendingUp } from "lucide-react";
import { FinanceCharacter } from "./icons/FinanceCharacter";
import { ProductCharacter } from "./icons/ProductCharacter";
import { EngineerCharacter } from "./icons/EngineerCharacter";

const areas = [
  {
    icon: FinanceCharacter,
    title: "Financial Markets",
    description: "I like understanding how markets move and building tools that make sense of the noise — from backtests and screeners to dashboards and data models. Basically, if it charts, trades, or trends, I'm curious.",
    color: "from-green-50 via-emerald-50 to-green-100",
    iconBg: "from-green-400 to-emerald-400"
  },
  {
    icon: ProductCharacter,
    title: "Product Thinking",
    description: "I enjoy taking messy, ambiguous problems and turning them into clear, usable solutions. Whether it's workflows, platforms, or user journeys, I focus on making things simpler, faster, and actually helpful.",
    color: "from-purple-50 via-pink-50 to-purple-100",
    iconBg: "from-purple-400 to-pink-400"
  },
  {
    icon: EngineerCharacter,
    title: "Software Engineering",
    description: "I like building things that work — ideally on the first try. Most of my engineering sits in backend dev, data pipelines, and systems that run quietly in the background, doing the heavy lifting.",
    color: "from-blue-50 via-cyan-50 to-blue-100",
    iconBg: "from-blue-400 to-cyan-400"
  }
];

export function FocusAreas() {
  return (
    <section className="pt-0 pb-16 px-6 bg-white">
      <div className="max-w-6xl mx-auto">
        <h2 className="mt-0 mb-8 bg-gradient-to-r from-pink-500 via-purple-500 to-violet-500 bg-clip-text text-transparent">
          What I am excited about
        </h2>

        <div className="relative">
          {/* Connecting line between icons */}
          <div className="hidden md:block absolute top-16 left-0 right-0 h-1 bg-gradient-to-r from-green-300 via-purple-300 to-blue-300 opacity-40 z-0" />
          
          <div className="grid md:grid-cols-3 gap-6">
            {areas.map((area) => {
              const IconComponent = area.icon;
              return (
                <div key={area.title} className={`bg-gradient-to-br ${area.color} rounded-2xl p-8 hover:shadow-lg hover:scale-105 transition-all border border-purple-100`}>
                  <div className="flex justify-center mb-6">
                    <div className={`w-24 h-24 bg-gradient-to-br ${area.iconBg} rounded-xl flex items-center justify-center p-2 relative z-10`}>
                      <IconComponent />
                    </div>
                  </div>
                  <h3 className="mb-3 text-center text-gray-800">
                    {area.title}
                  </h3>
                  <p className="text-sm text-gray-700 leading-relaxed text-center">
                    {area.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}