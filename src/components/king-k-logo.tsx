interface LogoProps {
  size?: number
  showText?: boolean
  className?: string
}

export default function KingKLogo({ size = 48, showText = true, className = '' }: LogoProps) {
  return (
    <div className={`flex items-center gap-2.5 ${className}`}>
      {/* SVG Mark */}
      <svg
        width={size}
        height={size}
        viewBox="0 0 180 180"
        xmlns="http://www.w3.org/2000/svg"
        aria-label="King K's C and L Logo"
      >
        {/* Background */}
        <rect width="180" height="180" rx="22" fill="#111111" />

        {/* Grass strip */}
        <rect x="0" y="145" width="180" height="35" fill="#1d5c2a" />
        <path d="M0 145 Q22 138 45 145 Q67 152 90 145 Q112 138 135 145 Q157 152 180 145 L180 150 Q157 157 135 150 Q112 143 90 150 Q67 157 45 150 Q22 143 0 150 Z" fill="#246e32" />

        {/* === LAWNMOWER === */}
        {/* Main deck */}
        <rect x="30" y="118" width="122" height="24" rx="7" fill="#4a4a4a" />
        {/* Mower body/engine block */}
        <rect x="52" y="106" width="68" height="18" rx="5" fill="#555" />
        {/* Exhaust pipe */}
        <rect x="112" y="98" width="6" height="14" rx="3" fill="#666" />
        {/* Handle bars - going up to right */}
        <line x1="128" y1="116" x2="148" y2="78" stroke="#777" strokeWidth="5" strokeLinecap="round" />
        <line x1="136" y1="116" x2="156" y2="78" strokeWidth="5" stroke="#777" strokeLinecap="round" />
        {/* Handle crossbar */}
        <line x1="148" y1="78" x2="156" y2="78" stroke="#777" strokeWidth="5" strokeLinecap="round" />
        {/* Wheels */}
        <circle cx="52" cy="144" r="13" fill="#2a2a2a" />
        <circle cx="52" cy="144" r="6" fill="#555" />
        <circle cx="52" cy="144" r="2" fill="#2a2a2a" />
        <circle cx="130" cy="144" r="13" fill="#2a2a2a" />
        <circle cx="130" cy="144" r="6" fill="#555" />
        <circle cx="130" cy="144" r="2" fill="#2a2a2a" />
        {/* Blade grass clippings visual */}
        <path d="M30 130 Q36 126 42 130" stroke="#2D7C3E" strokeWidth="2" fill="none" strokeLinecap="round" />
        <path d="M34 134 Q40 130 46 134" stroke="#2D7C3E" strokeWidth="2" fill="none" strokeLinecap="round" />

        {/* === CHARACTER === */}
        {/* Work boots */}
        <rect x="100" y="108" width="14" height="8" rx="3" fill="#3a2a1a" />
        <rect x="98" y="113" width="20" height="7" rx="3" fill="#2a1a0a" />
        {/* Laces */}
        <line x1="102" y1="113" x2="114" y2="113" stroke="#888" strokeWidth="1" />

        {/* Legs (jeans) */}
        <rect x="102" y="92" width="12" height="20" rx="4" fill="#2d4a7a" />

        {/* Torso / work shirt */}
        <rect x="88" y="68" width="34" height="30" rx="6" fill="#FFB81C" />
        {/* Shirt pocket */}
        <rect x="92" y="74" width="10" height="8" rx="2" fill="#e5a518" />
        {/* Shirt collar */}
        <path d="M100 68 L105 74 L110 68" fill="#e5a518" />

        {/* Left arm - reaching toward handle */}
        <line x1="122" y1="78" x2="140" y2="84" stroke="#7A4528" strokeWidth="9" strokeLinecap="round" />
        {/* Right arm down */}
        <line x1="88" y1="80" x2="78" y2="95" stroke="#7A4528" strokeWidth="9" strokeLinecap="round" />

        {/* === HEAD === */}
        <circle cx="105" cy="52" r="20" fill="#7A4528" />

        {/* === LOCS === */}
        {/* Locs hanging down left side */}
        <path d="M88 48 Q76 60 74 78" stroke="#160800" strokeWidth="4.5" fill="none" strokeLinecap="round" />
        <path d="M90 50 Q80 65 78 84" stroke="#1a0c02" strokeWidth="4" fill="none" strokeLinecap="round" />
        <path d="M92 52 Q84 68 84 88" stroke="#160800" strokeWidth="3.5" fill="none" strokeLinecap="round" />
        {/* Locs hanging down right side */}
        <path d="M122 48 Q130 60 128 76" stroke="#160800" strokeWidth="4.5" fill="none" strokeLinecap="round" />
        <path d="M120 50 Q127 63 124 80" stroke="#1a0c02" strokeWidth="4" fill="none" strokeLinecap="round" />
        {/* Locs going up (natural loc style) */}
        <path d="M96 35 Q90 22 88 12" stroke="#160800" strokeWidth="4.5" fill="none" strokeLinecap="round" />
        <path d="M100 33 Q97 19 96 10" stroke="#1a0c02" strokeWidth="4" fill="none" strokeLinecap="round" />
        <path d="M105 32 Q104 18 104 9" stroke="#160800" strokeWidth="4.5" fill="none" strokeLinecap="round" />
        <path d="M110 33 Q113 19 114 10" stroke="#1a0c02" strokeWidth="4" fill="none" strokeLinecap="round" />
        <path d="M115 35 Q120 22 122 12" stroke="#160800" strokeWidth="4.5" fill="none" strokeLinecap="round" />

        {/* === GLASSES === */}
        {/* Left lens */}
        <rect x="93" y="49" width="13" height="9" rx="3" fill="none" stroke="#1a1a1a" strokeWidth="2" />
        {/* Right lens */}
        <rect x="108" y="49" width="13" height="9" rx="3" fill="none" stroke="#1a1a1a" strokeWidth="2" />
        {/* Bridge */}
        <line x1="106" y1="53.5" x2="108" y2="53.5" stroke="#1a1a1a" strokeWidth="1.8" />
        {/* Temple left */}
        <line x1="93" y1="53.5" x2="89" y2="53.5" stroke="#1a1a1a" strokeWidth="1.8" />
        {/* Temple right */}
        <line x1="121" y1="53.5" x2="125" y2="53.5" stroke="#1a1a1a" strokeWidth="1.8" />
        {/* Lens tint */}
        <rect x="93" y="49" width="13" height="9" rx="3" fill="#1a1a1a" fillOpacity="0.12" />
        <rect x="108" y="49" width="13" height="9" rx="3" fill="#1a1a1a" fillOpacity="0.12" />

        {/* Smile */}
        <path d="M99 63 Q105 68 111 63" stroke="#5C3317" strokeWidth="2.2" fill="none" strokeLinecap="round" />

        {/* Nose */}
        <path d="M103 57 Q101 61 104 62 Q107 63 109 61 Q112 57 110 57" fill="#5C3317" fillOpacity="0.4" />

        {/* === CROWN (King) === */}
        <path d="M86 33 L90 18 L97 28 L105 14 L113 28 L120 18 L124 33 Z" fill="#FFD700" />
        <path d="M86 33 L124 33 L122 38 L88 38 Z" fill="#FFD700" />
        {/* Crown gems */}
        <circle cx="90" cy="18" r="3" fill="#e63946" />
        <circle cx="105" cy="14" r="3.5" fill="#e63946" />
        <circle cx="120" cy="18" r="3" fill="#e63946" />
        {/* Crown highlight */}
        <path d="M88 33 L92 20 L97 28 L105 15 L113 28 L118 20 L122 33" stroke="#FFB81C" strokeWidth="1" fill="none" opacity="0.5" />
      </svg>

      {showText && (
        <div className="flex flex-col leading-none">
          <span className="font-bold text-primary" style={{ fontSize: size * 0.33 }}>
            King K&apos;s
          </span>
          <span className="font-medium text-muted-foreground" style={{ fontSize: size * 0.2 }}>
            C & L LLC
          </span>
        </div>
      )}
    </div>
  )
}
