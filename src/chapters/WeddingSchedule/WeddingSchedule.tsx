import { Diya, FloralDivider, Lotus } from '../../components/FloralDecorations/FloralDecorations';
import { Calendar, Clock, MapPin } from '../../components/Icons/Icons';
import { ChapterFrame, ChapterHeading, type ChapterProps } from '../../components/PageTransition/Chapter';
import { delay } from '../../components/PageTransition/motion';
import { confirmedEvents } from '../../data/events';
import { wedding } from '../../data/wedding';
import { useLanguage } from '../../hooks/useLanguage';
import './WeddingSchedule.css';

/** CHAPTER 06 — Ceremony timeline. Only confirmed events are ever shown. */
export function WeddingSchedule(_props: ChapterProps) {
  const { t, loc, date } = useLanguage();
  const list = confirmedEvents();
  const wd = date(wedding.weddingDate);

  return (
    <ChapterFrame id="schedule" className="schedule">
      <header className="schedule__header">
        <p className="bengali-mark schedule__bn rise" style={delay(80)}>
          {t('markSchedule')}
        </p>
        <ChapterHeading id="schedule" className="title rise" style={delay(200)}>
          {t('ceremoniesTitle')}
        </ChapterHeading>
        <FloralDivider className="schedule__divider fade" style={delay(350)} />
      </header>

      {list.length === 0 ? (
        <div className="schedule__soon paper-card unfold" style={delay(450)}>
          <div className="schedule__diyas" aria-hidden="true">
            <Diya className="schedule__diya" />
            <Lotus className="schedule__lotus" />
            <Diya className="schedule__diya" />
          </div>
          <h2 className="schedule__soon-title">{t('ceremoniesSoonTitle')}</h2>
          <p className="schedule__soon-text">{t('ceremoniesSoonText')}</p>
          <div className="schedule__anchor">
            <span className="eyebrow">{t('ceremoniesAnchor')}</span>
            <p className="schedule__anchor-date">
              <time dateTime={wedding.weddingDate}>{wd.long}</time>
              <span className="schedule__anchor-day"> · {wd.weekday}</span>
            </p>
            <p className="schedule__anchor-venue">{loc(wedding.venue.name)}</p>
          </div>
        </div>
      ) : (
        <ol className="timeline">
          {list.map((ev, i) => {
            const evDate = ev.date ? date(ev.date) : null;
            return (
              <li key={ev.id} className="timeline__item rise" style={delay(450 + i * 150)}>
                <span className="timeline__marker" aria-hidden="true">
                  <Diya />
                </span>
                <article className="timeline__card paper-card">
                  <h2 className="timeline__name">{loc(ev.name)}</h2>
                  <ul className="timeline__meta">
                    <li>
                      <Calendar />
                      <span className="sr-only">{t('eventDate')}: </span>
                      {evDate ? `${evDate.weekday}, ${evDate.long}` : <span className="pending">{t('toBeConfirmed')}</span>}
                    </li>
                    <li>
                      <Clock />
                      <span className="sr-only">{t('eventTime')}: </span>
                      {ev.time ? loc(ev.time) : <span className="pending">{t('toBeConfirmed')}</span>}
                    </li>
                    <li>
                      <MapPin />
                      <span className="sr-only">{t('eventVenue')}: </span>
                      {ev.venue ? loc(ev.venue) : loc(wedding.venue.name)}
                    </li>
                  </ul>
                  <p className="timeline__desc">{loc(ev.description)}</p>
                </article>
              </li>
            );
          })}
        </ol>
      )}
    </ChapterFrame>
  );
}
