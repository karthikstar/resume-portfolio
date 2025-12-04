import { Mail, Linkedin, Github, Coffee } from "lucide-react";

export function Contact() {
  return (
    <section className="pt-0 pb-16 px-6 bg-white">
      <div className="max-w-6xl mx-auto text-center">
        <div className="inline-flex items-center justify-center gap-3 sm:gap-4 mb-10 group cursor-pointer">
          {/* Coffee cup with animated steam */}
          <div className="flex items-center">
            <svg className="w-16 h-16 sm:w-20 sm:h-20" viewBox="0 0 100 100" fill="none">
              {/* Steam animations */}
              <path 
                d="M 35 20 Q 35 10, 35 20 T 35 20" 
                stroke="#cbd5e1" 
                strokeWidth="3" 
                strokeLinecap="round" 
                fill="none"
                className="origin-bottom animate-[wave_1s_ease-in-out_infinite]"
                style={{ animationDelay: '0s' }}
              />
              <path 
                d="M 50 15 Q 50 5, 50 15 T 50 15" 
                stroke="#cbd5e1" 
                strokeWidth="3" 
                strokeLinecap="round" 
                fill="none"
                className="origin-bottom animate-[wave_1s_ease-in-out_infinite]"
                style={{ animationDelay: '0.2s' }}
              />
              <path 
                d="M 65 20 Q 65 10, 65 20 T 65 20" 
                stroke="#cbd5e1" 
                strokeWidth="3" 
                strokeLinecap="round" 
                fill="none"
                className="origin-bottom animate-[wave_1s_ease-in-out_infinite]"
                style={{ animationDelay: '0.4s' }}
              />
              
              {/* Cup body - gradient from pink to purple */}
              <defs>
                <linearGradient id="cupGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#ec4899" />
                  <stop offset="100%" stopColor="#a855f7" />
                </linearGradient>
              </defs>
              <path 
                d="M 28 40 L 32 75 C 32 78, 35 80, 38 80 L 62 80 C 65 80, 68 78, 68 75 L 72 40 Z" 
                fill="url(#cupGradient)" 
              />
              
              {/* Coffee liquid */}
              <ellipse cx="50" cy="40" rx="22" ry="4" fill="#78350f"/>
              
              {/* Cup handle */}
              <path 
                d="M 72 50 Q 82 50, 82 60 Q 82 70, 72 70" 
                stroke="url(#cupGradient)" 
                strokeWidth="4" 
                fill="none" 
                strokeLinecap="round"
              />
            </svg>
          </div>
          <h1 className="text-lg sm:text-3xl bg-gradient-to-r from-pink-500 via-purple-500 to-violet-500 bg-clip-text text-transparent">Wanna have a coffee chat?</h1>
        </div>

        <div className="flex flex-row items-center justify-center gap-4 sm:gap-8">
          {/* Email */}
          <a 
            href="mailto:elkarthi2000@gmail.com" 
            className="group flex flex-col items-center gap-2 hover:scale-105 transition-transform duration-300"
          >
            <div className="relative">
              <svg className="w-16 h-16 sm:w-20 sm:h-20" viewBox="0 0 100 100">
                <circle cx="50" cy="50" r="40" fill="#ec4899" />
                <circle cx="30" cy="30" r="12" fill="#f472b6" />
                <circle cx="70" cy="30" r="12" fill="#f472b6" />
                <circle cx="30" cy="70" r="12" fill="#f472b6" />
                <circle cx="70" cy="70" r="12" fill="#f472b6" />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center">
                <Mail className="h-6 w-6 sm:h-8 sm:w-8 text-white" />
              </div>
            </div>
            <span className="text-xs sm:text-sm">Email</span>
          </a>

          {/* LinkedIn */}
          <a 
            href="https://www.linkedin.com/in/elangovan-karthikeyan-b3675a147/" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="group flex flex-col items-center gap-2 hover:scale-105 transition-transform duration-300"
          >
            <div className="relative">
              <svg className="w-16 h-16 sm:w-20 sm:h-20" viewBox="0 0 100 100">
                <rect x="15" y="15" width="70" height="70" rx="12" fill="#3b82f6" />
                <circle cx="25" cy="25" r="8" fill="#60a5fa" />
                <circle cx="75" cy="25" r="8" fill="#60a5fa" />
                <circle cx="25" cy="75" r="8" fill="#60a5fa" />
                <circle cx="75" cy="75" r="8" fill="#60a5fa" />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center">
                <Linkedin className="h-6 w-6 sm:h-8 sm:w-8 text-white" />
              </div>
            </div>
            <span className="text-xs sm:text-sm">LinkedIn</span>
          </a>

          {/* GitHub */}
          <a 
            href="https://github.com/karthikstar" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="group flex flex-col items-center gap-2 hover:scale-105 transition-transform duration-300"
          >
            <div className="relative">
              <svg className="w-16 h-16 sm:w-20 sm:h-20" viewBox="0 0 100 100">
                <polygon points="50,15 61,35 83,38 66,54 70,76 50,65 30,76 34,54 17,38 39,35" fill="#8b5cf6" />
                <circle cx="50" cy="50" r="18" fill="#a78bfa" />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center">
                <Github className="h-6 w-6 sm:h-8 sm:w-8 text-white" />
              </div>
            </div>
            <span className="text-xs sm:text-sm">GitHub</span>
          </a>
        </div>

        <div className="text-center mt-12 text-sm text-neutral-500">
          <p>© 2025 Elangovan Karthikeyan</p>
        </div>
      </div>
    </section>
  );
}