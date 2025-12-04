import { Award, GraduationCap, Github, Star } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import cmbImage from "figma:asset/e94f968361fa1288974f5dbc349842fc58b66e9b.png";
import htxImage from "figma:asset/ca4c7ba19c980e47b48af1876740d95ca3790697.png";
import pdpcImage from "figma:asset/c8d31d0f13b302d9b31c2cea794287a89233fd10.png";
import ntuQuantImage from "figma:asset/7c48159dfe2be132a46989abd9da4617f0f5e6e6.png";
import stockScreenerImage from "figma:asset/9a16a509791ce11b7a0bc035db211276bacaf950.png";

const projects = [
  {
    name: "NTU Quant AI Platform",
    period: "Jan 2024 – Dec 2024",
    tags: ["Technology", "Finance"],
    image: ntuQuantImage,
    achievements: [
      "Co-developed a trading platform with algorithmic trading, AI-driven smart order execution and custom strategy scripting",
      "Built ETL pipelines using Kotlin, to process 100k+ rows of market data, facilitating advanced analytics and strategy creation"
    ]
  },
  {
    name: "HTX Product Management Case",
    period: "Oct 2025",
    tags: ["Product"],
    image: htxImage,
    achievements: [
      "Built a 90-day pilot roadmap for SCDF's Knowledge Assistant, defining personas, key workflows, success metrics, and an execution plan to improve operational speed, accuracy, and frontline decision-making."
    ]
  },
  {
    name: "Coffee Meets Bagel Product Case Challenge",
    period: "Oct 2025 – Nov 2025",
    tags: ["Product"],
    image: cmbImage,
    achievements: [
      "Designed and validated a gamified in-chat experience for Coffee Meets Bagel that improves early-stage conversation quality, backed by user interviews, competitor analysis, and a full MVP roadmap."
    ]
  },
  {
    name: "IMDA PDPC Product Management Case - Digital Consent Experience Redesign",
    period: "Sept 2025",
    tags: ["Product"],
    image: pdpcImage,
    achievements: [
      "Designed 3-phase roadmap and AI prototype to reimagine digital consent experience, aligning policy goals with user needs"
    ]
  },
  {
    name: "Stock Screener & Backtesting Algorithm",
    tech: "(Python, yfinance, Numpy, Pandas, BeautifulSoup)",
    period: "Sept 2025",
    tags: ["Technology", "Finance"],
    image: stockScreenerImage,
    githubUrl: "https://github.com/karthikstar/stock-screener",
    achievements: [
      "Built and backtested S&P500 trading strategy using mean reversion, momentum, and sentiment filters, yielding +219% on TTD"
    ]
  },
  {
    name: "Discounted Cash Flow (DCF) Valuation Model in Python – Apple Inc. (AAPL)",
    period: "Sept 2025",
    tags: ["Technology", "Finance"],
    image: "https://images.unsplash.com/photo-1748439281934-2803c6a3ee36?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmaW5hbmNpYWwlMjBhbmFseXNpcyUyMGRhdGF8ZW58MXx8fHwxNzY0NzQzNzA0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    githubUrl: "https://github.com/karthikstar/DCF-Analysis",
    achievements: [
      "Built DCF model forecasting cash flows with WACC and terminal growth, valuing Apple at ~$97/share (~58% overvalued)"
    ]
  }
];

const competitions = [
  {
    name: "PME x Coffee Meets Bagel Product Case Challenge",
    placement: "2nd Place",
    period: "Sept 2025 – Nov 2025",
    tags: ["Product"],
    achievements: [
      "Designed and validated a gamified in-chat experience for Coffee Meets Bagel that improves early-stage conversation quality, backed by user interviews, competitor analysis, and a full MVP roadmap."
    ]
  },
  {
    name: "WorldQuant NTU Alphathon 2024",
    placement: "4th Place",
    period: "Oct 2024 – Nov 2024",
    tags: ["Finance"],
    achievements: [
      "Demonstrated strong quantitative skills by designing alphas to predict equity price movements using historical market data"
    ]
  },
  {
    name: "Bank Of America – Code To Connect – Global Markets Operations Technology",
    placement: "1st Place",
    period: "Aug 2023",
    tags: ["Technology"],
    achievements: [
      "Engineered a trade processing engine and client configuration tool, automating end-to-end financial trade processing"
    ]
  },
  {
    name: "SMU x MDAQ x Payoneer Fintech Case Competition",
    placement: "Top 6",
    period: "June 2022 – July 2022",
    tags: ["Product", "Finance"],
    achievements: [
      "Analysed and proposed Web 3.0-based data consortium and financing solutions to enhance customer personalization"
    ]
  }
];

const getTagColor = (tag: string) => {
  switch (tag) {
    case "Technology":
      return "bg-blue-100 text-blue-700";
    case "Product":
      return "bg-purple-100 text-purple-700";
    case "Finance":
      return "bg-green-100 text-green-700";
    default:
      return "bg-neutral-100 text-neutral-700";
  }
};

export function Education() {
  return (
    <section id="education" className="pt-8 pb-16 px-6 bg-white">
      <div className="max-w-6xl mx-auto">
        <h2 className="mb-12 bg-gradient-to-r from-pink-500 via-purple-500 to-violet-500 bg-clip-text text-transparent">
          My Education Lore
        </h2>

        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-2xl p-8">
            <div className="flex items-start gap-4 mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-400 to-purple-400 rounded-lg flex items-center justify-center">
                <GraduationCap className="h-5 w-5 text-white" />
              </div>
              <div>
                <h3 className="mb-1">Bachelor of Computing</h3>
                <p className="text-sm text-neutral-600">Computer Science</p>
                <p className="text-sm text-neutral-600 font-normal">Nanyang Technological University, Singapore</p>
              </div>
            </div>
            <div className="space-y-2 text-sm text-neutral-600">
              <div className="flex items-center gap-2">
                <Award className="h-4 w-4" />
                <span>First-Class Honours</span>
              </div>
              <div className="flex items-center gap-2">
                <Star className="h-4 w-4" />
                <span>Dean's List 21/22, 22/23</span>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-2xl p-8">
            <div className="flex items-start gap-4 mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-green-400 to-emerald-400 rounded-lg flex items-center justify-center">
                <GraduationCap className="h-5 w-5 text-white" />
              </div>
              <div>
                <h3 className="mb-1">Bachelor of Business</h3>
                <p className="text-sm text-neutral-600">Business Analytics</p>
                <p className="text-sm text-neutral-600 font-normal">Nanyang Technological University, Singapore</p>
              </div>
            </div>
            <div className="space-y-2 text-sm text-neutral-600">
              <div className="flex items-center gap-2">
                <Award className="h-4 w-4" />
                <span>First-Class Honours</span>
              </div>
              <div className="flex items-center gap-2">
                <Star className="h-4 w-4" />
                <span>Dean's List 21/22, 22/23</span>
              </div>
            </div>
          </div>
        </div>

        <h2 className="mb-8 mt-16 bg-gradient-to-r from-pink-500 via-purple-500 to-violet-500 bg-clip-text text-transparent">
          Some cool stuff I worked on
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div key={index} className="group cursor-pointer flex flex-col">
              <div className="overflow-hidden rounded-xl mb-4 bg-neutral-100 aspect-[4/3]">
                <ImageWithFallback
                  src={project.image}
                  alt={project.name}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </div>
              <div className="flex flex-col flex-1">
                <h3 className="mb-2">{project.name}</h3>
                {project.tech && (
                  <p className="text-xs text-neutral-500 mb-3">{project.tech}</p>
                )}
                <div className="flex flex-wrap gap-2 mb-3">
                  {project.tags.map((tag, idx) => (
                    <span key={idx} className={`inline-block px-2 py-1 text-xs rounded-full ${getTagColor(tag)}`}>
                      {tag}
                    </span>
                  ))}
                </div>
                <p className="text-sm text-neutral-600 mb-3">
                  {project.achievements.join(' ')}
                </p>
                <div className="flex items-center justify-between mt-auto pt-2">
                  <p className="text-xs text-neutral-500">{project.period}</p>
                  {project.githubUrl && (
                    <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="text-sm text-blue-500 hover:underline flex items-center gap-1">
                      <Github className="h-4 w-4" />
                      <span>View on GitHub</span>
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        <h2 className="mb-8 mt-16 bg-gradient-to-r from-pink-500 via-purple-500 to-violet-500 bg-clip-text text-transparent">
          Some Nice Moments
        </h2>

        <div className="space-y-6">
          {competitions.map((comp, index) => {
            const shapes = [
              // Pink/purple badge for 2nd place
              <svg key="shape0" className="w-16 h-16" viewBox="0 0 100 100">
                <circle cx="50" cy="50" r="35" fill="#a855f7" />
                <circle cx="50" cy="50" r="25" fill="#ec4899" />
                <circle cx="50" cy="25" r="8" fill="#fbbf24" />
                <circle cx="75" cy="50" r="8" fill="#fbbf24" />
                <circle cx="50" cy="75" r="8" fill="#fbbf24" />
                <circle cx="25" cy="50" r="8" fill="#fbbf24" />
              </svg>,
              // Pink flower shape for 4th place
              <svg key="shape1" className="w-16 h-16" viewBox="0 0 100 100">
                <circle cx="50" cy="20" r="18" fill="#ec4899" />
                <circle cx="20" cy="50" r="18" fill="#ec4899" />
                <circle cx="80" cy="50" r="18" fill="#ec4899" />
                <circle cx="50" cy="80" r="18" fill="#ec4899" />
                <circle cx="35" cy="35" r="18" fill="#ec4899" />
                <circle cx="65" cy="35" r="18" fill="#ec4899" />
                <circle cx="35" cy="65" r="18" fill="#ec4899" />
                <circle cx="65" cy="65" r="18" fill="#ec4899" />
                <circle cx="50" cy="50" r="20" fill="#a3e635" />
              </svg>,
              // Yellow sun/gear for 1st place
              <svg key="shape2" className="w-16 h-16" viewBox="0 0 100 100">
                <circle cx="50" cy="50" r="35" fill="#eab308" />
                <circle cx="50" cy="10" r="8" fill="#ef4444" />
                <circle cx="50" cy="90" r="8" fill="#ef4444" />
                <circle cx="10" cy="50" r="8" fill="#ef4444" />
                <circle cx="90" cy="50" r="8" fill="#ef4444" />
                <circle cx="20" cy="20" r="8" fill="#ef4444" />
                <circle cx="80" cy="20" r="8" fill="#ef4444" />
                <circle cx="20" cy="80" r="8" fill="#ef4444" />
                <circle cx="80" cy="80" r="8" fill="#ef4444" />
              </svg>,
              // Blue/green hexagon for Top 6
              <svg key="shape3" className="w-16 h-16" viewBox="0 0 100 100">
                <polygon points="50,10 85,30 85,70 50,90 15,70 15,30" fill="#06b6d4" />
                <polygon points="50,25 73,37 73,63 50,75 27,63 27,37" fill="#10b981" />
                <circle cx="50" cy="50" r="12" fill="#f59e0b" />
              </svg>
            ];
            
            return (
              <div key={index} className="flex items-start gap-4 group">
                {/* Fun decorative shape */}
                <div className="flex-shrink-0 transform group-hover:rotate-12 transition-transform duration-300">
                  {shapes[index]}
                </div>
                
                {/* Content */}
                <div className="flex-1 pt-1">
                  <div className="mb-2">
                    <h3 className="inline">{comp.name}</h3>
                    <span className="text-sm text-neutral-400 block sm:inline sm:ml-3 mt-1 sm:mt-0">• {comp.placement}</span>
                  </div>
                  <div className="flex items-center gap-3 flex-wrap">
                    <span className="text-xs text-neutral-500">{comp.period}</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}