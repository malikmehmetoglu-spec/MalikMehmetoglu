import { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Layers, Sparkles } from 'lucide-react';
import {
  Locale,
  SoftwareCategory,
  SoftwareTool,
  UI_STRINGS,
} from '../data/portfolioData';
import { soundEngine } from '../utils/soundEngine';

interface SoftwareWorkbenchProps {
  tools: SoftwareTool[];
  locale: Locale;
  externalSelectedToolName?: string | null;
  onJumpToFilteredWork: (section: 'design' | 'lab', filter: string, toolName: string) => void;
}

const CATEGORIES: { id: 'all' | SoftwareCategory; en: string; ar: string }[] = [
  { id: 'all', en: 'All', ar: 'الكل' },
  { id: 'design', en: 'Design & Print', ar: 'التصميم والطباعة' },
  { id: '3d-gis', en: '3D & GIS', ar: 'ثلاثي الأبعاد والخرائط' },
  { id: 'web-cloud', en: 'Web & Cloud', ar: 'الويب والسحابة' },
  { id: 'ai-stack', en: 'AI Studio Stack', ar: 'أدوات الذكاء الاصطناعي' },
];

export function SoftwareWorkbench({
  tools,
  locale,
  externalSelectedToolName,
  onJumpToFilteredWork,
}: SoftwareWorkbenchProps) {
  const [activeCategory, setActiveCategory] = useState<'all' | SoftwareCategory>('all');
  const [selectedToolId, setSelectedToolId] = useState<string>(tools[0]?.id ?? 'illustrator');

  const filteredTools = useMemo(() => {
    if (activeCategory === 'all') return tools;
    return tools.filter((t) => t.category === activeCategory);
  }, [activeCategory, tools]);

  const activeTool = useMemo(() => {
    if (externalSelectedToolName) {
      const match = tools.find((t) =>
        t.name.toLowerCase().includes(externalSelectedToolName.toLowerCase())
      );
      if (match && selectedToolId === tools[0]?.id) {
        return match;
      }
    }
    return (
      filteredTools.find((t) => t.id === selectedToolId) ??
      tools.find((t) => t.id === selectedToolId) ??
      filteredTools[0] ??
      tools[0]
    );
  }, [externalSelectedToolName, filteredTools, selectedToolId, tools]);

  return (
    <section
      id="arsenal"
      aria-labelledby="arsenal-heading"
      className="relative py-12 sm:py-20 lg:py-24 px-4 sm:px-8 max-w-[1320px] mx-auto overflow-hidden"
    >
      {/* Subtle Background Interactive SVG Workflow Bridges linking Design → 3D/GIS → Cloud */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1200 420"
        fill="none"
        className="pointer-events-none absolute top-28 left-1/2 -translate-x-1/2 w-[1200px] max-w-none opacity-25 -z-10"
      >
        <path
          d="M 80 120 C 310 40, 420 260, 620 180 C 820 100, 940 300, 1140 160"
          stroke="url(#bridgeGrad1)"
          strokeWidth="1.2"
          strokeDasharray="6 6"
        />
        <path
          d="M 100 310 C 320 360, 500 120, 740 250 C 920 340, 1020 160, 1130 280"
          stroke="url(#bridgeGrad2)"
          strokeWidth="1"
          strokeDasharray="4 8"
        />
        <defs>
          <linearGradient id="bridgeGrad1" x1="0" y1="0" x2="1200" y2="0" gradientUnits="userSpaceOnUse">
            <stop stopColor="#F59E0B" stopOpacity="0.1" />
            <stop offset="0.5" stopColor="#FFD166" stopOpacity="0.65" />
            <stop offset="1" stopColor="#FF9100" stopOpacity="0.1" />
          </linearGradient>
          <linearGradient id="bridgeGrad2" x1="0" y1="0" x2="1200" y2="0" gradientUnits="userSpaceOnUse">
            <stop stopColor="#7C2D12" stopOpacity="0.15" />
            <stop offset="0.5" stopColor="#F59E0B" stopOpacity="0.45" />
            <stop offset="1" stopColor="#FFD166" stopOpacity="0.15" />
          </linearGradient>
        </defs>
      </svg>

      {/* Header & Animated Filter Tabs */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
        <div>
          <p className="font-mono-tech text-xs text-[#F59E0B] tracking-wide mb-2">
            {UI_STRINGS.sections.workbenchKicker[locale]}
          </p>
          <h2
            id="arsenal-heading"
            className="font-display font-bold text-2xl sm:text-3xl lg:text-4xl text-[#FDF6EC] text-balance"
          >
            {UI_STRINGS.sections.workbenchTitle[locale]}
          </h2>
          <p className="text-xs sm:text-sm text-[#C8B6A0] mt-2 max-w-[56ch]">
            {UI_STRINGS.sections.workbenchSub[locale]}
          </p>
        </div>

        {/* Category Filter Tabs with animated underline */}
        <div
          role="tablist"
          aria-label="Software categories"
          className="flex flex-wrap items-center gap-1 p-1 rounded-xl bg-[#110B06]/90 border border-[#FFB347]/16 self-start lg:self-auto max-w-full overflow-x-auto no-scrollbar"
        >
          {CATEGORIES.map((cat) => {
            const active = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => {
                  soundEngine.playClick();
                  setActiveCategory(cat.id);
                }}
                className={`relative px-2.5 py-1.5 sm:px-3.5 sm:py-2 text-[11px] sm:text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active ? 'text-[#FFD166]' : 'text-[#C8B6A0] hover:text-[#FDF6EC]'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="workbenchTabIndicator"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="absolute inset-0 rounded-lg bg-[#F59E0B]/15 border border-[#F59E0B]/40 -z-10"
                  />
                )}
                {cat[locale]}
              </button>
            );
          })}
        </div>
      </div>

      {/* Interactive Tool Node / Tile Grid */}
      <motion.div
        layout
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5"
      >
        <AnimatePresence mode="popLayout">
          {filteredTools.map((tool) => {
            const isSelected = activeTool?.id === tool.id;
            const radius = 19;
            const circumference = 2 * Math.PI * radius;
            const dashOffset = circumference * (1 - tool.proficiency / 100);

            return (
              <motion.button
                key={tool.id}
                layout
                type="button"
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                onClick={() => {
                  soundEngine.playClick();
                  setSelectedToolId(tool.id);
                }}
                onMouseEnter={() => {
                  soundEngine.playHover();
                  setSelectedToolId(tool.id);
                }}
                data-cursor="INSPECT"
                className={`group text-start rounded-2xl p-4 relative overflow-hidden transition-all cursor-pointer ${
                  isSelected
                    ? 'amber-glass-strong border-[#FFD166]/60 shadow-[0_14px_38px_rgba(245,158,11,0.16)]'
                    : 'amber-glass hover:border-[#FFB347]/35'
                }`}
              >
                {/* Hover ambient spotlight */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-12 -right-12 w-32 h-32 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  style={{
                    background: `radial-gradient(circle, ${tool.accentHex}28 0%, transparent 70%)`,
                  }}
                />

                <div className="flex items-center justify-between gap-3">
                  {/* Monogram Tile */}
                  <div className="flex items-center gap-3 min-w-0">
                    <div
                      className="w-10 h-10 rounded-xl flex items-center justify-center font-display font-extrabold text-sm shrink-0 border"
                      style={{
                        backgroundColor: `${tool.accentHex}18`,
                        borderColor: `${tool.accentHex}45`,
                        color: tool.accentHex,
                      }}
                    >
                      {tool.monogram}
                    </div>
                    <div className="min-w-0">
                      <h3 className="text-sm font-semibold text-[#FDF6EC] truncate">
                        {tool.name}
                      </h3>
                      <div className="font-mono-tech text-[11px] text-[#8C7761]">
                        {tool.years} {locale === 'en' ? 'yrs mastery' : 'سنوات خبرة'}
                      </div>
                    </div>
                  </div>

                  {/* Proficiency Arc */}
                  <div className="relative w-11 h-11 shrink-0 flex items-center justify-center">
                    <svg viewBox="0 0 44 44" className="w-11 h-11 -rotate-90">
                      <circle
                        cx="22"
                        cy="22"
                        r={radius}
                        fill="none"
                        stroke="rgba(255,179,71,0.14)"
                        strokeWidth="2.8"
                      />
                      <circle
                        cx="22"
                        cy="22"
                        r={radius}
                        fill="none"
                        stroke={isSelected ? '#FFD166' : tool.accentHex}
                        strokeWidth="2.8"
                        strokeLinecap="round"
                        strokeDasharray={circumference}
                        strokeDashoffset={dashOffset}
                      />
                    </svg>
                    <span className="absolute font-mono-tech text-[10px] text-[#FDF6EC]">
                      {tool.proficiency}
                    </span>
                  </div>
                </div>

                {/* Workflow tag */}
                <p className="mt-3 text-xs text-[#C8B6A0] leading-relaxed line-clamp-1">
                  {tool.workflowTag[locale]}
                </p>
              </motion.button>
            );
          })}
        </AnimatePresence>
      </motion.div>

      {/* Connected Smart Cross-Linking Detail Ribbon */}
      {activeTool && (
        <motion.div
          key={activeTool.id}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.22 }}
          className="mt-6 amber-glass-strong rounded-2xl p-5 sm:p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-5"
        >
          <div className="space-y-2.5">
            <div className="flex flex-wrap items-center gap-2 text-xs font-mono-tech">
              <Layers className="w-3.5 h-3.5 text-[#F59E0B]" />
              <span className="text-[#FFD166] font-semibold">{activeTool.name}</span>
              <span className="text-[#8C7761]" aria-hidden="true">
                ·
              </span>
              <span className="text-[#C8B6A0]">{activeTool.workflowTag[locale]}</span>
            </div>

            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-[#FDF6EC]">
              {activeTool.deliverables.map((del, idx) => (
                <span key={idx} className="inline-flex items-center gap-2">
                  <Sparkles className="w-3.5 h-3.5 text-[#F59E0B] shrink-0" />
                  <span>{del[locale]}</span>
                </span>
              ))}
            </div>
          </div>

          <button
            type="button"
            onClick={() => {
              soundEngine.playClick();
              onJumpToFilteredWork(
                activeTool.linkedSection,
                activeTool.linkedFilter,
                activeTool.name
              );
            }}
            data-cursor="JUMP"
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full text-xs font-semibold text-[#080503] bg-gradient-to-r from-[#F59E0B] to-[#FFD166] hover:brightness-110 transition-all whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span>
              {locale === 'en'
                ? `View Projects Using ${activeTool.name.replace('Adobe ', '')}`
                : `عرض المشاريع المنفذة بـ ${activeTool.name.replace('Adobe ', '')}`}
            </span>
            <ArrowUpRight className="w-4 h-4" />
          </button>
        </motion.div>
      )}
    </section>
  );
}
