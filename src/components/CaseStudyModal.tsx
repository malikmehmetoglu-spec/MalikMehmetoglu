import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight, SlidersHorizontal, ExternalLink, Images } from 'lucide-react';
import { DesignProject, Locale } from '../data/portfolioData';
import { ProjectArtwork } from './ProjectArtwork';
import { soundEngine } from '../utils/soundEngine';

interface CaseStudyModalProps {
  project: DesignProject | null;
  allProjects: DesignProject[];
  locale: Locale;
  onClose: () => void;
  onSelectProject: (project: DesignProject) => void;
}

export function CaseStudyModal({
  project,
  allProjects,
  locale,
  onClose,
  onSelectProject,
}: CaseStudyModalProps) {
  const [sliderPct, setSliderPct] = useState(50);
  const draggingRef = useRef(false);
  const stageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setSliderPct(50);
  }, [project?.id]);

  // Keyboard navigation: ESC, Left, Right
  useEffect(() => {
    if (!project) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        soundEngine.playDrawer(false);
        onClose();
      } else if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
        const idx = allProjects.findIndex((p) => p.id === project.id);
        if (idx === -1) return;
        const delta = e.key === 'ArrowRight' ? 1 : -1;
        const nextIdx = (idx + delta + allProjects.length) % allProjects.length;
        soundEngine.playClick();
        onSelectProject(allProjects[nextIdx]);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [project, allProjects, onClose, onSelectProject]);

  const updateSliderFromClientX = (clientX: number) => {
    const el = stageRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const pct = Math.max(4, Math.min(96, ((clientX - rect.left) / rect.width) * 100));
    setSliderPct(pct);
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    draggingRef.current = true;
    e.currentTarget.setPointerCapture(e.pointerId);
    updateSliderFromClientX(e.clientX);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current) return;
    updateSliderFromClientX(e.clientX);
  };

  const handlePointerUp = () => {
    draggingRef.current = false;
  };

  const navigate = (delta: number) => {
    if (!project) return;
    const idx = allProjects.findIndex((p) => p.id === project.id);
    const nextIdx = (idx + delta + allProjects.length) % allProjects.length;
    soundEngine.playClick();
    onSelectProject(allProjects[nextIdx]);
  };

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={project.title[locale]}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[130] bg-[#080503]/90 backdrop-blur-xl flex items-center justify-center p-3 sm:p-6 overflow-y-auto screen-only"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 18, scale: 0.97 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-[1060px] max-h-[92vh] overflow-y-auto amber-glass-strong rounded-3xl shadow-[0_32px_90px_rgba(0,0,0,0.85)]"
          >
            {/* Top Sticky Modal Controls */}
            <div className="sticky top-0 z-20 flex items-center justify-between gap-4 px-5 sm:px-7 py-4 bg-[#0C0704]/90 backdrop-blur-md border-b border-[#FFB347]/15">
              <div className="min-w-0">
                <div className="font-mono-tech text-[11px] text-[#F59E0B] flex items-center gap-2">
                  <span>{project.discipline}</span>
                  <span aria-hidden="true">·</span>
                  <span>{project.year}</span>
                  <span aria-hidden="true">·</span>
                  <span className="truncate">{project.client[locale]}</span>
                </div>
                <h3 className="font-display font-bold text-xl sm:text-2xl text-[#FDF6EC] truncate">
                  {project.title[locale]}
                </h3>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                {project.behanceUrl && (
                  <a
                    href={project.behanceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold text-[#080503] bg-gradient-to-r from-[#F59E0B] to-[#FFD166] hover:brightness-110 transition-all whitespace-nowrap"
                  >
                    <span>{locale === 'en' ? 'Behance' : 'عرض على Behance'}</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                )}
                <button
                  type="button"
                  onClick={() => navigate(-1)}
                  aria-label="Previous project"
                  className="p-2 rounded-full bg-white/[0.05] hover:bg-[#F59E0B]/20 text-[#FDF6EC] border border-[#FFB347]/20 transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => navigate(1)}
                  aria-label="Next project"
                  className="p-2 rounded-full bg-white/[0.05] hover:bg-[#F59E0B]/20 text-[#FDF6EC] border border-[#FFB347]/20 transition-colors cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => {
                    soundEngine.playDrawer(false);
                    onClose();
                  }}
                  aria-label="Close case study"
                  className="p-2 rounded-full bg-white/[0.08] hover:bg-[#F59E0B] hover:text-[#080503] text-[#FDF6EC] transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="p-4 sm:p-7 space-y-8">
              {/* Full Behance Gallery Presentation OR Signature Before-After Loupe Slider */}
              {project.galleryImages && project.galleryImages.length > 0 ? (
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono-tech text-[#C8B6A0]">
                    <span className="inline-flex items-center gap-1.5 text-[#FFD166]">
                      <Images className="w-3.5 h-3.5" />
                      <span>
                        {locale === 'en'
                          ? `Full Project Presentation · ${project.galleryImages.length} High-Res Boards`
                          : `العرض الكامل للمشروع · ${project.galleryImages.length} لوحة عالية الدقة`}
                      </span>
                    </span>
                    {project.behanceUrl && (
                      <a
                        href={project.behanceUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-[#FFD166] hover:underline"
                      >
                        <span>{locale === 'en' ? 'Open on Behance' : 'فتح على Behance'}</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    )}
                  </div>

                  {/* Seamless Full-Width Vertical Presentation Stack (Behance Experience) */}
                  <div className="rounded-2xl overflow-hidden border border-[#FFB347]/20 bg-[#0A0603] divide-y divide-white/[0.04]">
                    {project.galleryImages.map((imgUrl, idx) => (
                      <figure key={imgUrl} className="relative w-full bg-[#0C0805]">
                        <img
                          src={imgUrl}
                          alt={`${project.title[locale]} — ${idx + 1}`}
                          referrerPolicy="no-referrer"
                          loading={idx < 2 ? 'eager' : 'lazy'}
                          decoding="async"
                          className="w-full h-auto block select-none"
                        />
                      </figure>
                    ))}
                    {project.videoEmbeds?.map((videoUrl, idx) => (
                      <div key={videoUrl} className="relative w-full aspect-video bg-[#080503]">
                        <iframe
                          src={videoUrl}
                          title={`${project.title[locale]} Video ${idx + 1}`}
                          loading="lazy"
                          allow="autoplay; fullscreen"
                          allowFullScreen
                          className="w-full h-full border-0"
                        />
                      </div>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono-tech text-[#C8B6A0]">
                    <span className="inline-flex items-center gap-1.5 text-[#FFD166]">
                      <SlidersHorizontal className="w-3.5 h-3.5" />
                      <span>
                        {locale === 'en'
                          ? 'Drag Golden Loupe to Compare Raw Grid vs. Final Output'
                          : 'اسحب المؤشر الذهبي للمقارنة بين المخطط الأولي والعمل النهائي'}
                      </span>
                    </span>
                    <span className="text-[#8C7761]">{Math.round(sliderPct)}%</span>
                  </div>

                  <div
                    ref={stageRef}
                    onPointerDown={handlePointerDown}
                    onPointerMove={handlePointerMove}
                    onPointerUp={handlePointerUp}
                    data-cursor="DRAG"
                    className="relative w-full aspect-[16/10] rounded-2xl overflow-hidden border border-[#FFB347]/25 cursor-ew-resize touch-none select-none"
                  >
                    {/* Final artwork layer (full) */}
                    <div className="absolute inset-0">
                      <ProjectArtwork theme={project.visualTheme} variant="final" />
                    </div>

                    {/* Before / Wireframe layer (clipped via clip-path for GPU smoothness) */}
                    <div
                      className="absolute inset-0"
                      style={{
                        clipPath: `inset(0 ${100 - sliderPct}% 0 0)`,
                      }}
                    >
                      <ProjectArtwork theme={project.visualTheme} variant="before" />
                    </div>

                    {/* Labels */}
                    <div className="pointer-events-none absolute top-3 left-3 px-2.5 py-1 rounded-md bg-[#080503]/80 backdrop-blur-sm border border-[#FFB347]/25 text-[11px] font-mono-tech text-[#FFD166]">
                      {project.beforeLabel[locale]}
                    </div>
                    <div className="pointer-events-none absolute top-3 right-3 px-2.5 py-1 rounded-md bg-[#080503]/80 backdrop-blur-sm border border-[#FFB347]/25 text-[11px] font-mono-tech text-[#FDF6EC]">
                      {project.afterLabel[locale]}
                    </div>

                    {/* Vertical Glowing Golden Loupe Handle */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute top-0 bottom-0 w-[2px] bg-gradient-to-b from-[#FFD166] via-[#F59E0B] to-[#FFD166] shadow-[0_0_18px_rgba(255,209,102,0.95)]"
                      style={{ left: `${sliderPct}%` }}
                    >
                      <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-10 h-10 rounded-full bg-[#080503]/90 border-2 border-[#FFD166] flex items-center justify-center shadow-[0_0_24px_rgba(245,158,11,0.75)]">
                        <SlidersHorizontal className="w-4 h-4 text-[#FFD166]" />
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Clean Unboxed Metadata Strip */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 py-5 border-y border-[#FFB347]/15">
                <div>
                  <div className="font-mono-tech text-[11px] text-[#8C7761]">
                    {locale === 'en' ? 'Role' : 'الدور'}
                  </div>
                  <div className="text-sm text-[#FDF6EC] font-medium mt-1">
                    {project.role[locale]}
                  </div>
                </div>
                <div>
                  <div className="font-mono-tech text-[11px] text-[#8C7761]">
                    {locale === 'en' ? 'Format' : 'الصيغة'}
                  </div>
                  <div className="text-sm text-[#FDF6EC] font-medium mt-1">
                    {project.format[locale]}
                  </div>
                </div>
                <div>
                  <div className="font-mono-tech text-[11px] text-[#8C7761]">
                    {locale === 'en' ? 'Client' : 'العميل'}
                  </div>
                  <div className="text-sm text-[#FDF6EC] font-medium mt-1">
                    {project.client[locale]}
                  </div>
                </div>
                <div>
                  <div className="font-mono-tech text-[11px] text-[#8C7761]">
                    {locale === 'en' ? 'Software Stack' : 'البرامج المستخدمة'}
                  </div>
                  <div className="text-xs font-mono-tech text-[#FFD166] mt-1 leading-relaxed">
                    {project.software.join(' · ')}
                  </div>
                </div>
              </div>

              {/* Structured Editorial Narrative: Challenge → Concept → Execution → Outcome */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {[
                  {
                    num: '01',
                    label: locale === 'en' ? 'The Challenge' : 'التحدي',
                    body: project.challenge[locale],
                  },
                  {
                    num: '02',
                    label: locale === 'en' ? 'Creative Concept' : 'الفكرة الإبداعية',
                    body: project.concept[locale],
                  },
                  {
                    num: '03',
                    label: locale === 'en' ? 'Execution & Craft' : 'التنفيذ والحرفة',
                    body: project.execution[locale],
                  },
                  {
                    num: '04',
                    label: locale === 'en' ? 'Outcome & Impact' : 'النتيجة والأثر',
                    body: project.outcome[locale],
                  },
                ].map((block) => (
                  <div
                    key={block.num}
                    className="rounded-2xl p-5 bg-[#110B06]/75 border border-[#FFB347]/14 space-y-2"
                  >
                    <div className="flex items-center gap-2 font-mono-tech text-xs text-[#F59E0B]">
                      <span>{block.num}.</span>
                      <span className="font-sans font-semibold text-[#FDF6EC] text-sm">
                        {block.label}
                      </span>
                    </div>
                    <p className="text-sm text-[#C8B6A0] leading-relaxed">{block.body}</p>
                  </div>
                ))}
              </div>

              {/* Deliverables Summary */}
              <div className="pt-2 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-[#C8B6A0]">
                <span className="font-mono-tech text-[#8C7761]">
                  {locale === 'en' ? 'Deliverables:' : 'المخرجات:'}
                </span>
                {project.deliverables.map((d, idx) => (
                  <span key={idx} className="text-[#FDF6EC]">
                    {d[locale]}
                    {idx < project.deliverables.length - 1 ? ' ·' : ''}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
