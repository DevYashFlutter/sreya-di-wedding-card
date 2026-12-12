import { useId, type CSSProperties, type SVGProps } from 'react';

/**
 * Hand-drawn ornament set: lotus, marigold, jasmine, diya, mandap, shankha-pola,
 * topor, toran, venue façade and falling petals. Everything is decorative SVG
 * (aria-hidden) in the invitation palette — no external images.
 */

const range = (n: number) => Array.from({ length: n }, (_, i) => i);

/* ── Primitives (used inside other SVGs) ──────────────────────────────── */

export function MarigoldBloom({ cx, cy, r, tone = 0 }: { cx: number; cy: number; r: number; tone?: number }) {
  const outer = tone % 2 === 0 ? 'var(--marigold)' : 'var(--marigold-light)';
  const inner = tone % 2 === 0 ? 'var(--marigold-light)' : 'var(--marigold)';
  return (
    <g transform={`translate(${cx} ${cy})`}>
      {range(14).map((i) => {
        const a = (i / 14) * Math.PI * 2;
        return (
          <circle
            key={`o${i}`}
            cx={Math.cos(a) * r * 0.6}
            cy={Math.sin(a) * r * 0.6}
            r={r * 0.42}
            fill={outer}
            stroke="var(--marigold-dark)"
            strokeWidth={Math.max(0.4, r * 0.03)}
          />
        );
      })}
      {range(9).map((i) => {
        const a = (i / 9) * Math.PI * 2 + 0.3;
        return <circle key={`m${i}`} cx={Math.cos(a) * r * 0.3} cy={Math.sin(a) * r * 0.3} r={r * 0.32} fill={inner} />;
      })}
      <circle r={r * 0.2} fill="var(--marigold-dark)" />
    </g>
  );
}

function Leaf({ x, y, rotate, size = 1, fill = 'var(--sage)' }: { x: number; y: number; rotate: number; size?: number; fill?: string }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rotate}) scale(${size})`}>
      <path d="M0 0 C 7 -7 18 -7 26 0 C 18 7 7 7 0 0 Z" fill={fill} />
      <path d="M1 0 H 23" stroke="var(--sage-deep)" strokeWidth="0.7" />
    </g>
  );
}

/** A strand of jasmine buds along a quadratic curve. */
function JasmineArc({ from, to, control, buds = 9 }: { from: [number, number]; to: [number, number]; control: [number, number]; buds?: number }) {
  const point = (t: number) => {
    const u = 1 - t;
    return [u * u * from[0] + 2 * u * t * control[0] + t * t * to[0], u * u * from[1] + 2 * u * t * control[1] + t * t * to[1]];
  };
  const tangent = (t: number) => {
    const dx = 2 * (1 - t) * (control[0] - from[0]) + 2 * t * (to[0] - control[0]);
    const dy = 2 * (1 - t) * (control[1] - from[1]) + 2 * t * (to[1] - control[1]);
    return (Math.atan2(dy, dx) * 180) / Math.PI;
  };
  return (
    <g>
      <path
        d={`M${from[0]} ${from[1]} Q ${control[0]} ${control[1]} ${to[0]} ${to[1]}`}
        fill="none"
        stroke="var(--sage-deep)"
        strokeWidth="0.7"
      />
      {range(buds).map((i) => {
        const t = (i + 0.5) / buds;
        const [x, y] = point(t);
        return (
          <ellipse
            key={i}
            cx={x}
            cy={y}
            rx="5.2"
            ry="2.7"
            transform={`rotate(${tangent(t)} ${x} ${y})`}
            fill="var(--jasmine)"
            stroke="#d8cdb6"
            strokeWidth="0.6"
          />
        );
      })}
    </g>
  );
}

function Rosebud({ x, y, r }: { x: number; y: number; r: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <circle r={r} fill="var(--sindoor)" />
      <path
        d={`M${-r * 0.5} 0 a ${r * 0.5} ${r * 0.5} 0 1 1 ${r * 0.5} ${r * 0.5} M0 ${-r * 0.55} a ${r * 0.3} ${r * 0.3} 0 1 0 ${r * 0.3} ${r * 0.3}`}
        fill="none"
        stroke="#7c1d24"
        strokeWidth={r * 0.14}
        strokeLinecap="round"
      />
    </g>
  );
}

/* ── Compositions ─────────────────────────────────────────────────────── */

/** Corner bouquet: marigolds, jasmine strands, rosebuds and leaves. Mirror with CSS. */
export function FloralCluster({ className, style }: { className?: string; style?: CSSProperties }) {
  return (
    <svg className={className} style={style} viewBox="0 0 220 220" aria-hidden="true" focusable="false">
      <Leaf x={58} y={40} rotate={-20} size={1.4} />
      <Leaf x={40} y={62} rotate={70} size={1.3} />
      <Leaf x={92} y={30} rotate={10} size={1.1} fill="#aab59c" />
      <Leaf x={30} y={98} rotate={95} size={1.1} fill="#aab59c" />
      <Leaf x={112} y={58} rotate={30} size={0.9} />
      <JasmineArc from={[40, 40]} to={[176, 64]} control={[110, 92]} buds={11} />
      <JasmineArc from={[40, 40]} to={[62, 178]} control={[94, 112]} buds={11} />
      <MarigoldBloom cx={42} cy={42} r={30} />
      <MarigoldBloom cx={92} cy={22} r={18} tone={1} />
      <MarigoldBloom cx={20} cy={94} r={17} tone={1} />
      <Rosebud x={74} y={66} r={9} />
      <Rosebud x={120} y={20} r={6.5} />
      <Rosebud x={18} y={130} r={6.5} />
      <circle cx="140" cy="40" r="3" fill="var(--gold)" />
      <circle cx="36" cy="150" r="3" fill="var(--gold)" />
    </svg>
  );
}

export function Lotus({ className, style }: { className?: string; style?: CSSProperties }) {
  return (
    <svg className={className} style={style} viewBox="0 0 64 48" aria-hidden="true" focusable="false">
      <g stroke="var(--sindoor)" strokeWidth="1.1" strokeLinejoin="round">
        <path d="M32 42 C 20 44 8 40 2 32 C 14 28 24 32 32 42 Z" fill="var(--rose-wash)" />
        <path d="M32 42 C 44 44 56 40 62 32 C 50 28 40 32 32 42 Z" fill="var(--rose-wash)" />
        <path d="M32 40 C 22 38 12 30 9 17 C 21 18 29 26 32 40 Z" fill="var(--rose)" />
        <path d="M32 40 C 42 38 52 30 55 17 C 43 18 35 26 32 40 Z" fill="var(--rose)" />
        <path d="M32 3 C 41 13 41 28 32 40 C 23 28 23 13 32 3 Z" fill="var(--paper)" />
      </g>
      <path d="M32 9 V 35" stroke="var(--gold)" strokeWidth="0.8" />
      <path d="M14 46 H 50" stroke="var(--gold)" strokeWidth="1" />
    </svg>
  );
}

/** Ornamental divider: lines, beads and a small lotus at the centre. */
export function FloralDivider({ className, style }: { className?: string; style?: CSSProperties }) {
  return (
    <svg className={className} style={style} viewBox="0 0 320 34" aria-hidden="true" focusable="false">
      <g stroke="var(--gold)" strokeWidth="1" fill="none">
        <path d="M8 17 H 122 M198 17 H 312" />
        <path d="M40 17 C 60 7 80 7 100 17 M220 17 C 240 7 260 7 280 17" strokeWidth="0.7" />
      </g>
      <g fill="var(--gold)">
        <circle cx="6" cy="17" r="2.2" />
        <circle cx="314" cy="17" r="2.2" />
        <path d="M122 17 l5 -4 l5 4 l-5 4 z M188 17 l5 -4 l5 4 l-5 4 z" />
      </g>
      <g transform="translate(144 2) scale(0.5)">
        <path d="M32 42 C 20 44 8 40 2 32 C 14 28 24 32 32 42 Z M32 42 C 44 44 56 40 62 32 C 50 28 40 32 32 42 Z" fill="var(--rose-wash)" stroke="var(--sindoor)" strokeWidth="1.6" />
        <path d="M32 3 C 41 13 41 28 32 40 C 23 28 23 13 32 3 Z" fill="var(--paper)" stroke="var(--sindoor)" strokeWidth="1.6" />
      </g>
    </svg>
  );
}

/** Clay diya with a softly flickering flame. */
export function Diya({ className, style, svgProps }: { className?: string; style?: CSSProperties; svgProps?: SVGProps<SVGSVGElement> }) {
  const glowId = useId().replace(/:/g, '');
  return (
    <svg className={className} style={style} viewBox="0 0 64 72" aria-hidden="true" focusable="false" {...svgProps}>
      <defs>
        <radialGradient id={`g${glowId}`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#ffd98a" stopOpacity="0.9" />
          <stop offset="100%" stopColor="#ffd98a" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle className="flame-glow" cx="32" cy="24" r="24" fill={`url(#g${glowId})`} />
      <g className="flame">
        <path d="M32 6 C 39 16 41 26 32 36 C 23 26 25 16 32 6 Z" fill="#f2b04a" />
        <path d="M32 17 C 36 23 36 29 32 34 C 28 29 28 23 32 17 Z" fill="#ffe7ad" />
      </g>
      <path d="M32 34 V 39" stroke="#5a3a26" strokeWidth="1.4" />
      <path d="M6 39 Q 32 64 58 39 Q 47 44 32 44 Q 17 44 6 39 Z" fill="#9a4a2e" stroke="var(--gold)" strokeWidth="1" />
      <path d="M58 39 Q 63 36 64 33 Q 60 40 54 42 Z" fill="#9a4a2e" />
      <g fill="var(--gold-soft)">
        <circle cx="20" cy="48" r="1.4" />
        <circle cx="32" cy="51" r="1.4" />
        <circle cx="44" cy="48" r="1.4" />
      </g>
      <ellipse cx="32" cy="63" rx="13" ry="3.2" fill="#7f3b24" />
      <path d="M26 55 h12 l2 7 h-16 z" fill="#86402a" />
    </svg>
  );
}

/** Marigold toran — strands hanging from a cord, with mango leaves. */
export function Toran({ className, style, svgProps }: { className?: string; style?: CSSProperties; svgProps?: SVGProps<SVGSVGElement> }) {
  const strands = range(15);
  return (
    <svg className={className} style={style} viewBox="0 0 400 74" preserveAspectRatio="xMidYMin meet" aria-hidden="true" focusable="false" {...svgProps}>
      <path d="M0 5 Q 200 15 400 5" fill="none" stroke="var(--gold)" strokeWidth="1.6" />
      {strands.map((i) => {
        const x = 14 + i * 26.6;
        const sag = 5 + 10 * Math.sin((x / 400) * Math.PI) * 0.95;
        const beads = i % 2 === 0 ? 5 : 3;
        return (
          <g key={i}>
            {range(beads).map((b) => (
              <circle
                key={b}
                cx={x}
                cy={sag + 7 + b * 9.5}
                r="5"
                fill={b % 2 === 0 ? 'var(--marigold)' : 'var(--marigold-light)'}
                stroke="var(--marigold-dark)"
                strokeWidth="0.6"
              />
            ))}
            <circle cx={x} cy={sag + 7 + beads * 9.5 - 2} r="2" fill="var(--sindoor)" />
            {i < strands.length - 1 && (
              <path
                d={`M${x + 13.3} ${sag + 3} c -5 6 -5 13 0 18 c 5 -5 5 -12 0 -18 z`}
                fill="var(--sage)"
                stroke="var(--sage-deep)"
                strokeWidth="0.5"
              />
            )}
          </g>
        );
      })}
    </svg>
  );
}

/** Traditional wedding mandap with marigold garlands, a kalash finial and diyas. */
export function Mandap({ className, style }: { className?: string; style?: CSSProperties }) {
  const swag = (x1: number, x2: number, y: number, depth: number, n: number) =>
    range(n).map((i) => {
      const t = (i + 0.5) / n;
      const x = x1 + (x2 - x1) * t;
      const yy = y + 4 * depth * t * (1 - t);
      return (
        <circle
          key={`${x1}-${i}`}
          cx={x}
          cy={yy}
          r="4.3"
          fill={i % 2 ? 'var(--marigold-light)' : 'var(--marigold)'}
          stroke="var(--marigold-dark)"
          strokeWidth="0.5"
        />
      );
    });
  const valance = Array(13).fill('a10 10 0 0 0 20 0').join(' ');
  const pillar = (x: number) => (
    <g>
      <rect x={x - 4} y="112" width="24" height="9" rx="2" fill="var(--gold-soft)" stroke="var(--gold)" />
      <rect x={x} y="121" width="16" height="135" fill="var(--paper)" stroke="var(--maroon)" strokeWidth="1.2" />
      {[146, 190, 230].map((y) => (
        <rect key={y} x={x - 1.5} y={y} width="19" height="6" fill="var(--sindoor)" stroke="var(--gold)" strokeWidth="0.6" />
      ))}
      <path d={`M${x + 8} 126 V 252`} stroke="var(--gold-line)" strokeWidth="1" strokeDasharray="2 5" />
      <rect x={x - 5} y="250" width="26" height="9" rx="2" fill="var(--gold-soft)" stroke="var(--gold)" />
    </g>
  );
  return (
    <svg className={className} style={style} viewBox="0 0 360 300" aria-hidden="true" focusable="false">
      {/* canopy */}
      <path d="M36 113 H 324 L 302 84 Q 180 18 58 84 Z" fill="var(--maroon)" stroke="var(--gold)" strokeWidth="1.2" />
      <path d="M62 104 H 298 L 284 86 Q 180 34 76 86 Z" fill="none" stroke="var(--gold-soft)" strokeWidth="0.8" />
      {range(9).map((i) => (
        <circle key={i} cx={100 + i * 20} cy={95 - 22 * Math.sin(((i + 0.5) / 9) * Math.PI) * 0.6} r="2" fill="var(--gold-soft)" />
      ))}
      <path d={`M50 113 ${valance}`} fill="var(--sindoor)" stroke="var(--gold)" strokeWidth="0.8" />
      {/* kalash finial */}
      <g transform="translate(180 30)">
        <path d="M-9 4 Q -12 -6 0 -8 Q 12 -6 9 4 Z" fill="var(--gold)" />
        <circle cy="-12" r="6" fill="#8a5a2b" />
        <path d="M-2 -16 C -10 -26 -16 -22 -18 -18 M2 -16 C 10 -26 16 -22 18 -18" stroke="var(--sage-deep)" strokeWidth="2" fill="none" strokeLinecap="round" />
        <rect x="-7" y="4" width="14" height="4" fill="var(--gold-soft)" />
      </g>
      {pillar(66)}
      {pillar(278)}
      {/* garlands */}
      {swag(86, 274, 124, 44, 26)}
      {range(7).map((i) => (
        <g key={i}>
          <circle cx="90" cy={130 + i * 9} r="4" fill={i % 2 ? 'var(--jasmine)' : 'var(--marigold)'} stroke={i % 2 ? '#d8cdb6' : 'var(--marigold-dark)'} strokeWidth="0.5" />
          <circle cx="270" cy={130 + i * 9} r="4" fill={i % 2 ? 'var(--jasmine)' : 'var(--marigold)'} stroke={i % 2 ? '#d8cdb6' : 'var(--marigold-dark)'} strokeWidth="0.5" />
        </g>
      ))}
      {/* floor alpana */}
      <g transform="translate(180 246) scale(1 0.32)">
        {range(16).map((i) => (
          <path key={i} d="M0 -14 C 7 -22 7 -32 0 -38 C -7 -32 -7 -22 0 -14 Z" fill="var(--paper)" stroke="var(--sindoor)" strokeWidth="2" transform={`rotate(${i * 22.5})`} />
        ))}
        <circle r="12" fill="var(--sindoor)" />
      </g>
      {/* platform */}
      <rect x="28" y="259" width="304" height="15" fill="var(--beige)" stroke="var(--gold)" />
      <rect x="48" y="274" width="264" height="12" fill="var(--paper)" stroke="var(--gold)" />
      <path d="M40 266 H 320" stroke="var(--gold)" strokeWidth="0.6" strokeDasharray="2 4" />
      <Diya svgProps={{ x: 14, y: 226, width: 32, height: 36 }} />
      <Diya svgProps={{ x: 314, y: 226, width: 32, height: 36 }} />
    </svg>
  );
}

/** Shankha (white conch-shell bangle) and pola (red bangle) — the bride's symbol. */
export function ShankhaPola({ className, style }: { className?: string; style?: CSSProperties }) {
  return (
    <svg className={className} style={style} viewBox="0 0 104 64" aria-hidden="true" focusable="false">
      <ellipse cx="38" cy="32" rx="30" ry="25" fill="none" stroke="var(--sindoor)" strokeWidth="8" />
      <ellipse cx="38" cy="32" rx="30" ry="25" fill="none" stroke="var(--gold)" strokeWidth="0.8" />
      <ellipse cx="66" cy="32" rx="30" ry="25" fill="none" stroke="#7d6a55" strokeWidth="9.6" />
      <ellipse cx="66" cy="32" rx="30" ry="25" fill="none" stroke="var(--jasmine)" strokeWidth="8" />
      <ellipse cx="66" cy="32" rx="30" ry="25" fill="none" stroke="#cbbfa8" strokeWidth="8" strokeDasharray="1 5" />
      <path d="M41 8.4 A 30 25 0 0 1 49 11" fill="none" stroke="var(--sindoor)" strokeWidth="8" />
    </svg>
  );
}

/** Topor — the Bengali groom's ornamental headdress, in line art. */
export function Topor({ className, style }: { className?: string; style?: CSSProperties }) {
  return (
    <svg className={className} style={style} viewBox="0 0 72 96" aria-hidden="true" focusable="false">
      <path d="M10 90 L 18 42 Q 36 2 54 42 L 62 90 Q 36 82 10 90 Z" fill="var(--paper)" stroke="var(--gold)" strokeWidth="1.4" strokeLinejoin="round" />
      <path d="M22 84 L 26 44 M50 84 L 46 44 M36 82 V 18" fill="none" stroke="var(--gold)" strokeWidth="0.9" />
      <path d="M10 90 Q 16 82 22 88 Q 29 80 36 86 Q 43 80 50 88 Q 56 82 62 90" fill="none" stroke="var(--maroon)" strokeWidth="1.2" />
      <path d="M18 52 C 8 50 5 40 11 36 M54 52 C 64 50 67 40 61 36" fill="none" stroke="var(--maroon)" strokeWidth="1.2" />
      <path d="M36 16 V 4" stroke="var(--gold)" strokeWidth="1.4" />
      <g fill="var(--sindoor)">
        <circle cx="36" cy="4" r="3" />
        <circle cx="36" cy="42" r="2.6" />
        <circle cx="26" cy="60" r="2" />
        <circle cx="46" cy="60" r="2" />
        <circle cx="36" cy="68" r="2" />
      </g>
    </svg>
  );
}

/** A festive Bengali community hall, dressed for a wedding. */
export function VenueIllustration({ className, style }: { className?: string; style?: CSSProperties }) {
  const banana = (x: number, flip: boolean) => (
    <g transform={`translate(${x} 0) ${flip ? 'scale(-1 1)' : ''}`}>
      <rect x="-3" y="120" width="6" height="74" fill="var(--sage-deep)" />
      <path d="M0 126 C -26 110 -34 90 -30 72 C -18 88 -8 104 0 126 Z" fill="var(--sage)" />
      <path d="M0 136 C 22 118 32 100 30 82 C 18 98 6 116 0 136 Z" fill="#aab59c" />
      <path d="M0 150 C -22 140 -32 122 -30 108 C -18 120 -8 134 0 150 Z" fill="#aab59c" />
      <path d="M0 122 V 60" stroke="var(--sage-deep)" strokeWidth="1.2" />
      <ellipse cx="0" cy="198" rx="12" ry="5" fill="var(--sindoor)" />
    </g>
  );
  const arch = (x: number) => (
    <g>
      <path d={`M${x} 190 V 142 a 18 18 0 0 1 36 0 V 190 Z`} fill="var(--maroon)" stroke="var(--gold)" strokeWidth="1" />
      <path d={`M${x + 5} 190 V 143 a 13 13 0 0 1 26 0 V 190`} fill="none" stroke="var(--gold-soft)" strokeWidth="0.7" />
    </g>
  );
  return (
    <svg className={className} style={style} viewBox="0 0 360 230" aria-hidden="true" focusable="false">
      <rect x="66" y="96" width="228" height="98" fill="var(--paper)" stroke="var(--maroon)" strokeWidth="1.2" />
      <path d="M52 98 L 180 40 L 308 98 Z" fill="var(--maroon)" stroke="var(--gold)" strokeWidth="1.2" />
      <path d="M78 92 L 180 50 L 282 92" fill="none" stroke="var(--gold-soft)" strokeWidth="0.8" />
      <circle cx="180" cy="76" r="9" fill="none" stroke="var(--gold)" strokeWidth="1" />
      <path d="M180 69 c 3 3 3 8 0 11 c -3 -3 -3 -8 0 -11 z" fill="var(--gold-soft)" />
      {arch(108)}
      {arch(162)}
      {arch(216)}
      {[84, 270].map((x) => (
        <rect key={x} x={x} y="120" width="14" height="22" fill="var(--rose-wash)" stroke="var(--maroon)" strokeWidth="0.8" />
      ))}
      <Toran svgProps={{ x: 66, y: 98, width: 228, height: 44 }} />
      <rect x="56" y="194" width="248" height="9" fill="var(--beige)" stroke="var(--gold)" />
      <rect x="40" y="203" width="280" height="9" fill="var(--paper)" stroke="var(--gold)" />
      {banana(30, false)}
      {banana(330, true)}
    </svg>
  );
}

/* ── Falling petals ─────────────────────────────────────────────────── */

const PETAL_COLOURS = ['var(--marigold-light)', 'var(--rose)', 'var(--jasmine)', 'var(--sindoor)', 'var(--marigold)'];

export function Petals({ count = 16 }: { count?: number }) {
  return (
    <div className="petals" aria-hidden="true">
      {range(count).map((i) => {
        // deterministic pseudo-random spread so the layout is stable between renders
        const r = (n: number) => ((Math.sin(i * 12.9898 + n * 78.233) * 43758.5453) % 1 + 1) % 1;
        const style = {
          left: `${(i / count) * 100 + r(1) * 6}%`,
          '--size': `${10 + r(2) * 9}px`,
          '--dur': `${10 + r(3) * 9}s`,
          '--d': `${-r(4) * 18}s`,
          '--sway': `${(r(5) - 0.5) * 120}px`,
          '--petal': PETAL_COLOURS[i % PETAL_COLOURS.length],
        } as CSSProperties;
        return <span key={i} className="petal" style={style} />;
      })}
    </div>
  );
}
