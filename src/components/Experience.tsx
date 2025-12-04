import { Calendar, Briefcase, X } from "lucide-react";
import { useState } from "react";

const experiences = [
  {
    company: "GovTech Singapore",
    role: "Product Manager Intern",
    team: "CStack | Airbase",
    period: "Jun 2025 – Present",
    achievements: [
      "Developed business cases to seek central funding and mandate, framing the problem of slow, non-compliant deployment options across government, quantifying the platforms' benefits, future roadmaps, and aligning with stakeholder objectives",
      "Led Airbase V1 to V2 migration, documenting workflows, crafting migration guides, and coordinating 100+ engineers to complete transition within 1 month, ensuring zero downtime and smooth user continuity",
      "Drove pricing strategy for Airbase through market sizing, competitor benchmarking, cost analysis, breakeven modelling, recommending a workspace-tier pricing, which is projected to secure $1m in revenue for the team",
      "Built Streamlit (Python) dashboard to track time to first deployment, deployment frequency and user growth metrics, for visibility",
      "Conducted 10+ user interviews with users from various agencies, for user discovery and understanding price sensitivity",
      "Bridged product-engineering alignment by translating user feedback into actionable feature requests and future roadmap items",
      "Represented team in 2 product showcases, simplifying complex infrastructure concepts into clear, outcome-driven narratives"
    ]
  },
  {
    company: "Bank Of America Merrill Lynch",
    role: "Software Engineer Intern",
    team: "2024 Industrial Attachment (Developer) under Global Markets Technology",
    period: "Jan 2024 – June 2024",
    achievements: [
      "Led the KRX Migration Project, managing requirements, coordinating stakeholders, and developing ETL pipelines to automate T+1 trade and interest rate swap reconciliations, saving 2 hours of operations work daily and improving reconciliation accuracy",
      "Delivered 4 ETD enhancements and BAU tasks using Python, SQL, Quartz and external systems (GRS Frontier)",
      "Collaborated with stakeholders across operations and engineering to address 2 developer escalations, ensuring seamless BAU operations for T+1 trade, position and cash reconciliations"
    ]
  },
  {
    company: "Suberra",
    role: "Software Engineer Intern",
    period: "May 2023 – Jul 2023",
    achievements: [
      "Built a full-stack SaaS application to demo integration of payment gateway, facilitating the onboarding of 20+ clients globally",
      "Developed interactive dashboards on Dune using SQL to visualise key metrics for a Web 3.0 payment platform with 800 active users and $1bn TVL"
    ]
  },
  {
    company: "NCS Group",
    role: "Software Engineer Intern",
    period: "May 2022 – Jul 2022",
    achievements: [
      "Developed a storage solution using Golang and SQLite for storing 1000+ sensitive records in the RobotManager platform",
      "Built a server using WebRTC and MQTT to stream live video data from third-party robotics hardware to RobotManager platform"
    ]
  },
  {
    company: "UCARS Singapore",
    role: "Software Engineering Intern",
    period: "Mar 2021 – Jul 2021",
    achievements: [
      "Redesigned and implemented 10+ frontend UI components using Vue.js for a marketplace overhaul serving 1k+ monthly users",
      "Collaborated with design teams to enhance user experience and reduce navigation time by 15%"
    ]
  }
];

export function Experience() {
  const [selectedExperience, setSelectedExperience] = useState<number | null>(null);

  // Colorful geometric shapes for each experience
  const experienceShapes = [
    // GovTech - Purple/Pink blob
    <svg className="w-5 h-5 animate-spin-slow" viewBox="0 0 100 100">
      <path d="M50,15 Q70,20 75,40 Q80,60 60,75 Q40,80 25,65 Q15,50 20,30 Q30,15 50,15 Z" fill="#a855f7" />
      <circle cx="50" cy="50" r="18" fill="#ec4899" />
    </svg>,
    // Bank of America - Yellow/Orange flower
    <svg className="w-5 h-5 animate-spin-slow" viewBox="0 0 100 100">
      <circle cx="30" cy="50" r="15" fill="#fbbf24" />
      <circle cx="70" cy="50" r="15" fill="#fbbf24" />
      <circle cx="50" cy="30" r="15" fill="#fbbf24" />
      <circle cx="50" cy="70" r="15" fill="#fbbf24" />
      <circle cx="37" cy="37" r="12" fill="#fbbf24" />
      <circle cx="63" cy="37" r="12" fill="#fbbf24" />
      <circle cx="37" cy="63" r="12" fill="#fbbf24" />
      <circle cx="63" cy="63" r="12" fill="#fbbf24" />
      <circle cx="50" cy="50" r="20" fill="#f97316" />
    </svg>,
    // Suberra - Cyan/Blue wavy sun
    <svg className="w-5 h-5 animate-spin-slow" viewBox="0 0 100 100">
      <path d="M50,10 L55,35 L65,12 L60,35 L75,18 L65,38 L85,28 L70,42 L90,40 L72,48 L90,55 L72,52 L85,68 L68,58 L75,78 L62,62 L65,82 L55,65 L50,85 L45,65 L35,82 L38,62 L25,78 L32,58 L15,68 L28,52 L10,55 L28,48 L10,40 L30,42 L15,28 L35,38 L25,18 L40,35 L35,12 L45,35 Z" fill="#06b6d4" />
      <circle cx="50" cy="50" r="18" fill="#3b82f6" />
    </svg>,
    // NCS - Green/Emerald gear
    <svg className="w-5 h-5 animate-spin-slow" viewBox="0 0 100 100">
      <circle cx="50" cy="50" r="35" fill="#10b981" />
      <circle cx="50" cy="15" r="10" fill="#10b981" />
      <circle cx="50" cy="85" r="10" fill="#10b981" />
      <circle cx="15" cy="50" r="10" fill="#10b981" />
      <circle cx="85" cy="50" r="10" fill="#10b981" />
      <circle cx="25" cy="25" r="8" fill="#10b981" />
      <circle cx="75" cy="25" r="8" fill="#10b981" />
      <circle cx="25" cy="75" r="8" fill="#10b981" />
      <circle cx="75" cy="75" r="8" fill="#10b981" />
      <circle cx="50" cy="50" r="20" fill="#34d399" />
    </svg>,
    // UCARS - Pink/Purple blob flower
    <svg className="w-5 h-5 animate-spin-slow" viewBox="0 0 100 100">
      <path d="M50,20 Q60,25 58,35 Q70,33 72,43 Q80,45 78,55 Q70,57 68,65 Q60,70 52,68 Q50,78 42,75 Q35,70 32,62 Q22,60 20,50 Q22,40 30,35 Q35,25 45,23 Q48,15 50,20 Z" fill="#ec4899" />
      <circle cx="50" cy="50" r="15" fill="#a855f7" />
      <circle cx="50" cy="50" r="6" fill="#fbbf24" />
    </svg>
  ];

  return (
    <section id="experience" className="py-16 px-6 bg-neutral-50">
      <div className="max-w-6xl mx-auto">
        <h2 className="mb-12 bg-gradient-to-r from-pink-500 via-purple-500 to-violet-500 bg-clip-text text-transparent">
          Adulting, Professionally
        </h2>

        {/* Vertical Timeline */}
        <div className="relative">
          {/* Timeline Line */}
          <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-gradient-to-b from-pink-300 via-purple-300 to-violet-300"></div>

          {/* Timeline Items */}
          <div className="space-y-8">
            {experiences.map((exp, index) => (
              <div key={index} className="relative pl-16">
                {/* Timeline Dot */}
                <div className="absolute left-3 top-2 w-6 h-6 bg-gradient-to-br from-pink-500 via-purple-500 to-violet-500 rounded-full border-4 border-white shadow-md flex items-center justify-center cursor-pointer hover:scale-110 transition-transform"
                     onClick={() => setSelectedExperience(index)}>
                  {experienceShapes[index]}
                </div>

                {/* Timeline Content */}
                <div 
                  className="bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition-all cursor-pointer border border-neutral-100 hover:border-purple-200"
                  onClick={() => setSelectedExperience(index)}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1">
                      <h3 className="mb-1">
                        {exp.role}
                      </h3>
                      <p className="text-sm text-neutral-600">{exp.company}</p>
                    </div>
                    <div className="flex items-center gap-1 text-neutral-500 text-xs flex-shrink-0">
                      <Calendar className="h-3 w-3" />
                      <span>{exp.period}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Overlay Modal */}
      {selectedExperience !== null && (
        <div 
          className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-6"
          onClick={() => setSelectedExperience(null)}
        >
          <div 
            className="bg-white rounded-2xl max-w-3xl w-full max-h-[80vh] overflow-y-auto shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="sticky top-0 bg-gradient-to-r from-pink-500 via-purple-500 to-violet-500 p-6 rounded-t-2xl">
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="text-white mb-2">
                    {experiences[selectedExperience].role}
                  </h3>
                  <p className="text-white/90 text-sm">{experiences[selectedExperience].company}</p>
                  {experiences[selectedExperience].team && (
                    <p className="text-white/80 text-xs mt-1">{experiences[selectedExperience].team}</p>
                  )}
                </div>
                <button
                  onClick={() => setSelectedExperience(null)}
                  className="text-white/80 hover:text-white transition-colors p-1 hover:bg-white/20 rounded-lg"
                >
                  <X className="h-6 w-6" />
                </button>
              </div>
              <div className="flex items-center gap-2 text-white/90 text-sm mt-3">
                <Calendar className="h-4 w-4" />
                <span>{experiences[selectedExperience].period}</span>
              </div>
            </div>

            {/* Modal Content */}
            <div className="p-8">
              <h4 className="text-neutral-700 mb-4">Key Achievements</h4>
              <ul className="space-y-3">
                {experiences[selectedExperience].achievements.map((achievement, idx) => (
                  <li key={idx} className="flex gap-3 text-sm text-neutral-600">
                    <span className="text-purple-500 mt-1">•</span>
                    <span>{achievement}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}