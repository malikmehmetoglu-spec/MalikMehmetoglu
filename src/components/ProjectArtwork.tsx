import { DesignProject } from '../data/portfolioData';

interface ProjectArtworkProps {
  theme: DesignProject['visualTheme'];
  variant?: 'final' | 'before';
  className?: string;
  coverImage?: string;
  title?: string;
}

/**
 * Bespoke art-directed SVG/CSS compositions for each design exhibition piece
 * and real high-resolution Behance cover photography when provided.
 */
export function ProjectArtwork({
  theme,
  variant = 'final',
  className = '',
  coverImage,
  title,
}: ProjectArtworkProps) {
  if (coverImage && variant === 'final') {
    return (
      <div className={`relative w-full h-full bg-[#0C0805] overflow-hidden select-none ${className}`}>
        <img
          src={coverImage}
          alt={title ?? 'Design project cover'}
          referrerPolicy="no-referrer"
          loading="lazy"
          decoding="async"
          className="w-full h-full object-cover select-none"
        />
      </div>
    );
  }
  if (theme === 'tayarat-waraq') {
    if (variant === 'before') {
      return (
        <div className={`relative w-full h-full bg-[#130E0A] overflow-hidden select-none ${className}`}>
          {/* Architectural A4 baseline wireframe grid */}
          <svg viewBox="0 0 640 420" className="w-full h-full" preserveAspectRatio="xMidYMid slice">
            <defs>
              <pattern id="twGrid" width="24" height="24" patternUnits="userSpaceOnUse">
                <path d="M 24 0 L 0 0 0 24" fill="none" stroke="rgba(255,179,71,0.12)" strokeWidth="0.7" />
              </pattern>
            </defs>
            <rect width="640" height="420" fill="url(#twGrid)" />
            {/* A4 Magazine Sheet Wireframe */}
            <rect x="195" y="34" width="250" height="352" fill="#0B0704" stroke="#F59E0B" strokeWidth="1.2" strokeDasharray="5 4" />
            <line x1="220" y1="34" x2="220" y2="386" stroke="rgba(255,209,102,0.22)" strokeWidth="0.8" />
            <line x1="420" y1="34" x2="420" y2="386" stroke="rgba(255,209,102,0.22)" strokeWidth="0.8" />
            <line x1="195" y1="112" x2="445" y2="112" stroke="rgba(255,209,102,0.25)" strokeWidth="0.8" />
            <text x="320" y="76" textAnchor="middle" fill="#FFD166" fontSize="15" fontFamily="JetBrains Mono" opacity="0.85">
              A4 GRID · ISSUE 106 WIREFRAME
            </text>
            <text x="320" y="96" textAnchor="middle" fill="#8C7761" fontSize="10" fontFamily="JetBrains Mono">
              BLEED 3MM · MARGINS 18MM · 12-COL
            </text>
            {/* Zakzouk Mascot Geometric Construction Sketch */}
            <circle cx="320" cy="222" r="56" fill="none" stroke="#F59E0B" strokeWidth="1.2" strokeDasharray="3 3" />
            <circle cx="320" cy="222" r="36" fill="none" stroke="#FFD166" strokeWidth="1" />
            <polygon points="320,145 362,190 278,190" fill="none" stroke="#F59E0B" strokeWidth="1.1" />
            <circle cx="305" cy="216" r="5" fill="none" stroke="#FFD166" strokeWidth="1.2" />
            <circle cx="335" cy="216" r="5" fill="none" stroke="#FFD166" strokeWidth="1.2" />
            <path d="M 310 232 Q 320 242 330 232" fill="none" stroke="#FFD166" strokeWidth="1.2" />
            <text x="320" y="314" textAnchor="middle" fill="#C8B6A0" fontSize="10" fontFamily="JetBrains Mono">
              ZAKZOUK MASCOT · VECTOR CONSTRUCTION
            </text>
            <rect x="228" y="332" width="184" height="28" fill="none" stroke="rgba(255,179,71,0.35)" strokeWidth="1" />
            <text x="320" y="350" textAnchor="middle" fill="#8C7761" fontSize="9.5" fontFamily="JetBrains Mono">
              PUZZLE INDEX &amp; SCREEN-PRINT PLATE
            </text>
          </svg>
        </div>
      );
    }

    return (
      <div className={`relative w-full h-full bg-gradient-to-br from-[#2B1206] via-[#170A04] to-[#0B0603] overflow-hidden select-none ${className}`}>
        <svg viewBox="0 0 640 420" className="w-full h-full" preserveAspectRatio="xMidYMid slice">
          <defs>
            <radialGradient id="twGlow" cx="50%" cy="45%" r="55%">
              <stop offset="0%" stopColor="#FF9100" stopOpacity="0.45" />
              <stop offset="100%" stopColor="#080503" stopOpacity="0" />
            </radialGradient>
            <pattern id="halftone" width="8" height="8" patternUnits="userSpaceOnUse">
              <circle cx="4" cy="4" r="1.2" fill="#7C2D12" opacity="0.28" />
            </pattern>
          </defs>
          <rect width="640" height="420" fill="url(#twGlow)" />
          {/* Tilted Back Heritage Issue 105 */}
          <g transform="translate(135 55) rotate(-7)">
            <rect width="210" height="295" rx="6" fill="#231208" stroke="rgba(255,179,71,0.28)" strokeWidth="1" />
            <text x="20" y="36" fill="#C8B6A0" fontSize="11" fontFamily="JetBrains Mono">ISSUE 105 · 2014</text>
            <path d="M 35 160 L 145 95 L 115 215 Z" fill="#F59E0B" opacity="0.22" />
          </g>

          {/* Hero Front Cover: Tayarat Waraq Issue 106 Screen-Print Edition */}
          <g transform="translate(198 30)">
            <rect width="246" height="358" rx="6" fill="#F8EFE2" />
            <rect width="246" height="358" rx="6" fill="url(#halftone)" />
            {/* Top Editorial Masthead */}
            <rect x="16" y="16" width="214" height="62" fill="#180D06" />
            <text x="123" y="45" textAnchor="middle" fill="#FFD166" fontSize="20" fontWeight="800" fontFamily="Syne">
              TAYARAT WARAQ
            </text>
            <text x="123" y="66" textAnchor="middle" fill="#F8EFE2" fontSize="11" fontFamily="Cairo">
              طيارات ورق · العدد 106 · نسخة المقتنين
            </text>

            {/* Screen-print Paper Kite + Sunburst */}
            <circle cx="123" cy="184" r="68" fill="#F59E0B" />
            <circle cx="132" cy="176" r="56" fill="#D9480F" opacity="0.72" />
            {/* Stylized Paper Kite */}
            <polygon points="123,104 176,162 123,234 70,162" fill="#180D06" />
            <polygon points="123,114 166,162 123,162" fill="#FFD166" />
            <polygon points="123,162 123,222 80,162" fill="#FF9100" />
            {/* Zakzouk Friendly Character Emblem */}
            <circle cx="123" cy="176" r="24" fill="#F8EFE2" stroke="#180D06" strokeWidth="3" />
            <circle cx="115" cy="172" r="3.5" fill="#180D06" />
            <circle cx="131" cy="172" r="3.5" fill="#180D06" />
            <polygon points="123,177 128,184 118,184" fill="#F59E0B" />
            <path d="M 111 160 L 123 146 L 135 160" fill="none" stroke="#180D06" strokeWidth="3" strokeLinecap="round" />

            {/* Tail & Puzzle Stamp */}
            <path d="M 123 234 Q 152 260 118 286 T 142 322" fill="none" stroke="#180D06" strokeWidth="2.5" strokeDasharray="5 4" />
            <rect x="18" y="294" width="210" height="46" fill="#180D06" />
            <text x="30" y="315" fill="#FFD166" fontSize="10" fontFamily="JetBrains Mono">FEATURING ZAKZOUK PUZZLES</text>
            <text x="30" y="330" fill="#C8B6A0" fontSize="9" fontFamily="JetBrains Mono">SCREEN-PRINT × AI RELAUNCH · A4</text>
          </g>
        </svg>
      </div>
    );
  }

  if (theme === 'home-optical') {
    if (variant === 'before') {
      return (
        <div className={`relative w-full h-full bg-[#0C0906] overflow-hidden select-none ${className}`}>
          <svg viewBox="0 0 640 420" className="w-full h-full" preserveAspectRatio="xMidYMid slice">
            <defs>
              <pattern id="hoGrid" width="20" height="20" patternUnits="userSpaceOnUse">
                <path d="M 20 0 L 0 0 0 20" fill="none" stroke="rgba(255,209,102,0.1)" strokeWidth="0.6" />
              </pattern>
            </defs>
            <rect width="640" height="420" fill="url(#hoGrid)" />
            {/* Construction Geometry Guides */}
            <circle cx="320" cy="196" r="108" fill="none" stroke="rgba(255,209,102,0.32)" strokeWidth="1" strokeDasharray="4 4" />
            <line x1="160" y1="196" x2="480" y2="196" stroke="rgba(245,158,11,0.3)" strokeWidth="0.9" />
            <line x1="320" y1="54" x2="320" y2="340" stroke="rgba(245,158,11,0.3)" strokeWidth="0.9" />
            {/* Flat Geometric H+O Monogram */}
            <g stroke="#FDF6EC" strokeWidth="18" fill="none" strokeLinecap="square">
              <circle cx="320" cy="196" r="76" />
              <line x1="278" y1="122" x2="278" y2="270" />
              <line x1="362" y1="122" x2="362" y2="270" />
              <line x1="278" y1="196" x2="362" y2="196" />
            </g>
            {/* Ratio annotations */}
            <text x="320" y="344" textAnchor="middle" fill="#FFD166" fontSize="13" fontFamily="JetBrains Mono" letterSpacing="4">
              HOME OPTICAL · H+O RATIO 1:8
            </text>
            <text x="320" y="366" textAnchor="middle" fill="#8C7761" fontSize="10" fontFamily="JetBrains Mono">
              MINIMALIST FLAT GEOMETRIC MONOGRAM BLUEPRINT
            </text>
          </svg>
        </div>
      );
    }

    return (
      <div className={`relative w-full h-full bg-gradient-to-br from-[#EFECE6] via-[#E5DFD5] to-[#CFC4B4] overflow-hidden select-none ${className}`}>
        <svg viewBox="0 0 640 420" className="w-full h-full" preserveAspectRatio="xMidYMid slice">
          {/* Studio Warm Sunlight Shadow */}
          <ellipse cx="320" cy="364" rx="220" ry="26" fill="#2A1C12" opacity="0.22" />
          {/* Luxury White Paper Bag (Back Right) */}
          <g transform="translate(328 52)">
            {/* Woven cord handle */}
            <path d="M 60 30 C 60 -12, 132 -12, 132 30" fill="none" stroke="#18120C" strokeWidth="3.5" />
            <rect x="16" y="28" width="160" height="256" rx="3" fill="#FAF8F4" stroke="#D8D0C5" strokeWidth="1.2" />
            <polygon points="176,28 214,44 214,296 176,284" fill="#E8E1D6" />
            {/* Debossed H+O Monogram on Bag */}
            <g transform="translate(96 146) scale(0.45)" stroke="#18120C" strokeWidth="14" fill="none">
              <circle cx="0" cy="0" r="66" />
              <line x1="-36" y1="-64" x2="-36" y2="64" />
              <line x1="36" y1="-64" x2="36" y2="64" />
              <line x1="-36" y1="0" x2="36" y2="0" />
            </g>
            <text x="96" y="218" textAnchor="middle" fill="#18120C" fontSize="11" fontWeight="700" fontFamily="Syne" letterSpacing="3">
              HOME OPTICAL
            </text>
          </g>

          {/* Luxury Matte White Rigid Eyewear Box (Front Left) */}
          <g transform="translate(86 196)">
            <rect x="0" y="0" width="276" height="148" rx="4" fill="#FFFFFF" stroke="#DCD4C8" strokeWidth="1.2" />
            <rect x="0" y="0" width="276" height="44" rx="4" fill="#FAF8F4" />
            <line x1="0" y1="44" x2="276" y2="44" stroke="#E4DDD3" strokeWidth="1.5" />
            {/* Minimalist Monogram + Wordmark */}
            <g transform="translate(66 96) scale(0.32)" stroke="#18120C" strokeWidth="16" fill="none">
              <circle cx="0" cy="0" r="64" />
              <line x1="-34" y1="-62" x2="-34" y2="62" />
              <line x1="34" y1="-62" x2="34" y2="62" />
              <line x1="-34" y1="0" x2="34" y2="0" />
            </g>
            <text x="114" y="92" fill="#18120C" fontSize="15" fontWeight="800" fontFamily="Syne" letterSpacing="2">
              HOME OPTICAL
            </text>
            <text x="114" y="110" fill="#786A5B" fontSize="9.5" fontFamily="JetBrains Mono" letterSpacing="1.6">
              ARCHITECTURAL EYEWEAR
            </text>
          </g>
        </svg>
      </div>
    );
  }

  if (theme === 'bosphorus-atlas') {
    const isWire = variant === 'before';
    return (
      <div className={`relative w-full h-full ${isWire ? 'bg-[#090F0B]' : 'bg-[#0A0704]'} overflow-hidden select-none ${className}`}>
        <svg viewBox="0 0 640 420" className="w-full h-full" preserveAspectRatio="xMidYMid slice">
          <defs>
            <linearGradient id="goldContour" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor={isWire ? '#4ADE80' : '#FFD166'} />
              <stop offset="100%" stopColor={isWire ? '#15803D' : '#B45309'} />
            </linearGradient>
          </defs>
          {/* Poster frame */}
          <rect x="40" y="24" width="560" height="372" fill={isWire ? '#08110B' : '#120B06'} stroke={isWire ? 'rgba(74,222,128,0.35)' : 'rgba(255,209,102,0.35)'} strokeWidth="1.2" />
          {/* Topographic Contour Lines of Bosphorus Strait */}
          {[0, 1, 2, 3, 4, 5, 6].map((i) => (
            <g key={i} opacity={0.9 - i * 0.1}>
              <path
                d={`M ${60 + i * 16} 38 Q ${180 + i * 12} 140, ${260 + i * 10} 210 T ${210 + i * 14} 382`}
                fill="none"
                stroke="url(#goldContour)"
                strokeWidth={isWire ? 1.1 : 1.8 - i * 0.15}
                strokeDasharray={isWire ? '4 3' : undefined}
              />
              <path
                d={`M ${580 - i * 16} 38 Q ${440 - i * 14} 150, ${380 - i * 10} 220 T ${410 - i * 12} 382`}
                fill="none"
                stroke="url(#goldContour)"
                strokeWidth={isWire ? 1.1 : 1.8 - i * 0.15}
                strokeDasharray={isWire ? '4 3' : undefined}
              />
            </g>
          ))}
          {/* Strait Water Channel */}
          <path
            d="M 285 24 C 310 130, 350 185, 326 250 C 306 305, 295 345, 315 396"
            fill="none"
            stroke={isWire ? '#22C55E' : '#F59E0B'}
            strokeWidth="22"
            opacity="0.16"
          />
          <rect x="64" y="318" width="235" height="58" fill="#080503" fillOpacity="0.82" stroke={isWire ? '#22C55E' : '#F59E0B'} strokeOpacity="0.4" />
          <text x="78" y="342" fill={isWire ? '#86EFAC' : '#FFD166'} fontSize="13" fontWeight="700" fontFamily="Syne">
            {isWire ? 'QGIS DEM · SRTM 10M' : 'AL-BOSPHORUS ATLAS'}
          </text>
          <text x="78" y="361" fill="#C8B6A0" fontSize="9.5" fontFamily="JetBrains Mono">
            41°00&apos;49&quot;N · 28°58&apos;35&quot;E · 1:25,000
          </text>
        </svg>
      </div>
    );
  }

  if (theme === 'noor-roast') {
    const isWire = variant === 'before';
    return (
      <div className={`relative w-full h-full ${isWire ? 'bg-[#120C08]' : 'bg-gradient-to-br from-[#2B150A] via-[#150A05] to-[#080503]'} overflow-hidden select-none ${className}`}>
        <svg viewBox="0 0 640 420" className="w-full h-full" preserveAspectRatio="xMidYMid slice">
          {isWire ? (
            <g>
              <rect x="110" y="64" width="420" height="292" fill="none" stroke="#F59E0B" strokeWidth="1.2" strokeDasharray="6 4" />
              <line x1="250" y1="64" x2="250" y2="356" stroke="rgba(255,209,102,0.3)" />
              <line x1="390" y1="64" x2="390" y2="356" stroke="rgba(255,209,102,0.3)" />
              <text x="320" y="198" textAnchor="middle" fill="#FFD166" fontSize="18" fontFamily="Syne" fontWeight="700">
                NOOR ROAST · DIE-LINE 250G
              </text>
              <text x="320" y="224" textAnchor="middle" fill="#8C7761" fontSize="11" fontFamily="JetBrains Mono">
                COPPER FOIL BELLY BAND · PANTONE 7568 C
              </text>
            </g>
          ) : (
            <g>
              <ellipse cx="320" cy="348" rx="135" ry="20" fill="#000" opacity="0.55" />
              {/* Matte Obsidian Coffee Canister */}
              <rect x="220" y="72" width="200" height="266" rx="18" fill="#140D09" stroke="rgba(255,196,102,0.28)" strokeWidth="1.4" />
              <rect x="220" y="72" width="200" height="34" rx="12" fill="#1F140E" />
              {/* Interchangeable Copper Belly Band */}
              <rect x="220" y="148" width="200" height="126" fill="url(#copperBand)" />
              <defs>
                <linearGradient id="copperBand" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#D97706" />
                  <stop offset="55%" stopColor="#9A3412" />
                  <stop offset="100%" stopColor="#7C2D12" />
                </linearGradient>
              </defs>
              <text x="320" y="192" textAnchor="middle" fill="#FDF6EC" fontSize="24" fontWeight="800" fontFamily="Syne" letterSpacing="4">
                NOOR
              </text>
              <text x="320" y="214" textAnchor="middle" fill="#FFD166" fontSize="10" fontFamily="JetBrains Mono">
                ETHIOPIA YIRGACHEFFE · 2,150M
              </text>
              <path d="M 248 244 Q 285 224 320 242 T 392 234" fill="none" stroke="#FFD166" strokeWidth="1.5" />
            </g>
          )}
        </svg>
      </div>
    );
  }

  if (theme === 'anatolia-isometric') {
    const isWire = variant === 'before';
    return (
      <div className={`relative w-full h-full ${isWire ? 'bg-[#0C0B0A]' : 'bg-gradient-to-br from-[#2E1A07] via-[#190E05] to-[#0A0603]'} overflow-hidden select-none ${className}`}>
        <svg viewBox="0 0 640 420" className="w-full h-full" preserveAspectRatio="xMidYMid slice">
          {/* Isometric Tile Platform */}
          <g transform="translate(320 220)">
            {/* Base diamond */}
            <polygon
              points="0,-110 190,0 0,110 -190,0"
              fill={isWire ? 'none' : '#3E2710'}
              stroke={isWire ? '#F59E0B' : '#FFD166'}
              strokeWidth={isWire ? 1.4 : 1.5}
              strokeDasharray={isWire ? '5 4' : undefined}
            />
            {!isWire && (
              <>
                <polygon points="-190,0 0,110 0,136 -190,26" fill="#231407" />
                <polygon points="190,0 0,110 0,136 190,26" fill="#170C04" />
              </>
            )}

            {/* Golden Wheat Field Patch */}
            <polygon
              points="-110,-6 -24,-56 42,-18 -44,32"
              fill={isWire ? 'none' : '#D97706'}
              stroke={isWire ? '#FFD166' : '#FFD166'}
              strokeWidth="1.2"
            />
            {/* Cozy Barn Structure */}
            <g transform="translate(46 -26)">
              <polygon
                points="0,-58 58,-24 58,24 0,58 -58,24 -58,-24"
                fill={isWire ? 'none' : '#8C2D12'}
                stroke="#FFD166"
                strokeWidth="1.4"
              />
              <polygon
                points="0,-82 64,-34 0,-12 -64,-34"
                fill={isWire ? 'none' : '#F59E0B'}
                stroke="#FFD166"
                strokeWidth="1.4"
              />
            </g>
            {/* Windmill Accent */}
            <g transform="translate(-74 -58)">
              <line x1="0" y1="30" x2="0" y2="-36" stroke="#FFD166" strokeWidth="3" />
              <path d="M -28 -36 L 28 -36 M 0 -64 L 0 -8" stroke="#F59E0B" strokeWidth="3" strokeLinecap="round" />
            </g>
          </g>
          <text x="320" y="384" textAnchor="middle" fill="#C8B6A0" fontSize="10.5" fontFamily="JetBrains Mono">
            {isWire ? '30° ORTHOGRAPHIC ISOMETRIC BLOCKOUT' : 'GOLDEN HARVEST · BLENDER TO WEB ASSET PACK'}
          </text>
        </svg>
      </div>
    );
  }

  // kinetix-editorial
  const isWire = variant === 'before';
  return (
    <div className={`relative w-full h-full ${isWire ? 'bg-[#0C0806]' : 'bg-gradient-to-br from-[#1C1108] via-[#100905] to-[#080503]'} overflow-hidden select-none ${className}`}>
      <svg viewBox="0 0 640 420" className="w-full h-full" preserveAspectRatio="xMidYMid slice">
        {/* Mirrored Open Book Spread */}
        <rect x="64" y="48" width="254" height="324" fill={isWire ? 'none' : '#140C06'} stroke="rgba(255,196,102,0.35)" strokeWidth="1.2" />
        <rect x="322" y="48" width="254" height="324" fill={isWire ? 'none' : '#F7EFE4'} stroke="rgba(255,196,102,0.35)" strokeWidth="1.2" />
        <line x1="320" y1="36" x2="320" y2="384" stroke="#F59E0B" strokeWidth="1.5" strokeDasharray={isWire ? '4 4' : undefined} />
        <text x="90" y="106" fill="#FFD166" fontSize="22" fontWeight="800" fontFamily="Syne">KINETIX</text>
        <text x="90" y="130" fill="#C8B6A0" fontSize="10" fontFamily="JetBrains Mono">BIENNIAL MONOGRAPH · 2024</text>
        <rect x="90" y="162" width="196" height="2" fill="#F59E0B" />
        <rect x="90" y="182" width="160" height="8" fill="rgba(253,246,236,0.16)" />
        <rect x="90" y="198" width="180" height="8" fill="rgba(253,246,236,0.12)" />
        <rect x="90" y="214" width="142" height="8" fill="rgba(253,246,236,0.12)" />

        <text x="548" y="106" textAnchor="end" fill={isWire ? '#FFD166' : '#180E07'} fontSize="22" fontWeight="800" fontFamily="Cairo">
          بينالي كينيتكس
        </text>
        <text x="548" y="130" textAnchor="end" fill={isWire ? '#C8B6A0' : '#7C2D12'} fontSize="11" fontFamily="IBM Plex Sans Arabic">
          تصميم تحريري ثنائي اللغة
        </text>
        <circle cx="448" cy="242" r="56" fill={isWire ? 'none' : '#F59E0B'} stroke="#F59E0B" strokeWidth="1.5" />
        <circle cx="468" cy="242" r="36" fill={isWire ? 'none' : '#180E07'} stroke="#FFD166" strokeWidth="1.2" />
      </svg>
    </div>
  );
}
