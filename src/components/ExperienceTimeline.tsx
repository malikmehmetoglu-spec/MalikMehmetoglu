import { useMemo, useRef, useState } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import { ChevronDown, MapPin, CheckCircle2 } from 'lucide-react';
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
  { id: 'publishing', en: 'Publishing', ar: 'النشر والتحرير' },
  { id: 'web-tech', en: 'Web & Tech', ar: 'الويب والتقنية' },
  { id: 'freelance', en: 'Freelance & Licensing', ar: 'عمل حر وترخيص' },
];

export function ExperienceTimeline({ experiences, locale }: ExperienceTimelineProps) {
  const [filter, setFilter] = useState<'all' | ExperienceCategory>('all');
  const [expandedId, setExpandedId] = useState<string | null>(experiences[0]?.id ?? null);
  const containerRef = useRef<HTMLDivElement>(null);

  const filtered = useMemo(() => {
    if (filter === 'all') return experiences;
    return experiences.filter((e) => e.category === filter);
  }, [experiences, filter]);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start 75%', 'end 65%'],
  });

  const lineScaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section
      id="journey"
      aria-labelledby="journey-heading"
      className="relative py-12 sm:py-20 lg:py-24 px-4 sm:px-8 max-w-[1320px] mx-auto"
    >
      {/* Header + Filter Bar */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14">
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
                    layoutId="timelineFilterIndicator"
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

      {/* The Living Scroll Thread Spine */}
      <div ref={containerRef} className="relative">
        {/* Static Track Line */}
        <div
          aria-hidden="true"
          className="absolute top-0 bottom-0 left-4 lg:left-1/2 lg:-translate-x-1/2 w-[2px] bg-[#FFB347]/15"
        />
        {/* Illuminated Molten-Amber Drawing Thread */}
        <motion.div
          aria-hidden="true"
          style={{ scaleY: lineScaleY, transformOrigin: 'top' }}
          className="absolute top-0 bottom-0 left-4 lg:left-1/2 lg:-translate-x-1/2 w-[2px] bg-gradient-to-b from-[#FFD166] via-[#F59E0B] to-[#FF9100] shadow-[0_0_16px_rgba(245,158,11,0.85)]"
        />

        <div className="space-y-8 lg:space-y-10">
          {filtered.map((item, idx) => {
            const isLeft = idx % 2 === 0;
            const isExpanded = expandedId === item.id;

            return (
              <div
                key={item.id}
                className="relative grid grid-cols-1 lg:grid-cols-12 items-start gap-6 pl-11 lg:pl-0"
              >
                {/* Milestone Node on the Spine */}
                <motion.div
                  initial={{ scale: 0.7, opacity: 0.5 }}
                  whileInView={{ scale: 1, opacity: 1 }}
                  viewport={{ once: true, amount: 0.5 }}
                  transition={{ duration: 0.4 }}
                  aria-hidden="true"
                  className="absolute left-4 lg:left-1/2 -translate-x-1/2 top-6 z-10 w-4 h-4 rounded-full bg-[#080503] border-2 border-[#FFD166] shadow-[0_0_20px_rgba(255,209,102,0.85)] flex items-center justify-center"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-[#FFD166]" />
                </motion.div>

                {/* Alternating Editorial Glass Card */}
                <motion.article
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                  className={`amber-glass rounded-3xl p-5 sm:p-6 ${
                    isLeft ? 'lg:col-span-5 lg:col-start-1' : 'lg:col-span-5 lg:col-start-8'
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 font-mono-tech text-[11px] text-[#F59E0B]">
                    <span>{item.period}</span>
                    <span className="text-[#8C7761]">{item.employmentType[locale]}</span>
                  </div>

                  <h3 className="font-display font-bold text-lg sm:text-xl text-[#FDF6EC] mt-2">
                    {item.role[locale]}
                  </h3>

                  <div className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#C8B6A0]">
                    <span className="font-medium text-[#FFD166]">{item.organization[locale]}</span>
                    <span className="text-[#8C7761]" aria-hidden="true">
                      ·
                    </span>
                    <span className="inline-flex items-center gap-1 text-[#8C7761]">
                      <MapPin className="w-3 h-3" />
                      {item.location[locale]}
                    </span>
                  </div>

                  <p className="mt-3 text-sm text-[#C8B6A0] leading-relaxed">
                    {item.summary[locale]}
                  </p>

                  {/* Quantified Achievements */}
                  <div className="mt-4 space-y-1.5">
                    {item.achievements.map((ach, i) => (
                      <div key={i} className="flex items-start gap-2 text-xs text-[#FDF6EC]">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#F59E0B] shrink-0 mt-0.5" />
                        <span>{ach[locale]}</span>
                      </div>
                    ))}
                  </div>

                  {/* Tools & Expandable Story Toggle */}
                  <div className="mt-5 pt-4 border-t border-[#FFB347]/14 flex flex-wrap items-center justify-between gap-3">
                    <div className="font-mono-tech text-[11px] text-[#8C7761]">
                      {item.tools.join(' · ')}
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        soundEngine.playClick();
                        setExpandedId(isExpanded ? null : item.id);
                      }}
                      aria-expanded={isExpanded}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#FFD166] hover:text-[#FDF6EC] transition-colors cursor-pointer"
                    >
                      <span>
                        {locale === 'en' ? 'Key Deliverables & Story' : 'القصة وأبرز المخرجات'}
                      </span>
                      <ChevronDown
                        className={`w-4 h-4 transition-transform duration-200 ${
                          isExpanded ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                  </div>

                  <AnimatePresence initial={false}>
                    {isExpanded && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                        className="overflow-hidden"
                      >
                        <p className="mt-3 pt-3 border-t border-[#FFB347]/12 text-xs sm:text-sm text-[#C8B6A0] leading-relaxed">
                          {item.story[locale]}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.article>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
