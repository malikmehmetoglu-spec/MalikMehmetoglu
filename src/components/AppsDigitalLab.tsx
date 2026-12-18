import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Monitor,
  Tablet,
  Smartphone,
  ExternalLink,
  Github,
  ShieldCheck,
  CheckCircle2,
  RotateCw,
  Loader2,
  Lock,
  ChevronLeft,
  ChevronRight,
  Layers,
} from 'lucide-react';
import { DigitalLabApp, Locale, UI_STRINGS } from '../data/portfolioData';
import { soundEngine } from '../utils/soundEngine';

interface AppsDigitalLabProps {
  apps: DigitalLabApp[];
  locale: Locale;
  selectedAppId?: string | null;
  onSelectAppId?: (id: string) => void;
}

type DeviceFrame = 'desktop' | 'tablet' | 'mobile';

function LiveWebsitePreview({
  url,
  title,
  device,
  locale,
  reloadKey,
}: {
  url: string;
  title: string;
  device: DeviceFrame;
  locale: Locale;
  reloadKey: number;
}) {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setLoaded(false);
  }, [url, reloadKey, device]);

  const isDesktopScale = device === 'desktop';

  return (
    <div className="relative w-full h-full bg-[#090604] overflow-hidden">
      {!loaded && (
        <div className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-2.5 bg-[#0A0603]/95">
          <Loader2 className="w-5 h-5 text-[#F59E0B] animate-spin" />
          <span className="font-mono-tech text-[11px] text-[#C8B6A0]">
            {locale === 'en'
              ? `Loading live ${url.replace(/^https?:\/\//, '')}...`
              : 'جاري تحميل الموقع الفعلي...'}
          </span>
        </div>
      )}

      {isDesktopScale ? (
        <div className="w-full h-full overflow-hidden">
          <iframe
            key={`${url}-${reloadKey}-desktop`}
            src={url}
            title={title}
            onLoad={() => setLoaded(true)}
            loading="lazy"
            sandbox="allow-same-origin allow-scripts allow-forms allow-popups allow-popups-to-escape-sandbox"
            className="border-0 bg-white origin-top-left"
            style={{
              width: '125%',
              height: '125%',
              transform: 'scale(0.8)',
            }}
          />
        </div>
      ) : (
        <iframe
          key={`${url}-${reloadKey}-${device}`}
          src={url}
          title={title}
          onLoad={() => setLoaded(true)}
          loading="lazy"
          sandbox="allow-same-origin allow-scripts allow-forms allow-popups allow-popups-to-escape-sandbox"
          className="w-full h-full border-0 bg-white"
        />
      )}
    </div>
  );
}

function ProtectedPortalPreview({
  app,
  locale,
}: {
  app: DigitalLabApp;
  locale: Locale;
}) {
  return (
    <div className="w-full h-full bg-gradient-to-br from-[#0A0603] via-[#130B06] to-[#1D1008] text-[#FDF6EC] p-6 sm:p-10 flex flex-col items-center justify-center text-center gap-4">
      <div className="w-14 h-14 rounded-2xl bg-[#F59E0B]/15 border border-[#FFD166]/40 flex items-center justify-center shadow-[0_0_32px_rgba(245,158,11,0.22)]">
        <Lock className="w-6 h-6 text-[#FFD166]" />
      </div>

      <div className="space-y-2 max-w-[46ch]">
        <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#25D366]/12 border border-[#25D366]/40 text-[#25D366] font-mono-tech text-[10px]">
          <span>X-FRAME-OPTIONS: DENY · ENCRYPTED PORTAL</span>
        </div>
        <h4 className="font-display font-bold text-xl sm:text-2xl text-[#FDF6EC] pt-1">
          {app.title[locale]}
        </h4>
        <p className="text-xs sm:text-sm text-[#C8B6A0] leading-relaxed">
          {locale === 'en'
            ? 'This production system enforces strict anti-embedding security headers to protect sensitive safeguarding & case management data. Open it directly in a secure browser tab.'
            : 'تفرض هذه المنصة سياسة أمان مشددة تمنع التضمين داخل الإطارات (X-Frame-Options: DENY) لحماية بيانات الحالات والصون المشفّرة. يمكنك فتحها مباشرة في نافذة مستقلة.'}
        </p>
      </div>

      <a
        href={app.liveUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-semibold text-[#080503] bg-gradient-to-r from-[#FF9100] via-[#F59E0B] to-[#FFD166] shadow-[0_0_24px_rgba(245,158,11,0.35)] hover:brightness-110 transition-all"
      >
        <span>{locale === 'en' ? `Open ${app.urlDisplay}` : `فتح المنصة (${app.urlDisplay})`}</span>
        <ExternalLink className="w-3.5 h-3.5" />
      </a>
    </div>
  );
}

export function AppsDigitalLab({
  apps,
  locale,
  selectedAppId,
  onSelectAppId,
}: AppsDigitalLabProps) {
  const [internalId, setInternalId] = useState<string>(apps[0]?.id ?? 'nabd-clinic');
  const [direction, setDirection] = useState<number>(1);
  const [device, setDevice] = useState<DeviceFrame>('desktop');
  const [iframeReloadKey, setIframeReloadKey] = useState(0);
  const [showArchitecture, setShowArchitecture] = useState(false);

  useEffect(() => {
    if (selectedAppId && apps.some((a) => a.id === selectedAppId)) {
      setInternalId(selectedAppId);
    }
  }, [selectedAppId, apps]);

  const activeIndex = Math.max(
    0,
    apps.findIndex((a) => a.id === internalId)
  );
  const activeApp = apps[activeIndex] ?? apps[0];
  if (!activeApp) return null;

  const handleSelect = (id: string) => {
    const nextIdx = apps.findIndex((a) => a.id === id);
    setDirection(nextIdx >= activeIndex ? 1 : -1);
    soundEngine.playClick();
    setInternalId(id);
    onSelectAppId?.(id);
  };

  const handleStep = (delta: -1 | 1) => {
    if (apps.length <= 1) return;
    setDirection(delta);
    const nextIdx = (activeIndex + delta + apps.length) % apps.length;
    const nextApp = apps[nextIdx];
    if (nextApp) {
      soundEngine.playClick();
      setInternalId(nextApp.id);
      onSelectAppId?.(nextApp.id);
    }
  };

  const frameWidthClass =
    device === 'desktop'
      ? 'w-full'
      : device === 'tablet'
        ? 'w-full max-w-[680px]'
        : 'w-full max-w-[360px]';

  const getShortLabel = (app: DigitalLabApp) => {
    const title = app.title[locale];
    return title.split('—')[0].trim();
  };

  return (
    <section
      id="lab"
      aria-labelledby="lab-heading"
      className="relative py-12 sm:py-20 lg:py-24 px-4 sm:px-8 max-w-[1320px] mx-auto"
    >
      {/* Header + Morphing Device Switcher */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 mb-6">
        <div>
          <p className="font-mono-tech text-xs text-[#F59E0B] tracking-wide mb-2">
            {UI_STRINGS.sections.labKicker[locale]}
          </p>
          <h2
            id="lab-heading"
            className="font-display font-bold text-2xl sm:text-3xl lg:text-4xl text-[#FDF6EC] text-balance"
          >
            {UI_STRINGS.sections.labTitle[locale]}
          </h2>
          <p className="text-xs sm:text-sm text-[#C8B6A0] mt-2 max-w-[56ch]">
            {UI_STRINGS.sections.labSub[locale]}
          </p>
        </div>

        {/* Device Morph Controls */}
        <div className="flex items-center gap-1 p-1 rounded-xl bg-[#110B06]/90 border border-[#FFB347]/16 self-start lg:self-auto max-w-full overflow-x-auto no-scrollbar">
          {(
            [
              { id: 'desktop', icon: Monitor, en: 'Desktop', ar: 'حاسوب' },
              { id: 'tablet', icon: Tablet, en: 'Tablet', ar: 'لوحي' },
              { id: 'mobile', icon: Smartphone, en: 'Mobile', ar: 'هاتف' },
            ] as const
          ).map((d) => {
            const Icon = d.icon;
            const active = device === d.id;
            return (
              <button
                key={d.id}
                type="button"
                onClick={() => {
                  soundEngine.playToggle(true);
                  setDevice(d.id);
                }}
                className={`relative inline-flex items-center gap-1 sm:gap-1.5 px-2.5 py-1.5 sm:px-3 sm:py-2 rounded-lg text-[11px] sm:text-xs font-medium whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                  active ? 'text-[#080503]' : 'text-[#C8B6A0] hover:text-[#FDF6EC]'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="labDeviceIndicator"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="absolute inset-0 rounded-lg bg-gradient-to-r from-[#F59E0B] to-[#FFD166] -z-10"
                  />
                )}
                <Icon className="w-3.5 h-3.5" />
                <span>{d[locale]}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Interactive One-Tap Project Dock (Fluid Horizontal Pill Strip — No Sidebar!) */}
      <div className="mb-5 flex items-center gap-2">
        <button
          type="button"
          onClick={() => handleStep(-1)}
          aria-label={locale === 'en' ? 'Previous project' : 'المشروع السابق'}
          className="hidden sm:flex items-center justify-center w-9 h-9 rounded-full amber-glass text-[#C8B6A0] hover:text-[#FFD166] hover:border-[#FFD166]/55 shrink-0 transition-colors cursor-pointer"
        >
          <ChevronLeft className="w-4 h-4 rtl:rotate-180" />
        </button>

        <div className="flex-1 flex items-center gap-1.5 sm:gap-2 overflow-x-auto no-scrollbar py-1 px-0.5">
          {apps.map((app) => {
            const active = app.id === activeApp.id;
            return (
              <button
                key={app.id}
                type="button"
                onClick={() => handleSelect(app.id)}
                data-cursor="OPEN"
                className={`relative inline-flex items-center gap-2 px-3 sm:px-3.5 py-2 rounded-full text-xs font-medium whitespace-nowrap shrink-0 transition-colors cursor-pointer border ${
                  active
                    ? 'text-[#080503] border-transparent'
                    : 'text-[#C8B6A0] hover:text-[#FDF6EC] bg-[#110B06]/85 border-[#FFB347]/16 hover:border-[#FFB347]/40'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="activeLabProjectPill"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-gradient-to-r from-[#FF9100] via-[#F59E0B] to-[#FFD166] shadow-[0_0_20px_rgba(245,158,11,0.35)] -z-10"
                  />
                )}
                <span
                  className={`font-mono-tech text-[10px] ${
                    active ? 'text-[#080503]/80 font-bold' : 'text-[#F59E0B]'
                  }`}
                >
                  {app.index}
                </span>
                <span>{getShortLabel(app)}</span>
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={() => handleStep(1)}
          aria-label={locale === 'en' ? 'Next project' : 'المشروع التالي'}
          className="hidden sm:flex items-center justify-center w-9 h-9 rounded-full amber-glass text-[#C8B6A0] hover:text-[#FFD166] hover:border-[#FFD166]/55 shrink-0 transition-colors cursor-pointer"
        >
          <ChevronRight className="w-4 h-4 rtl:rotate-180" />
        </button>
      </div>

      {/* Full-Width Cinema Browser Stage */}
      <div className="amber-glass rounded-3xl p-3 sm:p-5 lg:p-6 space-y-5">
        {/* Morphing Live Device Viewport */}
        <div className="flex flex-col items-center justify-center">
          <motion.div
            layout
            transition={{ type: 'spring', stiffness: 260, damping: 28 }}
            className={`${frameWidthClass} rounded-2xl overflow-hidden border border-[#FFB347]/30 bg-[#0A0603] shadow-[0_24px_70px_rgba(0,0,0,0.75)]`}
          >
            {/* Browser Chrome with Built-In Prev/Next + URL + Reload */}
            <div className="h-10 px-3 sm:px-4 bg-[#150E09] border-b border-[#FFB347]/15 flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 shrink-0">
                <div className="hidden sm:flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#7C2D12]" />
                  <span className="w-2.5 h-2.5 rounded-full bg-[#F59E0B]/70" />
                  <span className="w-2.5 h-2.5 rounded-full bg-[#FFD166]/70" />
                </div>
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={() => handleStep(-1)}
                    aria-label="Previous"
                    className="p-1 rounded-md text-[#8C7761] hover:text-[#FFD166] hover:bg-white/[0.05] transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="w-3.5 h-3.5 rtl:rotate-180" />
                  </button>
                  <button
                    type="button"
                    onClick={() => handleStep(1)}
                    aria-label="Next"
                    className="p-1 rounded-md text-[#8C7761] hover:text-[#FFD166] hover:bg-white/[0.05] transition-colors cursor-pointer"
                  >
                    <ChevronRight className="w-3.5 h-3.5 rtl:rotate-180" />
                  </button>
                </div>
              </div>

              <a
                href={activeApp.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="px-3 py-1 rounded-full bg-[#080503]/80 border border-[#FFB347]/15 hover:border-[#FFD166]/45 font-mono-tech text-[10.5px] text-[#C8B6A0] hover:text-[#FFD166] truncate max-w-[260px] sm:max-w-[380px] transition-colors"
              >
                https://{activeApp.urlDisplay}
              </a>

              <div className="flex items-center gap-1.5 shrink-0">
                {activeApp.previewType === 'live-iframe' && (
                  <button
                    type="button"
                    onClick={() => {
                      soundEngine.playClick();
                      setIframeReloadKey((k) => k + 1);
                    }}
                    aria-label="Reload live preview"
                    title={locale === 'en' ? 'Reload live site' : 'إعادة تحميل الموقع'}
                    className="p-1 rounded-md text-[#8C7761] hover:text-[#FFD166] hover:bg-white/[0.05] transition-colors cursor-pointer"
                  >
                    <RotateCw className="w-3.5 h-3.5" />
                  </button>
                )}
                <ShieldCheck className="w-3.5 h-3.5 text-[#25D366] shrink-0" />
              </div>
            </div>

            {/* Tall Full-Width Live Viewport */}
            <div
              className={
                device === 'mobile'
                  ? 'h-[540px]'
                  : device === 'tablet'
                    ? 'h-[520px]'
                    : 'h-[440px] sm:h-[540px] lg:h-[580px]'
              }
            >
              <AnimatePresence mode="wait" custom={direction}>
                <motion.div
                  key={activeApp.id}
                  custom={direction}
                  initial={{ opacity: 0, x: direction * 24 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: direction * -24 }}
                  transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
                  className="w-full h-full"
                >
                  {activeApp.previewType === 'live-iframe' ? (
                    <LiveWebsitePreview
                      url={activeApp.liveUrl}
                      title={activeApp.title[locale]}
                      device={device}
                      locale={locale}
                      reloadKey={iframeReloadKey}
                    />
                  ) : (
                    <ProtectedPortalPreview app={activeApp} locale={locale} />
                  )}
                </motion.div>
              </AnimatePresence>
            </div>
          </motion.div>
        </div>

        {/* Active Project Summary, Highlights & Actions */}
        <div className="pt-4 border-t border-[#FFB347]/15 flex flex-col lg:flex-row lg:items-center justify-between gap-5">
          <div className="space-y-2.5 max-w-[78ch]">
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-mono-tech text-[11px] font-bold text-[#FFD166] px-2 py-0.5 rounded-full bg-[#F59E0B]/15 border border-[#FFD166]/35">
                {activeApp.index} / {String(apps.length).padStart(2, '0')}
              </span>
              <span className="font-mono-tech text-[10px] text-[#25D366] px-2 py-0.5 rounded-full bg-[#25D366]/10 border border-[#25D366]/35">
                {activeApp.status}
              </span>
              <h3 className="font-display font-bold text-lg sm:text-xl text-[#FDF6EC]">
                {activeApp.title[locale]}
              </h3>
            </div>

            <p className="text-xs sm:text-sm text-[#C8B6A0] leading-relaxed">
              {activeApp.tagline[locale]}
            </p>

            <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 pt-0.5">
              {activeApp.highlights.map((h, i) => (
                <span key={i} className="inline-flex items-center gap-1.5 text-xs text-[#FDF6EC]/90">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#F59E0B] shrink-0" />
                  <span>{h[locale]}</span>
                </span>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <a
              href={activeApp.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="OPEN"
              className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full text-xs font-semibold text-[#080503] bg-gradient-to-r from-[#FF9100] via-[#F59E0B] to-[#FFD166] hover:brightness-110 transition-all whitespace-nowrap shadow-[0_0_24px_rgba(245,158,11,0.3)]"
            >
              <span>{locale === 'en' ? 'Open Live Site' : 'فتح الموقع المباشر'}</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>

            <button
              type="button"
              onClick={() => {
                soundEngine.playToggle(!showArchitecture);
                setShowArchitecture((v) => !v);
              }}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full text-xs font-medium text-[#FDF6EC] amber-glass hover:border-[#FFD166]/55 whitespace-nowrap cursor-pointer"
            >
              <Layers className="w-3.5 h-3.5 text-[#F59E0B]" />
              <span>
                {showArchitecture
                  ? locale === 'en'
                    ? 'Hide Stack'
                    : 'إخفاء البنية'
                  : locale === 'en'
                    ? 'Architecture'
                    : 'البنية التقنية'}
              </span>
            </button>

            <a
              href={activeApp.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="inline-flex items-center justify-center p-2.5 rounded-full text-[#C8B6A0] hover:text-[#FDF6EC] amber-glass hover:border-[#FFD166]/55"
            >
              <Github className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Optional Collapsible Architecture Strip */}
        <AnimatePresence>
          {showArchitecture && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.24 }}
              className="overflow-hidden"
            >
              <div className="pt-4 border-t border-[#FFB347]/15 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
                {activeApp.architecture.map((layer, idx) => (
                  <div
                    key={layer.id}
                    className="rounded-xl p-3.5 bg-[#120C07] border border-[#FFB347]/16 space-y-1"
                  >
                    <div className="font-mono-tech text-[10px] text-[#F59E0B]">
                      0{idx + 1} · {layer.stage[locale]}
                    </div>
                    <div className="text-xs font-semibold text-[#FDF6EC]">{layer.tech}</div>
                    <p className="text-[11px] text-[#C8B6A0] leading-relaxed">
                      {layer.detail[locale]}
                    </p>
                  </div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
