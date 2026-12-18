import { useCallback, useEffect, useState } from 'react';
import { MessageCircle, Sparkles, Settings, Printer } from 'lucide-react';
import {
  AwardItem,
  ClientLogo,
  DesignProject,
  Locale,
  PortfolioData,
  loadPortfolioData,
  savePortfolioData,
} from './data/portfolioData';
import { soundEngine } from './utils/soundEngine';
import { CustomCursor } from './components/CustomCursor';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { LanguagesMatrix } from './components/LanguagesMatrix';
import { SoftwareWorkbench } from './components/SoftwareWorkbench';
import { SkillsRadar } from './components/SkillsRadar';
import { DesignExhibition } from './components/DesignExhibition';
import { CaseStudyModal } from './components/CaseStudyModal';
import { AppsDigitalLab } from './components/AppsDigitalLab';
import { ExperienceTimeline } from './components/ExperienceTimeline';
import { ClientLogoMarquee } from './components/ClientLogoMarquee';
import { CredentialsVault } from './components/CredentialsVault';
import { PortalsAndContact } from './components/PortalsAndContact';
import { CommandPalette } from './components/CommandPalette';
import { ResumeConcierge } from './components/ResumeConcierge';
import { StudioCmsDrawer } from './components/StudioCmsDrawer';
import { QuickScanModal } from './components/QuickScanModal';
import { PrintCvLayout } from './components/PrintCvLayout';
import { Toast } from './components/Toast';

export default function App() {
  const [data, setData] = useState<PortfolioData>(() => loadPortfolioData());
  const [locale, setLocale] = useState<Locale>('en');
  const [soundEnabled, setSoundEnabled] = useState(false);

  // Interactive cross-section filter & modal states
  const [designFilter, setDesignFilter] = useState<string>('All');
  const [highlightedClientId, setHighlightedClientId] = useState<string | null>(null);
  const [activeCaseStudy, setActiveCaseStudy] = useState<DesignProject | null>(null);
  const [selectedLabAppId, setSelectedLabAppId] = useState<string | null>(null);
  const [selectedWorkbenchTool, setSelectedWorkbenchTool] = useState<string | null>(null);

  // Overlays & Drawers
  const [commandOpen, setCommandOpen] = useState(false);
  const [conciergeOpen, setConciergeOpen] = useState(false);
  const [quickScanOpen, setQuickScanOpen] = useState(false);
  const [cmsOpen, setCmsOpen] = useState(false);
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  // Persist Studio CMS edits to localStorage
  useEffect(() => {
    savePortfolioData(data);
  }, [data]);

  // Sync HTML dir & lang attributes for true EN ↔ AR RTL/LTR flip
  useEffect(() => {
    document.documentElement.lang = locale;
    document.documentElement.dir = locale === 'ar' ? 'rtl' : 'ltr';
  }, [locale]);

  const showToast = useCallback((msg: string) => {
    setToastMsg(msg);
    window.setTimeout(() => {
      setToastMsg((prev) => (prev === msg ? null : prev));
    }, 2600);
  }, []);

  // Global keyboard shortcuts: ⌘K / Ctrl+K for Command Palette, Shift+E for Studio CMS
  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const typing =
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.isContentEditable);

      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        soundEngine.playDrawer(!commandOpen);
        setCommandOpen((o) => !o);
      } else if (!typing && e.shiftKey && e.key.toLowerCase() === 'e') {
        e.preventDefault();
        soundEngine.playDrawer(!cmsOpen);
        setCmsOpen((o) => !o);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [commandOpen, cmsOpen]);

  const scrollToSection = useCallback((sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleToggleLocale = useCallback(() => {
    setLocale((prev) => (prev === 'en' ? 'ar' : 'en'));
  }, []);

  const handleToggleSound = useCallback(() => {
    setSoundEnabled((prev) => {
      const next = !prev;
      soundEngine.setEnabled(next);
      return next;
    });
  }, []);

  const handleCopyText = useCallback(
    (text: string, label: string) => {
      soundEngine.playClick();
      if (navigator.clipboard?.writeText) {
        navigator.clipboard.writeText(text).catch(() => {});
      }
      showToast(label);
    },
    [showToast]
  );

  const handlePrintCv = useCallback(() => {
    soundEngine.playClick();
    window.print();
  }, []);

  const handleJumpToFilteredWork = useCallback(
    (section: 'design' | 'lab', filter: string, toolName: string) => {
      setHighlightedClientId(null);
      if (section === 'design') {
        setDesignFilter(filter);
        scrollToSection('design');
        showToast(
          locale === 'en'
            ? `Filtered exhibition by ${toolName}`
            : `تمت التصفية حسب ${toolName}`
        );
      } else {
        setSelectedLabAppId(filter);
        scrollToSection('lab');
        showToast(
          locale === 'en'
            ? `Opened Digital Lab project built with ${toolName}`
            : `تم فتح مشروع المختبر المرتبط بـ ${toolName}`
        );
      }
    },
    [locale, scrollToSection, showToast]
  );

  const handleSelectToolChip = useCallback(
    (chipName: string) => {
      setSelectedWorkbenchTool(chipName);
      scrollToSection('arsenal');
    },
    [scrollToSection]
  );

  const handleOpenProofProject = useCallback(
    (projectId: string) => {
      const match = data.designProjects.find((p) => p.id === projectId);
      if (match) {
        setActiveCaseStudy(match);
      } else {
        scrollToSection('lab');
      }
    },
    [data.designProjects, scrollToSection]
  );

  const handleSelectClientLogo = useCallback(
    (logo: ClientLogo) => {
      if (logo.targetSection === 'design') {
        setHighlightedClientId(logo.id);
        setDesignFilter(logo.filterKey ?? 'All');
        scrollToSection('design');
        showToast(
          locale === 'en'
            ? `Showing work crafted for ${logo.name}`
            : `عرض الأعمال المنفذة لـ ${logo.name}`
        );
      } else if (logo.targetSection === 'lab') {
        if (logo.filterKey) setSelectedLabAppId(logo.filterKey);
        scrollToSection('lab');
        showToast(
          locale === 'en'
            ? `Opened Digital Lab collaboration with ${logo.name}`
            : `عرض مشروع المختبر مع ${logo.name}`
        );
      } else {
        scrollToSection('journey');
      }
    },
    [locale, scrollToSection, showToast]
  );

  const handleJumpToAwardProject = useCallback(
    (award: AwardItem) => {
      if (award.winningProjectSection === 'design') {
        const match = data.designProjects.find((p) => p.id === award.winningProjectId);
        if (match) {
          setActiveCaseStudy(match);
          return;
        }
        scrollToSection('design');
      } else {
        setSelectedLabAppId(award.winningProjectId);
        scrollToSection('lab');
      }
    },
    [data.designProjects, scrollToSection]
  );

  const cleanWaPhone = data.profile.whatsappNumber.replace(/[^\d]/g, '');
  const quickWaUrl = `https://wa.me/${cleanWaPhone}?text=${encodeURIComponent(
    locale === 'en'
      ? `Hi ${data.profile.fullName.en.split(' ')[0]}, I just explored your interactive portfolio and would love to discuss a project!`
      : `مرحباً ${data.profile.fullName.ar.split(' ')[0]}، تصفحت معرض أعمالك التفاعلي وأود التحدث معك حول مشروع!`
  )}`;

  return (
    <div className="min-h-screen bg-[#080503] text-[#FDF6EC] relative overflow-x-clip selection:bg-[#F59E0B]/30 selection:text-[#FFD166]">
      {/* Subtle Full-Screen SVG fractalNoise Film-Grain Overlay (opacity 0.03) */}
      <svg
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 w-full h-full z-[100] opacity-[0.03] screen-only"
      >
        <filter id="amberFilmGrain">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.82"
            numOctaves="3"
            stitchTiles="stitch"
          />
        </filter>
        <rect width="100%" height="100%" filter="url(#amberFilmGrain)" />
      </svg>

      {/* Magnetic Custom Desktop Cursor + Ambient Cursor Torch */}
      <CustomCursor />

      {/* Top Sticky Floating Glass Navbar + Scroll Progress Hairline */}
      <Navbar
        locale={locale}
        onToggleLocale={handleToggleLocale}
        soundEnabled={soundEnabled}
        onToggleSound={handleToggleSound}
        onOpenCommand={() => setCommandOpen(true)}
        onOpenQuickScan={() => setQuickScanOpen(true)}
        brandName={data.profile.fullName[locale]}
        monogram={data.profile.monogram}
      />

      {/* Main Screen Content */}
      <main className="screen-only relative z-[10]">
        {/* Section 3: Living Interactive Cinematic Hero Stage */}
        <Hero
          data={data}
          locale={locale}
          onExploreProjects={() => scrollToSection('design')}
          onOpenContact={() => scrollToSection('contact')}
          onSelectToolChip={handleSelectToolChip}
        />

        {/* Subtle Editorial Section Hairline Divider */}
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8">
          <div className="h-px bg-gradient-to-r from-transparent via-[#FFB347]/20 to-transparent" />
        </div>

        {/* Section 5: Languages Mastered — Linguistic Frequency Matrix */}
        <LanguagesMatrix languages={data.languages} locale={locale} />

        {/* Section 6: Software & Creative-Tech Arsenal — Interactive Workbench */}
        <SoftwareWorkbench
          tools={data.software}
          locale={locale}
          externalSelectedToolName={selectedWorkbenchTool}
          onJumpToFilteredWork={handleJumpToFilteredWork}
        />

        {/* Section 7: Core Skills — Dual-Axis Capability Radar */}
        <SkillsRadar
          axes={data.skillAxes}
          locale={locale}
          onOpenProofProject={handleOpenProofProject}
        />

        {/* Section 8: Innovative Design Projects Exhibition */}
        <DesignExhibition
          projects={data.designProjects}
          locale={locale}
          activeFilter={designFilter}
          onChangeFilter={setDesignFilter}
          highlightedClientId={highlightedClientId}
          onClearClientHighlight={() => setHighlightedClientId(null)}
          onOpenProject={(proj) => setActiveCaseStudy(proj)}
        />

        {/* Section 9: Innovative Coded Apps & Websites Lab */}
        <AppsDigitalLab
          apps={data.digitalApps}
          locale={locale}
          selectedAppId={selectedLabAppId}
          onSelectAppId={setSelectedLabAppId}
        />

        {/* Section 10: Work History & Organizations — Living Scroll Thread */}
        <ExperienceTimeline experiences={data.experiences} locale={locale} />

        {/* Section 11: Organizations & Client Logos Wall — Velocity Marquee */}
        <ClientLogoMarquee
          logos={data.clientLogos}
          locale={locale}
          onSelectClientLogo={handleSelectClientLogo}
        />

        {/* Section 12: Certificates Vault & Awards Hall of Recognition */}
        <CredentialsVault
          certificates={data.certificates}
          awards={data.awards}
          locale={locale}
          onCopyText={handleCopyText}
          onJumpToAwardProject={handleJumpToAwardProject}
        />

        {/* Section 13: Magnific Storefront, Behance Portal, Social Bento & WhatsApp Brief Builder */}
        <PortalsAndContact
          data={data}
          locale={locale}
          onCopyText={handleCopyText}
        />
      </main>

      {/* Quiet Editorial Footer with Print A4 CV & Subtle Studio CMS Gear Trigger */}
      <footer className="screen-only relative z-[10] border-t border-[#FFB347]/15 mt-8">
        <div className="max-w-[1320px] mx-auto px-5 sm:px-8 py-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#8C7761]">
          <div className="flex items-center gap-3">
            <img
              src="/assets/logo/logo-white.png"
              alt={data.profile.fullName[locale]}
              className="h-6 w-auto object-contain opacity-90 select-none"
            />
            <span aria-hidden="true">·</span>
            <span>© {new Date().getFullYear()}</span>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={handlePrintCv}
              className="inline-flex items-center gap-1.5 text-[#C8B6A0] hover:text-[#FFD166] transition-colors cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>{locale === 'en' ? 'Download / Print A4 CV' : 'طباعة السيرة A4'}</span>
            </button>
            <span aria-hidden="true">·</span>
            <button
              type="button"
              onClick={() => {
                soundEngine.playDrawer(true);
                setCmsOpen(true);
              }}
              aria-label="Open Studio CMS Editor"
              title="Open Live Studio CMS (Shift+E)"
              className="inline-flex items-center gap-1.5 text-[#C8B6A0] hover:text-[#FFD166] transition-colors cursor-pointer"
            >
              <Settings className="w-3.5 h-3.5" />
              <span>{locale === 'en' ? 'Studio CMS' : 'محرر المحتوى'}</span>
            </button>
          </div>
        </div>
      </footer>

      {/* Persistent Compact Bottom-Right Floating Action Cluster (WhatsApp + Ask My CV Concierge) */}
      <div className="screen-only fixed bottom-3.5 right-3 sm:bottom-5 sm:right-6 z-[85] flex items-center gap-2 sm:gap-2.5">
        {/* Local Resume Concierge Orb */}
        <button
          type="button"
          onClick={() => {
            soundEngine.playDrawer(true);
            setConciergeOpen(true);
          }}
          aria-label="Open Ask My CV Concierge"
          data-cursor="ASK"
          className="w-10 h-10 sm:w-11 sm:h-11 rounded-full amber-glass-strong border-[#FFD166]/40 text-[#FFD166] hover:bg-[#F59E0B]/20 hover:border-[#FFD166]/75 flex items-center justify-center shadow-[0_10px_30px_rgba(0,0,0,0.65)] transition-all cursor-pointer"
        >
          <Sparkles className="w-4 h-4" />
        </button>

        {/* Signature WhatsApp Direct Contact Floating Button */}
        <a
          href={quickWaUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => soundEngine.playClick()}
          aria-label="Chat on WhatsApp"
          data-cursor="CHAT"
          className="group relative flex items-center gap-0 sm:hover:gap-2.5 h-10 px-2.5 sm:h-11 sm:px-3 sm:hover:px-4 rounded-full bg-[#0C0805]/90 backdrop-blur-xl border border-[#25D366]/55 shadow-[0_0_22px_rgba(37,211,102,0.28)] hover:shadow-[0_0_34px_rgba(37,211,102,0.48)] transition-all duration-300"
        >
          <span className="relative flex items-center justify-center">
            <span className="absolute -inset-1 rounded-full bg-[#25D366]/25 animate-ping opacity-60" />
            <MessageCircle className="relative w-4 h-4 sm:w-5 sm:h-5 text-[#25D366]" />
          </span>
          <span className="hidden sm:inline max-w-0 overflow-hidden group-hover:max-w-[210px] transition-all duration-300 whitespace-nowrap text-xs font-medium text-[#FDF6EC]">
            {locale === 'en' ? 'Chat on WhatsApp · Quick Reply' : 'تواصل عبر واتساب · رد سريع'}
          </span>
        </a>
      </div>

      {/* Modals, Drawers & Overlays */}
      <CaseStudyModal
        project={activeCaseStudy}
        allProjects={data.designProjects}
        locale={locale}
        onClose={() => setActiveCaseStudy(null)}
        onSelectProject={(proj) => setActiveCaseStudy(proj)}
      />

      <CommandPalette
        open={commandOpen}
        onClose={() => setCommandOpen(false)}
        data={data}
        locale={locale}
        soundEnabled={soundEnabled}
        onToggleLocale={handleToggleLocale}
        onToggleSound={handleToggleSound}
        onJumpSection={scrollToSection}
        onFilterByTool={handleJumpToFilteredWork}
        onPrintCv={handlePrintCv}
        onCopyEmail={() =>
          handleCopyText(
            data.profile.email,
            locale === 'en' ? 'Email copied to clipboard' : 'تم نسخ البريد الإلكتروني'
          )
        }
        onOpenCms={() => setCmsOpen(true)}
        onOpenQuickScan={() => setQuickScanOpen(true)}
      />

      <ResumeConcierge
        open={conciergeOpen}
        onClose={() => setConciergeOpen(false)}
        data={data}
        locale={locale}
        onJumpSection={scrollToSection}
      />

      <QuickScanModal
        open={quickScanOpen}
        onClose={() => setQuickScanOpen(false)}
        data={data}
        locale={locale}
        onPrintCv={handlePrintCv}
        onCopyEmail={() =>
          handleCopyText(
            data.profile.email,
            locale === 'en' ? 'Email copied to clipboard' : 'تم نسخ البريد الإلكتروني'
          )
        }
      />

      <StudioCmsDrawer
        open={cmsOpen}
        onClose={() => setCmsOpen(false)}
        data={data}
        onChangeData={setData}
        locale={locale}
        onToast={showToast}
      />

      {/* Dedicated A4 Print Resume (@media print) */}
      <PrintCvLayout data={data} locale={locale} />

      {/* Toast Feedback */}
      <Toast message={toastMsg} />
    </div>
  );
}
