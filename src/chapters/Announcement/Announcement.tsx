import { useRef, type CSSProperties } from 'react';
import { FloralCluster, FloralDivider } from '../../components/FloralDecorations/FloralDecorations';
import { ChapterFrame, ChapterHeading, type ChapterProps } from '../../components/PageTransition/Chapter';
import { delay } from '../../components/PageTransition/motion';
import { CouplePortrait } from '../../components/Portrait/Portrait';
import { wedding } from '../../data/wedding';
import { useLanguage } from '../../hooks/useLanguage';
import { useParallax } from '../../hooks/useParallax';
import { daysUntil } from '../../services/personal';
import './Announcement.css';

/** CHAPTER 02 — The wedding announcement, built around the original couple portrait. */
export function Announcement({ reducedMotion }: ChapterProps) {
  const { t, loc, date } = useLanguage();
  const ref = useRef<HTMLDivElement>(null);
  useParallax(ref, !reducedMotion);
  const d = date(wedding.weddingDate);
  const days = daysUntil(wedding.weddingDate);
  const countdown =
    days > 1 ? t('countdownDays', { count: days }) : days === 1 ? t('countdownTomorrow') : days === 0 ? t('countdownToday') : null;

  return (
    <ChapterFrame id="announce" className="announce">
      <div className="announce__grid" ref={ref}>
        <figure className="announce__figure">
          <div className="announce__flora announce__flora--tl" aria-hidden="true">
            <FloralCluster className="bloom" style={delay(900)} />
          </div>
          <div className="arch-frame announce__frame fade" style={delay(100)}>
            <CouplePortrait className="image-reveal" priority sizes="(max-width: 860px) 78vw, 420px" />
          </div>
          <div className="announce__flora announce__flora--br" aria-hidden="true">
            <FloralCluster className="bloom" style={delay(1100)} />
          </div>
        </figure>

        <div className="announce__text">
          <p className="bengali-mark announce__bn rise" style={delay(500)}>
            {t('markAnnounce')}
          </p>
          <ChapterHeading id="announce" className="title announce__title rise" style={delay(650)}>
            {t('announceTitle')}
          </ChapterHeading>
          <FloralDivider className="announce__divider fade" style={delay(800)} />

          <p className="announce__names rise" style={delay(950)}>
            <span className="couple-name announce__name shimmer" style={{ '--shimmer-delay': '1.9s' } as CSSProperties}>
              {loc(wedding.groom.fullName)}
            </span>
            <span className="amp announce__amp">&amp;</span>
            <span className="couple-name announce__name shimmer" style={{ '--shimmer-delay': '2.2s' } as CSSProperties}>
              {loc(wedding.bride.fullName)}
            </span>
          </p>

          <p className="announce__date rise" style={delay(1150)}>
            <span className="announce__date-line" aria-hidden="true" />
            <time dateTime={wedding.weddingDate}>{d.long}</time>
            <span className="announce__date-line" aria-hidden="true" />
          </p>
          <p className="announce__weekday rise" style={delay(1200)}>
            {d.weekday}
            {countdown && (
              <>
                <span className="announce__dot" aria-hidden="true">
                  ·
                </span>
                <span className="announce__countdown">{countdown}</span>
              </>
            )}
          </p>

          <p className="lead announce__journey rise" style={delay(1350)}>
            {t('announceJourney')}
          </p>
        </div>
      </div>
    </ChapterFrame>
  );
}
