import { FloralDivider, ShankhaPola, Topor } from '../components/FloralDecorations/FloralDecorations';
import { ChapterFrame, ChapterHeading } from '../components/PageTransition/Chapter';
import { delay } from '../components/PageTransition/motion';
import { PersonPortrait } from '../components/Portrait/Portrait';
import type { TranslationKey } from '../data/translations';
import { wedding } from '../data/wedding';
import { useLanguage } from '../hooks/useLanguage';
import './ProfileChapter.css';

interface Props {
  who: 'bride' | 'groom';
}

/**
 * Shared layout for "Meet the Bride" and "Meet the Groom" so both introductions
 * carry exactly equal visual weight. The groom's page is a mirror of the bride's.
 */
export function ProfileChapter({ who }: Props) {
  const { t, loc } = useLanguage();
  const person = wedding[who];
  const family = who === 'bride' ? wedding.brideFamily : wedding.groomFamily;
  const k = (suffix: string) => `${who}${suffix}` as TranslationKey;
  const before = t(k('RelationBefore'));
  const after = t(k('RelationAfter'));
  const id = `profile-${who}`;

  return (
    <ChapterFrame id={id} className={`profile profile--${who}`}>
      <div className="profile__grid">
        <figure className="profile__figure fade" style={delay(100)}>
          <div className="arch-frame profile__frame">
            <PersonPortrait who={who} pendingLabel={t(k('PortraitPending'))} className="image-reveal" />
          </div>
          <div className="profile__emblem bloom" style={delay(900)} aria-hidden="true">
            {who === 'bride' ? <ShankhaPola /> : <Topor />}
          </div>
        </figure>

        <div className="profile__text">
          <p className="profile__bn rise" style={delay(350)}>
            {t(who === 'bride' ? 'markBride' : 'markGroom')}
          </p>
          <ChapterHeading id={id} className="title profile__title rise" style={delay(500)}>
            {t(k('Title'))}
          </ChapterHeading>
          <FloralDivider className="profile__divider fade" style={delay(650)} />

          <p className="couple-name profile__name rise" style={delay(750)}>
            {loc(person.fullName)}
          </p>

          <div className="profile__parents rise" style={delay(950)}>
            {before && <p className="profile__relation">{before}</p>}
            <p className="profile__parent">{loc(family.father)}</p>
            <p className="amp profile__amp">&amp;</p>
            <p className="profile__parent">{loc(family.mother)}</p>
            {after && <p className="profile__relation profile__relation--after">{after}</p>}
          </div>

          {(family.otherMembers.length > 0 || family.residence) && (
            <dl className="profile__extra rise" style={delay(1050)}>
              {family.otherMembers.map((m, i) => (
                <div key={i}>
                  <dt>{loc(m.relation)}</dt>
                  <dd>{loc(m.name)}</dd>
                </div>
              ))}
              {family.residence && (
                <div>
                  <dt>{t('familyResidence')}</dt>
                  <dd>{loc(family.residence)}</dd>
                </div>
              )}
            </dl>
          )}

          <p className="lead profile__blessing rise" style={delay(1150)}>
            {t(k('Blessing'), { bride: loc(wedding.bride.firstName), groom: loc(wedding.groom.firstName) })}
          </p>
        </div>
      </div>
    </ChapterFrame>
  );
}
