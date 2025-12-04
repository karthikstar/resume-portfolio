export function ProductCharacter() {
  return (
    <svg viewBox="0 0 200 200" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
      {/* Lightbulb above head */}
      <circle cx="100" cy="25" r="12" fill="#FCD34D" stroke="#F59E0B" strokeWidth="2"/>
      <path d="M 95 37 L 95 42 L 105 42 L 105 37" fill="#D1D5DB" stroke="#9CA3AF" strokeWidth="1.5"/>
      <rect x="97" y="42" width="6" height="3" fill="#6B7280"/>
      
      {/* Light rays */}
      <line x1="85" y1="20" x2="80" y2="15" stroke="#FCD34D" strokeWidth="2" strokeLinecap="round"/>
      <line x1="115" y1="20" x2="120" y2="15" stroke="#FCD34D" strokeWidth="2" strokeLinecap="round"/>
      <line x1="90" y1="12" x2="85" y2="7" stroke="#FCD34D" strokeWidth="2" strokeLinecap="round"/>
      <line x1="110" y1="12" x2="115" y2="7" stroke="#FCD34D" strokeWidth="2" strokeLinecap="round"/>
      
      {/* Head */}
      <circle cx="100" cy="75" r="35" fill="#F4A460" stroke="#8B4513" strokeWidth="2"/>
      
      {/* Hair */}
      <path d="M 75 55 Q 70 45 75 40 Q 80 35 90 37 Q 100 30 110 37 Q 120 35 125 40 Q 130 45 125 55" fill="#5C4033" stroke="#3D2817" strokeWidth="2"/>
      
      {/* Ears */}
      <ellipse cx="68" cy="75" rx="8" ry="12" fill="#E39450"/>
      <ellipse cx="132" cy="75" rx="8" ry="12" fill="#E39450"/>
      
      {/* Glasses */}
      <circle cx="88" cy="73" r="10" fill="none" stroke="#4A4A4A" strokeWidth="2"/>
      <circle cx="112" cy="73" r="10" fill="none" stroke="#4A4A4A" strokeWidth="2"/>
      <line x1="98" y1="73" x2="102" y2="73" stroke="#4A4A4A" strokeWidth="2"/>
      
      {/* Eyes behind glasses */}
      <circle cx="88" cy="73" r="4" fill="#2C1810"/>
      <circle cx="112" cy="73" r="4" fill="#2C1810"/>
      <circle cx="90" cy="71" r="1.5" fill="#fff"/>
      <circle cx="114" cy="71" r="1.5" fill="#fff"/>
      
      {/* Mouth - thinking */}
      <path d="M 90 87 Q 100 89 110 87" stroke="#8B4513" strokeWidth="2" fill="none" strokeLinecap="round"/>
      
      {/* Cheeks */}
      <circle cx="78" cy="83" r="6" fill="#FF9999" opacity="0.5"/>
      <circle cx="122" cy="83" r="6" fill="#FF9999" opacity="0.5"/>
      
      {/* Body - Casual shirt */}
      <rect x="70" y="105" width="60" height="50" rx="8" fill="#A855F7" stroke="#7C3AED" strokeWidth="2"/>
      
      {/* Pocket with pen */}
      <rect x="75" y="115" width="15" height="18" rx="2" fill="#9333EA" stroke="#6B21A8" strokeWidth="1"/>
      <rect x="78" y="112" width="3" height="10" rx="1" fill="#3B82F6"/>
      <circle cx="79.5" cy="110" r="1.5" fill="#60A5FA"/>
      
      {/* Arms */}
      <rect x="50" y="110" width="20" height="40" rx="10" fill="#F4A460" stroke="#8B4513" strokeWidth="2"/>
      <rect x="130" y="110" width="20" height="40" rx="10" fill="#F4A460" stroke="#8B4513" strokeWidth="2"/>
      
      {/* Blueprint/paper in hand */}
      <rect x="30" y="120" width="25" height="35" rx="2" fill="#E0F2FE" stroke="#0284C7" strokeWidth="1.5"/>
      
      {/* Sketch lines on paper */}
      <line x1="35" y1="128" x2="50" y2="128" stroke="#0284C7" strokeWidth="1.5" strokeLinecap="round"/>
      <rect x="35" y="133" width="12" height="12" rx="2" fill="none" stroke="#0284C7" strokeWidth="1.5"/>
      <line x1="35" y1="150" x2="50" y2="150" stroke="#0284C7" strokeWidth="1" strokeLinecap="round"/>
      
      {/* Finger pointing/thinking gesture */}
      <circle cx="140" cy="100" r="6" fill="#F4A460" stroke="#8B4513" strokeWidth="2"/>
      
      {/* Legs */}
      <rect x="80" y="155" width="15" height="35" rx="7" fill="#64748B" stroke="#475569" strokeWidth="2"/>
      <rect x="105" y="155" width="15" height="35" rx="7" fill="#64748B" stroke="#475569" strokeWidth="2"/>
      
      {/* Shoes */}
      <ellipse cx="87.5" cy="190" rx="10" ry="6" fill="#DC2626" stroke="#991B1B" strokeWidth="1.5"/>
      <ellipse cx="112.5" cy="190" rx="10" ry="6" fill="#DC2626" stroke="#991B1B" strokeWidth="1.5"/>
    </svg>
  );
}
