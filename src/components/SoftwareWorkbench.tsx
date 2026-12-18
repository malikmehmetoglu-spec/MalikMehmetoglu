import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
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
  { id: 'web-cloud', en: 'Data & Office', ar: 'البيانات وأوفيس' },
  { id: 'ai-stack', en: 'AI & Marketing', ar: 'الذكاء الاصطناعي والتسويق' },
];

function ensureTrackDensity(items: SoftwareTool[], minCount = 6): SoftwareTool[] {
  if (items.length === 0) return [];
  const result: SoftwareTool[] = [...items];
  while (result.length < minCount) {
    result.push(...items);
  }
  return result;
}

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

  const { row1, row2 } = useMemo(() => {
    if (filteredTools.length <= 1) {
      const filled = ensureTrackDensity(filteredTools, 6);
      return { row1: filled, row2: filled };
    }
    const mid = Math.ceil(filteredTools.length / 2);
    const firstHalf = filteredTools.slice(0, mid);
    const secondHalf = filteredTools.slice(mid);
    return {
      row1: ensureTrackDensity(firstHalf, 6),
      row2: ensureTrackDensity(secondHalf.length > 0 ? secondHalf : firstHalf, 6),
    };
  }, [filteredTools]);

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

  const renderToolPill = (tool: SoftwareTool, key: string) => {
    const isSelected = activeTool?.id === tool.id;
    return (
      <button
        key={key}
        type="button"
        onClick={() => {
          soundEngine.playClick();
          setSelectedToolId(tool.id);
        }}
        onMouseEnter={() => {
          soundEngine.playHover();
          setSelectedToolId(tool.id);
        }}
        data-cursor="INSPECT"
        className={`group flex items-center gap-3 px-3.5 py-2.5 sm:px-4 sm:py-3 rounded-2xl shrink-0 transition-all cursor-pointer text-start ${
          isSelected
            ? 'amber-glass-strong border-[#FFD166]/65 shadow-[0_10px_28px_rgba(245,158,11,0.18)]'
            : 'amber-glass hover:border-[#FFB347]/40'
        }`}
      >
        <div
          className="w-9 h-9 rounded-xl flex items-center justify-center font-display font-extrabold text-xs sm:text-sm shrink-0 border"
          style={{
            backgroundColor: `${tool.accentHex}18`,
            borderColor: `${tool.accentHex}45`,
            color: tool.accentHex,
          }}
        >
          {tool.monogram}
        </div>

        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <span className="text-xs sm:text-sm font-semibold text-[#FDF6EC] whitespace-nowrap">
              {tool.name}
            </span>
            <span
              className="font-mono-tech text-[10px] px-1.5 py-0.5 rounded-full border shrink-0"
              style={{
                borderColor: isSelected ? 'rgba(255,209,102,0.5)' : `${tool.accentHex}35`,
                color: isSelected ? '#FFD166' : tool.accentHex,
                backgroundColor: isSelected ? 'rgba(245,158,11,0.12)' : `${tool.accentHex}10`,
              }}
            >
              {tool.proficiency}%
            </span>
          </div>
          <div className="text-[10px] sm:text-[11px] text-[#8C7761] whitespace-nowrap max-w-[190px] truncate mt-0.5">
            {tool.workflowTag[locale]}
          </div>
        </div>
      </button>
    );
  };

  return (
    <section
      id="arsenal"
      aria-labelledby="arsenal-heading"
      className="relative py-12 sm:py-16 lg:py-20 px-4 sm:px-8 max-w-[1320px] mx-auto overflow-hidden"
    >
      {/* Header & Animated Filter Tabs */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 sm:gap-6 mb-7">
        <div>
          <p className="font-mono-tech text-xs text-[#F59E0B] tracking-wide mb-1.5">
            {UI_STRINGS.sections.workbenchKicker[locale]}
          </p>
          <h2
            id="arsenal-heading"
            className="font-display font-bold text-2xl sm:text-3xl lg:text-4xl text-[#FDF6EC] text-balance"
          >
            {UI_STRINGS.sections.workbenchTitle[locale]}
          </h2>
          <p className="text-xs sm:text-sm text-[#C8B6A0] mt-1.5 max-w-[56ch]">
            {UI_STRINGS.sections.workbenchSub[locale]}
          </p>
        </div>

        {/* Category Filter Tabs */}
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

      {/* Dual Counter-Scrolling Infinite Marquee Ribbons */}
      <div dir="ltr" className="relative space-y-3 overflow-hidden py-1">
        {/* Left & Right Edge Fades */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 w-10 sm:w-24 z-10 bg-gradient-to-r from-[#080503] via-[#080503]/85 to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 w-10 sm:w-24 z-10 bg-gradient-to-l from-[#080503] via-[#080503]/85 to-transparent"
        />

        {/* Row 1: Scrolls Left */}
        <div className="workbench-marquee-left flex w-max items-center hover:[animation-play-state:paused]">
          {[0, 1].map((copyIdx) => (
            <div
              key={`r1-${copyIdx}`}
              aria-hidden={copyIdx === 1}
              className="flex shrink-0 items-center gap-2.5 sm:gap-3 pr-2.5 sm:pr-3"
            >
              {row1.map((tool, idx) =>
                renderToolPill(tool, `r1-${copyIdx}-${tool.id}-${idx}`)
              )}
            </div>
          ))}
        </div>

        {/* Row 2: Scrolls Right (Opposite Direction) */}
        <div className="workbench-marquee-right flex w-max items-center hover:[animation-play-state:paused]">
          {[0, 1].map((copyIdx) => (
            <div
              key={`r2-${copyIdx}`}
              aria-hidden={copyIdx === 1}
              className="flex shrink-0 items-center gap-2.5 sm:gap-3 pr-2.5 sm:pr-3"
            >
              {row2.map((tool, idx) =>
                renderToolPill(tool, `r2-${copyIdx}-${tool.id}-${idx}`)
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Compact Connected Inspector Ribbon */}
      {activeTool && (
        <motion.div
          key={activeTool.id}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.2 }}
          className="mt-5 amber-glass-strong rounded-2xl p-4 sm:p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4"
        >
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2 text-xs font-mono-tech">
              <Layers className="w-3.5 h-3.5 text-[#F59E0B]" />
              <span className="text-[#FFD166] font-semibold">{activeTool.name}</span>
              <span className="text-[#8C7761]" aria-hidden="true">·</span>
              <span className="text-[#F59E0B]">
                {activeTool.proficiency}% · {activeTool.years}{' '}
                {locale === 'en' ? 'yrs' : 'سنوات'}
              </span>
              <span className="hidden sm:inline text-[#8C7761]" aria-hidden="true">·</span>
              <span className="text-[#C8B6A0]">{activeTool.workflowTag[locale]}</span>
            </div>

            <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs sm:text-sm text-[#FDF6EC]">
              {activeTool.deliverables.map((del, idx) => (
                <span key={idx} className="inline-flex items-center gap-1.5">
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
            className="inline-flex items-center justify-center gap-2 px-4 py-2 sm:px-5 sm:py-2.5 rounded-full text-xs font-semibold text-[#080503] bg-gradient-to-r from-[#F59E0B] to-[#FFD166] hover:brightness-110 transition-all whitespace-nowrap shrink-0 cursor-pointer"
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
