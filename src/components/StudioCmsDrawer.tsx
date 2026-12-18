import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  Download,
  RotateCcw,
  Upload,
  Plus,
  Trash2,
  Sliders,
} from 'lucide-react';
import {
  DEFAULT_HERO_PORTRAIT,
  DEFAULT_PORTFOLIO_DATA,
  Locale,
  PortfolioData,
} from '../data/portfolioData';
import { soundEngine } from '../utils/soundEngine';

interface StudioCmsDrawerProps {
  open: boolean;
  onClose: () => void;
  data: PortfolioData;
  onChangeData: (next: PortfolioData) => void;
  locale: Locale;
  onToast: (msg: string) => void;
}

type CmsTab = 'profile' | 'links' | 'languages' | 'software' | 'credentials';

export function StudioCmsDrawer({
  open,
  onClose,
  data,
  onChangeData,
  locale,
  onToast,
}: StudioCmsDrawerProps) {
  const [tab, setTab] = useState<CmsTab>('profile');

  const updateProfile = (patch: Partial<PortfolioData['profile']>) => {
    onChangeData({
      ...data,
      profile: {
        ...data.profile,
        ...patch,
      },
    });
  };

  const handleHeroImageFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        updateProfile({ heroImageUrl: reader.result });
        onToast(locale === 'en' ? 'Hero portrait updated' : 'تم تحديث صورة الغلاف');
      }
    };
    reader.readAsDataURL(file);
  };

  const handleExportJson = () => {
    soundEngine.playClick();
    const blob = new Blob([JSON.stringify(data, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'portfolio-config-2026.json';
    a.click();
    URL.revokeObjectURL(url);
    onToast(locale === 'en' ? 'Config JSON downloaded' : 'تم تحميل ملف الإعدادات JSON');
  };

  const handleReset = () => {
    soundEngine.playToggle(false);
    onChangeData(DEFAULT_PORTFOLIO_DATA);
    onToast(locale === 'en' ? 'Demo data restored' : 'تمت استعادة البيانات الافتراضية');
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Live Studio CMS Drawer"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[145] bg-[#080503]/75 backdrop-blur-md flex justify-end screen-only"
        >
          <motion.div
            initial={{ x: locale === 'ar' ? -520 : 520 }}
            animate={{ x: 0 }}
            exit={{ x: locale === 'ar' ? -520 : 520 }}
            transition={{ type: 'spring', stiffness: 320, damping: 32 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-[520px] h-full amber-glass-strong border-s border-[#FFB347]/25 flex flex-col shadow-[0_0_90px_rgba(0,0,0,0.9)]"
          >
            {/* Header */}
            <div className="px-5 py-4 border-b border-[#FFB347]/15 flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-lg bg-[#F59E0B]/20 border border-[#FFD166]/40 flex items-center justify-center text-[#FFD166]">
                  <Sliders className="w-4 h-4" />
                </div>
                <div>
                  <h2 className="font-display font-bold text-base text-[#FDF6EC]">
                    {locale === 'en' ? 'Live Studio CMS' : 'محرر الاستوديو المباشر'}
                  </h2>
                  <p className="font-mono-tech text-[10px] text-[#8C7761]">
                    {locale === 'en'
                      ? 'Auto-saved to browser storage · Shift+E'
                      : 'حفظ تلقائي في المتصفح · Shift+E'}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close Studio CMS"
                className="p-2 rounded-full bg-white/[0.08] text-[#FDF6EC] hover:bg-[#F59E0B] hover:text-[#080503] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Section Tabs */}
            <div className="px-4 py-2.5 border-b border-[#FFB347]/12 flex items-center gap-1 overflow-x-auto no-scrollbar">
              {(
                [
                  { id: 'profile', en: 'Profile & Hero', ar: 'الهوية والصورة' },
                  { id: 'links', en: 'Links & WhatsApp', ar: 'الروابط وواتساب' },
                  { id: 'languages', en: 'Languages', ar: 'اللغات' },
                  { id: 'software', en: 'Software', ar: 'البرامج' },
                  { id: 'credentials', en: 'Awards & Certs', ar: 'الشهادات والجوائز' },
                ] as const
              ).map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setTab(t.id)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                    tab === t.id
                      ? 'bg-[#F59E0B]/20 text-[#FFD166] border border-[#FFD166]/45'
                      : 'text-[#C8B6A0] hover:text-[#FDF6EC] border border-transparent'
                  }`}
                >
                  {t[locale]}
                </button>
              ))}
            </div>

            {/* Scrollable Editor Fields */}
            <div className="flex-1 overflow-y-auto p-5 space-y-5 text-sm">
              {tab === 'profile' && (
                <>
                  {/* Hero Portrait Upload & URL Override */}
                  <div className="rounded-2xl p-4 bg-[#110B06] border border-[#FFB347]/18 space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="font-mono-tech text-[11px] text-[#FFD166]">
                        HERO PORTRAIT ASSET
                      </span>
                      <button
                        type="button"
                        onClick={() => updateProfile({ heroImageUrl: DEFAULT_HERO_PORTRAIT })}
                        className="text-[11px] text-[#8C7761] hover:text-[#FFD166] cursor-pointer"
                      >
                        Restore Default
                      </button>
                    </div>
                    <div className="flex items-center gap-3">
                      <img
                        src={data.profile.heroImageUrl || DEFAULT_HERO_PORTRAIT}
                        alt="Hero preview"
                        className="w-20 h-12 rounded-lg object-cover border border-[#FFB347]/25"
                      />
                      <label className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#F59E0B]/15 border border-[#FFD166]/40 text-xs font-medium text-[#FFD166] cursor-pointer hover:bg-[#F59E0B]/25">
                        <Upload className="w-3.5 h-3.5" />
                        <span>Upload Image</span>
                        <input
                          type="file"
                          accept="image/*"
                          onChange={handleHeroImageFile}
                          className="hidden"
                        />
                      </label>
                    </div>
                    <input
                      type="text"
                      value={data.profile.heroImageUrl}
                      onChange={(e) => updateProfile({ heroImageUrl: e.target.value })}
                      placeholder="Or paste custom portrait URL..."
                      className="w-full px-3 py-2 rounded-xl bg-[#080503] border border-[#FFB347]/20 text-xs font-mono-tech text-[#FDF6EC]"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <label className="space-y-1">
                      <span className="font-mono-tech text-[10px] text-[#8C7761]">NAME (EN)</span>
                      <input
                        type="text"
                        value={data.profile.fullName.en}
                        onChange={(e) =>
                          updateProfile({
                            fullName: { ...data.profile.fullName, en: e.target.value },
                          })
                        }
                        className="w-full px-3 py-2 rounded-xl bg-[#0B0603] border border-[#FFB347]/20 text-[#FDF6EC]"
                      />
                    </label>
                    <label className="space-y-1">
                      <span className="font-mono-tech text-[10px] text-[#8C7761]">NAME (AR)</span>
                      <input
                        type="text"
                        dir="rtl"
                        value={data.profile.fullName.ar}
                        onChange={(e) =>
                          updateProfile({
                            fullName: { ...data.profile.fullName, ar: e.target.value },
                          })
                        }
                        className="w-full px-3 py-2 rounded-xl bg-[#0B0603] border border-[#FFB347]/20 text-[#FDF6EC]"
                      />
                    </label>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <label className="space-y-1">
                      <span className="font-mono-tech text-[10px] text-[#8C7761]">HEADLINE LINE 1 (EN)</span>
                      <input
                        type="text"
                        value={data.profile.headlineLine1.en}
                        onChange={(e) =>
                          updateProfile({
                            headlineLine1: { ...data.profile.headlineLine1, en: e.target.value },
                          })
                        }
                        className="w-full px-3 py-2 rounded-xl bg-[#0B0603] border border-[#FFB347]/20 text-[#FDF6EC]"
                      />
                    </label>
                    <label className="space-y-1">
                      <span className="font-mono-tech text-[10px] text-[#8C7761]">HEADLINE LINE 2 (EN)</span>
                      <input
                        type="text"
                        value={data.profile.headlineLine2.en}
                        onChange={(e) =>
                          updateProfile({
                            headlineLine2: { ...data.profile.headlineLine2, en: e.target.value },
                          })
                        }
                        className="w-full px-3 py-2 rounded-xl bg-[#0B0603] border border-[#FFB347]/20 text-[#FDF6EC]"
                      />
                    </label>
                  </div>

                  <label className="block space-y-1">
                    <span className="font-mono-tech text-[10px] text-[#8C7761]">BIO SUMMARY (EN)</span>
                    <textarea
                      rows={3}
                      value={data.profile.bio.en}
                      onChange={(e) =>
                        updateProfile({
                          bio: { ...data.profile.bio, en: e.target.value },
                        })
                      }
                      className="w-full px-3 py-2 rounded-xl bg-[#0B0603] border border-[#FFB347]/20 text-[#FDF6EC]"
                    />
                  </label>

                  <label className="block space-y-1">
                    <span className="font-mono-tech text-[10px] text-[#8C7761]">BIO SUMMARY (AR)</span>
                    <textarea
                      rows={3}
                      dir="rtl"
                      value={data.profile.bio.ar}
                      onChange={(e) =>
                        updateProfile({
                          bio: { ...data.profile.bio, ar: e.target.value },
                        })
                      }
                      className="w-full px-3 py-2 rounded-xl bg-[#0B0603] border border-[#FFB347]/20 text-[#FDF6EC]"
                    />
                  </label>
                </>
              )}

              {tab === 'links' && (
                <div className="space-y-3.5">
                  <label className="block space-y-1">
                    <span className="font-mono-tech text-[10px] text-[#25D366]">
                      WHATSAPP NUMBER (INTERNATIONAL DIGITS, NO +)
                    </span>
                    <input
                      type="text"
                      value={data.profile.whatsappNumber}
                      onChange={(e) => updateProfile({ whatsappNumber: e.target.value })}
                      className="w-full px-3 py-2 rounded-xl bg-[#0B0603] border border-[#FFB347]/20 font-mono-tech text-[#FDF6EC]"
                    />
                  </label>

                  <label className="block space-y-1">
                    <span className="font-mono-tech text-[10px] text-[#8C7761]">DIRECT EMAIL</span>
                    <input
                      type="email"
                      value={data.profile.email}
                      onChange={(e) => updateProfile({ email: e.target.value })}
                      className="w-full px-3 py-2 rounded-xl bg-[#0B0603] border border-[#FFB347]/20 text-[#FDF6EC]"
                    />
                  </label>

                  <label className="block space-y-1">
                    <span className="font-mono-tech text-[10px] text-[#FFD166]">
                      MAGNIFIC CONTRIBUTOR STORE URL
                    </span>
                    <input
                      type="url"
                      value={data.profile.magnificUrl}
                      onChange={(e) => updateProfile({ magnificUrl: e.target.value })}
                      className="w-full px-3 py-2 rounded-xl bg-[#0B0603] border border-[#FFB347]/20 font-mono-tech text-xs text-[#FDF6EC]"
                    />
                  </label>

                  <label className="block space-y-1">
                    <span className="font-mono-tech text-[10px] text-[#60A5FA]">
                      BEHANCE PORTFOLIO URL
                    </span>
                    <input
                      type="url"
                      value={data.profile.behanceUrl}
                      onChange={(e) => updateProfile({ behanceUrl: e.target.value })}
                      className="w-full px-3 py-2 rounded-xl bg-[#0B0603] border border-[#FFB347]/20 font-mono-tech text-xs text-[#FDF6EC]"
                    />
                  </label>

                  <div className="pt-2 space-y-2">
                    <div className="font-mono-tech text-[10px] text-[#8C7761]">SOCIAL PROFILES</div>
                    {data.socials.map((soc, idx) => (
                      <div key={soc.id} className="grid grid-cols-3 gap-2">
                        <input
                          type="text"
                          value={soc.platform}
                          onChange={(e) => {
                            const next = [...data.socials];
                            next[idx] = { ...soc, platform: e.target.value };
                            onChangeData({ ...data, socials: next });
                          }}
                          className="px-2.5 py-1.5 rounded-lg bg-[#0B0603] border border-[#FFB347]/16 text-xs text-[#FDF6EC]"
                        />
                        <input
                          type="url"
                          value={soc.url}
                          onChange={(e) => {
                            const next = [...data.socials];
                            next[idx] = { ...soc, url: e.target.value };
                            onChangeData({ ...data, socials: next });
                          }}
                          className="col-span-2 px-2.5 py-1.5 rounded-lg bg-[#0B0603] border border-[#FFB347]/16 text-xs font-mono-tech text-[#C8B6A0]"
                        />
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {tab === 'languages' && (
                <div className="space-y-3">
                  {data.languages.map((lang, idx) => (
                    <div
                      key={lang.id}
                      className="rounded-xl p-3.5 bg-[#110B06] border border-[#FFB347]/16 space-y-2"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <input
                          type="text"
                          value={lang.name.en}
                          onChange={(e) => {
                            const next = [...data.languages];
                            next[idx] = { ...lang, name: { ...lang.name, en: e.target.value } };
                            onChangeData({ ...data, languages: next });
                          }}
                          className="px-2.5 py-1 rounded-lg bg-[#080503] border border-[#FFB347]/20 text-xs font-semibold text-[#FDF6EC]"
                        />
                        <input
                          type="text"
                          value={lang.cefr}
                          onChange={(e) => {
                            const next = [...data.languages];
                            next[idx] = { ...lang, cefr: e.target.value };
                            onChangeData({ ...data, languages: next });
                          }}
                          className="w-20 px-2.5 py-1 rounded-lg bg-[#080503] border border-[#FFB347]/20 text-xs font-mono-tech text-[#FFD166]"
                        />
                        {data.languages.length > 1 && (
                          <button
                            type="button"
                            onClick={() =>
                              onChangeData({
                                ...data,
                                languages: data.languages.filter((l) => l.id !== lang.id),
                              })
                            }
                            aria-label="Remove language"
                            className="p-1.5 text-[#8C7761] hover:text-red-400 cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        )}
                      </div>
                      <input
                        type="text"
                        value={lang.greeting}
                        onChange={(e) => {
                          const next = [...data.languages];
                          next[idx] = { ...lang, greeting: e.target.value };
                          onChangeData({ ...data, languages: next });
                        }}
                        className="w-full px-2.5 py-1.5 rounded-lg bg-[#080503] border border-[#FFB347]/15 text-xs text-[#C8B6A0]"
                      />
                    </div>
                  ))}
                  <button
                    type="button"
                    onClick={() =>
                      onChangeData({
                        ...data,
                        languages: [
                          ...data.languages,
                          {
                            id: `lang-${Date.now()}`,
                            name: { en: 'French', ar: 'الفرنسية' },
                            nativeName: 'Français',
                            scriptEmblem: 'Éé',
                            cefr: 'B1',
                            levelLabel: { en: 'Intermediate', ar: 'متوسط' },
                            scores: { reading: 75, writing: 70, speaking: 72, listening: 78 },
                            greeting: 'Le design est une lumière qui structure le sens.',
                            phonetic: 'Luh dee-zain eh oon loo-myair...',
                            meaning: {
                              en: 'Design is a light that structures meaning.',
                              ar: 'التصميم نورٌ يشكّل المعنى.',
                            },
                          },
                        ],
                      })
                    }
                    className="w-full py-2.5 rounded-xl border border-dashed border-[#FFB347]/35 text-xs font-medium text-[#FFD166] hover:bg-[#F59E0B]/10 inline-flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Add Language</span>
                  </button>
                </div>
              )}

              {tab === 'software' && (
                <div className="space-y-2.5">
                  {data.software.map((tool, idx) => (
                    <div
                      key={tool.id}
                      className="rounded-xl p-3 bg-[#110B06] border border-[#FFB347]/15 flex items-center justify-between gap-2"
                    >
                      <input
                        type="text"
                        value={tool.name}
                        onChange={(e) => {
                          const next = [...data.software];
                          next[idx] = { ...tool, name: e.target.value };
                          onChangeData({ ...data, software: next });
                        }}
                        className="flex-1 px-2.5 py-1 rounded-lg bg-[#080503] border border-[#FFB347]/20 text-xs text-[#FDF6EC]"
                      />
                      <input
                        type="number"
                        min={10}
                        max={100}
                        value={tool.proficiency}
                        onChange={(e) => {
                          const next = [...data.software];
                          next[idx] = {
                            ...tool,
                            proficiency: Math.min(100, Math.max(10, Number(e.target.value) || 80)),
                          };
                          onChangeData({ ...data, software: next });
                        }}
                        className="w-16 px-2 py-1 rounded-lg bg-[#080503] border border-[#FFB347]/20 text-xs font-mono-tech text-[#FFD166]"
                      />
                    </div>
                  ))}
                </div>
              )}

              {tab === 'credentials' && (
                <div className="space-y-4">
                  <div className="font-mono-tech text-[10px] text-[#FFD166]">CERTIFICATES</div>
                  {data.certificates.map((cert, idx) => (
                    <div
                      key={cert.id}
                      className="rounded-xl p-3 bg-[#110B06] border border-[#FFB347]/16 space-y-2"
                    >
                      <input
                        type="text"
                        value={cert.title.en}
                        onChange={(e) => {
                          const next = [...data.certificates];
                          next[idx] = {
                            ...cert,
                            title: { ...cert.title, en: e.target.value },
                          };
                          onChangeData({ ...data, certificates: next });
                        }}
                        className="w-full px-2.5 py-1.5 rounded-lg bg-[#080503] border border-[#FFB347]/20 text-xs text-[#FDF6EC]"
                      />
                      <div className="grid grid-cols-2 gap-2">
                        <input
                          type="text"
                          value={cert.credentialId}
                          onChange={(e) => {
                            const next = [...data.certificates];
                            next[idx] = { ...cert, credentialId: e.target.value };
                            onChangeData({ ...data, certificates: next });
                          }}
                          className="px-2.5 py-1 rounded-lg bg-[#080503] border border-[#FFB347]/15 text-[11px] font-mono-tech text-[#FFD166]"
                        />
                        <input
                          type="text"
                          value={cert.date}
                          onChange={(e) => {
                            const next = [...data.certificates];
                            next[idx] = { ...cert, date: e.target.value };
                            onChangeData({ ...data, certificates: next });
                          }}
                          className="px-2.5 py-1 rounded-lg bg-[#080503] border border-[#FFB347]/15 text-[11px] font-mono-tech text-[#C8B6A0]"
                        />
                      </div>
                    </div>
                  ))}

                  <div className="font-mono-tech text-[10px] text-[#FFD166] pt-2">AWARDS</div>
                  {data.awards.map((aw, idx) => (
                    <div
                      key={aw.id}
                      className="rounded-xl p-3 bg-[#110B06] border border-[#FFB347]/16 space-y-2"
                    >
                      <input
                        type="text"
                        value={aw.title.en}
                        onChange={(e) => {
                          const next = [...data.awards];
                          next[idx] = { ...aw, title: { ...aw.title, en: e.target.value } };
                          onChangeData({ ...data, awards: next });
                        }}
                        className="w-full px-2.5 py-1.5 rounded-lg bg-[#080503] border border-[#FFB347]/20 text-xs text-[#FDF6EC]"
                      />
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Footer Export / Reset Controls */}
            <div className="p-4 border-t border-[#FFB347]/15 flex items-center justify-between gap-2 bg-[#0B0603]/90">
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs text-[#C8B6A0] hover:text-[#FDF6EC] border border-[#FFB347]/20 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>{locale === 'en' ? 'Reset Demo Data' : 'استعادة الافتراضي'}</span>
              </button>

              <button
                type="button"
                onClick={handleExportJson}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-semibold text-[#080503] bg-gradient-to-r from-[#F59E0B] to-[#FFD166] cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" />
                <span>{locale === 'en' ? 'Export JSON Config' : 'تصدير JSON'}</span>
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
