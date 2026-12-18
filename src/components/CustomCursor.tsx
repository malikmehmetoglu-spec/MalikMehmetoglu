import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring, useReducedMotion } from 'framer-motion';

export function CustomCursor() {
  const prefersReducedMotion = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [cursorLabel, setCursorLabel] = useState<string | null>(null);
  const [isPointer, setIsPointer] = useState(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const ringX = useSpring(mouseX, { stiffness: 360, damping: 32, mass: 0.45 });
  const ringY = useSpring(mouseY, { stiffness: 360, damping: 32, mass: 0.45 });

  const torchX = useSpring(mouseX, { stiffness: 120, damping: 28, mass: 0.8 });
  const torchY = useSpring(mouseY, { stiffness: 120, damping: 28, mass: 0.8 });

  useEffect(() => {
    if (typeof window === 'undefined' || prefersReducedMotion) return;
    const isFinePointer = window.matchMedia('(pointer: fine)').matches;
    if (!isFinePointer) return;

    setEnabled(true);

    const handleMove = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      setVisible(true);

      const target = e.target as HTMLElement | null;
      if (!target) return;

      const labelEl = target.closest('[data-cursor]') as HTMLElement | null;
      if (labelEl) {
        setCursorLabel(labelEl.getAttribute('data-cursor'));
        setIsPointer(true);
        return;
      }

      const clickable = target.closest('a, button, input, textarea, select, [role="button"]');
      setCursorLabel(null);
      setIsPointer(Boolean(clickable));
    };

    const handleLeave = () => setVisible(false);

    window.addEventListener('mousemove', handleMove, { passive: true });
    document.addEventListener('mouseleave', handleLeave);

    return () => {
      window.removeEventListener('mousemove', handleMove);
      document.removeEventListener('mouseleave', handleLeave);
    };
  }, [mouseX, mouseY, prefersReducedMotion]);

  if (!enabled) return null;

  const hasLabel = Boolean(cursorLabel);

  return (
    <>
      {/* Global Ambient Cursor Torch radial gradient glow */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 z-[5] w-[520px] h-[520px] rounded-full opacity-55 mix-blend-screen screen-only"
        style={{
          x: torchX,
          y: torchY,
          translateX: '-50%',
          translateY: '-50%',
          background:
            'radial-gradient(circle, rgba(245, 158, 11, 0.11) 0%, rgba(255, 145, 0, 0.04) 38%, rgba(8, 5, 3, 0) 70%)',
          opacity: visible ? 1 : 0,
        }}
      />

      {/* Core amber dot */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 z-[150] w-2 h-2 rounded-full bg-[#FFD166] shadow-[0_0_12px_rgba(255,209,102,0.95)] screen-only"
        style={{
          x: mouseX,
          y: mouseY,
          translateX: '-50%',
          translateY: '-50%',
          opacity: visible && !hasLabel ? 1 : 0,
        }}
      />

      {/* Lagging spring outer ring with morphing monospace micro-label */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 z-[149] rounded-full flex items-center justify-center border screen-only"
        style={{
          x: ringX,
          y: ringY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          width: hasLabel ? 68 : isPointer ? 40 : 28,
          height: hasLabel ? 68 : isPointer ? 40 : 28,
          opacity: visible ? 1 : 0,
          backgroundColor: hasLabel
            ? 'rgba(20, 12, 5, 0.88)'
            : isPointer
              ? 'rgba(245, 158, 11, 0.12)'
              : 'rgba(245, 158, 11, 0)',
          borderColor: hasLabel
            ? 'rgba(255, 209, 102, 0.75)'
            : isPointer
              ? 'rgba(255, 196, 102, 0.65)'
              : 'rgba(255, 179, 71, 0.35)',
        }}
        transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
      >
        {cursorLabel && (
          <span className="font-mono-tech text-[10px] tracking-[0.14em] text-[#FFD166] font-medium uppercase">
            {cursorLabel}
          </span>
        )}
      </motion.div>
    </>
  );
}
