import { useCallback, useEffect, useRef, useState, type ComponentType, type TouchEvent } from 'react';
import { ChevronDown, Pause, Play, RotateCcw, Volume, VolumeOff } from './components/Icons/Icons';
import { LanguageToggle } from './components/LanguageToggle/LanguageToggle';
import { Navigation } from './components/Navigation/Navigation';
import type { ChapterProps } from './components/PageTransition/Chapter';
import { Announcement } from './chapters/Announcement/Announcement';
import { BrideFamily } from './chapters/BrideFamily/BrideFamily';
import { FinalCelebration } from './chapters/FinalCelebration/FinalCelebration';
import { GroomFamily } from './chapters/GroomFamily/GroomFamily';
import { GuestInvitation } from './chapters/GuestInvitation/GuestInvitation';
import { Venue } from './chapters/Venue/Venue';
import { WeddingSchedule } from './chapters/WeddingSchedule/WeddingSchedule';
import { Welcome } from './chapters/Welcome/Welcome';
import type { TranslationKey } from './data/translations';
import { useAutoAdvance } from './hooks/useAutoAdvance';
import { useInvitationNavigation } from './hooks/useInvitationNavigation';
import { LanguageProvider, useLanguage } from './hooks/useLanguage';
import { useReducedMotion } from './hooks/useReducedMotion';
import { hasMusic, toggleSound, useSoundEnabled } from './services/sound';

interface ChapterEntry {
  key: TranslationKey;
  Component: ComponentType<ChapterProps>;
  /** false = this chapter never turns by itself (e.g. it has a form to fill in). */
  autoAdvance?: boolean;
}

/** The storybook, in order. */
const CHAPTERS: ChapterEntry[] = [
  { key: 'ch1', Component: Welcome },
  { key: 'ch2', Component: Announcement },
  // Bride's-family card: the bride's page comes before the groom's.
  { key: 'ch3', Component: BrideFamily },
  { key: 'ch4', Component: GroomFamily },
  // The "Two Families" chapter (chapters/FamilyUnion) was removed at the family's request;
  // its code is kept so it can be added back here if ever wanted.
  { key: 'ch6', Component: WeddingSchedule },
  { key: 'ch7', Component: Venue },
  { key: 'ch8', Component: GuestInvitation },
  // The RSVP & Blessings chapter (chapters/RSVP) was removed at the family's request;
  // its code is kept so it can be added back here if ever wanted.
  { key: 'ch10', Component: FinalCelebration },
];
const CHAPTER_KEYS = CHAPTERS.map((c) => c.key);

const isFormField = (el: EventTarget | null) =>
  el instanceof HTMLElement && (el.closest('input, textarea, select, [contenteditable="true"]') !== null);

/** Places where a finger drag means something else  — no page-turn swipe. */
const blocksSwipe = (el: EventTarget | null) => el instanceof Element && el.closest('[data-no-swipe]') !== null;

/** Pixels of content still hidden below the fold before the "scroll for more" cue appears. */
const MORE_THRESHOLD = 48;

function Invitation() {
  const { t, num } = useLanguage();
  const reducedMotion = useReducedMotion();
  const nav = useInvitationNavigation(CHAPTERS.length, reducedMotion);
  const auto = useAutoAdvance(nav, CHAPTERS[nav.index].autoAdvance !== false);
  const soundOn = useSoundEnabled();
  const [hasMore, setHasMore] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const touch = useRef<{ x: number; y: number; t: number } | null>(null);
  const firstRender = useRef(true);

  const { Component, key } = CHAPTERS[nav.index];

  // On every page turn: start at the top and move focus to the new heading.
  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    scrollRef.current?.scrollTo({ top: 0 });
    const heading = scrollRef.current?.querySelector<HTMLElement>('[data-chapter-heading]');
    heading?.focus({ preventScroll: true });
  }, [nav.index]);

  // "Scroll for more" cue: shown while part of the chapter is still below the fold.
  const measureMore = useCallback(() => {
    const el = scrollRef.current;
    setHasMore(!!el && el.scrollHeight - el.clientHeight - el.scrollTop > MORE_THRESHOLD);
  }, []);
  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    measureMore();
    if (typeof ResizeObserver === 'undefined') return;
    const ro = new ResizeObserver(measureMore);
    ro.observe(el);
    if (el.firstElementChild) ro.observe(el.firstElementChild);
    return () => ro.disconnect();
  }, [nav.index, measureMore]);
  const scrollMore = () => {
    const el = scrollRef.current;
    el?.scrollBy({ top: el.clientHeight * 0.7, behavior: reducedMotion ? 'auto' : 'smooth' });
  };

  // Arrow keys turn pages (except while typing, and not past the sealed envelope).
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (isFormField(e.target) || e.altKey || e.metaKey || e.ctrlKey) return;
      if (nav.index === 0) return;
      if (e.key === 'ArrowRight') nav.next();
      if (e.key === 'ArrowLeft') nav.previous();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [nav]);

  // Horizontal swipe turns pages on phones.
  const onTouchStart = (e: TouchEvent) => {
    if (isFormField(e.target) || blocksSwipe(e.target)) {
      touch.current = null;
      return;
    }
    const p = e.touches[0];
    touch.current = { x: p.clientX, y: p.clientY, t: Date.now() };
  };
  const onTouchEnd = (e: TouchEvent) => {
    const start = touch.current;
    touch.current = null;
    if (!start || nav.index === 0) return;
    const p = e.changedTouches[0];
    const dx = p.clientX - start.x;
    const dy = p.clientY - start.y;
    if (Date.now() - start.t > 700 || Math.abs(dx) < 70 || Math.abs(dy) > Math.abs(dx) * 0.6) return;
    if (dx < 0) nav.next();
    else nav.previous();
  };

  const number = num(String(nav.index + 1).padStart(2, '0'));

  return (
    <div className="app paper-texture">
      <header className="topbar">
        <p className="topbar__chapter" aria-live="polite">
          <span>
            <span className="topbar__word">{t('chapterWord')} </span>
            {number}
          </span>
          <span aria-hidden="true">·</span>
          <span className="topbar__chapter-title">{t(key)}</span>
        </p>
        <div className="topbar__actions">
          {hasMusic && nav.index > 0 && (
            <button
              type="button"
              className="icon-btn"
              onClick={toggleSound}
              aria-pressed={soundOn}
              aria-label={soundOn ? t('soundOff') : t('soundOn')}
              title={soundOn ? t('soundOff') : t('soundOn')}
            >
              {soundOn ? <Volume /> : <VolumeOff />}
            </button>
          )}
          {nav.index > 0 && nav.canGoForward && CHAPTERS[nav.index].autoAdvance !== false && (
            <button
              type="button"
              className="icon-btn"
              onClick={auto.togglePaused}
              aria-label={auto.paused ? t('navAutoResume') : t('navAutoPause')}
              title={auto.paused ? t('navAutoResume') : t('navAutoPause')}
            >
              {auto.paused ? <Play /> : <Pause />}
            </button>
          )}
          {nav.index > 0 && (
            <button type="button" className="icon-btn" onClick={nav.replay} aria-label={t('navReplay')} title={t('navReplay')}>
              <RotateCcw />
            </button>
          )}
          <LanguageToggle />
        </div>
      </header>

      <main
        className="stage"
        data-phase={nav.phase} data-direction={nav.direction} onTouchStart={onTouchStart}
        onTouchEnd={onTouchEnd}
        onPointerDown={auto.restart}
        onScrollCapture={() => {
          auto.restart();
          measureMore();
        }}
        onWheel={auto.restart}
        onFocusCapture={(e) => isFormField(e.target) && auto.engage()}
      >
        <div className="chapter-scroll" key={nav.index} ref={scrollRef}>
          <Component nav={nav} reducedMotion={reducedMotion} />
        </div>
        {hasMore && nav.phase === 'idle' && (
          <button type="button" className="scroll-cue" onClick={scrollMore} aria-label={t('scrollMore')} title={t('scrollMore')}>
            <ChevronDown />
          </button>
        )}
      </main>

      {nav.index > 0 && <Navigation nav={nav} chapterKeys={CHAPTER_KEYS} />}
    </div>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <Invitation />
    </LanguageProvider>
  );
}
