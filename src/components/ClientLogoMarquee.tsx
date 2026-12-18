import { useState } from 'react';
import {
  motion,
  useScroll,
  useVelocity,
  useSpring,
  useMotionValue,
  useAnimationFrame,
  useReducedMotion,
} from 'framer-motion';
import { ClientLogo, Locale, UI_STRINGS } from '../data/portfolioData';
import { soundEngine } from '../utils/soundEngine';

interface ClientLogoMarqueeProps {
  logos: ClientLogo[];
  locale: Locale;
  onSelectClientLogo: (logo: ClientLogo) => void;
}

function ClientEmblemSvg({ type }: { type: ClientLogo['emblemType'] }) {
  switch (type) {
    case 'home-optical':
      return (
        <svg viewBox="0 0 36 36" className="w-7 h-7 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4">
          <circle cx="18" cy="18" r="12" />
          <line x1="12" y1="6" x2="12" y2="30" />
          <line x1="24" y1="6" x2="24" y2="30" />
          <line x1="12" y1="18" x2="24" y2="18" />
        </svg>
      );
    case 'tayarat':
      return (
        <svg viewBox="0 0 36 36" className="w-7 h-7 shrink-0" fill="none" stroke="currentColor" strokeWidth="2">
          <polygon points="18,4 30,15 18,32 6,15" />
          <line x1="18" y1="4" x2="18" y2="32" />
          <line x1="6" y1="15" x2="30" y2="15" />
        </svg>
      );
    case 'atlas-geo':
      return (
        <svg viewBox="0 0 36 36" className="w-7 h-7 shrink-0" fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="18" cy="18" r="12" />
          <ellipse cx="18" cy="18" rx="6" ry="12" />
          <line x1="6" y1="18" x2="30" y2="18" />
        </svg>
      );
    case 'horizon-auto':
      return (
        <svg viewBox="0 0 36 36" className="w-7 h-7 shrink-0" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M 6 22 Q 18 8 30 22" />
          <circle cx="18" cy="18" r="3.5" fill="currentColor" />
          <line x1="8" y1="27" x2="28" y2="27" />
        </svg>
      );
    case 'noor-roast':
      return (
        <svg viewBox="0 0 36 36" className="w-7 h-7 shrink-0" fill="none" stroke="currentColor" strokeWidth="2">
          <circle cx="18" cy="18" r="11" />
          <path d="M 18 7 C 13 14, 23 22, 18 29" />
        </svg>
      );
    case 'anatolia-play':
      return (
        <svg viewBox="0 0 36 36" className="w-7 h-7 shrink-0" fill="none" stroke="currentColor" strokeWidth="2">
          <polygon points="18,6 30,13 18,20 6,13" />
          <polyline points="6,13 6,23 18,30 30,23 30,13" />
          <line x1="18" y1="20" x2="18" y2="30" />
        </svg>
      );
    case 'kinetix-press':
      return (
        <svg viewBox="0 0 36 36" className="w-7 h-7 shrink-0" fill="none" stroke="currentColor" strokeWidth="2">
          <rect x="6" y="7" width="11" height="22" />
          <rect x="19" y="7" width="11" height="22" />
        </svg>
      );
    case 'levant-print':
      return (
        <svg viewBox="0 0 36 36" className="w-7 h-7 shrink-0" fill="none" stroke="currentColor" strokeWidth="2">
          <polygon points="18,6 30,28 6,28" />
          <circle cx="18" cy="21" r="3" />
        </svg>
      );
    case 'nomad-cloud':
      return (
        <svg viewBox="0 0 36 36" className="w-7 h-7 shrink-0" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M 10 25 H 26 A 5 5 0 0 0 26 15 A 7 7 0 0 0 13 13 A 5 5 0 0 0 10 25 Z" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 36 36" className="w-7 h-7 shrink-0" fill="none" stroke="currentColor" strokeWidth="2">
          <rect x="8" y="8" width="20" height="20" rx="4" />
          <circle cx="18" cy="18" r="4" />
        </svg>
      );
  }
}

interface VelocityRowProps {
  items: ClientLogo[];
  baseVelocity: number;
  locale: Locale;
  onSelect: (logo: ClientLogo) => void;
}

function VelocityRow({ items, baseVelocity, locale, onSelect }: VelocityRowProps) {
  const prefersReducedMotion = useReducedMotion();
  const [paused, setPaused] = useState(false);
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  const baseX = useMotionValue(0);
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, { damping: 50, stiffness: 360 });

  useAnimationFrame((_, delta) => {
    if (prefersReducedMotion || paused) return;
    const v = smoothVelocity.get();
    const boost = Math.min(2.6, Math.abs(v) / 600);
    const dir = baseVelocity > 0 ? 1 : -1;
    let next = baseX.get() + dir * (Math.abs(baseVelocity) * (1 + boost)) * (delta / 1000);

    // Wrap cleanly between -50% and 0%
    if (next <= -50) next += 50;
    if (next > 0) next -= 50;
    baseX.set(next);
  });

  const repeated = [...items, ...items, ...items, ...items];

  return (
    <div
      className="relative overflow-hidden py-3"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => {
        setPaused(false);
        setHoveredId(null);
      }}
    >
      <VelocityTrack
        baseX={baseX}
        reduced={Boolean(prefersReducedMotion)}
        items={repeated}
        locale={locale}
        hoveredId={hoveredId}
        setHoveredId={setHoveredId}
        onSelect={onSelect}
      />
    </div>
  );
}

function VelocityTrack({
  baseX,
  reduced,
  items,
  locale,
  hoveredId,
  setHoveredId,
  onSelect,
}: {
  baseX: ReturnType<typeof useMotionValue<number>>;
  reduced: boolean;
  items: ClientLogo[];
  locale: Locale;
  hoveredId: string | null;
  setHoveredId: (id: string | null) => void;
  onSelect: (logo: ClientLogo) => void;
}) {
  const xPercent = useMotionValue('0%');

  useAnimationFrame(() => {
    if (!reduced) {
      xPercent.set(`${baseX.get()}%`);
    }
  });

  return (
    <motion.div
      style={{ x: reduced ? '0%' : xPercent }}
      className="flex gap-4 w-max will-change-transform"
    >
      {items.map((logo, idx) => {
        const uniqueKey = `${logo.id}-${idx}`;
        const isHovered = hoveredId === uniqueKey;
        return (
          <button
            key={uniqueKey}
            type="button"
            onMouseEnter={() => {
              soundEngine.playHover();
              setHoveredId(uniqueKey);
            }}
            onMouseLeave={() => setHoveredId(null)}
            onClick={() => {
              soundEngine.playClick();
              onSelect(logo);
            }}
            data-cursor="FILTER"
            className={`group relative flex items-center gap-3.5 px-6 py-4 rounded-2xl border transition-all duration-200 cursor-pointer shrink-0 ${
              isHovered
                ? 'bg-[#1A1008] border-[#FFD166]/60 text-[#FDF6EC] -translate-y-1 shadow-[0_12px_36px_rgba(245,158,11,0.22)]'
                : 'bg-[#110B06]/65 border-[#FFB347]/15 text-[#FDF6EC]/60'
            }`}
          >
            <span className={isHovered ? 'text-[#FFD166]' : 'text-[#FDF6EC]/65'}>
              <ClientEmblemSvg type={logo.emblemType} />
            </span>
            <div className="text-start">
              <div className="font-display font-bold text-sm tracking-tight whitespace-nowrap">
                {logo.name}
              </div>
              <div className="font-mono-tech text-[10px] text-[#8C7761] whitespace-nowrap">
                {logo.year} · {logo.category[locale]}
              </div>
            </div>
          </button>
        );
      })}
    </motion.div>
  );
}

export function ClientLogoMarquee({
  logos,
  locale,
  onSelectClientLogo,
}: ClientLogoMarqueeProps) {
  const half = Math.ceil(logos.length / 2);
  const row1 = logos.slice(0, half);
  const row2 = logos.slice(half);

  return (
    <section
      id="clients"
      aria-labelledby="clients-heading"
      className="relative py-16 sm:py-20 overflow-hidden"
    >
      <div className="max-w-[1320px] mx-auto px-5 sm:px-8 mb-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="font-mono-tech text-xs text-[#F59E0B] tracking-wide mb-2">
            {UI_STRINGS.sections.logosKicker[locale]}
          </p>
          <h2
            id="clients-heading"
            className="font-display font-bold text-2xl sm:text-3xl text-[#FDF6EC]"
          >
            {UI_STRINGS.sections.logosTitle[locale]}
          </h2>
        </div>
        <p className="text-xs text-[#8C7761] font-mono-tech">
          {locale === 'en'
            ? 'Click any organization to jump to related work'
            : 'انقر على أي مؤسسة للانتقال إلى أعمالها المرتبطة'}
        </p>
      </div>

      {/* Edge-fade vignette masks */}
      <div className="relative">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 w-16 sm:w-32 bg-gradient-to-r from-[#080503] to-transparent z-10"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 w-16 sm:w-32 bg-gradient-to-l from-[#080503] to-transparent z-10"
        />

        <div className="space-y-1">
          <VelocityRow
            items={row1}
            baseVelocity={locale === 'ar' ? 2.4 : -2.4}
            locale={locale}
            onSelect={onSelectClientLogo}
          />
          <VelocityRow
            items={row2.length > 0 ? row2 : row1}
            baseVelocity={locale === 'ar' ? -2.0 : 2.0}
            locale={locale}
            onSelect={onSelectClientLogo}
          />
        </div>
      </div>
    </section>
  );
}
