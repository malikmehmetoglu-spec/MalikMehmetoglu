import { motion, AnimatePresence } from 'framer-motion';
import { X, Printer, MessageCircle, Mail, Award, ShieldCheck } from 'lucide-react';
import { Locale, PortfolioData } from '../data/portfolioData';
import { soundEngine } from '../utils/soundEngine';

interface QuickScanModalProps {
  open: boolean;
  onClose: () => void;
  data: PortfolioData;
  locale: Locale;
  onPrintCv: () => void;
  onCopyEmail: () => void;
}

export function QuickScanModal({
  open,
  onClose,
  data,
  locale,
  onPrintCv,
  onCopyEmail,
}: QuickScanModalProps) {
  const cleanPhone = data.profile.whatsappNumber.replace(/[^\d]/g, '');

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Recruiter 30-Second Quick-Scan Mode"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[140] bg-[#080503]/92 backdrop-blur-xl overflow-y-auto p-4 sm:p-8 screen-only"
        >
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.98 }}
            transition={{ duration: 0.24 }}
            onClick={(e) => e.stopPropagation()}
            className="mx-auto max-w-[1040px] amber-glass-strong rounded-3xl overflow-hidden shadow-[0_32px_90px_rgba(0,0,0,0.85)]"
          >
            {/* Header Bar */}
            <div className="px-6 py-5 border-b border-[#FFB347]/15 flex flex-wrap items-center justify-between gap-4 bg-[#110B06]/90">
              <div>
                <div className="font-mono-tech text-[11px] text-[#F59E0B]">
                  {locale === 'en' ? '30-SECOND EXECUTIVE QUICK-SCAN' : 'ملخص السيرة الذاتية السريع في 30 ثانية'}
                </div>
                <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-[#FDF6EC]">
                  {data.profile.fullName[locale]}
                </h2>
                <p className="text-xs text-[#C8B6A0] mt-0.5">
                  {data.profile.roles.map((r) => r[locale]).join(' · ')}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    soundEngine.playClick();
                    onPrintCv();
                  }}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-semibold text-[#080503] bg-gradient-to-r from-[#F59E0B] to-[#FFD166] cursor-pointer whitespace-nowrap"
                >
                  <Printer className="w-3.5 h-3.5" />
                  <span>{locale === 'en' ? 'Download / Print A4 CV' : 'تحميل / طباعة CV'}</span>
                </button>
                <a
                  href={`https://wa.me/${cleanPhone}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-semibold text-[#FDF6EC] bg-[#25D366]/18 border border-[#25D366]/55 whitespace-nowrap"
                >
                  <MessageCircle className="w-3.5 h-3.5 text-[#25D366]" />
                  <span>WhatsApp</span>
                </a>
                <button
                  type="button"
                  onClick={onCopyEmail}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs text-[#C8B6A0] border border-[#FFB347]/20 hover:text-[#FDF6EC] cursor-pointer whitespace-nowrap"
                >
                  <Mail className="w-3.5 h-3.5 text-[#F59E0B]" />
                  <span>{locale === 'en' ? 'Copy Email' : 'نسخ البريد'}</span>
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close Quick-Scan"
                  className="p-2 rounded-full bg-white/[0.08] text-[#FDF6EC] hover:bg-[#F59E0B] hover:text-[#080503] cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Scannable Executive Grid */}
            <div className="p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6">
              {/* Left Column: Summary, Metrics, Languages, Software */}
              <div className="lg:col-span-5 space-y-6">
                <p className="text-sm text-[#FDF6EC] leading-relaxed">{data.profile.bio[locale]}</p>

                <div className="grid grid-cols-3 gap-2.5">
                  {data.heroStats.map((s) => (
                    <div
                      key={s.id}
                      className="rounded-xl p-3 bg-[#120C07] border border-[#FFB347]/16"
                    >
                      <div className="font-mono-tech text-lg font-bold text-[#FFD166]">
                        {s.value}
                        {s.suffix}
                      </div>
                      <div className="text-[11px] text-[#C8B6A0]">{s.label[locale]}</div>
                    </div>
                  ))}
                </div>

                <div className="space-y-2">
                  <h3 className="font-mono-tech text-xs text-[#F59E0B] uppercase">
                    {locale === 'en' ? 'Languages' : 'اللغات'}
                  </h3>
                  <div className="space-y-1.5 text-sm">
                    {data.languages.map((l) => (
                      <div key={l.id} className="flex items-center justify-between text-[#FDF6EC]">
                        <span>{l.name[locale]}</span>
                        <span className="font-mono-tech text-xs text-[#FFD166]">{l.cefr}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="space-y-2">
                  <h3 className="font-mono-tech text-xs text-[#F59E0B] uppercase">
                    {locale === 'en' ? 'Core Software & Tech Stack' : 'البرامج والتقنيات الأساسية'}
                  </h3>
                  <p className="text-xs font-mono-tech text-[#C8B6A0] leading-relaxed">
                    {data.software.map((s) => s.name).join(' · ')}
                  </p>
                </div>

                <div className="space-y-2">
                  <h3 className="font-mono-tech text-xs text-[#F59E0B] uppercase flex items-center gap-1.5">
                    <ShieldCheck className="w-3.5 h-3.5" />
                    <span>{locale === 'en' ? 'Certificates' : 'الشهادات'}</span>
                  </h3>
                  <ul className="space-y-1.5 text-xs text-[#C8B6A0]">
                    {data.certificates.map((c) => (
                      <li key={c.id} className="flex items-baseline justify-between gap-2">
                        <span className="text-[#FDF6EC]">{c.title[locale]}</span>
                        <span className="font-mono-tech text-[10px] text-[#8C7761] shrink-0">
                          {c.date}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Right Column: Experience Timeline + Awards + Flagship Projects */}
              <div className="lg:col-span-7 space-y-6 lg:border-s lg:border-[#FFB347]/15 lg:ps-6">
                <div className="space-y-3">
                  <h3 className="font-mono-tech text-xs text-[#F59E0B] uppercase">
                    {locale === 'en' ? 'Experience Timeline' : 'الخبرات العملية'}
                  </h3>
                  <div className="space-y-4">
                    {data.experiences.map((exp) => (
                      <div key={exp.id} className="pb-3 border-b border-[#FFB347]/12 last:border-b-0">
                        <div className="flex flex-wrap items-baseline justify-between gap-2">
                          <h4 className="font-display font-bold text-sm text-[#FDF6EC]">
                            {exp.role[locale]}
                          </h4>
                          <span className="font-mono-tech text-[11px] text-[#FFD166]">
                            {exp.period}
                          </span>
                        </div>
                        <div className="text-xs text-[#C8B6A0]">
                          {exp.organization[locale]} · {exp.location[locale]}
                        </div>
                        <p className="text-xs text-[#8C7761] mt-1 leading-relaxed">
                          {exp.summary[locale]}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="space-y-2.5">
                  <h3 className="font-mono-tech text-xs text-[#F59E0B] uppercase flex items-center gap-1.5">
                    <Award className="w-3.5 h-3.5" />
                    <span>{locale === 'en' ? 'Awards & Flagship Proof' : 'الجوائز وأبرز الإنجازات'}</span>
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {data.awards.map((aw) => (
                      <div
                        key={aw.id}
                        className="rounded-xl p-3 bg-[#120C07] border border-[#FFB347]/14"
                      >
                        <div className="font-mono-tech text-[10px] text-[#FFD166]">
                          {aw.year} · {aw.body[locale]}
                        </div>
                        <div className="text-xs font-semibold text-[#FDF6EC] mt-0.5">
                          {aw.title[locale]}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
