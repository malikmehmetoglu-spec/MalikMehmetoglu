import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  Copy,
  Mail,
  MessageCircle,
  ExternalLink,
  Check,
  Send,
} from 'lucide-react';
import { Locale, PortfolioData, UI_STRINGS } from '../data/portfolioData';
import { soundEngine } from '../utils/soundEngine';

interface PortalsAndContactProps {
  data: PortfolioData;
  locale: Locale;
  onCopyText: (text: string, toastLabel: string) => void;
}

const PROJECT_TYPES = [
  { id: 'brand', en: 'Brand Identity', ar: 'هوية بصرية' },
  { id: 'editorial', en: 'Editorial / Magazine', ar: 'تصميم مجلة وتحرير' },
  { id: 'webapp', en: 'Web App / Site', ar: 'تطبيق أو موقع ويب' },
  { id: '3dgis', en: '3D & GIS Mapping', ar: 'خرائط GIS وثلاثي الأبعاد' },
  { id: 'assets', en: 'Design Pack', ar: 'حزمة أصول تصميم' },
  { id: 'consulting', en: 'Creative Consulting', ar: 'استشارة إبداعية' },
];

const TIMELINES = [
  { id: 'asap', en: 'Urgent (1–2 Weeks)', ar: 'عاجل (1–2 أسبوع)' },
  { id: 'month', en: 'Within 1 Month', ar: 'خلال شهر' },
  { id: 'quarter', en: 'Flexible / Q2–Q3', ar: 'مرن / الربع القادم' },
];

export function PortalsAndContact({
  data,
  locale,
  onCopyText,
}: PortalsAndContactProps) {
  const [behanceHovered, setBehanceHovered] = useState(false);

  // Smart WhatsApp Brief Builder State
  const [selectedTypes, setSelectedTypes] = useState<string[]>(['brand']);
  const [timeline, setTimeline] = useState<string>('month');
  const [senderName, setSenderName] = useState('');
  const [note, setNote] = useState('');

  const toggleProjectType = (id: string) => {
    soundEngine.playClick();
    setSelectedTypes((prev) =>
      prev.includes(id)
        ? prev.length > 1
          ? prev.filter((x) => x !== id)
          : prev
        : [...prev, id]
    );
  };

  const chosenTypeLabels = PROJECT_TYPES.filter((p) => selectedTypes.includes(p.id)).map(
    (p) => p[locale]
  );
  const chosenTimeline = TIMELINES.find((t) => t.id === timeline)?.[locale] ?? '';

  const composedMessage =
    locale === 'en'
      ? `Hi ${data.profile.fullName.en.split(' ')[0]}! ${
          senderName.trim() ? `I'm ${senderName.trim()}. ` : ''
        }I'd love to discuss a project involving: ${chosenTypeLabels.join(', ')}. Target timeline: ${chosenTimeline}.${
          note.trim() ? ` Brief details: ${note.trim()}` : ''
        }`
      : `مرحباً ${data.profile.fullName.ar.split(' ')[0]}! ${
          senderName.trim() ? `أنا ${senderName.trim()}. ` : ''
        }أود التحدث معك بخصوص مشروع في: ${chosenTypeLabels.join('، ')}. الإطار الزمني المتوقع: ${chosenTimeline}.${
          note.trim() ? ` تفاصيل إضافية: ${note.trim()}` : ''
        }`;

  const cleanPhone = data.profile.whatsappNumber.replace(/[^\d]/g, '');
  const whatsappUrl = `https://wa.me/${cleanPhone}?text=${encodeURIComponent(composedMessage)}`;

  const mosaicItems = [
    { label: 'H+O Vector', accent: '#FFD166', bg: '#201309' },
    { label: 'Zakzouk Pack', accent: '#FF9100', bg: '#281407' },
    { label: 'A4 Grid Pro', accent: '#F59E0B', bg: '#1B1109' },
    { label: 'Iso Farm Kit', accent: '#A3E635', bg: '#161B0B' },
    { label: 'Rigid Box PSD', accent: '#FDF6EC', bg: '#221810' },
    { label: 'Bosphorus GIS', accent: '#38BDF8', bg: '#0D171F' },
  ];

  const behanceFanCards = [
    { title: 'Tayarat Waraq #106', tag: 'Editorial', color: '#F59E0B', baseRotate: -9, fanX: -48, fanRotate: -15 },
    { title: 'Home Optical H+O', tag: 'Branding', color: '#E5DFD5', baseRotate: -3, fanX: -16, fanRotate: -5 },
    { title: 'Bosphorus Atlas', tag: 'QGIS Print', color: '#FFD166', baseRotate: 3, fanX: 16, fanRotate: 5 },
    { title: 'Golden Harvest 3D', tag: 'Isometric', color: '#3B82F6', baseRotate: 9, fanX: 48, fanRotate: 15 },
  ];

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="relative py-12 sm:py-20 lg:py-24 px-4 sm:px-8 max-w-[1320px] mx-auto space-y-8 sm:space-y-12"
    >
      {/* Header */}
      <div>
        <p className="font-mono-tech text-xs text-[#F59E0B] tracking-wide mb-2">
          {UI_STRINGS.sections.portalsKicker[locale]}
        </p>
        <h2
          id="contact-heading"
          className="font-display font-bold text-2xl sm:text-3xl lg:text-4xl text-[#FDF6EC] text-balance"
        >
          {UI_STRINGS.sections.portalsTitle[locale]}
        </h2>
      </div>

      {/* FLAGSHIP EXTERNAL PORTALS: MAGNIFIC + BEHANCE */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* A) MAGNIFIC — Commercial Design Storefront Spotlight */}
        <div className="lg:col-span-7 amber-glass-strong rounded-3xl overflow-hidden grid grid-cols-1 sm:grid-cols-12 relative">
          <div className="sm:col-span-7 p-6 sm:p-8 flex flex-col justify-between gap-6 relative z-10">
            <div className="space-y-3">
              <div className="inline-flex items-center gap-2 font-mono-tech text-[11px] text-[#FFD166]">
                <span className="w-2 h-2 rounded-full bg-[#F59E0B]" />
                <span>{locale === 'en' ? 'AVAILABLE FOR LICENSE' : 'متاح للترخيص التجاري'}</span>
              </div>
              <h3 className="font-display font-extrabold text-xl sm:text-2xl lg:text-3xl text-[#FDF6EC] leading-tight text-balance">
                {locale === 'en'
                  ? 'Acquire My Design Assets on Freepik'
                  : 'اقتنِ أصول التصميم التجارية على Freepik'}
              </h3>
              <p className="text-xs sm:text-sm text-[#C8B6A0] leading-relaxed">
                {data.profile.magnificStats.categories.map((c) => c[locale]).join(' · ')}
              </p>

              <div className="pt-2 flex items-center gap-6 font-mono-tech">
                <div>
                  <div className="text-xl font-bold text-[#FFD166]">
                    {data.profile.magnificStats.assets}
                  </div>
                  <div className="text-[11px] text-[#8C7761]">
                    {locale === 'en' ? 'Curated Packs' : 'حزم تصميم'}
                  </div>
                </div>
                <div>
                  <div className="text-xl font-bold text-[#FDF6EC]">
                    {data.profile.magnificStats.downloads}
                  </div>
                  <div className="text-[11px] text-[#8C7761]">
                    {locale === 'en' ? 'Global Licenses' : 'تحميل وترخيص'}
                  </div>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <a
                href={data.profile.magnificUrl}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="SHOP"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full text-xs font-semibold text-[#080503] bg-gradient-to-r from-[#FF9100] via-[#F59E0B] to-[#FFD166] shadow-[0_0_28px_rgba(245,158,11,0.38)] hover:brightness-110 transition-all whitespace-nowrap"
              >
                <span>
                  {locale === 'en' ? 'Visit My Freepik Profile' : 'زيارة حسابي على Freepik'}
                </span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
              <button
                type="button"
                onClick={() =>
                  onCopyText(
                    data.profile.magnificUrl,
                    locale === 'en' ? 'Freepik profile link copied' : 'تم نسخ رابط Freepik'
                  )
                }
                aria-label="Copy Freepik profile link"
                data-cursor="COPY"
                className="p-3 rounded-full amber-glass text-[#FDF6EC] hover:border-[#FFD166]/60 cursor-pointer"
              >
                <Copy className="w-4 h-4 text-[#FFD166]" />
              </button>
            </div>
          </div>

          {/* Right Animated Tilted Infinite Mini-Mosaic Grid */}
          <div
            aria-hidden="true"
            className="sm:col-span-5 relative min-h-[210px] sm:min-h-full overflow-hidden bg-[#0B0603]/75 border-t sm:border-t-0 sm:border-s border-[#FFB347]/15"
          >
            <div className="absolute -inset-6 grid grid-cols-2 gap-3 -rotate-6 opacity-90">
              <div className="space-y-3 animate-mosaic-up">
                {[...mosaicItems, ...mosaicItems].map((item, idx) => (
                  <div
                    key={`col1-${idx}`}
                    style={{ backgroundColor: item.bg }}
                    className="h-24 rounded-xl border border-[#FFB347]/22 p-3 flex flex-col justify-between"
                  >
                    <span
                      className="w-5 h-5 rounded-md border"
                      style={{
                        borderColor: `${item.accent}70`,
                        backgroundColor: `${item.accent}22`,
                      }}
                    />
                    <span className="font-mono-tech text-[10px] text-[#FDF6EC]">
                      {item.label}
                    </span>
                  </div>
                ))}
              </div>
              <div className="space-y-3 animate-mosaic-down">
                {[...mosaicItems.slice().reverse(), ...mosaicItems.slice().reverse()].map(
                  (item, idx) => (
                    <div
                      key={`col2-${idx}`}
                      style={{ backgroundColor: item.bg }}
                      className="h-24 rounded-xl border border-[#FFB347]/22 p-3 flex flex-col justify-between"
                    >
                      <span
                        className="w-5 h-5 rounded-full border"
                        style={{
                          borderColor: `${item.accent}70`,
                          backgroundColor: `${item.accent}22`,
                        }}
                      />
                      <span className="font-mono-tech text-[10px] text-[#FDF6EC]">
                        {item.label}
                      </span>
                    </div>
                  )
                )}
              </div>
            </div>
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080503]/70 via-transparent to-[#080503]/50" />
          </div>
        </div>

        {/* B) BEHANCE — Curated Visual Portfolio Portal with Fanned 3D Case-Study Stack */}
        <div
          onMouseEnter={() => {
            soundEngine.playHover();
            setBehanceHovered(true);
          }}
          onMouseLeave={() => setBehanceHovered(false)}
          className="lg:col-span-5 rounded-3xl p-6 sm:p-8 flex flex-col justify-between gap-6 relative overflow-hidden bg-gradient-to-br from-[#0F172A]/85 via-[#110B06] to-[#0B0604] border border-[#3B82F6]/30 hover:border-[#FFD166]/50 transition-colors"
        >
          <div className="space-y-2">
            <div className="font-mono-tech text-[11px] text-[#60A5FA]">
              Bēhance · {locale === 'en' ? 'Curated Visual Monograph' : 'معرض الأعمال البصرية'}
            </div>
            <h3 className="font-display font-extrabold text-2xl text-[#FDF6EC]">
              {locale === 'en' ? 'Explore Full Case Studies' : 'تصفح دراسات الحالة الكاملة'}
            </h3>
            <div className="flex items-center gap-4 pt-1 font-mono-tech text-xs text-[#C8B6A0]">
              <span>{data.profile.behanceStats.views} Views</span>
              <span aria-hidden="true">·</span>
              <span>{data.profile.behanceStats.appreciations} Likes</span>
              <span aria-hidden="true">·</span>
              <span>{data.profile.behanceStats.projects} Projects</span>
            </div>
          </div>

          {/* Interactive Fanned 3D Case-Study Card Stack */}
          <div className="relative h-40 flex items-center justify-center my-2">
            {behanceFanCards.map((card, idx) => (
              <motion.div
                key={card.title}
                animate={{
                  x: behanceHovered ? card.fanX : (idx - 1.5) * 14,
                  y: behanceHovered ? Math.abs(idx - 1.5) * 6 - 6 : idx * 2,
                  rotate: behanceHovered ? card.fanRotate : card.baseRotate,
                  scale: behanceHovered ? 1.03 : 0.96,
                }}
                transition={{ type: 'spring', stiffness: 280, damping: 22 }}
                className="absolute w-36 h-28 rounded-2xl p-3.5 bg-[#120D0A] border border-[#FFB347]/30 shadow-[0_14px_32px_rgba(0,0,0,0.65)] flex flex-col justify-between"
                style={{ zIndex: idx + 1 }}
              >
                <div className="flex items-center justify-between">
                  <span
                    className="w-2.5 h-2.5 rounded-full"
                    style={{ backgroundColor: card.color }}
                  />
                  <span className="font-mono-tech text-[9px] text-[#8C7761]">{card.tag}</span>
                </div>
                <div className="font-display font-bold text-xs text-[#FDF6EC] leading-tight">
                  {card.title}
                </div>
              </motion.div>
            ))}
          </div>

          <a
            href={data.profile.behanceUrl}
            target="_blank"
            rel="noopener noreferrer"
            data-cursor="OPEN"
            className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full text-xs font-semibold text-[#FDF6EC] bg-[#1D4ED8]/80 hover:bg-[#2563EB] border border-[#60A5FA]/40 transition-colors whitespace-nowrap"
          >
            <span>
              {locale === 'en'
                ? 'Explore Full Portfolio on Behance'
                : 'استكشاف المعرض الكامل على Behance'}
            </span>
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>
      </div>

      {/* C) SMART WHATSAPP BRIEF BUILDER + SOCIAL MEDIA BENTO HUB */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Smart WhatsApp Brief Builder */}
        <div className="lg:col-span-7 amber-glass-strong rounded-3xl p-6 sm:p-8 flex flex-col justify-between gap-6">
          <div className="space-y-5">
            <div className="flex items-center justify-between gap-3">
              <div>
                <div className="font-mono-tech text-xs text-[#25D366] flex items-center gap-2">
                  <MessageCircle className="w-4 h-4" />
                  <span>
                    {locale === 'en' ? 'Smart WhatsApp Brief Builder' : 'مُنشئ موجز المشروع عبر واتساب'}
                  </span>
                </div>
                <h3 className="font-display font-bold text-2xl text-[#FDF6EC] mt-1">
                  {locale === 'en' ? 'Start a Direct Conversation' : 'ابدأ محادثة مشروعك مباشرة'}
                </h3>
              </div>
            </div>

            {/* Project Scope Selector Chips */}
            <div className="space-y-2">
              <div className="font-mono-tech text-[11px] text-[#8C7761]">
                {locale === 'en' ? '1. Select project scope' : '1. اختر نوع المشروع'}
              </div>
              <div className="flex flex-wrap gap-2">
                {PROJECT_TYPES.map((pt) => {
                  const active = selectedTypes.includes(pt.id);
                  return (
                    <button
                      key={pt.id}
                      type="button"
                      onClick={() => toggleProjectType(pt.id)}
                      className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-medium transition-all cursor-pointer border ${
                        active
                          ? 'bg-[#25D366]/18 border-[#25D366]/65 text-[#FDF6EC]'
                          : 'bg-[#110B06]/70 border-[#FFB347]/16 text-[#C8B6A0] hover:border-[#FFB347]/40'
                      }`}
                    >
                      {active && <Check className="w-3.5 h-3.5 text-[#25D366]" />}
                      <span>{pt[locale]}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Timeline & Optional Name/Note */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-2">
                <div className="font-mono-tech text-[11px] text-[#8C7761]">
                  {locale === 'en' ? '2. Timeline urgency' : '2. الإطار الزمني'}
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {TIMELINES.map((t) => (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => {
                        soundEngine.playClick();
                        setTimeline(t.id);
                      }}
                      className={`px-3 py-1.5 rounded-lg text-xs transition-colors cursor-pointer border ${
                        timeline === t.id
                          ? 'bg-[#F59E0B]/20 border-[#FFD166]/60 text-[#FFD166]'
                          : 'bg-[#110B06]/70 border-[#FFB347]/15 text-[#C8B6A0]'
                      }`}
                    >
                      {t[locale]}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-2">
                <label
                  htmlFor="brief-name"
                  className="block font-mono-tech text-[11px] text-[#8C7761]"
                >
                  {locale === 'en' ? '3. Your Name (Optional)' : '3. اسمك (اختياري)'}
                </label>
                <input
                  id="brief-name"
                  type="text"
                  value={senderName}
                  onChange={(e) => setSenderName(e.target.value)}
                  placeholder={locale === 'en' ? 'e.g. Nadia / Studio Lead' : 'مثال: نادية / مديرة مشروع'}
                  className="w-full px-3.5 py-2 rounded-xl bg-[#0B0603] border border-[#FFB347]/20 text-sm text-[#FDF6EC] placeholder:text-[#8C7761] focus:border-[#FFD166]"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="brief-note"
                className="block font-mono-tech text-[11px] text-[#8C7761] mb-1.5"
              >
                {locale === 'en' ? '4. Quick Project Note' : '4. نبذة سريعة عن المشروع'}
              </label>
              <textarea
                id="brief-note"
                rows={2}
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder={
                  locale === 'en'
                    ? 'Tell me briefly about your brand, publication, or web product...'
                    : 'أخبرني باختصار عن علامتك التجارية أو مجلتك أو تطبيقك...'
                }
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#0B0603] border border-[#FFB347]/20 text-sm text-[#FDF6EC] placeholder:text-[#8C7761] focus:border-[#FFD166] resize-none"
              />
            </div>

            {/* Live Composed Message Preview */}
            <div className="rounded-2xl p-4 bg-[#080503]/85 border border-[#25D366]/25 space-y-1.5">
              <div className="font-mono-tech text-[10px] text-[#25D366]">
                {locale === 'en' ? 'LIVE WHATSAPP MESSAGE PREVIEW' : 'معاينة فورية لرسالة واتساب'}
              </div>
              <p className="text-xs sm:text-sm text-[#FDF6EC] leading-relaxed">
                {composedMessage}
              </p>
            </div>
          </div>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            data-cursor="CHAT"
            onClick={() => soundEngine.playClick()}
            className="w-full inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-full font-semibold text-sm text-[#080503] bg-gradient-to-r from-[#25D366] via-[#34D399] to-[#25D366] shadow-[0_0_32px_rgba(37,211,102,0.35)] hover:brightness-110 transition-all"
          >
            <Send className="w-4 h-4" />
            <span>
              {locale === 'en' ? 'Send Brief via WhatsApp' : 'إرسال موجز المشروع عبر واتساب'}
            </span>
          </a>
        </div>

        {/* Social Media Bento Hub + Direct Email Copy */}
        <div className="lg:col-span-5 flex flex-col gap-3">
          {/* Direct Email Copy Card */}
          <button
            type="button"
            onClick={() =>
              onCopyText(
                data.profile.email,
                locale === 'en' ? 'Email copied to clipboard' : 'تم نسخ البريد الإلكتروني'
              )
            }
            data-cursor="COPY"
            className="amber-glass-strong rounded-2xl p-5 text-start flex items-center justify-between gap-4 hover:border-[#FFD166]/60 cursor-pointer group"
          >
            <div className="flex items-center gap-3.5 min-w-0">
              <div className="w-11 h-11 rounded-xl bg-[#F59E0B]/15 border border-[#F59E0B]/40 flex items-center justify-center text-[#FFD166] shrink-0">
                <Mail className="w-5 h-5" />
              </div>
              <div className="min-w-0">
                <div className="font-mono-tech text-[11px] text-[#8C7761]">
                  {locale === 'en' ? 'Direct Email · Click to Copy' : 'البريد المباشر · انقر للنسخ'}
                </div>
                <div className="text-sm font-semibold text-[#FDF6EC] truncate group-hover:text-[#FFD166] transition-colors">
                  {data.profile.email}
                </div>
              </div>
            </div>
            <Copy className="w-4 h-4 text-[#8C7761] group-hover:text-[#FFD166] shrink-0" />
          </button>

          {/* Asymmetric Social Profiles Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 flex-1">
            {data.socials.map((soc, idx) => (
              <a
                key={soc.id}
                href={soc.url}
                target="_blank"
                rel="noopener noreferrer"
                onMouseEnter={() => soundEngine.playHover()}
                data-cursor="OPEN"
                className={`amber-glass rounded-2xl p-4 flex flex-col justify-between gap-2 hover:border-[#FFD166]/55 group ${
                  idx === 0 ? 'sm:col-span-2' : ''
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-display font-bold text-sm text-[#FDF6EC] group-hover:text-[#FFD166] transition-colors">
                    {soc.platform}
                  </span>
                  <ExternalLink className="w-3.5 h-3.5 text-[#8C7761] group-hover:text-[#FFD166] transition-colors" />
                </div>
                <div className="font-mono-tech text-[11px] text-[#F59E0B]">{soc.handle}</div>
                <p className="text-xs text-[#C8B6A0] leading-snug">{soc.description[locale]}</p>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
