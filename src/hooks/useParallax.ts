import { useEffect, type RefObject } from 'react';

const clamp = (v: number) => Math.max(-1, Math.min(1, v));

/**
 * Gentle parallax: writes --px / --py (−1…1) on the element so decorative
 * layers (never the portrait itself) can drift a few pixels.
 * Mouse on computers; on phones, tilting the phone. iPhones only share tilt
 * after a permission prompt, which we don't show for a small flourish, so
 * there the decorations simply stay still. Never with reduced motion.
 */
export function useParallax(ref: RefObject<HTMLElement | null>, enabled: boolean) {
  useEffect(() => {
    const el = ref.current;
    if (!el || !enabled) return;
    let frame = 0;
    const write = (px: number, py: number) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        el.style.setProperty('--px', clamp(px).toFixed(3));
        el.style.setProperty('--py', clamp(py).toFixed(3));
      });
    };

    const finePointer = typeof window.matchMedia === 'function' && window.matchMedia('(pointer: fine)').matches;
    if (!finePointer) {
      const DOE = window.DeviceOrientationEvent as (typeof DeviceOrientationEvent & { requestPermission?: unknown }) | undefined;
      if (!DOE || typeof DOE.requestPermission === 'function') return;
      let base: { beta: number; gamma: number } | null = null;
      const onTilt = (e: DeviceOrientationEvent) => {
        if (e.beta == null || e.gamma == null) return;
        base ??= { beta: e.beta, gamma: e.gamma };
        write((e.gamma - base.gamma) / 18, (e.beta - base.beta) / 18);
      };
      window.addEventListener('deviceorientation', onTilt);
      return () => {
        cancelAnimationFrame(frame);
        window.removeEventListener('deviceorientation', onTilt);
      };
    }

    const onMove = (e: PointerEvent) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const rect = el.getBoundingClientRect();
        const px = ((e.clientX - rect.left) / rect.width) * 2 - 1;
        const py = ((e.clientY - rect.top) / rect.height) * 2 - 1;
        el.style.setProperty('--px', px.toFixed(3));
        el.style.setProperty('--py', py.toFixed(3));
      });
    };
    el.addEventListener('pointermove', onMove);
    return () => {
      cancelAnimationFrame(frame);
      el.removeEventListener('pointermove', onMove);
    };
  }, [ref, enabled]);
}
