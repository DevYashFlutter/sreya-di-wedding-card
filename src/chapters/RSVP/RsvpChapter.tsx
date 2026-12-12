import { FloralDivider } from '../../components/FloralDecorations/FloralDecorations';
import { ChapterFrame, ChapterHeading, type ChapterProps } from '../../components/PageTransition/Chapter';
import { delay } from '../../components/PageTransition/motion';
import { useLanguage } from '../../hooks/useLanguage';
import { BlessingsForm } from '../Blessings/Blessings';
import './RSVP.css';

/** CHAPTER 09 — Blessings for the couple, sent through WhatsApp. */
export function RsvpChapter(_props: ChapterProps) {
  const { t } = useLanguage();
  return (
    <ChapterFrame id="rsvp" className="rsvp">
      <header className="rsvp__header">
        <p className="bengali-mark rise" lang="bn" style={delay(80)}>
          উত্তর ও আশীর্বাদ
        </p>
        <ChapterHeading id="rsvp" className="title rise" style={delay(180)}>
          {t('ch9')}
        </ChapterHeading>
        <FloralDivider className="rsvp__divider fade" style={delay(280)} />
      </header>
      {/* The RSVP reply form (RSVP.tsx) is kept in the project but not shown, at the family's request. */}
      <div className="rsvp__grid rsvp__grid--single">
        <div className="rise" style={delay(400)}>
          <BlessingsForm />
        </div>
      </div>
    </ChapterFrame>
  );
}
