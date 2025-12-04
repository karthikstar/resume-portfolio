import { Github, Linkedin, Mail, Globe } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { motion } from "motion/react";
import { useState, useEffect } from "react";
import profileImage from "figma:asset/0b254ba9c66488d186a91f3394c2008c564c5f7d.png";

export function Hero() {
  const text = "Hello there,\nI'm Karthik";
  const [displayedText, setDisplayedText] = useState("");
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    if (currentIndex < text.length) {
      const timeout = setTimeout(() => {
        setDisplayedText(text.slice(0, currentIndex + 1));
        setCurrentIndex(prev => prev + 1);
      }, 100);
      return () => clearTimeout(timeout);
    }
  }, [currentIndex, text]);

  return (
    <section className="bg-white">
      <div className="max-w-6xl mx-auto px-6 py-8">
        {/* Header with Navigation */}
        <div className="flex items-center justify-between mb-16">
          <div className="flex items-center gap-3">
            <motion.div 
              className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full" 
              animate={{ 
                scale: [1, 1.15, 1],
                background: [
                  "linear-gradient(to bottom right, rgb(59, 130, 246), rgb(168, 85, 247))",
                  "linear-gradient(to bottom right, rgb(168, 85, 247), rgb(236, 72, 153))",
                  "linear-gradient(to bottom right, rgb(59, 130, 246), rgb(168, 85, 247))"
                ]
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            />
            <span className="text-lg">Elangovan Karthikeyan</span>
          </div>
          <div className="flex gap-1 md:gap-2 bg-neutral-100 rounded-full px-2 md:px-3 py-1.5 md:py-2">
            <a href="#experience" className="px-2 md:px-4 py-1 rounded-full hover:bg-white transition-colors text-xs md:text-sm">
              Work
            </a>
            <a href="#education" className="px-2 md:px-4 py-1 rounded-full hover:bg-white transition-colors text-xs md:text-sm">
              About
            </a>
          </div>
        </div>

        {/* Main Hero Content */}
        <div className="grid md:grid-cols-2 gap-6 items-center mb-12">
          {/* Left Column */}
          <div>
            {/* Animated Shapes */}
            <div className="flex gap-3 mb-8 relative h-16">
              <motion.div 
                className="w-14 h-14 bg-gradient-to-br from-lime-400 to-lime-500 rounded-full absolute"
                animate={{ 
                  y: [0, -8, 0],
                  rotate: [0, 5, 0]
                }}
                transition={{ 
                  duration: 3,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              />
              <motion.div 
                className="w-14 h-14 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full absolute left-16"
                style={{ 
                  clipPath: "polygon(50% 0%, 61% 35%, 98% 35%, 68% 57%, 79% 91%, 50% 70%, 21% 91%, 32% 57%, 2% 35%, 39% 35%)"
                }}
                animate={{ 
                  y: [0, -12, 0],
                  rotate: [0, -5, 0]
                }}
                transition={{ 
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 0.5
                }}
              />
              <motion.div 
                className="w-14 h-14 bg-gradient-to-br from-yellow-400 to-yellow-500 rounded-full absolute left-32 border-4 border-orange-400"
                animate={{ 
                  y: [0, -10, 0],
                  scale: [1, 1.05, 1]
                }}
                transition={{ 
                  duration: 3.5,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 1
                }}
              />
              <motion.div 
                className="w-14 h-14 bg-gradient-to-br from-orange-400 to-orange-500 absolute left-48"
                style={{
                  clipPath: "polygon(50% 0%, 65% 35%, 100% 50%, 65% 65%, 50% 100%, 35% 65%, 0% 50%, 35% 35%)"
                }}
                animate={{ 
                  y: [0, -7, 0],
                  rotate: [0, 15, 0]
                }}
                transition={{ 
                  duration: 4.5,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 1.5
                }}
              />
            </div>
            
            <h1 className="mb-6 text-5xl md:text-6xl min-h-[140px]">
              {displayedText.split("\n").map((line, lineIndex) => (
                <span key={lineIndex}>
                  {line}
                  {lineIndex < displayedText.split("\n").length - 1 && <br />}
                </span>
              ))}
              {currentIndex < text.length && (
                <span className="inline-block w-1 h-12 bg-neutral-800 ml-1 animate-pulse"></span>
              )}
            </h1>
            
            <div className="text-neutral-500 mb-8">
              <p>NTU Computer Science &</p>
              <p>Business Double Degree Student</p>
            </div>
            
            <div className="flex gap-4 text-neutral-400">
              <a href="mailto:elkarthi2000@gmail.com" className="hover:text-neutral-600 transition-colors">
                elkarthi2000@gmail.com
              </a>
              <a href="https://www.linkedin.com/in/elangovan-karthikeyan-b3675a147/" target="_blank" rel="noopener noreferrer" className="hover:text-neutral-600 transition-colors">
                <Linkedin className="h-5 w-5" />
              </a>
              <a href="https://github.com/karthikstar" target="_blank" rel="noopener noreferrer" className="hover:text-neutral-600 transition-colors">
                <Github className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Right Column */}
          <div className="flex gap-4 items-start">
            {/* Profile Picture */}
            <div className="bg-gradient-to-br from-cyan-400 via-blue-500 to-purple-500 rounded-2xl p-1.5 flex-shrink-0 animate-gradient-flow bg-[length:200%_200%]">
              <ImageWithFallback
                src={profileImage}
                alt="Elangovan Karthikeyan"
                className="w-32 h-40 object-cover rounded-xl"
              />
            </div>

            {/* Hey Guess Who Box */}
            <div className="flex-1">
              <h3 className="mb-3">So, What am I up to?</h3>
              <p className="text-sm text-neutral-600 leading-relaxed">
                I turn messy problems into user-centric solutions, whether it's in markets, platform strategy, engineering, or data. If something's broken, slow, or overly complicated, chances are I'll try to fix it!
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
