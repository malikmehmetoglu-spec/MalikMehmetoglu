import { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, MapPin, CheckCircle2, Building2 } from 'lucide-react';
import {
  ExperienceCategory,
  ExperienceItem,
  Locale,
  UI_STRINGS,
} from '../data/portfolioData';
import { soundEngine } from '../utils/soundEngine';

interface ExperienceTimelineProps {
  experiences: ExperienceItem[];
  locale: Locale;
}

const ROLE_FILTERS: { id: 'all' | ExperienceCategory; en: string; ar: string }[] = [
  { id: 'all', en: 'All Roles', ar: 'جميع الأدوار' },
  { id: 'creative', en: 'Creative & Design', ar: 'التصميم والإبداع' },
  { id: 'publishing', en: 'Media & Publishing', ar: 'الإعلام والنشر' },
  { id: 'web-tech', en: 'Data & Digital', ar: 'البيانات والرقمي' },
  { id: 'freelance', en: 'Remote & Consulting', ar: 'عمل عن بُعد واستشارات' },
];

export function ExperienceTimeline({ experiences, locale }: ExperienceTimelineProps) {
  const [filter, setFilter] = useState<'all' | ExperienceCategory>('all');
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const filtered = useMemo(() => {
    if (filter === 'all') return experiences;
    return experiences.filter((e) => e.category === filter);
  }, [experiences, filter]);

  return (
    <section
      id="journey"
      aria-labelledby="journey-heading"
      className="relative py-12 sm:py-20 lg:py-24 px-4 sm:px-8 max-w-[1320px] mx-auto"
    >
      {/* Header + Filter Bar */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 mb-10">
        <div>
          <p className="font-mono-tech text-xs text-[#F59E0B] tracking-wide mb-2">
            {UI_STRINGS.sections.journeyKicker[locale]}
          </p>
          <h2
            id="journey-heading"
            className="font-display font-bold text-2xl sm:text-3xl lg:text-4xl text-[#FDF6EC] text-balance"
          >
            {UI_STRINGS.sections.journeyTitle[locale]}
          </h2>
          <p className="text-xs sm:text-sm text-[#C8B6A0] mt-2 max-w-[56ch]">
            {UI_STRINGS.sections.journeySub[locale]}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-1 p-1 rounded-xl bg-[#110B06]/90 border border-[#FFB347]/16 self-start lg:self-auto max-w-full overflow-x-auto no-scrollbar">
          {ROLE_FILTERS.map((f) => {
            const active = filter === f.id;
            return (
              <button
                key={f.id}
                type="button"
                onClick={() => {
                  soundEngine.playClick();
                  setFilter(f.id);
                }}
                className={`relative px-2.5 py-1.5 sm:px-3.5 sm:py-2 rounded-lg text-[11px] sm:text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  active ? 'text-[#080503]' : 'text-[#C8B6A0] hover:text-[#FDF6EC]'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="experienceFilterIndicator"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="absolute inset-0 rounded-lg bg-gradient-to-r from-[#F59E0B] to-[#FFD166] -z-10"
                  />
                )}
                {f[locale]}
              </button>
            );
          })}
        </div>
      </div>

      {/* Non-Chronological Organizations & Roles Card Grid (No Dates / No Timeline Spine) */}
      <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        <AnimatePresence mode="popLayout">
          {filtered.map((exp) => {
            const isExpanded = expandedId === exp.id;
            return (
              <motion.article
                key={exp.id}
                layout
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                className={`rounded-2xl p-5 flex flex-col justify-between transition-all ${
                  isExpanded
                    ? 'amber-glass-strong border-[#FFD166]/55 shadow-[0_16px_42px_rgba(245,158,11,0.12)]'
                    : 'amber-glass hover:border-[#FFB347]/35'
                }`}
              >
                <div>
                  {/* Organization & Employment Type Badge */}
                  <div className="flex items-start justify-between gap-2 mb-3">
                    <div className="inline-flex items-center gap-1.5 text-xs font-medium text-[#FFD166] min-w-0">
                      <Building2 className="w-3.5 h-3.5 text-[#F59E0B] shrink-0" />
                      <span className="truncate">{exp.organization[locale]}</span>
                    </div>
                    <span className="font-mono-tech text-[10px] px-2 py-0.5 rounded-full bg-[#F59E0B]/12 border border-[#FFB347]/25 text-[#C8B6A0] shrink-0">
                      {exp.employmentType[locale].split('·')[0].trim()}
                    </span>
                  </div>

                  {/* Role Title */}
                  <h3 className="font-display font-bold text-base sm:text-lg text-[#FDF6EC] leading-snug">
                    {exp.role[locale]}
                  </h3>

                  {/* Domain / Location */}
                  <div className="mt-1.5 flex items-center gap-1 text-[11px] text-[#8C7761]">
                    <MapPin className="w-3 h-3 text-[#F59E0B]/80 shrink-0" />
                    <span>{exp.location[locale]}</span>
                  </div>

                  {/* Role Summary */}
                  <p className="mt-3 text-xs sm:text-[13px] text-[#C8B6A0] leading-relaxed">
                    {exp.summary[locale]}
                  </p>
                </div>

                {/* Tools & Expandable Highlights */}
                <div className="mt-4 pt-3.5 border-t border-[#FFB347]/12 space-y-3">
                  <div className="flex flex-wrap gap-1.5">
                    {exp.tools.slice(0, 4).map((tool) => (
                      <span
                        key={tool}
                        className="font-mono-tech text-[10px] px-2 py-0.5 rounded-md bg-white/[0.04] border border-[#FFB347]/15 text-[#C8B6A0]"
                      >
                        {tool}
                      </span>
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      soundEngine.playClick();
                      setExpandedId(isExpanded ? null : exp.id);
                    }}
                    className="w-full flex items-center justify-between text-[11px] font-mono-tech text-[#FFD166] hover:text-[#FDF6EC] transition-colors cursor-pointer pt-0.5"
                  >
                    <span>
                      {isExpanded
                        ? locale === 'en'
                          ? 'Hide Details'
                          : 'إخفاء التفاصيل'
                        : locale === 'en'
                          ? 'Impact & Key Highlights'
                          : 'أبرز الإنجازات والتفاصيل'}
                    </span>
                    <ChevronDown
                      className={`w-3.5 h-3.5 transition-transform duration-200 ${
                        isExpanded ? 'rotate-180' : ''
                      }`}
                    />
                  </button>

                  <AnimatePresence initial={false}>
                    {isExpanded && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.22 }}
                        className="overflow-hidden"
                      >
                        <div className="pt-2 space-y-2">
                          {exp.achievements.map((ach, i) => (
                            <div
                              key={i}
                              className="flex items-start gap-2 text-xs text-[#FDF6EC]/90"
                            >
                              <CheckCircle2 className="w-3.5 h-3.5 text-[#F59E0B] shrink-0 mt-0.5" />
                              <span>{ach[locale]}</span>
                            </div>
                          ))}
                          <p className="text-[11px] text-[#8C7761] leading-relaxed pt-1">
                            {exp.story[locale]}
                          </p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </motion.article>
            );
          })}
        </AnimatePresence>
      </motion.div>
    </section>
  );
}
