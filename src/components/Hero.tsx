import React, { useEffect, useRef, useState } from 'react';
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  useScroll,
  useReducedMotion,
  AnimatePresence,
} from 'framer-motion';
import { ArrowDownRight, ArrowUpRight, MessageCircle, Compass } from 'lucide-react';
import {
  DEFAULT_HERO_PORTRAIT,
  Locale,
  PortfolioData,
  UI_STRINGS,
} from '../data/portfolioData';
import { soundEngine } from '../utils/soundEngine';

interface HeroProps {
  data: PortfolioData;
  locale: Locale;
  onExploreProjects: () => void;
  onOpenContact: () => void;
  onSelectToolChip: (toolName: string) => void;
}

function CountUpNumber({ value, suffix }: { value: number; suffix: string }) {
  const [display, setDisplay] = useState(0);
  useEffect(() => {
    let start = 0;
    const duration = 1100;
    const startTime = performance.now();
    let raf = 0;
    const step = (now: number) => {
      const t = Math.min(1, (now - startTime) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      start = Math.round(eased * value);
      setDisplay(start);
      if (t < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [value]);

  return (
    <span className="font-mono-tech tabular-nums">
      {display}
      {suffix}
    </span>
  );
}

interface MagneticCardProps {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
  cursorLabel?: string;
}

function MagneticTiltCard({ children, className = '', onClick, cursorLabel }: MagneticCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const rx = useMotionValue(0);
  const ry = useMotionValue(0);
  const glareX = useMotionValue(50);
  const glareY = useMotionValue(50);
  const springRx = useSpring(rx, { stiffness: 280, damping: 24 });
  const springRy = useSpring(ry, { stiffness: 280, damping: 24 });

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    rx.set((0.5 - py) * 10);
    ry.set((px - 0.5) * 10);
    glareX.set(px * 100);
    glareY.set(py * 100);
  };

  const handleLeave = () => {
    rx.set(0);
    ry.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      onClick={onClick}
      data-cursor={cursorLabel}
      style={{
        rotateX: springRx,
        rotateY: springRy,
        transformStyle: 'preserve-3d',
      }}
      className={`relative overflow-hidden amber-glass rounded-2xl ${className}`}
    >
      <motion.div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 hover:opacity-100 transition-opacity duration-300"
        style={{
          background: useTransform(
            [glareX, glareY],
            ([gx, gy]) =>
              `radial-gradient(240px circle at ${gx}% ${gy}%, rgba(255, 209, 102, 0.16), transparent 65%)`
          ),
        }}
      />
      {children}
    </motion.div>
  );
}

export function Hero({
  data,
  locale,
  onExploreProjects,
  onOpenContact,
  onSelectToolChip,
}: HeroProps) {
  const prefersReducedMotion = useReducedMotion();
  const heroRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pointerPosRef = useRef({ x: -999, y: -999, vx: 0, vy: 0 });

  const [imgSrc, setImgSrc] = useState(data.profile.heroImageUrl || DEFAULT_HERO_PORTRAIT);
  const [imgFailed, setImgFailed] = useState(false);
  const [roleIndex, setRoleIndex] = useState(0);
  const [clock, setClock] = useState('');
  const [coords, setCoords] = useState({ x: 0, y: 0 });

  useEffect(() => {
    setImgSrc(data.profile.heroImageUrl || DEFAULT_HERO_PORTRAIT);
    setImgFailed(false);
  }, [data.profile.heroImageUrl]);

  // Real-time ticking digital clock (HH:MM:SS)
  useEffect(() => {
    const updateClock = () => {
      const now = new Date();
      setClock(
        now.toLocaleTimeString('en-GB', {
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
          hour12: false,
        })
      );
    };
    updateClock();
    const timer = window.setInterval(updateClock, 1000);
    return () => window.clearInterval(timer);
  }, []);

  // Rotating role ticker
  useEffect(() => {
    const rolesCount = data.profile.roles.length;
    if (rolesCount <= 1) return;
    const interval = window.setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % rolesCount);
    }, 2800);
    return () => window.clearInterval(interval);
  }, [data.profile.roles.length]);

  // Multi-layer mouse-reactive 3D motion values
  const normX = useMotionValue(0);
  const normY = useMotionValue(0);

  const springX = useSpring(normX, { stiffness: 75, damping: 24, mass: 0.7 });
  const springY = useSpring(normY, { stiffness: 75, damping: 24, mass: 0.7 });

  // Layer 1: Background warm aura drifts inversely (±28px)
  const auraX = useTransform(springX, [-0.5, 0.5], [28, -28]);
  const auraY = useTransform(springY, [-0.5, 0.5], [22, -22]);

  // Layer 2: Hero portrait subtle parallax (±10px X, ±6px Y) + micro 3D tilt (±1.2deg)
  const portraitX = useTransform(springX, [-0.5, 0.5], [-10, 10]);
  const portraitY = useTransform(springY, [-0.5, 0.5], [-6, 6]);
  const portraitRotateY = useTransform(springX, [-0.5, 0.5], [-1.2, 1.2]);
  const portraitRotateX = useTransform(springY, [-0.5, 0.5], [1.2, -1.2]);

  // Orbit chips subtle magnetic drift
  const chipDriftX = useTransform(springX, [-0.5, 0.5], [12, -12]);
  const chipDriftY = useTransform(springY, [-0.5, 0.5], [8, -8]);

  // Scroll-linked Hero Exit Choreography
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const exitScale = useTransform(scrollYProgress, [0, 1], [1.0, 1.09]);
  const exitPortraitOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.28]);
  const exitHudY = useTransform(scrollYProgress, [0, 1], [0, -75]);
  const exitHudOpacity = useTransform(scrollYProgress, [0, 0.72], [1, 0]);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (prefersReducedMotion) return;
    const rect = heroRef.current?.getBoundingClientRect();
    if (!rect) return;
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    normX.set(x);
    normY.set(y);

    const prev = pointerPosRef.current;
    pointerPosRef.current = {
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
      vx: e.clientX - rect.left - prev.x,
      vy: e.clientY - rect.top - prev.y,
    };

    setCoords({
      x: Math.round(e.clientX - rect.left),
      y: Math.round(e.clientY - rect.top),
    });
  };

  // Atmospheric golden bokeh ember particle canvas
  useEffect(() => {
    if (prefersReducedMotion) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId = 0;
    let width = 0;
    let height = 0;

    interface Ember {
      x: number;
      y: number;
      r: number;
      vy: number;
      vx: number;
      alpha: number;
      phase: number;
    }

    let embers: Ember[] = [];

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = width < 768 ? 22 : 46;
      embers = Array.from({ length: count }, () => ({
        x: width * (0.42 + Math.random() * 0.58),
        y: Math.random() * height,
        r: 1.1 + Math.random() * 2.8,
        vy: -(0.18 + Math.random() * 0.42),
        vx: (Math.random() - 0.5) * 0.16,
        alpha: 0.14 + Math.random() * 0.44,
        phase: Math.random() * Math.PI * 2,
      }));
    };

    resize();
    window.addEventListener('resize', resize);

    const render = () => {
      ctx.clearRect(0, 0, width, height);
      const ptr = pointerPosRef.current;

      for (const p of embers) {
        p.phase += 0.015;
        p.y += p.vy;
        p.x += p.vx + Math.sin(p.phase) * 0.14;

        // Gentle mouse velocity push
        const dx = p.x - ptr.x;
        const dy = p.y - ptr.y;
        const dist = Math.hypot(dx, dy);
        if (dist < 130 && dist > 1) {
          const force = (1 - dist / 130) * 0.45;
          p.x += (dx / dist) * force + ptr.vx * 0.015;
          p.y += (dy / dist) * force + ptr.vy * 0.015;
        }

        if (p.y < -12) {
          p.y = height + 12;
          p.x = width * (0.42 + Math.random() * 0.58);
        }
        if (p.x < 0) p.x = width;
        if (p.x > width) p.x = 0;

        const glow = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r * 3.2);
        glow.addColorStop(0, `rgba(255, 218, 128, ${p.alpha})`);
        glow.addColorStop(0.5, `rgba(245, 158, 11, ${p.alpha * 0.42})`);
        glow.addColorStop(1, 'rgba(245, 158, 11, 0)');
        ctx.fillStyle = glow;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r * 3.2, 0, Math.PI * 2);
        ctx.fill();
      }

      animId = requestAnimationFrame(render);
    };

    animId = requestAnimationFrame(render);
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
    };
  }, [prefersReducedMotion]);

  const isRtl = locale === 'ar';

  return (
    <section
      id="hero"
      ref={heroRef}
      onMouseMove={handleMouseMove}
      className="relative w-full min-h-0 lg:min-h-[100svh] overflow-hidden bg-[#080503] flex flex-col justify-end lg:justify-center"
      style={{ perspective: 1400 }}
    >
      {/* Layer 1: Volumetric Warm Amber Depth Aura drifting inversely to pointer */}
      <motion.div
        aria-hidden="true"
        style={prefersReducedMotion ? undefined : { x: auraX, y: auraY }}
        className="pointer-events-none absolute -inset-12 z-[1]"
      >
        <div
          className="w-full h-full opacity-75"
          style={{
            background: isRtl
              ? 'radial-gradient(62% 58% at 38% 42%, rgba(255, 145, 0, 0.34) 0%, rgba(124, 45, 18, 0.22) 45%, rgba(8, 5, 3, 0) 78%)'
              : 'radial-gradient(62% 58% at 62% 42%, rgba(255, 145, 0, 0.34) 0%, rgba(124, 45, 18, 0.22) 45%, rgba(8, 5, 3, 0) 78%)',
          }}
        />
      </motion.div>

      {/* Layer 2 (Desktop lg+): Full-height Signature Hero Portrait showing full head, neck & shoulders with seamless feathering */}
      <motion.div
        style={
          prefersReducedMotion
            ? { opacity: exitPortraitOpacity }
            : {
                x: portraitX,
                y: portraitY,
                rotateX: portraitRotateX,
                rotateY: portraitRotateY,
                scale: exitScale,
                opacity: exitPortraitOpacity,
              }
        }
        className="hidden lg:block absolute inset-x-0 top-14 bottom-0 z-[2] origin-center will-change-transform"
      >
        <div dir="ltr" className={`w-full h-full relative ${isRtl ? '-scale-x-100' : ''}`}>
          {!imgFailed ? (
            <img
              src={imgSrc}
              alt={data.profile.fullName[locale]}
              referrerPolicy="no-referrer"
              onError={() => setImgFailed(true)}
              style={{
                WebkitMaskImage:
                  'linear-gradient(90deg, rgba(0,0,0,0.92) 0%, #000 8%, #000 66%, rgba(0,0,0,0) 96%)',
                maskImage:
                  'linear-gradient(90deg, rgba(0,0,0,0.92) 0%, #000 8%, #000 66%, rgba(0,0,0,0) 96%)',
              }}
              className="h-full w-auto max-w-full object-contain object-left-bottom select-none transition-transform duration-700"
            />
          ) : (
            <div className="w-full h-full bg-gradient-to-br from-[#3B1206] via-[#7C2D12] to-[#F59E0B]/40 flex items-center justify-center">
              <span className="font-display text-6xl text-[#FFD166]/30">
                {data.profile.monogram}
              </span>
            </div>
          )}
        </div>

        {/* Desktop Seamless Edge-Feathering Vignette Mask (exact mirror in RTL) */}
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none"
          style={{
            background: isRtl
              ? 'linear-gradient(270deg, rgba(8,5,3,0.35) 0%, rgba(8,5,3,0.02) 18%, rgba(8,5,3,0.02) 42%, rgba(8,5,3,0.58) 64%, rgba(8,5,3,0.93) 100%)'
              : 'linear-gradient(90deg, rgba(8,5,3,0.35) 0%, rgba(8,5,3,0.02) 18%, rgba(8,5,3,0.02) 42%, rgba(8,5,3,0.58) 64%, rgba(8,5,3,0.93) 100%)',
          }}
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'linear-gradient(180deg, #080503 0%, rgba(8,5,3,0.22) 8%, rgba(8,5,3,0.0) 18%, rgba(8,5,3,0.0) 78%, rgba(8,5,3,0.72) 93%, #080503 100%)',
          }}
        />
      </motion.div>

      {/* Layer 3: Atmospheric Golden Bokeh Embers Canvas */}
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 w-full h-full z-[3]"
      />

      {/* Layer 4: Floating Glassmorphic Interactive HUD — strictly positioned over the clear side opposite portrait */}
      <motion.div
        style={
          prefersReducedMotion
            ? undefined
            : { y: exitHudY, opacity: exitHudOpacity }
        }
        className="relative z-[10] w-full max-w-[1360px] mx-auto px-4 sm:px-8 pt-16 sm:pt-20 pb-8 lg:pt-28 xl:pt-32 lg:pb-14"
      >
        {/* Mobile & Tablet (< lg): Framed Editorial Portrait Card filling negative space with balanced telemetry */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="lg:hidden relative mb-5 rounded-[24px] overflow-hidden border border-[#FFB347]/22 bg-[#110B06] shadow-[0_20px_50px_rgba(0,0,0,0.65)] h-[290px] sm:h-[360px]"
        >
          <div dir="ltr" className={`w-full h-full ${isRtl ? '-scale-x-100' : ''}`}>
            {!imgFailed ? (
              <img
                src={imgSrc}
                alt={data.profile.fullName[locale]}
                referrerPolicy="no-referrer"
                onError={() => setImgFailed(true)}
                className="w-full h-full object-cover object-[14%_14%] scale-[1.18] origin-[24%_18%] select-none"
              />
            ) : (
              <div className="w-full h-full bg-gradient-to-br from-[#3B1206] via-[#7C2D12] to-[#F59E0B]/40 flex items-center justify-center">
                <span className="font-display text-5xl text-[#FFD166]/30">
                  {data.profile.monogram}
                </span>
              </div>
            )}
          </div>

          {/* Editorial Warm Vignette + Bottom Gradient */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background: isRtl
                ? 'linear-gradient(90deg, rgba(8,5,3,0.72) 0%, rgba(8,5,3,0.12) 45%, rgba(8,5,3,0.0) 75%)'
                : 'linear-gradient(270deg, rgba(8,5,3,0.72) 0%, rgba(8,5,3,0.12) 45%, rgba(8,5,3,0.0) 75%)',
            }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'linear-gradient(180deg, rgba(8,5,3,0.18) 0%, rgba(8,5,3,0.0) 40%, rgba(8,5,3,0.88) 88%, #080503 100%)',
            }}
          />

          {/* Floating Editorial Stamp occupying the warm amber space opposite gaze */}
          <div className="absolute top-3.5 end-3.5 flex flex-col items-end gap-1.5 z-10">
            <div className="amber-glass-strong px-2.5 py-1 rounded-full flex items-center gap-1.5 text-[10px] font-mono-tech text-[#FFD166]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#25D366]" />
              <span className="tabular-nums">{clock || '12:00:00'}</span>
            </div>
            <div className="amber-glass px-2.5 py-1 rounded-xl text-end">
              <div className="font-mono-tech text-[9px] uppercase tracking-wider text-[#F59E0B]">
                {UI_STRINGS.hero.edition[locale]}
              </div>
              <div className="text-[11px] font-semibold text-[#FDF6EC] leading-tight mt-0.5">
                {locale === 'en' ? 'Art Director · B.Arch' : 'مدير فني · معماري'}
              </div>
            </div>
          </div>

          {/* Bottom-anchored Name & Location Signature inside the card */}
          <div className="absolute bottom-3 inset-x-3.5 flex items-end justify-between gap-2 z-10">
            <div className="min-w-0">
              <div className="font-display font-bold text-base sm:text-lg text-[#FDF6EC] leading-tight truncate">
                {data.profile.fullName[locale]}
              </div>
              <div className="text-[10px] sm:text-xs text-[#C8B6A0] truncate">
                {data.profile.location[locale]}
              </div>
            </div>
            <span className="shrink-0 px-2.5 py-1 rounded-full text-[10px] font-mono-tech text-[#FFD166] bg-[#F59E0B]/15 border border-[#FFD166]/35">
              {locale === 'en' ? '11+ YRS' : '+11 سنة'}
            </span>
          </div>
        </motion.div>
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-6">
          {/* Left-Center Portrait Breathing Column (Desktop strictly open so face, beard, gaze stay 100% unobstructed) */}
          <div className="hidden lg:flex lg:col-span-6 flex-col justify-end h-full min-h-[540px] pointer-events-none">
            {/* Subtle bottom-corner interactive Quick Status Card anchored far below shoulder line */}
            <div className="mt-auto pointer-events-auto max-w-[270px]">
              <MagneticTiltCard
                onClick={onExploreProjects}
                cursorLabel="SCROLL"
                className="p-3.5 cursor-pointer group"
              >
                <div className="flex items-center gap-3.5">
                  <div className="relative w-12 h-12 shrink-0 flex items-center justify-center">
                    <svg className="w-12 h-12 -rotate-90" viewBox="0 0 48 48">
                      <circle
                        cx="24"
                        cy="24"
                        r="20"
                        fill="none"
                        stroke="rgba(255,179,71,0.16)"
                        strokeWidth="2.5"
                      />
                      <motion.circle
                        cx="24"
                        cy="24"
                        r="20"
                        fill="none"
                        stroke="#FFD166"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                        strokeDasharray={2 * Math.PI * 20}
                        initial={{ strokeDashoffset: 2 * Math.PI * 20 }}
                        animate={{ strokeDashoffset: 0 }}
                        transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
                      />
                    </svg>
                    <span className="absolute font-mono-tech text-[10px] text-[#FFD166]">
                      100%
                    </span>
                  </div>
                  <div className="min-w-0">
                    <div className="text-xs font-semibold text-[#FDF6EC] flex items-center gap-1.5">
                      <span>{UI_STRINGS.hero.statusTitle[locale]}</span>
                      <span className="font-mono-tech text-[10px] text-[#F59E0B]">
                        {UI_STRINGS.hero.edition[locale]}
                      </span>
                    </div>
                    <div className="mt-0.5 text-[11px] text-[#C8B6A0] flex items-center gap-1 group-hover:text-[#FFD166] transition-colors">
                      <span>{UI_STRINGS.hero.scrollPrompt[locale]}</span>
                      <ArrowDownRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
                    </div>
                  </div>
                </div>
              </MagneticTiltCard>
            </div>
          </div>

          {/* Right Half Open Amber Canvas: Main Typographic & Telemetry HUD with extra breathing room from portrait */}
          <div className="lg:col-span-6 lg:ps-8 xl:ps-12 flex flex-col gap-3.5 sm:gap-4">
            {/* Live Availability Telemetry Strip (Clock + Live Cursor XY Coordinates) */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[11px] sm:text-xs font-mono-tech text-[#C8B6A0]"
            >
              <span className="inline-flex items-center gap-1.5 sm:gap-2 amber-glass px-2.5 py-0.5 sm:px-3 sm:py-1 rounded-full text-[#FDF6EC] max-w-full">
                <span className="relative flex h-1.5 w-1.5 sm:h-2 sm:w-2 shrink-0">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#25D366] opacity-75" />
                  <span className="relative inline-flex rounded-full h-1.5 w-1.5 sm:h-2 sm:w-2 bg-[#25D366]" />
                </span>
                <span className="text-[10px] sm:text-[11px] tracking-wide uppercase truncate">
                  {data.profile.availability[locale]}
                </span>
              </span>
              <span className="hidden sm:inline text-[#8C7761]" aria-hidden="true">
                ·
              </span>
              <span className="hidden sm:inline text-[#FFD166] tabular-nums">{clock || '12:00:00'}</span>
              <span className="hidden sm:inline text-[#8C7761]" aria-hidden="true">
                ·
              </span>
              <span className="hidden sm:inline text-[#8C7761] tabular-nums">
                X:{String(coords.x).padStart(4, '0')} Y:{String(coords.y).padStart(4, '0')}
              </span>
            </motion.div>

            {/* Kinetic Display Typography Headline */}
            <div className="space-y-1">
              <motion.h1
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
                className={`font-hero-display font-extrabold text-[1.75rem] sm:text-[2.5rem] lg:text-[clamp(2.15rem,3.4vw,3.35rem)] text-[#FDF6EC] text-balance ${
                  isRtl ? 'leading-[1.28]' : 'leading-[1.08]'
                }`}
              >
                <span className="block">{data.profile.headlineLine1[locale]}</span>
                <span className="block mt-0.5 sm:mt-1">
                  <span
                    className={
                      isRtl
                        ? 'font-hero-editorial font-bold text-[#FFD166] inline-block pe-2 sm:pe-3'
                        : 'font-hero-editorial italic font-normal text-[#FFD166] pe-2 sm:pe-2.5 text-[1.1em]'
                    }
                  >
                    {data.profile.headlineAccent[locale]}
                  </span>{' '}
                  <span>{data.profile.headlineLine2[locale]}</span>
                </span>
              </motion.h1>

              {/* Rotating Role Ticker */}
              <div className="h-6 sm:h-8 flex items-center gap-2 pt-0.5 overflow-hidden">
                <Compass className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#F59E0B] shrink-0" />
                <AnimatePresence mode="wait">
                  <motion.span
                    key={`${locale}-${roleIndex}`}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -12 }}
                    transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
                    className="text-xs sm:text-base font-medium text-[#FFD166] truncate"
                  >
                    {data.profile.roles[roleIndex]?.[locale]}
                  </motion.span>
                </AnimatePresence>
                <span className="text-xs text-[#8C7761] hidden sm:inline shrink-0">
                  — {data.profile.location[locale]}
                </span>
              </div>
            </div>

            {/* Lead Editorial Bio */}
            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
              className="text-xs sm:text-[15px] leading-relaxed text-[#C8B6A0] max-w-[54ch]"
            >
              {data.profile.bio[locale]}
            </motion.p>

            {/* Dual Magnetic Hero CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.24, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-wrap items-center gap-2 sm:gap-3 pt-0.5"
            >
              <motion.button
                type="button"
                whileHover={{ scale: 1.025, y: -1 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => {
                  soundEngine.playClick();
                  onExploreProjects();
                }}
                data-cursor="VIEW"
                className="group relative inline-flex items-center justify-center gap-1.5 sm:gap-2.5 px-4 py-2.5 sm:px-6 sm:py-3 rounded-full font-semibold text-xs sm:text-sm text-[#080503] bg-gradient-to-r from-[#FF9100] via-[#F59E0B] to-[#FFD166] shadow-[0_0_24px_rgba(245,158,11,0.38)] hover:shadow-[0_0_44px_rgba(255,209,102,0.62)] transition-shadow whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>{UI_STRINGS.hero.exploreCta[locale]}</span>
                <ArrowUpRight className="w-3.5 h-3.5 sm:w-4 sm:h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </motion.button>

              <motion.button
                type="button"
                whileHover={{ scale: 1.025, y: -1 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => {
                  soundEngine.playClick();
                  onOpenContact();
                }}
                data-cursor="CHAT"
                className="inline-flex items-center justify-center gap-1.5 sm:gap-2.5 px-4 py-2.5 sm:px-6 sm:py-3 rounded-full font-medium text-xs sm:text-sm text-[#FDF6EC] amber-glass hover:border-[#25D366]/60 hover:bg-[#25D366]/10 transition-all whitespace-nowrap shrink-0 cursor-pointer"
              >
                <MessageCircle className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#25D366]" />
                <span>{UI_STRINGS.hero.talkCta[locale]}</span>
              </motion.button>
            </motion.div>

            {/* Highlight Stat Pods (Animated Count-Up Odometers with 3D Magnetic Tilt) */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.32, ease: [0.16, 1, 0.3, 1] }}
              className="grid grid-cols-3 gap-2 sm:gap-3 pt-0.5"
            >
              {data.heroStats.map((stat) => (
                <MagneticTiltCard key={stat.id} className="p-2.5 sm:p-4">
                  <div className="text-base sm:text-2xl font-bold text-[#FFD166]">
                    <CountUpNumber value={stat.value} suffix={stat.suffix} />
                  </div>
                  <div className="mt-0.5 sm:mt-1 text-[10px] sm:text-xs text-[#C8B6A0] leading-snug">
                    {stat.label[locale]}
                  </div>
                </MagneticTiltCard>
              ))}
            </motion.div>

            {/* Orbiting Interactive Floating Tool Chips — Desktop sine-wave float, Mobile horizontal marquee */}
            <motion.div
              style={prefersReducedMotion ? undefined : { x: chipDriftX, y: chipDriftY }}
              className="hidden md:flex flex-wrap items-center gap-2 pt-1"
            >
              {data.heroToolChips.map((chip, idx) => (
                <motion.button
                  key={chip}
                  type="button"
                  onClick={() => {
                    soundEngine.playClick();
                    onSelectToolChip(chip);
                  }}
                  onMouseEnter={() => soundEngine.playHover()}
                  animate={
                    prefersReducedMotion
                      ? undefined
                      : { y: [0, idx % 2 === 0 ? -4 : 4, 0] }
                  }
                  transition={{
                    duration: 3.6 + (idx % 3) * 0.7,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }}
                  data-cursor="OPEN"
                  className="px-3 py-1.5 rounded-full text-xs font-mono-tech text-[#C8B6A0] hover:text-[#FFD166] amber-glass hover:border-[#FFD166]/50 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {chip}
                </motion.button>
              ))}
            </motion.div>

            {/* Mobile Condensed Horizontal Marquee Strip */}
            <div className="md:hidden overflow-hidden w-full pt-0.5">
              <div className="animate-marquee-slow gap-1.5">
                {[...data.heroToolChips, ...data.heroToolChips].map((chip, idx) => (
                  <button
                    key={`${chip}-${idx}`}
                    type="button"
                    onClick={() => onSelectToolChip(chip)}
                    className="px-2.5 py-1 rounded-full text-[10px] font-mono-tech text-[#C8B6A0] amber-glass whitespace-nowrap shrink-0"
                  >
                    {chip}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
