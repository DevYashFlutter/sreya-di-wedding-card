import { useState } from 'react';
import { wedding } from '../../data/wedding';
import { useLanguage } from '../../hooks/useLanguage';
import { AlpanaMandala } from '../Alpana/Alpana';
import './Portrait.css';

interface CoupleProps {
  className?: string;
  /** Load immediately (above the fold) or lazily. */
  priority?: boolean;
  sizes?: string;
}

/**
 * The original couple portrait, shown exactly as supplied — never cropped into
 * the figures, recoloured or retouched. Only its outer frame is styled.
 */
export function CouplePortrait({ className, priority = false, sizes = '(max-width: 720px) 80vw, 440px' }: CoupleProps) {
  const { loc } = useLanguage();
  const [failed, setFailed] = useState(false);
  const p = wedding.portraits.couple;

  if (failed) return <PortraitPlaceholder className={className} initial="S & T" label={loc(p.alt)} />;

  return (
    <picture className={`portrait ${className ?? ''}`}>
      <source type="image/webp" srcSet={`${p.webpSmall} 640w, ${p.webp} 1024w`} sizes={sizes} />
      <img
        src={p.jpg}
        srcSet={`${p.jpgSmall} 640w, ${p.jpg} 1024w`}
        sizes={sizes}
        width={1024}
        height={1536}
        alt={loc(p.alt)}
        loading={priority ? 'eager' : 'lazy'}
        decoding="async"
        onError={() => setFailed(true)}
      />
    </picture>
  );
}

interface SingleProps {
  who: 'bride' | 'groom';
  className?: string;
  pendingLabel: string;
  sizes?: string;
}

/** Individual portrait if configured, otherwise an ornamental placeholder frame. */
export function PersonPortrait({ who, className, pendingLabel, sizes = '(max-width: 860px) 64vw, 360px' }: SingleProps) {
  const { loc } = useLanguage();
  const [failed, setFailed] = useState(false);
  const source = wedding.portraits[who];
  const person = wedding[who];
  const initial = person.firstName.en.charAt(0);

  if (!source || failed) return <PortraitPlaceholder className={className} initial={initial} label={pendingLabel} />;

  return (
    <picture className={`portrait ${className ?? ''}`}>
      <source type="image/webp" srcSet={`${source.webpSmall} 640w, ${source.webp} 1024w`} sizes={sizes} />
      <img
        src={source.jpg}
        srcSet={`${source.jpgSmall} 640w, ${source.jpg} 1024w`}
        sizes={sizes}
        width={1024}
        height={1536}
        alt={loc(source.alt)}
        loading="lazy"
        decoding="async"
        onError={() => setFailed(true)}
      />
    </picture>
  );
}

export function PortraitPlaceholder({ className, initial, label }: { className?: string; initial: string; label: string }) {
  return (
    <div className={`portrait portrait--placeholder ${className ?? ''}`} role="img" aria-label={label}>
      <AlpanaMandala className="portrait__mandala" />
      <span className="portrait__initial" aria-hidden="true">
        {initial}
      </span>
      <span className="portrait__label" aria-hidden="true">
        {label}
      </span>
    </div>
  );
}
