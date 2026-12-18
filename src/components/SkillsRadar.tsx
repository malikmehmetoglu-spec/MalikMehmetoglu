import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { Locale, SkillAxis, UI_STRINGS } from '../data/portfolioData';
import { soundEngine } from '../utils/soundEngine';

interface SkillsRadarProps {
  axes: SkillAxis[];
  locale: Locale;
  onOpenProofProject: (projectId: string) => void;
}

type RadarMode = 'balanced' | 'creative' | 'technical';

const MODES: { id: RadarMode; en: string; ar: string }[] = [
  { id: 'balanced', en: 'Balanced Hybrid', ar: 'توازن هجين' },
  { id: 'creative', en: 'Creative Vision', ar: 'الرؤية الإبداعية' },
  { id: 'technical', en: 'Technical Execution', ar: 'التنفيذ التقني' },
];

export function SkillsRadar({ axes, locale, onOpenProofProject }: SkillsRadarProps) {
  const [mode, setMode] = useState<RadarMode>('balanced');
  const [activeIndex, setActiveIndex] = useState<number>(0);

  const activeAxis = axes[activeIndex] ?? axes[0];
  const center = 210;
  const maxRadius = 148;
  const total = axes.length;

  const getScore = (axis: SkillAxis) => {
    if (mode === 'creative') return axis.creativeScore;
    if (mode === 'technical') return axis.technicalScore;
    return axis.balancedScore;
  };

  const getPoint = (index: number, pct: number) => {
    const angle = (Math.PI * 2 * index) / total - Math.PI / 2;
    const r = (maxRadius * pct) / 100;
    return {
      x: center + r * Math.cos(angle),
      y: center + r * Math.sin(angle),
    };
  };

  const polygonPoints = axes
    .map((axis, idx) => {
      const pt = getPoint(idx, getScore(axis));
      return `${pt.x.toFixed(1)},${pt.y.toFixed(1)}`;
    })
    .join(' ');

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="relative py-12 sm:py-20 lg:py-24 px-4 sm:px-8 max-w-[1320px] mx-auto"
    >
      {/* Header + Mode Switcher */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
        <div>
          <p className="font-mono-tech text-xs text-[#F59E0B] tracking-wide mb-2">
            {UI_STRINGS.sections.radarKicker[locale]}
          </p>
          <h2
            id="skills-heading"
            className="font-display font-bold text-2xl sm:text-3xl lg:text-4xl text-[#FDF6EC] text-balance"
          >
            {UI_STRINGS.sections.radarTitle[locale]}
          </h2>
          <p className="text-xs sm:text-sm text-[#C8B6A0] mt-2 max-w-[54ch]">
            {UI_STRINGS.sections.radarSub[locale]}
          </p>
        </div>

        {/* Mode Toggle */}
        <div className="flex flex-wrap items-center gap-1 p-1 rounded-xl bg-[#110B06]/90 border border-[#FFB347]/16 self-start lg:self-auto max-w-full overflow-x-auto no-scrollbar">
          {MODES.map((m) => {
            const active = mode === m.id;
            return (
              <button
                key={m.id}
                type="button"
                onClick={() => {
                  soundEngine.playToggle(true);
                  setMode(m.id);
                }}
                className={`relative px-2.5 py-1.5 sm:px-3.5 sm:py-2 text-[11px] sm:text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active ? 'text-[#080503]' : 'text-[#C8B6A0] hover:text-[#FDF6EC]'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="radarModeIndicator"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="absolute inset-0 rounded-lg bg-gradient-to-r from-[#F59E0B] to-[#FFD166] -z-10"
                  />
                )}
                {m[locale]}
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Split: Animated SVG Radar + Expandable Capability Proof Card */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Left: Interactive SVG Radar */}
        <div className="lg:col-span-6 amber-glass rounded-3xl p-4 sm:p-6 flex items-center justify-center relative">
          <svg
            viewBox="0 0 420 420"
            className="w-full max-w-[430px] h-auto overflow-visible"
            role="img"
            aria-label="Dual-axis capability radar chart"
          >
            <defs>
              <radialGradient id="radarFill" cx="50%" cy="50%" r="55%">
                <stop offset="0%" stopColor="#FFD166" stopOpacity="0.42" />
                <stop offset="70%" stopColor="#F59E0B" stopOpacity="0.18" />
                <stop offset="100%" stopColor="#7C2D12" stopOpacity="0.06" />
              </radialGradient>
            </defs>

            {/* Concentric Rings */}
            {[25, 50, 75, 100].map((level) => {
              const pts = axes
                .map((_, idx) => {
                  const p = getPoint(idx, level);
                  return `${p.x.toFixed(1)},${p.y.toFixed(1)}`;
                })
                .join(' ');
              return (
                <polygon
                  key={level}
                  points={pts}
                  fill="none"
                  stroke="rgba(255, 179, 71, 0.14)"
                  strokeWidth={level === 100 ? 1.2 : 0.8}
                  strokeDasharray={level === 100 ? undefined : '3 4'}
                />
              );
            })}

            {/* Axis Spokes */}
            {axes.map((_, idx) => {
              const outer = getPoint(idx, 100);
              return (
                <line
                  key={idx}
                  x1={center}
                  y1={center}
                  x2={outer.x}
                  y2={outer.y}
                  stroke={
                    idx === activeIndex
                      ? 'rgba(255, 209, 102, 0.55)'
                      : 'rgba(255, 179, 71, 0.14)'
                  }
                  strokeWidth={idx === activeIndex ? 1.5 : 0.9}
                />
              );
            })}

            {/* Morphing Skill Polygon */}
            <motion.polygon
              animate={{ points: polygonPoints }}
              transition={{ type: 'spring', stiffness: 180, damping: 22 }}
              fill="url(#radarFill)"
              stroke="#FFD166"
              strokeWidth="2"
              strokeLinejoin="round"
            />

            {/* Interactive Vertices & Labels */}
            {axes.map((axis, idx) => {
              const score = getScore(axis);
              const pt = getPoint(idx, score);
              const labelPt = getPoint(idx, 118);
              const isActive = idx === activeIndex;

              return (
                <g
                  key={axis.id}
                  onMouseEnter={() => {
                    soundEngine.playHover();
                    setActiveIndex(idx);
                  }}
                  onClick={() => {
                    soundEngine.playClick();
                    setActiveIndex(idx);
                  }}
                  className="cursor-pointer"
                >
                  {/* Larger invisible hit area */}
                  <circle cx={pt.x} cy={pt.y} r="18" fill="transparent" />

                  {isActive && (
                    <motion.circle
                      cx={pt.x}
                      cy={pt.y}
                      r="11"
                      fill="rgba(255, 209, 102, 0.22)"
                      initial={{ scale: 0.7 }}
                      animate={{ scale: [0.9, 1.25, 0.9] }}
                      transition={{ duration: 1.8, repeat: Infinity }}
                    />
                  )}
                  <motion.circle
                    animate={{ cx: pt.x, cy: pt.y }}
                    transition={{ type: 'spring', stiffness: 180, damping: 22 }}
                    r={isActive ? 5.5 : 4}
                    fill={isActive ? '#FFD166' : '#F59E0B'}
                    stroke="#080503"
                    strokeWidth="2"
                  />

                  <text
                    x={labelPt.x}
                    y={labelPt.y}
                    textAnchor="middle"
                    dominantBaseline="middle"
                    className={`text-[10.5px] font-medium transition-colors select-none ${
                      isActive ? 'fill-[#FFD166]' : 'fill-[#C8B6A0]'
                    }`}
                  >
                    {axis.label[locale]}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        {/* Right: Highlighted Capability Detail Card + Axis Selector Grid */}
        <div className="lg:col-span-6 flex flex-col justify-between gap-4">
          {activeAxis && (
            <AnimatePresence mode="wait">
              <motion.div
                key={`${activeAxis.id}-${mode}`}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                className="amber-glass-strong rounded-3xl p-6 sm:p-7 flex-1 flex flex-col justify-between gap-6"
              >
                <div>
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <div className="font-mono-tech text-xs text-[#F59E0B]">
                        {String(activeIndex + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
                      </div>
                      <h3 className="font-display font-bold text-2xl sm:text-3xl text-[#FDF6EC] mt-1">
                        {activeAxis.label[locale]}
                      </h3>
                    </div>
                    <div className="text-end">
                      <div className="font-mono-tech text-3xl font-bold text-[#FFD166]">
                        {getScore(activeAxis)}%
                      </div>
                      <div className="text-[11px] text-[#8C7761]">
                        {MODES.find((m) => m.id === mode)?.[locale]}
                      </div>
                    </div>
                  </div>

                  {/* Philosophy */}
                  <p className="mt-4 text-sm sm:text-[15px] leading-relaxed text-[#C8B6A0]">
                    {activeAxis.philosophy[locale]}
                  </p>

                  {/* Deliverables */}
                  <div className="mt-5 space-y-2.5">
                    <div className="font-mono-tech text-[11px] text-[#8C7761] uppercase tracking-wider">
                      {locale === 'en' ? 'Concrete Deliverables' : 'المخرجات الفعلية'}
                    </div>
                    {activeAxis.deliverables.map((item, i) => (
                      <div key={i} className="flex items-center gap-2.5 text-sm text-[#FDF6EC]">
                        <CheckCircle2 className="w-4 h-4 text-[#F59E0B] shrink-0" />
                        <span>{item[locale]}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Tools & Signature Project Proof */}
                <div className="pt-5 border-t border-[#FFB347]/15 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="text-xs text-[#C8B6A0] font-mono-tech">
                    {activeAxis.tools.join(' · ')}
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      soundEngine.playClick();
                      onOpenProofProject(activeAxis.proofProjectId);
                    }}
                    data-cursor="VIEW"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#FFD166] hover:text-[#FDF6EC] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <span>
                      {locale === 'en' ? 'Proof: ' : 'مثال: '}
                      {activeAxis.proofLabel[locale]}
                    </span>
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                </div>
              </motion.div>
            </AnimatePresence>
          )}

          {/* Compact 8-pillar quick-select bar */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {axes.map((axis, idx) => {
              const selected = idx === activeIndex;
              return (
                <button
                  key={axis.id}
                  type="button"
                  onClick={() => {
                    soundEngine.playClick();
                    setActiveIndex(idx);
                  }}
                  className={`px-3 py-2.5 rounded-xl text-start transition-all cursor-pointer border ${
                    selected
                      ? 'bg-[#F59E0B]/15 border-[#FFD166]/55 text-[#FFD166]'
                      : 'bg-[#110B06]/70 border-[#FFB347]/14 text-[#C8B6A0] hover:text-[#FDF6EC] hover:border-[#FFB347]/35'
                  }`}
                >
                  <div className="text-xs font-medium truncate">{axis.label[locale]}</div>
                  <div className="font-mono-tech text-[11px] text-[#8C7761] mt-0.5">
                    {getScore(axis)}%
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
