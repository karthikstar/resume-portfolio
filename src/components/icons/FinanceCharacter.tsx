export function FinanceCharacter() {
  return (
    <svg viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
      {/* Head */}
      <circle cx="100" cy="70" r="35" fill="#F4A460" stroke="#8B4513" strokeWidth="2"/>
      
      {/* Hair */}
      <path d="M 75 50 Q 70 40 75 35 Q 80 30 90 32 Q 100 25 110 32 Q 120 30 125 35 Q 130 40 125 50" fill="#5C4033" stroke="#3D2817" strokeWidth="2"/>
      
      {/* Ears */}
      <ellipse cx="68" cy="70" rx="8" ry="12" fill="#E39450"/>
      <ellipse cx="132" cy="70" rx="8" ry="12" fill="#E39450"/>
      
      {/* Eyes */}
      <circle cx="88" cy="68" r="4" fill="#2C1810"/>
      <circle cx="112" cy="68" r="4" fill="#2C1810"/>
      <circle cx="90" cy="66" r="1.5" fill="#fff"/>
      <circle cx="114" cy="66" r="1.5" fill="#fff"/>
      
      {/* Eyebrows */}
      <path d="M 82 60 Q 88 58 94 60" stroke="#5C4033" strokeWidth="2" fill="none" strokeLinecap="round"/>
      <path d="M 106 60 Q 112 58 118 60" stroke="#5C4033" strokeWidth="2" fill="none" strokeLinecap="round"/>
      
      {/* Mouth */}
      <path d="M 92 82 Q 100 86 108 82" stroke="#8B4513" strokeWidth="2" fill="none" strokeLinecap="round"/>
      
      {/* Cheeks */}
      <circle cx="78" cy="78" r="6" fill="#FF9999" opacity="0.5"/>
      <circle cx="122" cy="78" r="6" fill="#FF9999" opacity="0.5"/>
      
      {/* Body - Suit */}
      <rect x="70" y="100" width="60" height="50" rx="8" fill="#2C5F8D" stroke="#1E4A6B" strokeWidth="2"/>
      
      {/* Tie */}
      <path d="M 100 100 L 95 110 L 100 130 L 105 110 Z" fill="#C41E3A" stroke="#8B1A2D" strokeWidth="1.5"/>
      
      {/* Arms */}
      <rect x="50" y="105" width="20" height="40" rx="10" fill="#F4A460" stroke="#8B4513" strokeWidth="2"/>
      <rect x="130" y="105" width="20" height="40" rx="10" fill="#F4A460" stroke="#8B4513" strokeWidth="2"/>
      
      {/* Chart in hand */}
      <rect x="135" y="115" width="30" height="35" rx="2" fill="#fff" stroke="#333" strokeWidth="1.5"/>
      
      {/* Upward trending line chart */}
      <polyline points="140,140 145,135 150,138 155,128 160,130" stroke="#10B981" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
      
      {/* Arrow up */}
      <path d="M 160 130 L 158 132 M 160 130 L 162 132" stroke="#10B981" strokeWidth="2" strokeLinecap="round"/>
      
      {/* Dollar sign in other hand */}
      <text x="54" y="132" fontSize="20" fill="#10B981" fontWeight="bold">$</text>
      
      {/* Legs */}
      <rect x="80" y="150" width="15" height="35" rx="7" fill="#2C5F8D" stroke="#1E4A6B" strokeWidth="2"/>
      <rect x="105" y="150" width="15" height="35" rx="7" fill="#2C5F8D" stroke="#1E4A6B" strokeWidth="2"/>
      
      {/* Shoes */}
      <ellipse cx="87.5" cy="185" rx="10" ry="6" fill="#4A4A4A" stroke="#2C2C2C" strokeWidth="1.5"/>
      <ellipse cx="112.5" cy="185" rx="10" ry="6" fill="#4A4A4A" stroke="#2C2C2C" strokeWidth="1.5"/>
    </svg>
  );
}
