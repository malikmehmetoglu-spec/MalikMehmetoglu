import { Locale } from '../data/portfolioData';

interface PartnerLogosStripProps {
  locale: Locale;
}

const PARTNER_LOGOS = Array.from({ length: 16 }, (_, idx) => {
  const num = String(idx + 1).padStart(2, '0');
  return {
    id: `partner-${num}`,
    src: `/assets/partners/partner-${num}.png`,
    alt: `Partner Organization ${idx + 1}`,
  };
});

export function PartnerLogosStrip({ locale }: PartnerLogosStripProps) {
  return (
    <section
      aria-label={locale === 'en' ? 'Partner Organizations' : 'الشركاء والجهات'}
      className="relative py-6 sm:py-9 overflow-hidden border-y border-[#FFB347]/12 bg-[#0A0603]/75"
    >
      {/* Subtle Bilingual Label */}
      <div className="max-w-[1320px] mx-auto px-4 sm:px-8 mb-4 sm:mb-5 flex items-center justify-center gap-3">
        <span className="h-px w-8 sm:w-14 bg-gradient-to-r from-transparent to-[#F59E0B]/45" />
        <p className="font-mono-tech text-[10px] sm:text-xs tracking-[0.14em] uppercase text-[#C8B6A0] text-center">
          {locale === 'en'
            ? 'Trusted by Organizations & Partners'
            : 'جهات وشركاء تشرّفت بالعمل معها'}
        </p>
        <span className="h-px w-8 sm:w-14 bg-gradient-to-l from-transparent to-[#F59E0B]/45" />
      </div>

      {/* Seamless Infinite Loop Track (forced LTR for smooth -50% translate loop in both AR & EN) */}
      <div dir="ltr" className="relative w-full overflow-hidden">
        {/* Left & Right Darkroom Edge Fades */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 w-14 sm:w-28 z-10 bg-gradient-to-r from-[#080503] via-[#080503]/85 to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 w-14 sm:w-28 z-10 bg-gradient-to-l from-[#080503] via-[#080503]/85 to-transparent"
        />

        <div className="partner-marquee-track flex w-max items-center hover:[animation-play-state:paused]">
          {[0, 1].map((copyIndex) => (
            <div
              key={copyIndex}
              aria-hidden={copyIndex === 1}
              className="flex shrink-0 items-center gap-3 sm:gap-5 pr-3 sm:pr-5"
            >
              {PARTNER_LOGOS.map((logo) => (
                <div
                  key={`${copyIndex}-${logo.id}`}
                  className="group flex items-center justify-center h-12 sm:h-16 min-w-[104px] sm:min-w-[144px] px-4 sm:px-6 rounded-xl bg-white/[0.025] border border-[#FFB347]/12 hover:border-[#FFD166]/40 hover:bg-[#F59E0B]/[0.06] transition-all duration-300 shrink-0"
                >
                  <img
                    src={logo.src}
                    alt={copyIndex === 0 ? logo.alt : ''}
                    loading="lazy"
                    decoding="async"
                    className="h-7 sm:h-9 max-w-[92px] sm:max-w-[126px] w-auto object-contain opacity-75 group-hover:opacity-100 group-hover:scale-105 group-hover:drop-shadow-[0_0_10px_rgba(255,209,102,0.4)] transition-all duration-300 select-none pointer-events-none"
                  />
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
