import { useCallback, useEffect, useRef, useState } from 'react';
import type { InvitationNavigation } from './useInvitationNavigation';

/** How long each chapter stays on screen before the page turns by itself. */
export const AUTO_ADVANCE_MS = 10_000;

/** Ignore interaction bursts (e.g. continuous scrolling) closer together than this. */
const RESTART_THROTTLE_MS = 300;

export interface AutoAdvance {
  /** True while the countdown for the current chapter is ticking. */
  running: boolean;
  /** Whether the guest has switched automatic page turning off. */
  paused: boolean;
  togglePaused: () => void;
  /** Call on scroll / tap inside the chapter: gives the guest a fresh 10 seconds. */
  restart: () => void;
  /** Call when the guest starts typing: stops automatic turning for this chapter visit. */
  engage: () => void;
}

/**
 * Turns to the next chapter automatically after AUTO_ADVANCE_MS.
 * Never runs on the sealed envelope (chapter 1) or the last chapter,
 * during a page-turn animation, while the tab is hidden, or once the
 * guest has started filling in a form on the current chapter, nor on a
 * chapter that opts out (autoAdvance: false in App.tsx).
 */
export function useAutoAdvance(nav: InvitationNavigation, allowedHere = true): AutoAdvance {
  const [paused, setPaused] = useState(false);
  const [engaged, setEngaged] = useState(false);
  const [hidden, setHidden] = useState(() => typeof document !== 'undefined' && document.hidden);
  const [restarts, setRestarts] = useState(0);
  const lastRestart = useRef(0);
  const next = useRef(nav.next);
  next.current = nav.next;

  // A new chapter always starts with a fresh, un-engaged countdown.
  useEffect(() => {
    setEngaged(false);
  }, [nav.index]);

  useEffect(() => {
    const onVisibility = () => setHidden(document.hidden);
    document.addEventListener('visibilitychange', onVisibility);
    return () => document.removeEventListener('visibilitychange', onVisibility);
  }, []);

  const running = allowedHere && nav.index > 0 && nav.canGoForward && nav.phase === 'idle' && !paused && !engaged && !hidden;

  useEffect(() => {
    if (!running) return;
    const timer = window.setTimeout(() => next.current(), AUTO_ADVANCE_MS);
    return () => window.clearTimeout(timer);
  }, [running, nav.index, restarts]);

  const restart = useCallback(() => {
    const now = Date.now();
    if (now - lastRestart.current < RESTART_THROTTLE_MS) return;
    lastRestart.current = now;
    setRestarts((r) => r + 1);
  }, []);

  const engage = useCallback(() => setEngaged(true), []);
  const togglePaused = useCallback(() => setPaused((p) => !p), []);

  return { running, paused, togglePaused, restart, engage };
}
