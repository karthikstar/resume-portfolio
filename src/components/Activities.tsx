export function Activities() {
  const activities = [
    {
      title: "Product Management Experience (PME)",
      period: "2025",
      year: 2025,
      description: "Mentored by VP-level PMs (CMB, Meta, ShopBack) with hands-on training in product discovery, problem-solving, and AI-driven product development.",
      shape: "hexagon",
      colors: { primary: "#ec4899", secondary: "#f472b6" }
    },
    {
      title: "NBS Mentoring Society — Mentor",
      period: "2024–2025",
      year: 2024,
      description: "Guided junior students on academics, internships, and navigating university life.",
      shape: "diamond",
      colors: { primary: "#a855f7", secondary: "#c084fc" }
    },
    {
      title: "NTU MJ — EXCO Member",
      period: "2023–2024",
      year: 2023,
      description: "Secured external sponsorships to support and fund major dance club events.",
      shape: "star",
      colors: { primary: "#8b5cf6", secondary: "#a78bfa" }
    },
    {
      title: "NBS Business Analytics Club — Training Director",
      period: "2022–2023",
      year: 2022,
      description: "Organised hackathons and workshops to upskill students in analytics, data visualisation, and business tools.",
      shape: "circle",
      colors: { primary: "#3b82f6", secondary: "#60a5fa" }
    },
    {
      title: "NTU Student Union U-Shop — Human Resource Director",
      period: "2022–2023",
      year: 2022,
      description: "Led recruitment and helped run school-wide events to promote and sell official NTU merchandise.",
      shape: "triangle",
      colors: { primary: "#06b6d4", secondary: "#22d3ee" }
    }
  ];

  const renderShape = (shape: string, colors: { primary: string, secondary: string }, index: number) => {
    const baseClasses = "group-hover:scale-110 group-hover:rotate-12 transition-all duration-500";
    
    switch(shape) {
      case "hexagon":
        return (
          <svg className={`w-full h-full ${baseClasses}`} viewBox="0 0 100 100">
            <defs>
              <linearGradient id={`gradient-${index}`} x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor={colors.primary} />
                <stop offset="100%" stopColor={colors.secondary} />
              </linearGradient>
            </defs>
            <polygon 
              points="50,5 90,27.5 90,72.5 50,95 10,72.5 10,27.5" 
              fill={`url(#gradient-${index})`}
            />
            <circle cx="30" cy="35" r="8" fill="white" fillOpacity="0.3" />
            <circle cx="70" cy="65" r="6" fill="white" fillOpacity="0.3" />
          </svg>
        );
      
      case "diamond":
        return (
          <svg className={`w-full h-full ${baseClasses}`} viewBox="0 0 100 100">
            <defs>
              <linearGradient id={`gradient-${index}`} x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor={colors.primary} />
                <stop offset="100%" stopColor={colors.secondary} />
              </linearGradient>
            </defs>
            <polygon 
              points="50,10 85,50 50,90 15,50" 
              fill={`url(#gradient-${index})`}
            />
            <circle cx="35" cy="40" r="7" fill="white" fillOpacity="0.3" />
            <circle cx="65" cy="60" r="5" fill="white" fillOpacity="0.3" />
          </svg>
        );
      
      case "star":
        return (
          <svg className={`w-full h-full ${baseClasses}`} viewBox="0 0 100 100">
            <defs>
              <linearGradient id={`gradient-${index}`} x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor={colors.primary} />
                <stop offset="100%" stopColor={colors.secondary} />
              </linearGradient>
            </defs>
            <polygon 
              points="50,5 61,35 92,35 67,55 78,85 50,65 22,85 33,55 8,35 39,35" 
              fill={`url(#gradient-${index})`}
            />
            <circle cx="40" cy="45" r="6" fill="white" fillOpacity="0.3" />
            <circle cx="60" cy="55" r="4" fill="white" fillOpacity="0.3" />
          </svg>
        );
      
      case "circle":
        return (
          <svg className={`w-full h-full ${baseClasses}`} viewBox="0 0 100 100">
            <defs>
              <linearGradient id={`gradient-${index}`} x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor={colors.primary} />
                <stop offset="100%" stopColor={colors.secondary} />
              </linearGradient>
            </defs>
            <circle cx="50" cy="50" r="45" fill={`url(#gradient-${index})`} />
            <circle cx="35" cy="40" r="8" fill="white" fillOpacity="0.3" />
            <circle cx="65" cy="60" r="6" fill="white" fillOpacity="0.3" />
            <circle cx="50" cy="30" r="5" fill="white" fillOpacity="0.3" />
          </svg>
        );
      
      case "triangle":
        return (
          <svg className={`w-full h-full ${baseClasses}`} viewBox="0 0 100 100">
            <defs>
              <linearGradient id={`gradient-${index}`} x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor={colors.primary} />
                <stop offset="100%" stopColor={colors.secondary} />
              </linearGradient>
            </defs>
            <polygon 
              points="50,10 90,85 10,85" 
              fill={`url(#gradient-${index})`}
            />
            <circle cx="50" cy="40" r="7" fill="white" fillOpacity="0.3" />
            <circle cx="40" cy="60" r="5" fill="white" fillOpacity="0.3" />
          </svg>
        );
      
      default:
        return null;
    }
  };

  return (
    <section className="py-12 px-6 bg-white">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-left mb-16 bg-gradient-to-r from-pink-500 via-purple-500 to-violet-500 bg-clip-text text-transparent">
          Other things I've been up to
        </h2>
        
        {/* Vertical Timeline */}
        <div className="relative max-w-4xl mx-auto">
          {/* Vertical gradient line */}
          <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-0.5 md:w-1 bg-gradient-to-b from-pink-500 via-purple-500 to-violet-500 rounded-full" />
          
          {/* Activities */}
          <div className="space-y-12">
            {activities.map((activity, index) => {
              const isLeft = index % 2 === 0;
              
              return (
                <div
                  key={index}
                  className={`relative flex items-start gap-6 md:gap-8 animate-fade-in-up ${
                    isLeft ? 'md:flex-row' : 'md:flex-row-reverse'
                  } flex-row`}
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  {/* Content */}
                  <div className={`flex-1 ${isLeft ? 'md:text-right md:pr-8' : 'md:text-left md:pl-8'} text-left pl-16 md:pl-0`}>
                    <div className="inline-block">
                      <p className="text-xs md:text-sm mb-2" style={{ 
                        background: `linear-gradient(135deg, ${activity.colors.primary}, ${activity.colors.secondary})`,
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent',
                        backgroundClip: 'text'
                      }}>
                        {activity.period}
                      </p>
                      <h3 className="mb-2 text-sm md:text-base text-neutral-800">{activity.title}</h3>
                      <p className="text-xs md:text-sm text-neutral-600 max-w-sm">
                        {activity.description}
                      </p>
                    </div>
                  </div>
                  
                  {/* Icon in center */}
                  <div className="absolute left-0 md:left-1/2 md:-translate-x-1/2 -translate-y-0 group">
                    <div className="w-12 h-12 md:w-16 md:h-16 hover:scale-110 hover:rotate-12 transition-all duration-500">
                      {renderShape(activity.shape, activity.colors, index)}
                    </div>
                  </div>
                  
                  {/* Spacer for other side on desktop */}
                  <div className="flex-1 hidden md:block" />
                </div>
              );
            })}
          </div>
        </div>
      </div>
      
      <style jsx>{`
        @keyframes fade-in-up {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        .animate-fade-in-up {
          animation: fade-in-up 0.6s ease-out forwards;
          opacity: 0;
        }
      `}</style>
    </section>
  );
}