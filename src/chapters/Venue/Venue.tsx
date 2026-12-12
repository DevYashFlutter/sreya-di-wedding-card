import { useState } from 'react';
import { FloralDivider, VenueIllustration } from '../../components/FloralDecorations/FloralDecorations';
import { Calendar, Clock, ExternalLink, MapPin, Navigation } from '../../components/Icons/Icons';
import { ChapterFrame, ChapterHeading, type ChapterProps } from '../../components/PageTransition/Chapter';
import { delay } from '../../components/PageTransition/motion';
import { mapsLinks, wedding } from '../../data/wedding';
import { useLanguage } from '../../hooks/useLanguage';
import { googleCalendarUrl, icsDataUrl, publicInvitationUrl } from '../../services/personal';

/** iPhone, iPad and Mac open .ics files in Apple Calendar; everyone else gets Google Calendar first. */
const prefersIcs = typeof navigator !== 'undefined' && /iPhone|iPad|iPod|Macintosh/.test(navigator.userAgent);
import './Venue.css';

/**
 * Hosts that forbid embedded frames can build with VITE_MAP_EMBED=off;
 * the map card then links straight to Google Maps instead of embedding it.
 */
const mapEmbedAllowed = (import.meta.env?.VITE_MAP_EMBED ?? 'on') !== 'off';

/** CHAPTER 07 — The venue, with a tap-to-load Google map and working directions. */
export function Venue(_props: ChapterProps) {
  const { t, loc, date } = useLanguage();
  const [mapLoaded, setMapLoaded] = useState(false);
  const d = date(wedding.weddingDate);
  const venueName = loc(wedding.venue.name);
  const calendarEvent = {
    title: t('calendarEventTitle', { bride: loc(wedding.bride.firstName), groom: loc(wedding.groom.firstName) }),
    details: t('calendarEventDetails', { url: publicInvitationUrl() }),
    location: wedding.venue.mapsQuery,
    date: wedding.weddingDate,
    clock: wedding.ceremonyClock,
  };
  const google = { href: googleCalendarUrl(calendarEvent), label: t('calendarGoogle') };
  const ics = { href: icsDataUrl(calendarEvent), label: t('calendarFile') };
  const [primaryCal, otherCal] = prefersIcs ? [ics, google] : [google, ics];
  const calLinkProps = (c: typeof google) =>
    c === ics ? { download: 'sreya-tamal-wedding.ics' } : { target: '_blank', rel: 'noopener noreferrer' };

  return (
    <ChapterFrame id="venue" className="venue">
      <div className="venue__grid">
        <div className="venue__info">
          <VenueIllustration className="venue__art fade" style={delay(100)} />
          <p className="bengali-mark venue__bn rise" style={delay(250)}>
            {t('markVenue')}
          </p>
          <ChapterHeading id="venue" className="title venue__title rise" style={delay(350)}>
            {t('venueTitle')}
          </ChapterHeading>
          <FloralDivider className="venue__divider fade" style={delay(450)} />

          <p className="venue__name rise" style={delay(550)}>
            {venueName}
          </p>
          <address className="venue__address rise" style={delay(650)}>
            {wedding.venue.addressLines.map((line, i) => (
              <span key={i}>{loc(line)}</span>
            ))}
          </address>

          <dl className="venue__facts rise" style={delay(750)}>
            <div>
              <dt>
                <Calendar /> {t('venueDate')}
              </dt>
              <dd>
                <time dateTime={wedding.weddingDate}>{d.long}</time>
              </dd>
            </div>
            <div>
              <dt>
                <Clock /> {t('venueTime')}
              </dt>
              <dd>{wedding.ceremonyTime ? loc(wedding.ceremonyTime) : <span className="pending">{t('toBeConfirmed')}</span>}</dd>
            </div>
          </dl>

          <div className="venue__actions rise" style={delay(850)}>
            <a className="btn btn--sindoor" href={mapsLinks.directions} target="_blank" rel="noopener noreferrer">
              <Navigation />
              {t('venueDirections')}
            </a>
            <a className="btn btn--ghost" href={mapsLinks.search} target="_blank" rel="noopener noreferrer">
              <ExternalLink />
              {t('venueOpenMap')}
            </a>
          </div>

          <div className="venue__calendar rise" style={delay(950)}>
            <a className="btn btn--ghost" href={primaryCal.href} {...calLinkProps(primaryCal)}>
              <Calendar />
              {t('calendarAdd')}
            </a>
            <a className="venue__calendar-alt" href={otherCal.href} {...calLinkProps(otherCal)}>
              {otherCal.label}
            </a>
          </div>
        </div>

        <div className="venue__map paper-card fade" style={delay(600)}>
          {mapLoaded ? (
            <iframe
              className="venue__iframe"
              title={t('venueMapTitle', { name: venueName })}
              src={mapsLinks.embed}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          ) : (
            <div className="venue__map-preview">
              <svg className="venue__map-art" viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
                <rect width="400" height="300" fill="var(--beige)" />
                <g stroke="#fbf6ee" strokeLinecap="round" fill="none">
                  <path d="M-10 90 C 120 70 220 120 410 96" strokeWidth="14" />
                  <path d="M-10 210 C 140 230 260 190 410 220" strokeWidth="10" />
                  <path d="M120 -10 C 140 100 110 200 150 310" strokeWidth="10" />
                  <path d="M290 -10 C 270 110 300 190 270 310" strokeWidth="12" />
                  <path d="M-10 150 H 410" strokeWidth="5" />
                  <path d="M210 -10 V 310" strokeWidth="5" />
                </g>
                <g fill="#dccdb5">
                  <rect x="20" y="110" width="80" height="30" rx="4" />
                  <rect x="160" y="20" width="40" height="60" rx="4" />
                  <rect x="310" y="120" width="70" height="80" rx="4" />
                  <rect x="30" y="240" width="70" height="40" rx="4" />
                  <rect x="170" y="230" width="80" height="50" rx="4" />
                </g>
                <circle cx="210" cy="150" r="54" fill="none" stroke="var(--gold)" strokeDasharray="3 6" />
              </svg>
              <div className="venue__pin" aria-hidden="true">
                <MapPin />
              </div>
              <p className="venue__map-label">
                <strong>{venueName}</strong>
                <span>{loc(wedding.venue.addressLines[1]).replace(/[,.\s]+$/, '')}</span>
              </p>
              {mapEmbedAllowed ? (
                <>
                  <button type="button" className="btn btn--primary venue__load" onClick={() => setMapLoaded(true)}>
                    <MapPin />
                    {t('venueLoadMap')}
                  </button>
                  <p className="venue__map-note">{t('venueMapNote')}</p>
                </>
              ) : (
                <a className="btn btn--primary venue__load" href={mapsLinks.search} target="_blank" rel="noopener noreferrer">
                  <MapPin />
                  {t('venueOpenMap')}
                </a>
              )}
            </div>
          )}
        </div>
      </div>
    </ChapterFrame>
  );
}
