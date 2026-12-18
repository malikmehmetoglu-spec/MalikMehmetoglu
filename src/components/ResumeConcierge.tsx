import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Send, Sparkles, ArrowUpRight } from 'lucide-react';
import { Locale, PortfolioData } from '../data/portfolioData';
import { soundEngine } from '../utils/soundEngine';

interface ResumeConciergeProps {
  open: boolean;
  onClose: () => void;
  data: PortfolioData;
  locale: Locale;
  onJumpSection: (sectionId: string) => void;
}

interface ChatMessage {
  id: string;
  sender: 'bot' | 'user';
  text: string;
  actionLabel?: string;
  actionSection?: string;
}

const QUICK_PROMPTS = [
  {
    en: 'What software does he master?',
    ar: 'ما البرامج التي يتقنها؟',
  },
  {
    en: 'Show web apps & code projects',
    ar: 'اعرض التطبيقات والمشاريع البرمجية',
  },
  {
    en: 'How can I buy his designs?',
    ar: 'كيف يمكنني شراء تصاميمه؟',
  },
  {
    en: 'Show awards & certificates',
    ar: 'اعرض الجوائز والشهادات',
  },
  {
    en: 'Start a project on WhatsApp',
    ar: 'ابدأ مشروعاً عبر واتساب',
  },
];

function resolveLocalAnswer(
  query: string,
  data: PortfolioData,
  locale: Locale
): { text: string; actionLabel?: string; actionSection?: string } {
  const q = query.toLowerCase();

  if (
    q.includes('software') ||
    q.includes('tool') ||
    q.includes('blender') ||
    q.includes('qgis') ||
    q.includes('adobe') ||
    q.includes('برنامج') ||
    q.includes('برامج') ||
    q.includes('أدوات')
  ) {
    const names = data.software.map((s) => s.name).join(', ');
    return {
      text:
        locale === 'en'
          ? `${data.profile.fullName.en} works across ${data.software.length} core creative & technical tools: ${names}.`
          : `يتقن ${data.profile.fullName.ar} ${data.software.length} أداة وبرنامجاً أساسياً تشمل: ${names}.`,
      actionLabel: locale === 'en' ? 'Open Software Workbench' : 'الانتقال لترسانة البرامج',
      actionSection: 'arsenal',
    };
  }

  if (
    q.includes('app') ||
    q.includes('web') ||
    q.includes('code') ||
    q.includes('gps') ||
    q.includes('farm') ||
    q.includes('supabase') ||
    q.includes('vercel') ||
    q.includes('تطبيق') ||
    q.includes('برمج') ||
    q.includes('ويب')
  ) {
    const titles = data.digitalApps.map((a) => a.title[locale]).join(' · ');
    return {
      text:
        locale === 'en'
          ? `The Digital Product Lab showcases ${data.digitalApps.length} interactive coded builds: ${titles}—each inspectable across Desktop, Tablet, and Mobile viewports.`
          : `يضم المختبر الرقمي ${data.digitalApps.length} مشاريع برمجية تفاعلية: ${titles}—مع معاينة حية على الحاسوب واللوحي والهاتف.`,
      actionLabel: locale === 'en' ? 'Explore Digital Product Lab' : 'فتح المختبر الرقمي',
      actionSection: 'lab',
    };
  }

  if (
    q.includes('buy') ||
    q.includes('magnific') ||
    q.includes('store') ||
    q.includes('stock') ||
    q.includes('license') ||
    q.includes('شراء') ||
    q.includes('متجر')
  ) {
    return {
      text:
        locale === 'en'
          ? `Commercial vectors, illustrations, PSD mockups, and templates (${data.profile.magnificStats.assets} packs, ${data.profile.magnificStats.downloads} downloads) are available for direct license on the Magnific Contributor storefront.`
          : `تتوفر حزم الفيكتور والرسوم ونماذج PSD والقوالب (${data.profile.magnificStats.assets} حزمة) للترخيص التجاري المباشر عبر متجر Magnific.`,
      actionLabel: locale === 'en' ? 'Jump to Magnific Storefront' : 'الانتقال لمتجر Magnific',
      actionSection: 'contact',
    };
  }

  if (
    q.includes('award') ||
    q.includes('cert') ||
    q.includes('credential') ||
    q.includes('جائز') ||
    q.includes('شهاد')
  ) {
    const awardsList = data.awards.map((a) => `${a.title[locale]} (${a.year})`).join(' · ');
    return {
      text:
        locale === 'en'
          ? `Credentials include ${data.certificates.length} verified certificates and ${data.awards.length} recognitions: ${awardsList}.`
          : `تشمل الاعتمادات ${data.certificates.length} شهادات موثقة و${data.awards.length} جوائز وتكريمات أبرزها: ${awardsList}.`,
      actionLabel: locale === 'en' ? 'Inspect Vault & Awards' : 'استعراض الشهادات والجوائز',
      actionSection: 'credentials',
    };
  }

  if (
    q.includes('whatsapp') ||
    q.includes('hire') ||
    q.includes('contact') ||
    q.includes('email') ||
    q.includes('واتساب') ||
    q.includes('تواصل') ||
    q.includes('مشروع')
  ) {
    return {
      text:
        locale === 'en'
          ? `You can build a tailored project brief in seconds using the Smart WhatsApp Brief Builder or reach out directly via ${data.profile.email}.`
          : `يمكنك تجهيز موجز مشروعك في ثوانٍ عبر مُنشئ رسائل واتساب الذكي أو التواصل مباشرة على ${data.profile.email}.`,
      actionLabel: locale === 'en' ? 'Open WhatsApp Brief Builder' : 'فتح مُنشئ موجز واتساب',
      actionSection: 'contact',
    };
  }

  if (
    q.includes('language') ||
    q.includes('arabic') ||
    q.includes('english') ||
    q.includes('turkish') ||
    q.includes('لغة') ||
    q.includes('لغات')
  ) {
    const langs = data.languages.map((l) => `${l.name[locale]} (${l.cefr})`).join(', ');
    return {
      text:
        locale === 'en'
          ? `Languages mastered: ${langs}.`
          : `اللغات المتقنة: ${langs}.`,
      actionLabel: locale === 'en' ? 'View Linguistic Matrix' : 'عرض مصفوفة اللغات',
      actionSection: 'languages',
    };
  }

  if (
    q.includes('tayarat') ||
    q.includes('zakzouk') ||
    q.includes('home optical') ||
    q.includes('magazine') ||
    q.includes('طيارات') ||
    q.includes('زقزوق')
  ) {
    return {
      text:
        locale === 'en'
          ? `Flagship exhibition works include Tayarat Waraq Magazine (105 heritage issues + Issue 106 screen-print relaunch featuring Zakzouk) and Home Optical (minimalist geometric H+O monogram & luxury white packaging).`
          : `أبرز أعمال المعرض تشمل مجلة طيارات ورق (105 أعداد تاريخية وإعادة إطلاق العدد 106 مع شخصية زقزوق) وهوية وتغليف Home Optical الفاخر.`,
      actionLabel: locale === 'en' ? 'Open Design Exhibition' : 'فتح معرض التصميم',
      actionSection: 'design',
    };
  }

  return {
    text:
      locale === 'en'
        ? `${data.profile.fullName.en} is a multidisciplinary Art Director, Brand Designer & Creative Technologist (${data.profile.bio.en}). Ask me about software, web apps, Tayarat Waraq, Home Optical, awards, or WhatsApp booking!`
        : `${data.profile.fullName.ar} مدير فني ومصمم هويات وخبير تكنولوجيا إبداعية. اسألني عن البرامج أو التطبيقات أو مجلة طيارات ورق أو الشهادات أو التواصل عبر واتساب.`,
    actionLabel: locale === 'en' ? 'Explore Selected Work' : 'استكشاف الأعمال',
    actionSection: 'design',
  };
}

export function ResumeConcierge({
  open,
  onClose,
  data,
  locale,
  onJumpSection,
}: ResumeConciergeProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (open && messages.length === 0) {
      setMessages([
        {
          id: 'welcome',
          sender: 'bot',
          text:
            locale === 'en'
              ? `Welcome! I'm the instant offline CV concierge for ${data.profile.fullName.en}. Pick a quick question below or ask anything about skills, projects, or hiring.`
              : `أهلاً بك! أنا المساعد الفوري للسيرة الذاتية لـ ${data.profile.fullName.ar}. اختر سؤالاً سريعاً أو اكتب استفسارك حول المهارات أو المشاريع أو التواصل.`,
        },
      ]);
    }
  }, [open, messages.length, data.profile.fullName, locale]);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const ask = (question: string) => {
    const trimmed = question.trim();
    if (!trimmed) return;
    soundEngine.playClick();
    const answer = resolveLocalAnswer(trimmed, data, locale);
    setMessages((prev) => [
      ...prev,
      { id: `u-${Date.now()}`, sender: 'user', text: trimmed },
      {
        id: `b-${Date.now() + 1}`,
        sender: 'bot',
        text: answer.text,
        actionLabel: answer.actionLabel,
        actionSection: answer.actionSection,
      },
    ]);
    setInput('');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    ask(input);
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Ask My CV Concierge"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[135] bg-[#080503]/65 backdrop-blur-sm flex justify-end screen-only"
        >
          <motion.div
            initial={{ x: locale === 'ar' ? -420 : 420 }}
            animate={{ x: 0 }}
            exit={{ x: locale === 'ar' ? -420 : 420 }}
            transition={{ type: 'spring', stiffness: 320, damping: 32 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-[420px] h-full amber-glass-strong border-s border-[#FFB347]/25 flex flex-col shadow-[0_0_80px_rgba(0,0,0,0.85)]"
          >
            {/* Header */}
            <div className="px-5 py-4 border-b border-[#FFB347]/15 flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#F59E0B] to-[#7C2D12] flex items-center justify-center text-[#080503]">
                  <Sparkles className="w-4 h-4" />
                </div>
                <div>
                  <h3 className="font-display font-bold text-sm text-[#FDF6EC]">
                    {locale === 'en' ? 'Ask My CV Concierge' : 'اسأل مساعد السيرة الذاتية'}
                  </h3>
                  <div className="font-mono-tech text-[10px] text-[#8C7761]">
                    {locale === 'en' ? 'Instant Local Index · Zero Latency' : 'فهرس محلي فوري'}
                  </div>
                </div>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close concierge"
                className="p-2 rounded-full bg-white/[0.06] text-[#FDF6EC] hover:bg-[#F59E0B] hover:text-[#080503] transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3">
              {messages.map((m) => (
                <div
                  key={m.id}
                  className={`flex flex-col ${m.sender === 'user' ? 'items-end' : 'items-start'}`}
                >
                  <div
                    className={`max-w-[88%] rounded-2xl px-4 py-3 text-xs sm:text-sm leading-relaxed ${
                      m.sender === 'user'
                        ? 'bg-gradient-to-r from-[#F59E0B] to-[#FFD166] text-[#080503] font-medium'
                        : 'bg-[#140D08] border border-[#FFB347]/18 text-[#FDF6EC]'
                    }`}
                  >
                    <p>{m.text}</p>
                    {m.actionLabel && m.actionSection && (
                      <button
                        type="button"
                        onClick={() => {
                          soundEngine.playClick();
                          onJumpSection(m.actionSection!);
                          onClose();
                        }}
                        className="mt-2.5 inline-flex items-center gap-1 text-xs font-semibold text-[#FFD166] hover:underline cursor-pointer"
                      >
                        <span>{m.actionLabel}</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                </div>
              ))}
              <div ref={endRef} />
            </div>

            {/* Quick Prompt Chips */}
            <div className="px-4 py-2.5 border-t border-[#FFB347]/12 flex flex-wrap gap-1.5">
              {QUICK_PROMPTS.map((p) => (
                <button
                  key={p.en}
                  type="button"
                  onClick={() => ask(p[locale])}
                  className="px-2.5 py-1.5 rounded-full text-[11px] text-[#C8B6A0] hover:text-[#FFD166] bg-[#140D08] border border-[#FFB347]/18 hover:border-[#FFD166]/45 transition-colors cursor-pointer"
                >
                  {p[locale]}
                </button>
              ))}
            </div>

            {/* Input Form */}
            <form
              onSubmit={handleSubmit}
              className="p-3.5 border-t border-[#FFB347]/15 flex items-center gap-2"
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder={
                  locale === 'en' ? 'Ask about tools, projects, awards...' : 'اسأل عن الأدوات أو المشاريع...'
                }
                className="flex-1 px-3.5 py-2.5 rounded-xl bg-[#0B0603] border border-[#FFB347]/20 text-sm text-[#FDF6EC] placeholder:text-[#8C7761] focus:border-[#FFD166]"
              />
              <button
                type="submit"
                aria-label="Send question"
                className="p-2.5 rounded-xl bg-gradient-to-r from-[#F59E0B] to-[#FFD166] text-[#080503] hover:brightness-110 cursor-pointer"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
