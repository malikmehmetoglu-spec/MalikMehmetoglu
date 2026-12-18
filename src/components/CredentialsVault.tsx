import React, { useRef, useState } from 'react';
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  AnimatePresence,
} from 'framer-motion';
import {
  Award,
  ExternalLink,
  Copy,
  ZoomIn,
  ZoomOut,
  X,
  ArrowUpRight,
  ShieldCheck,
} from 'lucide-react';
import {
  AwardItem,
  CertificateItem,
  Locale,
  UI_STRINGS,
} from '../data/portfolioData';
import { soundEngine } from '../utils/soundEngine';

interface CredentialsVaultProps {
  certificates: CertificateItem[];
  awards: AwardItem[];
  locale: Locale;
  onCopyText: (text: string, label: string) => void;
  onJumpToAwardProject: (award: AwardItem) => void;
}

function HolographicCertCard({
  cert,
  locale,
  onOpen,
}: {
  cert: CertificateItem;
  locale: Locale;
  onOpen: () => void;
}) {
  const ref = useRef<HTMLButtonElement>(null);
  const rx = useMotionValue(0);
  const ry = useMotionValue(0);
  const foilX = useMotionValue(50);
  const foilY = useMotionValue(50);

  const springRx = useSpring(rx, { stiffness: 260, damping: 22 });
  const springRy = useSpring(ry, { stiffness: 260, damping: 22 });

  const handleMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    rx.set((0.5 - py) * 14);
    ry.set((px - 0.5) * 14);
    foilX.set(px * 100);
    foilY.set(py * 100);
  };

  const handleLeave = () => {
    rx.set(0);
    ry.set(0);
  };

  return (
    <motion.button
      ref={ref}
      type="button"
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      onClick={() => {
        soundEngine.playDrawer(true);
        onOpen();
      }}
      data-cursor="INSPECT"
      style={{
        rotateX: springRx,
        rotateY: springRy,
        transformStyle: 'preserve-3d',
      }}
      className="group relative text-start rounded-2xl p-6 amber-glass hover:border-[#FFD166]/60 overflow-hidden cursor-pointer flex flex-col justify-between min-h-[225px]"
    >
      {/* Shifting Metallic Amber-Gold Holographic Foil Sheen */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-20 group-hover:opacity-65 transition-opacity duration-300"
        style={{
          background: useTransform(
            [foilX, foilY],
            ([fx, fy]) =>
              `radial-gradient(320px circle at ${fx}% ${fy}%, rgba(255, 224, 130, 0.34), rgba(245, 158, 11, 0.14) 35%, transparent 72%)`
          ),
        }}
      />

      {/* Subtle Diagonal Foil Grain */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.07] bg-[repeating-linear-gradient(125deg,rgba(255,209,102,0.5)_0px,rgba(255,209,102,0.5)_1px,transparent_1px,transparent_14px)]"
      />

      <div className="relative z-10 space-y-3">
        <div className="flex items-center justify-between gap-2 font-mono-tech text-[11px]">
          <span className="inline-flex items-center gap-1.5 text-[#FFD166]">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>{cert.category[locale]}</span>
          </span>
          <span className="text-[#8C7761]">{cert.date}</span>
        </div>

        <h3 className="font-display font-bold text-lg text-[#FDF6EC] leading-snug group-hover:text-[#FFD166] transition-colors">
          {cert.title[locale]}
        </h3>

        <p className="text-xs text-[#C8B6A0]">{cert.issuer[locale]}</p>
      </div>

      <div className="relative z-10 mt-6 pt-3.5 border-t border-[#FFB347]/15 flex items-center justify-between gap-2 font-mono-tech text-[10.5px]">
        <span className="text-[#8C7761] truncate">ID: {cert.credentialId}</span>
        <span className="text-[#FFD166] shrink-0">
          {locale === 'en' ? 'View →' : 'معاينة ←'}
        </span>
      </div>
    </motion.button>
  );
}

function LaurelSvg({ flip = false }: { flip?: boolean }) {
  return (
    <svg
      viewBox="0 0 40 72"
      className={`w-7 h-12 text-[#FFD166]/65 shrink-0 ${flip ? '-scale-x-100' : ''}`}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      aria-hidden="true"
    >
      <path d="M 32 64 C 12 52, 8 24, 24 8" strokeLinecap="round" />
      <path d="M 22 56 C 12 56, 8 50, 12 46" />
      <path d="M 16 44 C 7 43, 5 36, 10 33" />
      <path d="M 14 31 C 7 29, 7 22, 13 20" />
      <path d="M 18 19 C 13 15, 15 10, 21 10" />
    </svg>
  );
}

export function CredentialsVault({
  certificates,
  awards,
  locale,
  onCopyText,
  onJumpToAwardProject,
}: CredentialsVaultProps) {
  const [activeCert, setActiveCert] = useState<CertificateItem | null>(null);
  const [zoomed, setZoomed] = useState(false);

  return (
    <section
      id="credentials"
      aria-labelledby="credentials-heading"
      className="relative py-12 sm:py-20 lg:py-24 px-4 sm:px-8 max-w-[1320px] mx-auto space-y-10 sm:space-y-16"
    >
      {/* Header */}
      <div>
        <p className="font-mono-tech text-xs text-[#F59E0B] tracking-wide mb-2">
          {UI_STRINGS.sections.credentialsKicker[locale]}
        </p>
        <h2
          id="credentials-heading"
          className="font-display font-bold text-2xl sm:text-3xl lg:text-4xl text-[#FDF6EC] text-balance"
        >
          {UI_STRINGS.sections.credentialsTitle[locale]}
        </h2>
      </div>

      {/* A) Certificates Vault — 3D Holographic Foil Deck */}
      <div className="space-y-5">
        <div className="flex items-center justify-between gap-4">
          <h3 className="font-display font-semibold text-xl text-[#FDF6EC]">
            {locale === 'en' ? 'Certificates Vault' : 'خزنة الشهادات المهنية'}
          </h3>
          <span className="font-mono-tech text-xs text-[#8C7761]">
            {locale === 'en' ? 'Hover to tilt · Click to inspect' : 'مرّر للإمالة · انقر للمعاينة'}
          </span>
        </div>

        <div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
          style={{ perspective: 1100 }}
        >
          {certificates.map((cert) => (
            <HolographicCertCard
              key={cert.id}
              cert={cert}
              locale={locale}
              onOpen={() => {
                setZoomed(false);
                setActiveCert(cert);
              }}
            />
          ))}
        </div>
      </div>

      {/* B) Awards & Honors — Illuminated Trophy Pedestal Strip */}
      <div className="space-y-5">
        <div className="flex items-center justify-between gap-4">
          <h3 className="font-display font-semibold text-xl text-[#FDF6EC] flex items-center gap-2">
            <Award className="w-5 h-5 text-[#FFD166]" />
            <span>{locale === 'en' ? 'Awards & Recognition Hall' : 'قاعة الجوائز والتكريم'}</span>
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {awards.map((award) => (
            <div
              key={award.id}
              className="group relative rounded-3xl p-6 bg-gradient-to-b from-[#170F08] via-[#100905] to-[#0A0603] border border-[#FFB347]/20 hover:border-[#FFD166]/60 transition-all overflow-hidden flex flex-col justify-between"
            >
              {/* Overhead Spotlight Beam */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-10 left-1/2 -translate-x-1/2 w-40 h-44 opacity-25 group-hover:opacity-65 transition-opacity duration-300"
                style={{
                  background:
                    'radial-gradient(ellipse at top, rgba(255, 209, 102, 0.48), transparent 72%)',
                }}
              />

              <div className="relative z-10">
                <div className="flex items-center justify-center gap-2 mb-4">
                  <LaurelSvg />
                  <div className="text-center">
                    <div className="font-mono-tech text-xs text-[#FFD166] font-bold">
                      {award.year}
                    </div>
                    <div className="font-mono-tech text-[10px] text-[#8C7761] mt-0.5">
                      {award.category[locale]}
                    </div>
                  </div>
                  <LaurelSvg flip />
                </div>

                <h4 className="font-display font-bold text-base text-[#FDF6EC] text-center leading-snug">
                  {award.title[locale]}
                </h4>
                <p className="text-xs text-[#C8B6A0] text-center mt-2">{award.body[locale]}</p>
              </div>

              <button
                type="button"
                onClick={() => {
                  soundEngine.playClick();
                  onJumpToAwardProject(award);
                }}
                data-cursor="VIEW"
                className="relative z-10 mt-6 pt-3.5 border-t border-[#FFB347]/15 w-full flex items-center justify-between gap-2 text-xs font-medium text-[#FFD166] hover:text-[#FDF6EC] transition-colors cursor-pointer"
              >
                <span className="truncate">{award.winningProjectTitle[locale]}</span>
                <ArrowUpRight className="w-4 h-4 shrink-0" />
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Certificate Lightbox Modal */}
      <AnimatePresence>
        {activeCert && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={activeCert.title[locale]}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveCert(null)}
            className="fixed inset-0 z-[135] bg-[#080503]/90 backdrop-blur-xl flex items-center justify-center p-4 screen-only"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 16 }}
              transition={{ duration: 0.24 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-[740px] amber-glass-strong rounded-3xl overflow-hidden shadow-[0_32px_90px_rgba(0,0,0,0.85)]"
            >
              <div className="flex items-center justify-between px-6 py-4 border-b border-[#FFB347]/15">
                <div className="font-mono-tech text-xs text-[#FFD166]">
                  {activeCert.credentialId} · {activeCert.date}
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setZoomed((z) => !z)}
                    aria-label={zoomed ? 'Zoom out' : 'Zoom in'}
                    className="p-2 rounded-full bg-white/[0.06] text-[#FDF6EC] hover:bg-[#F59E0B]/20 cursor-pointer"
                  >
                    {zoomed ? <ZoomOut className="w-4 h-4" /> : <ZoomIn className="w-4 h-4" />}
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveCert(null)}
                    aria-label="Close certificate lightbox"
                    className="p-2 rounded-full bg-white/[0.08] text-[#FDF6EC] hover:bg-[#F59E0B] hover:text-[#080503] cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div className="p-6 sm:p-8 overflow-auto">
                <motion.div
                  animate={{ scale: zoomed ? 1.12 : 1 }}
                  transition={{ type: 'spring', stiffness: 260, damping: 24 }}
                  className="rounded-2xl p-7 sm:p-10 bg-gradient-to-br from-[#1C1209] via-[#110B06] to-[#080503] border border-[#FFD166]/45 text-center space-y-4 origin-center"
                >
                  <div className="font-mono-tech text-xs tracking-[0.2em] text-[#F59E0B] uppercase">
                    {activeCert.issuer[locale]}
                  </div>
                  <h4 className="font-display font-extrabold text-2xl sm:text-3xl text-[#FDF6EC]">
                    {activeCert.title[locale]}
                  </h4>
                  <p className="text-sm text-[#C8B6A0] max-w-[46ch] mx-auto leading-relaxed">
                    {activeCert.summary[locale]}
                  </p>
                  <div className="pt-4 font-mono-tech text-xs text-[#FFD166]">
                    {activeCert.category[locale]} · {activeCert.date} · {activeCert.credentialId}
                  </div>
                </motion.div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() =>
                      onCopyText(
                        activeCert.credentialId,
                        locale === 'en' ? 'Credential ID copied' : 'تم نسخ رقم الشهادة'
                      )
                    }
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-medium text-[#FDF6EC] amber-glass hover:border-[#FFD166]/55 cursor-pointer"
                  >
                    <Copy className="w-3.5 h-3.5 text-[#F59E0B]" />
                    <span>{locale === 'en' ? 'Copy Credential ID' : 'نسخ رقم الشهادة'}</span>
                  </button>

                  <a
                    href={activeCert.verifyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2 rounded-full text-xs font-semibold text-[#080503] bg-gradient-to-r from-[#F59E0B] to-[#FFD166] hover:brightness-110"
                  >
                    <span>{locale === 'en' ? 'Verify Credential' : 'التحقق من الشهادة'}</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
