import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Volume2 } from 'lucide-react';
import { LanguageProficiency, Locale, UI_STRINGS } from '../data/portfolioData';
import { soundEngine } from '../utils/soundEngine';

interface LanguagesMatrixProps {
  languages: LanguageProficiency[];
  locale: Locale;
}

const AXES_META = [
  { key: 'reading' as const, en: 'Reading', ar: 'القراءة', startAngle: -82, sweep: 76, color: '#FFD166' },
  { key: 'writing' as const, en: 'Writing', ar: 'الكتابة', startAngle: 8, sweep: 76, color: '#F59E0B' },
  { key: 'speaking' as const, en: 'Speaking', ar: 'التحدث', startAngle: 98, sweep: 76, color: '#FF9100' },
  { key: 'listening' as const, en: 'Listening', ar: 'الاستماع', startAngle: 188, sweep: 76, color: '#D97706' },
];

function polarToCartesian(cx: number, cy: number, r: number, angleDeg: number) {
  const rad = ((angleDeg - 90) * Math.PI) / 180;
  return { x: cx + r * Math.cos(rad), y: cy + r * Math.sin(rad) };
}

function describeArc(cx: number, cy: number, r: number, startAngle: number, endAngle: number) {
  const start = polarToCartesian(cx, cy, r, endAngle);
  const end = polarToCartesian(cx, cy, r, startAngle);
  const largeArc = endAngle - startAngle <= 180 ? '0' : '1';
  return `M ${start.x} ${start.y} A ${r} ${r} 0 ${largeArc} 0 ${end.x} ${end.y}`;
}

export function LanguagesMatrix({ languages, locale }: LanguagesMatrixProps) {
  const [selectedId, setSelectedId] = useState<string>(languages[0]?.id ?? 'ar');
  const activeLang = languages.find((l) => l.id === selectedId) ?? languages[0];

  if (!activeLang) return null;

  return (
    <section
      id="languages"
      aria-labelledby="languages-heading"
      className="relative py-12 sm:py-20 lg:py-24 px-4 sm:px-8 max-w-[1320px] mx-auto"
    >
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
        <div>
          <p className="font-mono-tech text-xs text-[#F59E0B] tracking-wide mb-2">
            {UI_STRINGS.sections.languagesKicker[locale]}
          </p>
          <h2
            id="languages-heading"
            className="font-display font-bold text-2xl sm:text-3xl lg:text-4xl text-[#FDF6EC] text-balance"
          >
            {UI_STRINGS.sections.languagesTitle[locale]}
          </h2>
        </div>
        <p className="text-sm text-[#C8B6A0] max-w-[48ch]">
          {UI_STRINGS.sections.languagesSub[locale]}
        </p>
      </div>

      {/* Tactile Glass Language Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {languages.map((lang) => {
          const isSelected = lang.id === activeLang.id;
          const avg = Math.round(
            (lang.scores.reading +
              lang.scores.writing +
              lang.scores.speaking +
              lang.scores.listening) /
              4
          );

          return (
            <motion.button
              key={lang.id}
              type="button"
              onClick={() => {
                soundEngine.playClick();
                setSelectedId(lang.id);
              }}
              onMouseEnter={() => {
                soundEngine.playHover();
                setSelectedId(lang.id);
              }}
              data-cursor="INSPECT"
              whileHover={{ y: -3 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className={`group text-start rounded-2xl p-6 transition-all cursor-pointer relative overflow-hidden ${
                isSelected
                  ? 'amber-glass-strong border-[#FFD166]/55 shadow-[0_16px_48px_rgba(245,158,11,0.14)]'
                  : 'amber-glass hover:border-[#FFB347]/35'
              }`}
            >
              {/* Top Row: Name + CEFR + Audio Wave Bars */}
              <div className="flex items-start justify-between gap-3">
                <div>
                  <div className="flex items-center gap-2 text-xs text-[#8C7761] font-mono-tech">
                    <span className="text-[#FFD166] font-semibold">{lang.cefr}</span>
                    <span aria-hidden="true">·</span>
                    <span>{lang.nativeName}</span>
                  </div>
                  <h3 className="font-display font-bold text-xl text-[#FDF6EC] mt-1">
                    {lang.name[locale]}
                  </h3>
                  <p className="text-xs text-[#C8B6A0] mt-0.5">{lang.levelLabel[locale]}</p>
                </div>

                {/* Animated Audio-Wave Bars */}
                <div
                  aria-hidden="true"
                  className="flex items-end gap-[3px] h-7 px-2 py-1 rounded-lg bg-[#080503]/55 border border-[#FFB347]/15"
                >
                  {[0.45, 0.9, 0.6, 1, 0.5].map((h, i) => (
                    <motion.span
                      key={i}
                      className="w-[3px] rounded-full bg-gradient-to-t from-[#F59E0B] to-[#FFD166]"
                      animate={
                        isSelected
                          ? { scaleY: [0.35, h, 0.45, Math.min(1, h + 0.15), 0.35] }
                          : { scaleY: 0.3 }
                      }
                      transition={{
                        duration: 1.1 + i * 0.16,
                        repeat: isSelected ? Infinity : 0,
                        ease: 'easeInOut',
                      }}
                      style={{ height: '100%', transformOrigin: 'bottom' }}
                    />
                  ))}
                </div>
              </div>

              {/* Center Segmented 4-Axis Radial Dial + Script Emblem */}
              <div className="my-5 flex items-center justify-between gap-4">
                <div className="relative w-32 h-32 shrink-0">
                  <svg viewBox="0 0 140 140" className="w-full h-full">
                    {AXES_META.map((axis) => {
                      const trackPath = describeArc(
                        70,
                        70,
                        56,
                        axis.startAngle,
                        axis.startAngle + axis.sweep
                      );
                      const score = lang.scores[axis.key];
                      const activeEnd = axis.startAngle + (axis.sweep * score) / 100;
                      const valuePath = describeArc(70, 70, 56, axis.startAngle, activeEnd);

                      return (
                        <g key={axis.key}>
                          <path
                            d={trackPath}
                            fill="none"
                            stroke="rgba(255, 179, 71, 0.13)"
                            strokeWidth="6"
                            strokeLinecap="round"
                          />
                          <motion.path
                            d={valuePath}
                            fill="none"
                            stroke={axis.color}
                            strokeWidth={isSelected ? 6.5 : 5}
                            strokeLinecap="round"
                            initial={{ pathLength: 0 }}
                            whileInView={{ pathLength: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
                          />
                        </g>
                      );
                    })}
                  </svg>

                  {/* Native Script Emblem centered inside dial */}
                  <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <span className="font-display font-extrabold text-2xl text-[#FDF6EC] leading-none">
                      {lang.scriptEmblem}
                    </span>
                    <span className="font-mono-tech text-[10px] text-[#FFD166] mt-1">
                      {avg}%
                    </span>
                  </div>
                </div>

                {/* 4-Axis Tabular Readouts */}
                <div className="flex-1 grid grid-cols-2 gap-x-3 gap-y-2.5">
                  {AXES_META.map((axis) => (
                    <div key={axis.key} className="space-y-0.5">
                      <div className="text-[11px] text-[#8C7761]">{axis[locale]}</div>
                      <div className="font-mono-tech text-sm font-medium text-[#FDF6EC]">
                        {lang.scores[axis.key]}%
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.button>
          );
        })}
      </div>

      {/* Live Editorial Greeting Preview Ribbon */}
      <div className="mt-6 amber-glass rounded-2xl p-5 sm:p-6">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeLang.id}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col lg:flex-row lg:items-center justify-between gap-4"
          >
            <div className="space-y-1.5">
              <div className="flex items-center gap-2 text-xs font-mono-tech text-[#F59E0B]">
                <Volume2 className="w-3.5 h-3.5" />
                <span>
                  {activeLang.name[locale]} · {activeLang.cefr}
                </span>
              </div>
              <p
                dir={activeLang.id === 'ar' ? 'rtl' : 'ltr'}
                className="font-editorial italic text-xl sm:text-2xl text-[#FDF6EC] leading-snug"
              >
                “{activeLang.greeting}”
              </p>
              <p className="font-mono-tech text-xs text-[#8C7761]">{activeLang.phonetic}</p>
            </div>
            <div className="lg:max-w-sm lg:text-end text-sm text-[#C8B6A0] pt-3 lg:pt-0 border-t lg:border-t-0 border-[#FFB347]/15">
              {activeLang.meaning[locale]}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
