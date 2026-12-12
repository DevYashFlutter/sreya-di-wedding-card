import { wedding } from '../../data/wedding';
import { useLanguage } from '../../hooks/useLanguage';
import { Lotus } from '../FloralDecorations/FloralDecorations';
import './Envelope.css';

export type EnvelopeState = 'closed' | 'opening';

interface Props {
  state: EnvelopeState;
  /** Tapping the wax seal opens the invitation, just like the main button. */
  onOpen: () => void;
}

/** Length of the full opening sequence (seal → flap → card), in ms. */
export const ENVELOPE_OPEN_MS = 2300;

/** Wavy wax-seal outline, generated once. */
const SEAL_PATH = (() => {
  const pts: string[] = [];
  const n = 96;
  for (let i = 0; i <= n; i++) {
    const a = (i / n) * Math.PI * 2;
    const r = 46 + Math.sin(a * 11) * 2.4 + Math.sin(a * 4 + 1) * 1.2;
    pts.push(`${(50 + Math.cos(a) * r).toFixed(2)},${(50 + Math.sin(a) * r).toFixed(2)}`);
  }
  return `M${pts.join(' L')} Z`;
})();

/** The sindoor-red wax seal with a gold lotus. */
function SealArt() {
  return (
    <svg viewBox="0 0 100 100" aria-hidden="true">
      <path d={SEAL_PATH} fill="var(--sindoor)" />
      <circle cx="50" cy="50" r="36" fill="none" stroke="#7d1c23" strokeWidth="3" />
      <circle cx="50" cy="50" r="31" fill="none" stroke="rgba(243,223,169,0.7)" strokeWidth="1" />
      <g transform="translate(29 31) scale(0.66)" fill="none" stroke="#f3dfa9" strokeWidth="2.2" strokeLinejoin="round">
        <path d="M32 3 C 41 13 41 28 32 40 C 23 28 23 13 32 3 Z" />
        <path d="M32 40 C 22 38 12 30 9 17 C 21 18 29 26 32 40 Z" />
        <path d="M32 40 C 42 38 52 30 55 17 C 43 18 35 26 32 40 Z" />
        <path d="M12 46 H 52" />
      </g>
      <ellipse cx="38" cy="30" rx="12" ry="5" fill="rgba(255,255,255,0.14)" transform="rotate(-30 38 30)" />
    </svg>
  );
}

export function Envelope({ state, onOpen }: Props) {
  const { t, loc, date, lang } = useLanguage();
  const d = date(wedding.weddingDate);

  return (
    <div className="envelope" data-state={state}>
      <div className="envelope__back" />

      <div className="envelope__card" aria-hidden={state === 'closed'}>
        <Lotus className="envelope__card-lotus" />
        <p className="envelope__card-bn" lang="bn">
          {t('markWelcome')}
        </p>
        <p className="envelope__card-names">
          {loc(wedding.groom.firstName)} <span className="amp">&amp;</span> {loc(wedding.bride.firstName)}
        </p>
      </div>

      <svg className="envelope__front" viewBox="0 0 300 200" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0 0 L150 100 L0 200 Z" fill="#5a1f29" />
        <path d="M300 0 L150 100 L300 200 Z" fill="#5a1f29" />
        <path d="M0 200 L150 100 L300 200 Z" fill="var(--maroon)" />
        <path d="M0 0 L150 100 L300 0" fill="none" stroke="var(--gold)" strokeWidth="0.8" vectorEffect="non-scaling-stroke" />
        <path d="M0 200 L150 100 L300 200" fill="none" stroke="rgba(185,149,85,0.6)" strokeWidth="0.6" vectorEffect="non-scaling-stroke" />
        <rect x="6" y="6" width="288" height="188" fill="none" stroke="rgba(217,194,148,0.55)" strokeWidth="0.6" vectorEffect="non-scaling-stroke" />
      </svg>

      <div className="envelope__address">
        <span className="envelope__eyebrow">{t('welcomeCelebrationOf')}</span>
        <span className="envelope__names" lang={lang === 'bn' && wedding.groom.fullName.bn ? 'bn' : 'en'}>
          {loc(wedding.groom.fullName)} <span className="amp">&amp;</span> {loc(wedding.bride.fullName)}
        </span>
        <span className="envelope__date">{d.long}</span>
      </div>

      <div className="envelope__flap" aria-hidden="true">
        <svg viewBox="0 0 300 120" preserveAspectRatio="none">
          <path d="M0 0 H300 L150 112 Z" fill="#6e2934" />
          <path d="M0 0 L150 112 L300 0" fill="none" stroke="var(--gold)" strokeWidth="0.9" vectorEffect="non-scaling-stroke" />
          <path d="M22 6 L150 101 L278 6" fill="none" stroke="rgba(217,194,148,0.45)" strokeWidth="0.6" strokeDasharray="2 4" vectorEffect="non-scaling-stroke" />
        </svg>
      </div>

      <button type="button" className="envelope__seal" onClick={onOpen} aria-label={t('welcomeSealLabel')} disabled={state !== 'closed'}>
        <SealArt />
      </button>

      {state === 'opening' && (
        <div className="envelope__seal-break" aria-hidden="true">
          <span className="envelope__seal-half envelope__seal-half--l">
            <SealArt />
          </span>
          <span className="envelope__seal-half envelope__seal-half--r">
            <SealArt />
          </span>
        </div>
      )}
    </div>
  );
}
