import { useEffect, useMemo, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import {
  Box,
  Columns3,
  LayoutGrid,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  X,
} from 'lucide-react';
import {
  DesignDiscipline,
  DesignProject,
  Locale,
  UI_STRINGS,
} from '../data/portfolioData';
import { ProjectArtwork } from './ProjectArtwork';
import { soundEngine } from '../utils/soundEngine';

interface DesignExhibitionProps {
  projects: DesignProject[];
  locale: Locale;
  activeFilter: string;
  onChangeFilter: (filter: string) => void;
  highlightedClientId?: string | null;
  onClearClientHighlight?: () => void;
  onOpenProject: (project: DesignProject) => void;
}

type ViewMode = '3d' | 'strip' | 'grid';

const DISCIPLINES: ('All' | DesignDiscipline)[] = [
  'All',
  'Editorial',
  'Branding',
  'Packaging',
  'Illustration',
  'Print',
];

const DISCIPLINE_AR: Record<string, string> = {
  All: 'الكل',
  Editorial: 'تحريري',
  Branding: 'هوية بصرية',
  Packaging: 'تغليف',
  Illustration: 'رسوم توضيحية',
  Print: 'طباعة فنية',
};

export function DesignExhibition({
  projects,
  locale,
  activeFilter,
  onChangeFilter,
  highlightedClientId,
  onClearClientHighlight,
  onOpenProject,
}: DesignExhibitionProps) {
  const [viewMode, setViewMode] = useState<ViewMode>('3d');
  const [stageIndex, setStageIndex] = useState(0);
  const stripRef = useRef<HTMLDivElement>(null);

  const filtered = useMemo(() => {
    let list = projects;
    if (highlightedClientId) {
      const clientMatches = list.filter((p) => p.clientLogoId === highlightedClientId);
      if (clientMatches.length > 0) return clientMatches;
    }
    if (activeFilter !== 'All') {
      list = list.filter(
        (p) =>
          p.discipline.toLowerCase() === activeFilter.toLowerCase() ||
          p.software.some((s) => s.toLowerCase().includes(activeFilter.toLowerCase()))
      );
    }
    return list.length > 0 ? list : projects;
  }, [projects, activeFilter, highlightedClientId]);

  useEffect(() => {
    setStageIndex(0);
  }, [activeFilter, highlightedClientId]);

  const activeStageProject = filtered[stageIndex] ?? filtered[0];

  const stepStage = (delta: number) => {
    soundEngine.playClick();
    setStageIndex((prev) => (prev + delta + filtered.length) % filtered.length);
  };

  return (
    <section
      id="design"
      aria-labelledby="design-heading"
      className="relative py-12 sm:py-20 lg:py-24 px-4 sm:px-8 max-w-[1320px] mx-auto"
    >
      {/* Header + View Mode Switcher */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
        <div>
          <p className="font-mono-tech text-xs text-[#F59E0B] tracking-wide mb-2">
            {UI_STRINGS.sections.designKicker[locale]}
          </p>
          <h2
            id="design-heading"
            className="font-display font-bold text-2xl sm:text-3xl lg:text-4xl text-[#FDF6EC] text-balance"
          >
            {UI_STRINGS.sections.designTitle[locale]}
          </h2>
          <p className="text-xs sm:text-sm text-[#C8B6A0] mt-2 max-w-[56ch]">
            {UI_STRINGS.sections.designSub[locale]}
          </p>
        </div>

        {/* View Mode Switcher: 3D Stage | Editorial Strip | Curated Grid */}
        <div className="flex items-center gap-1 p-1 rounded-xl bg-[#110B06]/90 border border-[#FFB347]/16 self-start lg:self-auto max-w-full overflow-x-auto no-scrollbar">
          {[
            { id: '3d' as const, icon: Box, en: '3D Stage', ar: 'منصة 3D' },
            { id: 'strip' as const, icon: Columns3, en: 'Editorial Strip', ar: 'شريط تحريري' },
            { id: 'grid' as const, icon: LayoutGrid, en: 'Curated Grid', ar: 'شبكة فنية' },
          ].map((m) => {
            const Icon = m.icon;
            const active = viewMode === m.id;
            return (
              <button
                key={m.id}
                type="button"
                onClick={() => {
                  soundEngine.playToggle(true);
                  setViewMode(m.id);
                }}
                className={`relative inline-flex items-center gap-1 sm:gap-1.5 px-2.5 py-1.5 sm:px-3.5 sm:py-2 rounded-lg text-[11px] sm:text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  active ? 'text-[#080503]' : 'text-[#C8B6A0] hover:text-[#FDF6EC]'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="designViewModePill"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="absolute inset-0 rounded-lg bg-gradient-to-r from-[#F59E0B] to-[#FFD166] -z-10"
                  />
                )}
                <Icon className="w-3.5 h-3.5" />
                <span>{locale === 'en' ? m.en : m.ar}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Discipline Filters */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-8">
        <div className="flex flex-wrap items-center gap-1.5">
          {DISCIPLINES.map((disc) => {
            const isSelected = activeFilter === disc && !highlightedClientId;
            return (
              <button
                key={disc}
                type="button"
                onClick={() => {
                  soundEngine.playClick();
                  onClearClientHighlight?.();
                  onChangeFilter(disc);
                }}
                className={`px-2.5 py-1 sm:px-3.5 sm:py-1.5 rounded-full text-[11px] sm:text-xs font-medium transition-all whitespace-nowrap shrink-0 cursor-pointer border ${
                  isSelected
                    ? 'bg-[#F59E0B]/18 text-[#FFD166] border-[#FFD166]/55'
                    : 'bg-transparent text-[#C8B6A0] border-[#FFB347]/15 hover:text-[#FDF6EC] hover:border-[#FFB347]/35'
                }`}
              >
                {locale === 'en' ? disc : DISCIPLINE_AR[disc]}
              </button>
            );
          })}
        </div>

        {highlightedClientId && onClearClientHighlight && (
          <button
            type="button"
            onClick={onClearClientHighlight}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-mono-tech text-[#FFD166] bg-[#F59E0B]/15 border border-[#FFD166]/40 cursor-pointer"
          >
            <span>{locale === 'en' ? 'Client Filter Active' : 'تصفية العميل مفعّلة'}</span>
            <X className="w-3.5 h-3.5" />
          </button>
        )}
      </div>

      {/* VIEW 1: 3D PERSPECTIVE STAGE (Coverflow Spatial Carousel) */}
      {viewMode === '3d' && activeStageProject && (
        <div className="relative">
          {/* Volumetric Amber Backlight */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[560px] h-[320px] rounded-full opacity-45 blur-3xl -z-10"
            style={{
              background:
                'radial-gradient(circle, rgba(245,158,11,0.45) 0%, rgba(124,45,18,0.18) 55%, transparent 75%)',
            }}
          />

          <div
            className="relative h-[420px] sm:h-[470px] flex items-center justify-center overflow-hidden"
            style={{ perspective: 1300 }}
          >
            {filtered.map((proj, idx) => {
              let offset = idx - stageIndex;
              if (offset > filtered.length / 2) offset -= filtered.length;
              if (offset < -filtered.length / 2) offset += filtered.length;
              const abs = Math.abs(offset);
              const isCenter = offset === 0;

              if (abs > 2) return null;

              return (
                <motion.div
                  key={proj.id}
                  onClick={() => {
                    if (isCenter) {
                      soundEngine.playDrawer(true);
                      onOpenProject(proj);
                    } else {
                      soundEngine.playClick();
                      setStageIndex(idx);
                    }
                  }}
                  data-cursor={isCenter ? 'INSPECT' : 'VIEW'}
                  animate={{
                    x: `${offset * 62}%`,
                    scale: isCenter ? 1 : abs === 1 ? 0.82 : 0.66,
                    rotateY: offset * -24,
                    opacity: isCenter ? 1 : abs === 1 ? 0.62 : 0.25,
                    zIndex: 10 - abs,
                  }}
                  transition={{ type: 'spring', stiffness: 260, damping: 28 }}
                  className={`absolute w-[84%] sm:w-[62%] md:w-[54%] max-w-[640px] rounded-3xl overflow-hidden cursor-pointer border ${
                    isCenter
                      ? 'border-[#FFD166]/60 shadow-[0_28px_80px_rgba(0,0,0,0.85)]'
                      : 'border-[#FFB347]/20'
                  }`}
                >
                  <div className="aspect-[16/10] w-full relative">
                    <ProjectArtwork
                      theme={proj.visualTheme}
                      variant="final"
                      coverImage={proj.coverImage}
                      title={proj.title[locale]}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#080503]/90 via-[#080503]/15 to-transparent" />
                    <div className="absolute bottom-0 inset-x-0 p-5 sm:p-6 flex items-end justify-between gap-4">
                      <div>
                        <div className="font-mono-tech text-[11px] text-[#FFD166]">
                          {proj.discipline} · {proj.year}
                        </div>
                        <h3 className="font-display font-bold text-xl sm:text-2xl text-[#FDF6EC] mt-0.5">
                          {proj.title[locale]}
                        </h3>
                        <p className="text-xs sm:text-sm text-[#C8B6A0] mt-0.5 line-clamp-1">
                          {proj.subtitle[locale]}
                        </p>
                      </div>
                      {isCenter && (
                        <span className="w-10 h-10 rounded-full bg-gradient-to-br from-[#F59E0B] to-[#FFD166] text-[#080503] flex items-center justify-center shrink-0">
                          <ArrowUpRight className="w-5 h-5" />
                        </span>
                      )}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* 3D Stage Controls */}
          <div className="mt-4 flex items-center justify-between gap-4">
            <div className="font-mono-tech text-xs text-[#C8B6A0]">
              {String(stageIndex + 1).padStart(2, '0')} / {String(filtered.length).padStart(2, '0')}{' '}
              · {activeStageProject.software.slice(0, 3).join(' · ')}
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => stepStage(-1)}
                aria-label="Previous exhibition piece"
                className="p-2.5 rounded-full amber-glass text-[#FDF6EC] hover:border-[#FFD166]/60 cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => {
                  soundEngine.playDrawer(true);
                  onOpenProject(activeStageProject);
                }}
                className="px-4 py-2 rounded-full text-xs font-semibold text-[#080503] bg-gradient-to-r from-[#F59E0B] to-[#FFD166] cursor-pointer whitespace-nowrap"
              >
                {locale === 'en' ? 'Open Case Study & Loupe' : 'فتح دراسة الحالة والمقارنة'}
              </button>
              <button
                type="button"
                onClick={() => stepStage(1)}
                aria-label="Next exhibition piece"
                className="p-2.5 rounded-full amber-glass text-[#FDF6EC] hover:border-[#FFD166]/60 cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* VIEW 2: EDITORIAL HORIZONTAL STRIP */}
      {viewMode === 'strip' && (
        <div className="relative">
          <div
            ref={stripRef}
            className="flex gap-5 overflow-x-auto pb-4 snap-x snap-mandatory no-scrollbar"
          >
            {filtered.map((proj, idx) => (
              <motion.article
                key={proj.id}
                whileHover={{ y: -4 }}
                onClick={() => {
                  soundEngine.playDrawer(true);
                  onOpenProject(proj);
                }}
                data-cursor="INSPECT"
                className="snap-start shrink-0 w-[86vw] sm:w-[480px] amber-glass rounded-3xl overflow-hidden cursor-pointer group"
              >
                <div className="aspect-[16/10] overflow-hidden relative">
                  <div className="w-full h-full transition-transform duration-500 group-hover:scale-105">
                    <ProjectArtwork
                      theme={proj.visualTheme}
                      variant="final"
                      coverImage={proj.coverImage}
                      title={proj.title[locale]}
                    />
                  </div>
                </div>
                <div className="p-5 sm:p-6 flex items-start justify-between gap-4">
                  <div className="min-w-0">
                    <div className="font-mono-tech text-[11px] text-[#F59E0B]">
                      {String(idx + 1).padStart(2, '0')} · {proj.discipline} · {proj.year}
                    </div>
                    <h3 className="font-display font-bold text-xl text-[#FDF6EC] mt-1 group-hover:text-[#FFD166] transition-colors">
                      {proj.title[locale]}
                    </h3>
                    <p className="text-xs text-[#C8B6A0] mt-1 line-clamp-2">
                      {proj.subtitle[locale]}
                    </p>
                  </div>
                  <ArrowUpRight className="w-5 h-5 text-[#8C7761] group-hover:text-[#FFD166] transition-colors shrink-0 mt-1" />
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      )}

      {/* VIEW 3: CURATED ASYMMETRIC BENTO GRID */}
      {viewMode === 'grid' && (
        <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
          {filtered.map((proj, idx) => {
            const isWide = proj.featuredSpan === 'wide' || idx < 2;
            return (
              <motion.article
                key={proj.id}
                layout
                whileHover={{ y: -4 }}
                onClick={() => {
                  soundEngine.playDrawer(true);
                  onOpenProject(proj);
                }}
                data-cursor="INSPECT"
                className={`${
                  isWide ? 'md:col-span-6' : 'md:col-span-6 lg:col-span-4'
                } amber-glass rounded-3xl overflow-hidden cursor-pointer group flex flex-col`}
              >
                <div className="aspect-[16/10] w-full overflow-hidden relative">
                  <div className="w-full h-full transition-transform duration-500 group-hover:scale-[1.04]">
                    <ProjectArtwork
                      theme={proj.visualTheme}
                      variant="final"
                      coverImage={proj.coverImage}
                      title={proj.title[locale]}
                    />
                  </div>
                </div>
                <div className="p-5 flex-1 flex flex-col justify-between gap-3">
                  <div>
                    <div className="font-mono-tech text-[11px] text-[#F59E0B]">
                      {proj.discipline} · {proj.year} · {proj.client[locale]}
                    </div>
                    <h3 className="font-display font-bold text-lg sm:text-xl text-[#FDF6EC] mt-1 group-hover:text-[#FFD166] transition-colors">
                      {proj.title[locale]}
                    </h3>
                    <p className="text-xs text-[#C8B6A0] mt-1 leading-relaxed">
                      {proj.subtitle[locale]}
                    </p>
                  </div>
                  <div className="pt-3 border-t border-[#FFB347]/12 flex items-center justify-between text-[11px] font-mono-tech text-[#8C7761]">
                    <span className="truncate">{proj.software.slice(0, 3).join(' · ')}</span>
                    <span className="text-[#FFD166] inline-flex items-center gap-1 shrink-0">
                      <span>{locale === 'en' ? 'Case Study' : 'التفاصيل'}</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      )}
    </section>
  );
}
