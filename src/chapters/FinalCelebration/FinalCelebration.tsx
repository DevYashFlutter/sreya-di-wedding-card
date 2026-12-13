import { useEffect, useRef, useState, type CSSProperties, type PointerEvent } from 'react';
import { AlpanaMandala } from '../../components/Alpana/Alpana';
import { Diya, FloralCluster, FloralDivider, Petals } from '../../components/FloralDecorations/FloralDecorations';
import { ChapterFrame, ChapterHeading, type ChapterProps } from '../../components/PageTransition/Chapter';
import { delay } from '../../components/PageTransition/motion';
import { CouplePortrait } from '../../components/Portrait/Portrait';
import { wedding } from '../../data/wedding';
import { useLanguage } from '../../hooks/useLanguage';
import './FinalCelebration.css';

const DIYAS = 5;
const BURST_COLOURS = ['var(--marigold-light)', 'var(--rose)', 'var(--jasmine)', 'var(--sindoor)', 'var(--marigold)'];
const MAX_BURSTS = 4;

interface Burst {
  id: number;
  x: number;
  y: number;
  petals: { dx: number; dy: number; rot: number; size: number; colour: string }[];
}

let burstId = 0;
function makeBurst(x: number, y: number, count: number, spread: number): Burst {
  return {
    id: ++burstId,
    x,
    y,
    petals: Array.from({ length: count }, (_, i) => {
      const angle = (i / count) * Math.PI * 2 + Math.random() * 0.6;
      const dist = spread * (0.5 + Math.random() * 0.6);
      return {
        dx: Math.cos(angle) * dist,
        dy: Math.sin(angle) * dist * 0.7 + 40 + Math.random() * 50,
        rot: (Math.random() - 0.5) * 540,
        size: 9 + Math.random() * 8,
        colour: BURST_COLOURS[i % BURST_COLOURS.length],
      };
    }),
  };
}

/** CHAPTER 10 — The final blessing: portrait, petals, lit diyas, and alpana. */
export function FinalCelebration({ reducedMotion }: ChapterProps) {
  const { t, loc, date } = useLanguage();
  const d = date(wedding.weddingDate);
  const [bursts, setBursts] = useState<Burst[]>([]);
  const layerRef = useRef<HTMLDivElement>(null);
  const names = { bride: loc(wedding.bride.firstName), groom: loc(wedding.groom.firstName) };

  // Each burst cleans itself up once its petals have drifted away.
  useEffect(() => {
    if (!bursts.length) return;
    const timer = window.setTimeout(() => setBursts((b) => b.slice(1)), 1900);
    return () => window.clearTimeout(timer);
  }, [bursts]);

  const burstAt = (clientX: number, clientY: number, count = 10, spread = 70) => {
    if (reducedMotion || !layerRef.current) return;
    const rect = layerRef.current.getBoundingClientRect();
    setBursts((b) => [...b.slice(-(MAX_BURSTS - 1)), makeBurst(clientX - rect.left, clientY - rect.top, count, spread)]);
  };

  // Tapping anywhere on the page (except buttons and links) scatters a few petals.
  const onPointerDown = (e: PointerEvent<HTMLDivElement>) => {
    if ((e.target as Element).closest('button, a')) return;
    burstAt(e.clientX, e.clientY);
  };

  return (
    <ChapterFrame
      id="final"
      className="final"
      backdrop={
        <>
          {!reducedMotion && <Petals count={18} />}
          <div ref={layerRef} className="final__bursts" aria-hidden="true">
            {bursts.map((b) => (
              <span key={b.id} className="final__burst" style={{ left: b.x, top: b.y }}>
                {b.petals.map((p, i) => (
                  <span
                    key={i}
                    className="final__burst-petal"
                    style={
                      {
                        '--dx': `${p.dx.toFixed(1)}px`,
                        '--dy': `${p.dy.toFixed(1)}px`,
                        '--rot': `${p.rot.toFixed(0)}deg`,
                        '--size': `${p.size.toFixed(1)}px`,
                        '--petal': p.colour,
                      } as CSSProperties
                    }
                  />
                ))}
              </span>
            ))}
          </div>
        </>
      }
    >
      <div className="final__stack" onPointerDown={onPointerDown}>
        <div className="final__portrait-wrap">
          <AlpanaMandala className="final__halo fade" spin={!reducedMotion} />
          <div className="final__flora final__flora--l" aria-hidden="true">
            <FloralCluster className="bloom" style={delay(900)} />
          </div>
          <div className="final__flora final__flora--r" aria-hidden="true">
            <FloralCluster className="bloom" style={delay(1100)} />
          </div>
          <div className="arch-frame final__frame fade" style={delay(200)}>
            <CouplePortrait className="image-reveal" sizes="(max-width: 600px) 60vw, 300px" />
          </div>
        </div>

        {/* The diyas are lit from the start (family's request). */}
        <div className="final__diyas" aria-hidden="true">
          {Array.from({ length: DIYAS }, (_, i) => (
            <span key={i} className="final__diya-slot rise" style={delay(700 + i * 120)}>
              <Diya className="final__diya" />
            </span>
          ))}
        </div>
        <p className="final__diya-hint rise" style={delay(1300)}>
          {t('diyaAllLit')}
        </p>

        <ChapterHeading id="final" className="display final__names rise" style={delay(900)}>
          <span className="shimmer" style={{ '--shimmer-delay': '1.7s' } as CSSProperties}>
            {names.bride}
          </span>{' '}
          <span className="amp">&amp;</span>{' '}
          <span className="shimmer" style={{ '--shimmer-delay': '1.9s' } as CSSProperties}>
            {names.groom}
          </span>
        </ChapterHeading>
        <p className="final__date rise" style={delay(1050)}>
          <time dateTime={wedding.weddingDate}>{d.long}</time>
        </p>
        <FloralDivider className="final__divider fade" style={delay(1150)} />

        <p className="lead final__blessing rise" style={delay(1250)}>
          {t('finalBlessing1')}
        </p>
        <p className="final__blessing2 rise" style={delay(1400)}>
          {t('finalBlessing2')}
        </p>

        <div className="final__sign rise" style={delay(1550)}>
          <p className="eyebrow">{t('finalWithLove')}</p>
          {wedding.sender ? (
            <p className="final__sender">{loc(wedding.sender)}</p>
          ) : (
            <p className="final__sender">
              <span className="pending">{t('finalSenderPending')}</span>
            </p>
          )}
        </div>
      </div>
    </ChapterFrame>
  );
}
