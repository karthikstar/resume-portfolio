export function EngineerCharacter() {
  return (
    <svg viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
      {/* Head */}
      <circle cx="100" cy="70" r="35" fill="#F4A460" stroke="#8B4513" strokeWidth="2"/>
      
      {/* Hair - messy developer hair */}
      <path d="M 75 50 Q 70 38 75 33 Q 78 28 85 30 L 88 25 Q 95 22 100 24 L 102 20 Q 108 22 112 25 L 115 30 Q 122 28 125 33 Q 130 38 125 50" fill="#5C4033" stroke="#3D2817" strokeWidth="2"/>
      
      {/* Ears */}
      <ellipse cx="68" cy="70" rx="8" ry="12" fill="#E39450"/>
      <ellipse cx="132" cy="70" rx="8" ry="12" fill="#E39450"/>
      
      {/* Eyes - focused */}
      <circle cx="88" cy="68" r="4" fill="#2C1810"/>
      <circle cx="112" cy="68" r="4" fill="#2C1810"/>
      <circle cx="90" cy="66" r="1.5" fill="#fff"/>
      <circle cx="114" cy="66" r="1.5" fill="#fff"/>
      
      {/* Eyebrows - concentrated */}
      <path d="M 82 58 L 94 60" stroke="#5C4033" strokeWidth="2.5" strokeLinecap="round"/>
      <path d="M 106 60 L 118 58" stroke="#5C4033" strokeWidth="2.5" strokeLinecap="round"/>
      
      {/* Mouth - slight smile */}
      <path d="M 92 82 Q 100 85 108 82" stroke="#8B4513" strokeWidth="2" fill="none" strokeLinecap="round"/>
      
      {/* Cheeks */}
      <circle cx="78" cy="78" r="6" fill="#FF9999" opacity="0.5"/>
      <circle cx="122" cy="78" r="6" fill="#FF9999" opacity="0.5"/>
      
      {/* Body - Hoodie */}
      <rect x="70" y="100" width="60" height="50" rx="8" fill="#1E293B" stroke="#0F172A" strokeWidth="2"/>
      
      {/* Hoodie strings */}
      <circle cx="90" cy="105" r="2" fill="#64748B"/>
      <circle cx="110" cy="105" r="2" fill="#64748B"/>
      <path d="M 90 105 Q 95 110 100 108 Q 105 110 110 105" stroke="#64748B" strokeWidth="1.5" fill="none"/>
      
      {/* Code symbol on hoodie */}
      <text x="92" y="130" fontSize="16" fill="#3B82F6" fontFamily="monospace" fontWeight="bold">{"</>"}</text>
      
      {/* Arms */}
      <rect x="50" y="105" width="20" height="40" rx="10" fill="#F4A460" stroke="#8B4513" strokeWidth="2"/>
      <rect x="130" y="105" width="20" height="40" rx="10" fill="#F4A460" stroke="#8B4513" strokeWidth="2"/>
      
      {/* Laptop */}
      <rect x="75" y="145" width="50" height="35" rx="2" fill="#374151" stroke="#1F2937" strokeWidth="2"/>
      
      {/* Laptop screen */}
      <rect x="78" y="148" width="44" height="25" rx="1" fill="#1E3A8A"/>
      
      {/* Code on screen */}
      <line x1="82" y1="153" x2="95" y2="153" stroke="#10B981" strokeWidth="1.5" strokeLinecap="round"/>
      <line x1="82" y1="158" x2="110" y2="158" stroke="#3B82F6" strokeWidth="1.5" strokeLinecap="round"/>
      <line x1="82" y1="163" x2="105" y2="163" stroke="#8B5CF6" strokeWidth="1.5" strokeLinecap="round"/>
      <line x1="82" y1="168" x2="100" y2="168" stroke="#EC4899" strokeWidth="1.5" strokeLinecap="round"/>
      
      {/* Laptop keyboard area */}
      <rect x="78" y="173" width="44" height="5" fill="#4B5563"/>
      
      {/* Coffee cup */}
      <ellipse cx="145" cy="160" rx="8" ry="3" fill="#6B4423"/>
      <path d="M 137 160 L 137 170 Q 137 175 145 175 Q 153 175 153 170 L 153 160" fill="#8B5A3C" stroke="#6B4423" strokeWidth="2"/>
      <path d="M 153 163 L 158 163 Q 161 163 161 166 Q 161 169 158 169 L 153 169" fill="none" stroke="#6B4423" strokeWidth="2"/>
      
      {/* Steam from coffee */}
      <path d="M 142 155 Q 141 150 142 148" stroke="#94A3B8" strokeWidth="1.5" fill="none" strokeLinecap="round" opacity="0.6"/>
      <path d="M 148 155 Q 149 150 148 148" stroke="#94A3B8" strokeWidth="1.5" fill="none" strokeLinecap="round" opacity="0.6"/>
      
      {/* Legs */}
      <rect x="80" y="150" width="15" height="35" rx="7" fill="#475569" stroke="#334155" strokeWidth="2"/>
      <rect x="105" y="150" width="15" height="35" rx="7" fill="#475569" stroke="#334155" strokeWidth="2"/>
      
      {/* Shoes - sneakers */}
      <ellipse cx="87.5" cy="185" rx="11" ry="6" fill="#EF4444" stroke="#B91C1C" strokeWidth="1.5"/>
      <ellipse cx="112.5" cy="185" rx="11" ry="6" fill="#EF4444" stroke="#B91C1C" strokeWidth="1.5"/>
      <line x1="82" y1="185" x2="93" y2="185" stroke="#fff" strokeWidth="1"/>
      <line x1="107" y1="185" x2="118" y2="185" stroke="#fff" strokeWidth="1"/>
    </svg>
  );
}