import { useEffect, useState } from 'react';
import { motion, useScroll, useSpring, AnimatePresence } from 'framer-motion';
import {
  Search,
  Volume2,
  VolumeX,
  FileText,
  Globe,
  Menu,
  X,
} from 'lucide-react';
import { Locale, UI_STRINGS } from '../data/portfolioData';
import { soundEngine } from '../utils/soundEngine';

interface NavbarProps {
  locale: Locale;
  onToggleLocale: () => void;
  soundEnabled: boolean;
  onToggleSound: () => void;
  onOpenCommand: () => void;
  onOpenQuickScan: () => void;
  brandName: string;
  monogram: string;
}

const NAV_SECTIONS = [
  { id: 'design', key: 'work' as const },
  { id: 'lab', key: 'lab' as const },
  { id: 'arsenal', key: 'arsenal' as const },
  { id: 'journey', key: 'journey' as const },
  { id: 'credentials', key: 'credentials' as const },
  { id: 'contact', key: 'contact' as const },
];

export function Navbar({
  locale,
  onToggleLocale,
  soundEnabled,
  onToggleSound,
  onOpenCommand,
  onOpenQuickScan,
  brandName,
  monogram,
}: NavbarProps) {
  const [activeSection, setActiveSection] = useState<string>('design');
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 32,
    restDelta: 0.001,
  });

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 120);

      const offsets = NAV_SECTIONS.map(({ id }) => {
        const el = document.getElementById(id);
        if (!el) return { id, top: Infinity };
        return { id, top: Math.abs(el.getBoundingClientRect().top - 160) };
      });
      offsets.sort((a, b) => a.top - b.top);
      if (offsets[0] && offsets[0].top < 900) {
        setActiveSection(offsets[0].id);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (id: string) => {
    soundEngine.playClick();
    setMobileMenuOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <>
      {/* Molten Gold Hairline Scroll Progress Bar */}
      <motion.div
        aria-hidden="true"
        className="fixed top-0 left-0 right-0 h-[2px] z-[110] origin-left bg-gradient-to-r from-[#7C2D12] via-[#F59E0B] to-[#FFD166] shadow-[0_0_12px_rgba(255,209,102,0.85)] screen-only"
        style={{ scaleX: smoothProgress }}
      />

      <header
        className={`fixed top-2.5 sm:top-3 left-0 right-0 z-[90] px-2.5 sm:px-6 transition-all duration-300 screen-only ${
          scrolled ? 'translate-y-0' : 'translate-y-0'
        }`}
      >
        <div
          className={`mx-auto max-w-[1320px] rounded-full px-2.5 sm:px-5 h-11 sm:h-13 flex items-center justify-between gap-1.5 sm:gap-4 transition-all duration-300 overflow-hidden ${
            scrolled
              ? 'amber-glass-strong shadow-[0_14px_45px_rgba(0,0,0,0.65)]'
              : 'bg-[#080503]/55 backdrop-blur-md border border-[#FFB347]/15'
          }`}
        >
          {/* Brand Logo */}
          <a
            href="#hero"
            onClick={(e) => {
              e.preventDefault();
              soundEngine.playClick();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            aria-label={brandName}
            className="flex items-center whitespace-nowrap shrink-0 group py-1 min-w-0"
            data-cursor="HOME"
          >
            <img
              src="/assets/logo/logo-white.png"
              alt={brandName}
              className="h-5 sm:h-7 md:h-8 w-auto max-w-[110px] sm:max-w-none object-contain opacity-95 group-hover:opacity-100 group-hover:drop-shadow-[0_0_12px_rgba(255,209,102,0.45)] transition-all duration-300 select-none"
            />
          </a>

          {/* Center Anchor Links with sliding amber indicator */}
          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center gap-1"
          >
            {NAV_SECTIONS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavClick(item.id)}
                  onMouseEnter={() => soundEngine.playHover()}
                  className={`relative px-3.5 py-1.5 text-xs font-medium rounded-full whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    isActive
                      ? 'text-[#080503]'
                      : 'text-[#C8B6A0] hover:text-[#FDF6EC]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="activeNavIndicator"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-gradient-to-r from-[#F59E0B] to-[#FFD166] -z-10"
                    />
                  )}
                  {UI_STRINGS.nav[item.key][locale]}
                </button>
              );
            })}
          </nav>

          {/* Right Quick Utility Controls */}
          <div className="flex items-center gap-1 sm:gap-2 shrink-0">
            <button
              type="button"
              onClick={() => {
                soundEngine.playClick();
                onOpenCommand();
              }}
              aria-label="Open Command Palette"
              data-cursor="FIND"
              className="flex items-center gap-1.5 p-1.5 sm:px-2.5 sm:py-1.5 rounded-full text-xs text-[#C8B6A0] hover:text-[#FDF6EC] bg-white/[0.04] hover:bg-white/[0.08] border border-[#FFB347]/15 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Search className="w-3.5 h-3.5 text-[#F59E0B]" />
              <span className="hidden xl:inline">{UI_STRINGS.nav.search[locale]}</span>
              <kbd className="font-mono-tech text-[10px] text-[#8C7761] hidden sm:inline">⌘K</kbd>
            </button>

            <button
              type="button"
              onClick={() => {
                soundEngine.playToggle(locale === 'en');
                onToggleLocale();
              }}
              aria-label="Switch Language"
              className="flex items-center gap-1 px-2 py-1 sm:px-2.5 sm:py-1.5 rounded-full text-[11px] sm:text-xs font-mono-tech text-[#FDF6EC] bg-white/[0.04] hover:bg-[#F59E0B]/15 border border-[#FFB347]/15 hover:border-[#F59E0B]/40 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Globe className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-[#F59E0B]" />
              <span>{locale === 'en' ? 'AR' : 'EN'}</span>
            </button>

            <button
              type="button"
              onClick={onToggleSound}
              aria-label={soundEnabled ? 'Mute sound effects' : 'Enable sound effects'}
              title={soundEnabled ? 'Sound FX: On' : 'Sound FX: Off'}
              className={`p-1.5 sm:p-2 rounded-full border transition-colors shrink-0 cursor-pointer ${
                soundEnabled
                  ? 'text-[#FFD166] bg-[#F59E0B]/15 border-[#F59E0B]/45'
                  : 'text-[#8C7761] hover:text-[#FDF6EC] bg-white/[0.03] border-[#FFB347]/15'
              }`}
            >
              {soundEnabled ? <Volume2 className="w-3.5 h-3.5" /> : <VolumeX className="w-3.5 h-3.5" />}
            </button>

            <button
              type="button"
              onClick={() => {
                soundEngine.playDrawer(true);
                onOpenQuickScan();
              }}
              data-cursor="SCAN"
              className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium text-[#080503] bg-gradient-to-r from-[#F59E0B] to-[#FFD166] hover:brightness-110 transition-all whitespace-nowrap shrink-0 cursor-pointer"
            >
              <FileText className="w-3.5 h-3.5" />
              <span>{UI_STRINGS.nav.quickScan[locale]}</span>
            </button>

            <button
              type="button"
              onClick={() => {
                soundEngine.playClick();
                setMobileMenuOpen((v) => !v);
              }}
              aria-label="Toggle Menu"
              className="lg:hidden p-1.5 sm:p-2 rounded-full text-[#FDF6EC] bg-white/[0.05] border border-[#FFB347]/20 cursor-pointer shrink-0"
            >
              {mobileMenuOpen ? <X className="w-3.5 h-3.5 sm:w-4 sm:h-4" /> : <Menu className="w-3.5 h-3.5 sm:w-4 sm:h-4" />}
            </button>
          </div>
        </div>

        {/* Mobile Nav Sheet */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -12, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -12, scale: 0.98 }}
              transition={{ duration: 0.2 }}
              className="lg:hidden mt-2 mx-auto max-w-[1320px] amber-glass-strong rounded-2xl p-4 shadow-[0_24px_60px_rgba(0,0,0,0.85)]"
            >
              <div className="grid grid-cols-2 gap-2">
                {NAV_SECTIONS.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleNavClick(item.id)}
                    className={`px-3.5 py-2.5 rounded-xl text-sm font-medium text-start transition-colors ${
                      activeSection === item.id
                        ? 'bg-[#F59E0B]/20 text-[#FFD166] border border-[#F59E0B]/40'
                        : 'text-[#C8B6A0] hover:bg-white/[0.05] border border-transparent'
                    }`}
                  >
                    {UI_STRINGS.nav[item.key][locale]}
                  </button>
                ))}
              </div>
              <div className="mt-3 pt-3 border-t border-[#FFB347]/15 flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenQuickScan();
                  }}
                  className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold text-[#080503] bg-gradient-to-r from-[#F59E0B] to-[#FFD166]"
                >
                  <FileText className="w-3.5 h-3.5" />
                  <span>{UI_STRINGS.nav.quickScan[locale]}</span>
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  );
}
