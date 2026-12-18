import { useEffect, useMemo, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search,
  Compass,
  Globe,
  Volume2,
  Printer,
  Copy,
  MessageCircle,
  Sliders,
  Layers,
  X,
} from 'lucide-react';
import { Locale, PortfolioData } from '../data/portfolioData';
import { soundEngine } from '../utils/soundEngine';

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  data: PortfolioData;
  locale: Locale;
  soundEnabled: boolean;
  onToggleLocale: () => void;
  onToggleSound: () => void;
  onJumpSection: (sectionId: string) => void;
  onFilterByTool: (section: 'design' | 'lab', filter: string, toolName: string) => void;
  onPrintCv: () => void;
  onCopyEmail: () => void;
  onOpenCms: () => void;
  onOpenQuickScan: () => void;
}

interface PaletteAction {
  id: string;
  label: string;
  sublabel: string;
  keywords: string;
  group: string;
  icon: 'nav' | 'tool' | 'action' | 'whatsapp';
  run: () => void;
}

export function CommandPalette({
  open,
  onClose,
  data,
  locale,
  soundEnabled,
  onToggleLocale,
  onToggleSound,
  onJumpSection,
  onFilterByTool,
  onPrintCv,
  onCopyEmail,
  onOpenCms,
  onOpenQuickScan,
}: CommandPaletteProps) {
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open) {
      setQuery('');
      setSelectedIndex(0);
      setTimeout(() => inputRef.current?.focus(), 40);
    }
  }, [open]);

  const actions = useMemo<PaletteAction[]>(() => {
    const cleanPhone = data.profile.whatsappNumber.replace(/[^\d]/g, '');
    const base: PaletteAction[] = [
      {
        id: 'nav-design',
        label: locale === 'en' ? 'Design Exhibition' : 'معرض التصميم البصري',
        sublabel: 'Tayarat Waraq · Home Optical · Cartography',
        keywords: 'work design portfolio branding editorial packaging tayarat home optical',
        group: locale === 'en' ? 'Navigate' : 'التنقل',
        icon: 'nav',
        run: () => onJumpSection('design'),
      },
      {
        id: 'nav-lab',
        label: locale === 'en' ? 'Digital Product Lab' : 'مختبر المنتجات الرقمية',
        sublabel: 'Car GPS Companion · Isometric Farm · Web Apps',
        keywords: 'lab apps web code react supabase vercel gps farm game',
        group: locale === 'en' ? 'Navigate' : 'التنقل',
        icon: 'nav',
        run: () => onJumpSection('lab'),
      },
      {
        id: 'nav-arsenal',
        label: locale === 'en' ? 'Software Workbench' : 'ترسانة البرامج والتقنيات',
        sublabel: 'Adobe · Blender · QGIS · Supabase · AI Studio',
        keywords: 'software tools arsenal programs stack',
        group: locale === 'en' ? 'Navigate' : 'التنقل',
        icon: 'nav',
        run: () => onJumpSection('arsenal'),
      },
      {
        id: 'nav-journey',
        label: locale === 'en' ? 'Work History Timeline' : 'الخبرات المهنية',
        sublabel: '2014–2026 Living Scroll Thread',
        keywords: 'experience timeline career work history jobs',
        group: locale === 'en' ? 'Navigate' : 'التنقل',
        icon: 'nav',
        run: () => onJumpSection('journey'),
      },
      {
        id: 'nav-credentials',
        label: locale === 'en' ? 'Certificates & Awards Hall' : 'الشهادات والجوائز',
        sublabel: 'Holographic Vault · Recognition Plaques',
        keywords: 'certificates awards honors credentials',
        group: locale === 'en' ? 'Navigate' : 'التنقل',
        icon: 'nav',
        run: () => onJumpSection('credentials'),
      },
      {
        id: 'nav-contact',
        label: locale === 'en' ? 'Magnific, Behance & WhatsApp Brief' : 'المتجر والتواصل عبر واتساب',
        sublabel: 'Commercial Storefront · Direct Inquiry',
        keywords: 'contact magnific behance social whatsapp hire buy assets',
        group: locale === 'en' ? 'Navigate' : 'التنقل',
        icon: 'nav',
        run: () => onJumpSection('contact'),
      },
      {
        id: 'act-lang',
        label: locale === 'en' ? 'Switch Language to Arabic (RTL)' : 'التبديل إلى اللغة الإنجليزية (LTR)',
        sublabel: 'EN ↔ AR Instant Flip',
        keywords: 'language arabic english rtl ltr translate',
        group: locale === 'en' ? 'Actions' : 'إجراءات سريعة',
        icon: 'action',
        run: onToggleLocale,
      },
      {
        id: 'act-sound',
        label: soundEnabled
          ? locale === 'en' ? 'Mute Web Audio Sound FX' : 'كتم المؤثرات الصوتية'
          : locale === 'en' ? 'Enable Web Audio Sound FX' : 'تفعيل المؤثرات الصوتية',
        sublabel: 'Procedural Glass Micro-SFX',
        keywords: 'sound audio sfx mute unmute',
        group: locale === 'en' ? 'Actions' : 'إجراءات سريعة',
        icon: 'action',
        run: onToggleSound,
      },
      {
        id: 'act-quickscan',
        label: locale === 'en' ? 'Open 30-Second Recruiter Quick-Scan' : 'فتح وضع الملخص السريع للتوظيف',
        sublabel: 'Condensed Executive CV Overlay',
        keywords: 'recruiter quick scan summary cv resume',
        group: locale === 'en' ? 'Actions' : 'إجراءات سريعة',
        icon: 'action',
        run: onOpenQuickScan,
      },
      {
        id: 'act-print',
        label: locale === 'en' ? 'Print / Export A4 CV (PDF)' : 'طباعة / تصدير السيرة الذاتية A4',
        sublabel: 'Clean White & Amber Editorial Print Layout',
        keywords: 'print pdf download export cv resume a4',
        group: locale === 'en' ? 'Actions' : 'إجراءات سريعة',
        icon: 'action',
        run: onPrintCv,
      },
      {
        id: 'act-email',
        label: locale === 'en' ? 'Copy Direct Email Address' : 'نسخ البريد الإلكتروني المباشر',
        sublabel: data.profile.email,
        keywords: 'email copy mail contact',
        group: locale === 'en' ? 'Actions' : 'إجراءات سريعة',
        icon: 'action',
        run: onCopyEmail,
      },
      {
        id: 'act-wa',
        label: locale === 'en' ? 'Chat Directly on WhatsApp' : 'مراسلة مباشرة عبر واتساب',
        sublabel: `+${cleanPhone}`,
        keywords: 'whatsapp chat message phone contact',
        group: locale === 'en' ? 'Actions' : 'إجراءات سريعة',
        icon: 'whatsapp',
        run: () => {
          const link = document.createElement('a');
          link.href = `https://wa.me/${cleanPhone}`;
          link.target = '_blank';
          link.rel = 'noopener noreferrer';
          link.click();
        },
      },
      {
        id: 'act-cms',
        label: locale === 'en' ? 'Open Live Studio CMS Editor (Shift+E)' : 'فتح محرر الاستوديو المباشر (Shift+E)',
        sublabel: 'Edit Profile, Hero Photo, Links & Export JSON',
        keywords: 'cms edit studio customize photo upload json config',
        group: locale === 'en' ? 'Actions' : 'إجراءات سريعة',
        icon: 'action',
        run: onOpenCms,
      },
    ];

    const toolActions: PaletteAction[] = data.software.map((tool) => ({
      id: `tool-${tool.id}`,
      label:
        locale === 'en'
          ? `Filter Projects by ${tool.name}`
          : `تصفية المشاريع باستخدام ${tool.name}`,
      sublabel: tool.workflowTag[locale],
      keywords: `${tool.name} ${tool.category} ${tool.monogram} ${tool.workflowTag.en} ${tool.workflowTag.ar}`,
      group: locale === 'en' ? 'Filter by Tool' : 'تصفية حسب البرنامج',
      icon: 'tool',
      run: () => onFilterByTool(tool.linkedSection, tool.linkedFilter, tool.name),
    }));

    return [...base, ...toolActions];
  }, [
    data,
    locale,
    soundEnabled,
    onJumpSection,
    onToggleLocale,
    onToggleSound,
    onOpenQuickScan,
    onPrintCv,
    onCopyEmail,
    onOpenCms,
    onFilterByTool,
  ]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return actions.slice(0, 11);
    return actions.filter(
      (a) =>
        a.label.toLowerCase().includes(q) ||
        a.sublabel.toLowerCase().includes(q) ||
        a.keywords.toLowerCase().includes(q)
    );
  }, [actions, query]);

  useEffect(() => {
    setSelectedIndex(0);
  }, [query]);

  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setSelectedIndex((i) => (filtered.length ? (i + 1) % filtered.length : 0));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setSelectedIndex((i) =>
          filtered.length ? (i - 1 + filtered.length) % filtered.length : 0
        );
      } else if (e.key === 'Enter' && filtered[selectedIndex]) {
        e.preventDefault();
        soundEngine.playClick();
        filtered[selectedIndex].run();
        onClose();
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, filtered, selectedIndex, onClose]);

  const renderIcon = (action: PaletteAction) => {
    if (action.icon === 'whatsapp') return <MessageCircle className="w-4 h-4 text-[#25D366]" />;
    if (action.icon === 'tool') return <Layers className="w-4 h-4 text-[#FFD166]" />;
    if (action.id === 'act-lang') return <Globe className="w-4 h-4 text-[#F59E0B]" />;
    if (action.id === 'act-sound') return <Volume2 className="w-4 h-4 text-[#F59E0B]" />;
    if (action.id === 'act-print') return <Printer className="w-4 h-4 text-[#F59E0B]" />;
    if (action.id === 'act-email') return <Copy className="w-4 h-4 text-[#F59E0B]" />;
    if (action.id === 'act-cms') return <Sliders className="w-4 h-4 text-[#F59E0B]" />;
    return <Compass className="w-4 h-4 text-[#F59E0B]" />;
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Command Palette"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[140] bg-[#080503]/80 backdrop-blur-md flex items-start justify-center pt-[12vh] px-4 screen-only"
        >
          <motion.div
            initial={{ opacity: 0, y: -14, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.97 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-[600px] amber-glass-strong rounded-2xl overflow-hidden shadow-[0_28px_80px_rgba(0,0,0,0.85)]"
          >
            {/* Search Input */}
            <div className="flex items-center gap-3 px-4 py-3.5 border-b border-[#FFB347]/15">
              <Search className="w-4 h-4 text-[#F59E0B] shrink-0" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={
                  locale === 'en'
                    ? 'Jump to section, filter by Blender or QGIS, switch AR/EN...'
                    : 'ابحث عن قسم، صفّ بـ Blender أو QGIS، بدّل اللغة...'
                }
                className="flex-1 bg-transparent text-sm text-[#FDF6EC] placeholder:text-[#8C7761] focus:outline-none"
              />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close search"
                className="p-1 rounded-md text-[#8C7761] hover:text-[#FDF6EC] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Results */}
            <div className="max-h-[55vh] overflow-y-auto p-2 space-y-1">
              {filtered.length === 0 ? (
                <div className="py-10 text-center text-sm text-[#8C7761]">
                  {locale === 'en' ? 'No matching commands found.' : 'لم يتم العثور على نتائج مطابقة.'}
                </div>
              ) : (
                filtered.map((item, idx) => {
                  const active = idx === selectedIndex;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onMouseEnter={() => setSelectedIndex(idx)}
                      onClick={() => {
                        soundEngine.playClick();
                        item.run();
                        onClose();
                      }}
                      className={`w-full flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-xl text-start transition-colors cursor-pointer ${
                        active
                          ? 'bg-[#F59E0B]/18 border border-[#FFD166]/45'
                          : 'border border-transparent hover:bg-white/[0.04]'
                      }`}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        {renderIcon(item)}
                        <div className="min-w-0">
                          <div className="text-sm font-medium text-[#FDF6EC] truncate">
                            {item.label}
                          </div>
                          <div className="text-[11px] text-[#8C7761] truncate">
                            {item.sublabel}
                          </div>
                        </div>
                      </div>
                      <span className="font-mono-tech text-[10px] text-[#8C7761] shrink-0">
                        {item.group}
                      </span>
                    </button>
                  );
                })
              )}
            </div>

            {/* Footer Hints */}
            <div className="px-4 py-2.5 border-t border-[#FFB347]/15 flex items-center justify-between font-mono-tech text-[10px] text-[#8C7761]">
              <span>↑↓ Navigate · ↵ Select · ESC Close</span>
              <span>⌘K</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
