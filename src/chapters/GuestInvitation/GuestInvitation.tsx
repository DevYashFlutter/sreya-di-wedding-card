import { Phone } from '../../components/Icons/Icons';
import { FloralCluster, FloralDivider, Mandap, Toran } from '../../components/FloralDecorations/FloralDecorations';
import { ChapterFrame, ChapterHeading, type ChapterProps } from '../../components/PageTransition/Chapter';
import { delay } from '../../components/PageTransition/motion';
import { wedding } from '../../data/wedding';
import { useLanguage } from '../../hooks/useLanguage';
import { guestName } from '../../services/personal';
import './GuestInvitation.css';

/** CHAPTER 08 — A personal letter of invitation that unfolds like paper. */
export function GuestInvitation(_props: ChapterProps) {
  const { t, loc, num, lang } = useLanguage();
  // The family's own printed wording: the English card in English, the Bengali card in Bengali.
  const letter = wedding.invitationLetter[lang];

  return (
    <ChapterFrame id="invite" className="invite">
      <article className="invite__letter paper-card unfold" style={delay(100)}>
        <Toran className="invite__toran" />
        <div className="invite__flora invite__flora--l" aria-hidden="true">
          <FloralCluster className="bloom" style={delay(1100)} />
        </div>
        <div className="invite__flora invite__flora--r" aria-hidden="true">
          <FloralCluster className="bloom" style={delay(1300)} />
        </div>

        <Mandap className="invite__mandap fade" style={delay(600)} />

        <ChapterHeading id="invite" className="title invite__title rise" style={delay(800)}>
          {t('inviteTitle')}
        </ChapterHeading>
        <FloralDivider className="invite__divider fade" style={delay(900)} />

        <div className="invite__body">
          {guestName && (
            <p className="invite__dear rise" style={delay(950)}>
              {t('inviteDear', { guest: guestName })}
            </p>
          )}
          <p className="invite__p invite__p--first rise" style={delay(1000)}>
            {t('inviteP1')}
          </p>
          {letter.greeting.length > 0 && (
            <p className="invite__greeting rise" style={delay(1100)}>
              {letter.greeting.map((line, i) => (
                <span key={i}>{line}</span>
              ))}
            </p>
          )}
          {letter.paragraphs.map((para, i) => (
            <p key={i} className="invite__p invite__p--formal rise" style={delay(1150 + i * 120)}>
              {para}
            </p>
          ))}
        </div>

        {wedding.sender && (
          <div className="invite__sign rise" style={delay(1550)}>
            <span className="eyebrow">{t('inviteClosing')}</span>
            <p className="invite__sender">{loc(wedding.sender)}</p>
          </div>
        )}

        {wedding.contacts.length > 0 && (
          <div className="invite__contacts rise" style={delay(1650)}>
            <span className="eyebrow">{t('inviteContact')}</span>
            <ul>
              {wedding.contacts.map((c) => (
                <li key={c.phone}>
                  <a className="invite__phone" href={`tel:+91${c.phone}`} aria-label={`${loc(c.label)} ${c.phone}`}>
                    <Phone />
                    <span>{num(c.phone)}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        )}
      </article>
    </ChapterFrame>
  );
}
