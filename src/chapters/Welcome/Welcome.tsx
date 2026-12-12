import { useEffect, useRef, useState, type TouchEvent } from 'react';
import { Envelope, ENVELOPE_OPEN_MS, type EnvelopeState } from '../../components/Envelope/Envelope';
import { FloralCluster, FloralDivider } from '../../components/FloralDecorations/FloralDecorations';
import { ChapterFrame, ChapterHeading, type ChapterProps } from '../../components/PageTransition/Chapter';
import { delay } from '../../components/PageTransition/motion';
import { useLanguage } from '../../hooks/useLanguage';
import { guestName } from '../../services/personal';
import { startSound } from '../../services/sound';
import './Welcome.css';

/** CHAPTER 01 — The sealed envelope. Opening it turns to the announcement. */
export function Welcome({ nav, reducedMotion }: ChapterProps) {
  const { t } = useLanguage();
  const [state, setState] = useState<EnvelopeState>('closed');
  const timer = useRef<number | undefined>(undefined);
  const touchStart = useRef<{ x: number; y: number } | null>(null);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const open = () => {
    if (state !== 'closed') return;
    startSound();
    if (reducedMotion) {
      nav.next();
      return;
    }
    setState('opening');
    timer.current = window.setTimeout(() => nav.next(), ENVELOPE_OPEN_MS);
  };

  // Swiping up on the envelope opens it, like sliding the card out.
  const onTouchStart = (e: TouchEvent) => {
    const p = e.touches[0];
    touchStart.current = { x: p.clientX, y: p.clientY };
  };
  const onTouchEnd = (e: TouchEvent) => {
    const start = touchStart.current;
    touchStart.current = null;
    if (!start) return;
    const p = e.changedTouches[0];
    const dx = p.clientX - start.x;
    const dy = p.clientY - start.y;
    if (dy < -40 && Math.abs(dy) > Math.abs(dx)) open();
  };

  return (
    <ChapterFrame
      id="welcome"
      className="welcome"
      backdrop={
        <div className="welcome__flora" aria-hidden="true">
          <div className="welcome__cluster welcome__cluster--tl">
            <FloralCluster className="bloom" style={delay(500)} />
          </div>
          <div className="welcome__cluster welcome__cluster--br">
            <FloralCluster className="bloom" style={delay(700)} />
          </div>
        </div>
      }
    >
      <div className="welcome__stack" data-state={state}>
        <p className="welcome__bn welcome__fadeable rise" lang="bn" style={delay(100)}>
          {t('markWelcome')}
        </p>
        <ChapterHeading id="welcome" className="display welcome__tagline welcome__fadeable rise" style={delay(250)}>
          {t('welcomeTagline')}
        </ChapterHeading>
        <FloralDivider className="welcome__divider welcome__fadeable fade" style={delay(400)} />

        {guestName && (
          <p className="welcome__guest welcome__fadeable rise" style={delay(420)}>
            <span className="welcome__guest-label">{t('guestFor')}</span>
            <span className="welcome__guest-name">{guestName}</span>
          </p>
        )}

        <div className="rise welcome__envelope" style={delay(450)} onTouchStart={onTouchStart} onTouchEnd={onTouchEnd}>
          <Envelope state={state} onOpen={open} />
        </div>
        <p className="welcome__hint welcome__fadeable fade" style={delay(1000)}>
          {t('welcomeSwipeHint')}
        </p>

        <p className="lead welcome__message welcome__fadeable rise" style={delay(700)}>
          {t('welcomeMessage')}
        </p>
        <button type="button" className="btn btn--sindoor welcome__cta welcome__fadeable rise" style={delay(850)} onClick={open} disabled={state !== 'closed'}>
          {t('welcomeOpen')}
        </button>
      </div>
    </ChapterFrame>
  );
}
