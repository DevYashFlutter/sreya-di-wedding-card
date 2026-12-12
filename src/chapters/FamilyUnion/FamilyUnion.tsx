import { AlpanaMandala } from '../../components/Alpana/Alpana';
import { FloralDivider } from '../../components/FloralDecorations/FloralDecorations';
import { ChapterFrame, ChapterHeading, type ChapterProps } from '../../components/PageTransition/Chapter';
import { cssVars, delay } from '../../components/PageTransition/motion';
import type { TranslationKey } from '../../data/translations';
import { wedding, type Family } from '../../data/wedding';
import { useLanguage } from '../../hooks/useLanguage';
import './FamilyUnion.css';

function FamilyCard({ side, family, labelKey, startDelay }: { side: 'left' | 'right'; family: Family; labelKey: TranslationKey; startDelay: number }) {
  const { t, loc } = useLanguage();
  return (
    <article className={`union__family union__family--${side} paper-card`} style={delay(startDelay)}>
      <h2 className="eyebrow union__side">{t(labelKey)}</h2>
      <dl className="union__members">
        <div>
          <dt>{t('father')}</dt>
          <dd>{loc(family.father)}</dd>
        </div>
        <div>
          <dt>{t('mother')}</dt>
          <dd>{loc(family.mother)}</dd>
        </div>
        {family.otherMembers.map((m, i) => (
          <div key={i}>
            <dt>{loc(m.relation)}</dt>
            <dd>{loc(m.name)}</dd>
          </div>
        ))}
        {/* Family home is shown on the groom's and bride's own pages, not here (family's request). */}
      </dl>
    </article>
  );
}

/** CHAPTER 05 — Two families, connected through a blooming alpana mandala. */
export function FamilyUnion({ reducedMotion }: ChapterProps) {
  const { t, loc } = useLanguage();
  return (
    <ChapterFrame id="union" className="union">
      <header className="union__header">
        <ChapterHeading id="union" className="title rise" style={delay(100)}>
          {t('familiesTitle')}
        </ChapterHeading>
        <FloralDivider className="union__divider fade" style={delay(250)} />
        <p className="lead union__lead rise" style={delay(350)}>
          {t('familiesText')}
        </p>
      </header>

      <div className="union__stage">
        <FamilyCard side="left" family={wedding.groomFamily} labelKey="familiesGroomSide" startDelay={500} />

        <div className="union__center">
          <div className="union__vline union__vline--top" aria-hidden="true" />
          <div className="union__knot">
            {(['left', 'right'] as const).map((side) => (
              <svg key={side} className={`union__thread union__thread--${side}`} viewBox="0 0 100 20" preserveAspectRatio="none" aria-hidden="true">
                <path
                  className="draw-line"
                  style={delay(900, cssVars({ '--len': 1 }))}
                  pathLength={1}
                  d="M0 10 C 25 10 35 4 55 7 S 85 10 100 10"
                  fill="none"
                  stroke="var(--gold)"
                  strokeWidth="1.4"
                  vectorEffect="non-scaling-stroke"
                />
              </svg>
            ))}
            <div className="union__mandala bloom" style={delay(1300)}>
              <AlpanaMandala spin={!reducedMotion} />
            </div>
          </div>
          <p className="union__couple rise" style={delay(1700)}>
            <span className="couple-name">{loc(wedding.groom.firstName)}</span>
            <span className="amp"> &amp; </span>
            <span className="couple-name">{loc(wedding.bride.firstName)}</span>
          </p>
          <div className="union__vline union__vline--bottom" aria-hidden="true" />
        </div>

        <FamilyCard side="right" family={wedding.brideFamily} labelKey="familiesBrideSide" startDelay={700} />
      </div>
    </ChapterFrame>
  );
}
