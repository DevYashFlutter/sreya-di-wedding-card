import { useCallback, useEffect, useRef, useState } from 'react';

export type Direction = 'forward' | 'back';
export type Phase = 'idle' | 'leaving' | 'entering';

export interface InvitationNavigation {
  /** Zero-based index of the chapter on screen. */
  index: number;
  total: number;
  direction: Direction;
  phase: Phase;
  /** Highest chapter index the guest has reached; every chapter up to it can be revisited. */
  furthest: number;
  canGoBack: boolean;
  canGoForward: boolean;
  next: () => void;
  previous: () => void;
  goTo: (target: number) => void;
  replay: () => void;
  isVisited: (target: number) => boolean;
}

const LEAVE_MS = 340;
const ENTER_MS = 700;

/**
 * Chapter-by-chapter navigation with a short leave → enter transition.
 * Guests may jump directly to any chapter they have already seen.
 */
export function useInvitationNavigation(total: number, reducedMotion: boolean): InvitationNavigation {
  const [index, setIndex] = useState(0);
  const [furthest, setFurthest] = useState(0);
  const [direction, setDirection] = useState<Direction>('forward');
  const [phase, setPhase] = useState<Phase>('idle');
  const timers = useRef<number[]>([]);
  const busy = useRef(false);

  useEffect(() => () => timers.current.forEach((t) => window.clearTimeout(t)), []);

  const transitionTo = useCallback(
    (target: number, allowBeyondVisited = false) => {
      if (target < 0 || target >= total || target === index || busy.current) return;
      if (!allowBeyondVisited && target > furthest) return;

      setDirection(target > index ? 'forward' : 'back');
      const arrive = () => {
        setIndex(target);
        setFurthest((f) => Math.max(f, target));
      };

      if (reducedMotion) {
        arrive();
        setPhase('idle');
        return;
      }

      busy.current = true;
      setPhase('leaving');
      timers.current.push(
        window.setTimeout(() => {
          arrive();
          setPhase('entering');
          timers.current.push(
            window.setTimeout(() => {
              setPhase('idle');
              busy.current = false;
            }, ENTER_MS),
          );
        }, LEAVE_MS),
      );
    },
    [furthest, index, reducedMotion, total],
  );

  const next = useCallback(() => transitionTo(index + 1, true), [index, transitionTo]);
  const previous = useCallback(() => transitionTo(index - 1), [index, transitionTo]);
  const goTo = useCallback((target: number) => transitionTo(target), [transitionTo]);
  const replay = useCallback(() => transitionTo(0), [transitionTo]);
  const isVisited = useCallback((target: number) => target <= furthest, [furthest]);

  return {
    index,
    total,
    direction,
    phase,
    furthest,
    canGoBack: index > 0,
    canGoForward: index < total - 1,
    next,
    previous,
    goTo,
    replay,
    isVisited,
  };
}
