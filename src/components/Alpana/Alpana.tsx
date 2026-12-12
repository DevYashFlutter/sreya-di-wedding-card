/**
 * Alpana — Bengali ritual floor art, drawn as fine line ornament.
 * Pure SVG, no assets; decorative only (aria-hidden).
 */

const range = (n: number) => Array.from({ length: n }, (_, i) => i);

interface MandalaProps {
  className?: string;
  /** Spins very slowly unless the guest prefers reduced motion. */
  spin?: boolean;
}

export function AlpanaMandala({ className, spin = false }: MandalaProps) {
  return (
    <svg className={className} viewBox="-100 -100 200 200" aria-hidden="true" focusable="false">
      <g className={spin ? 'slow-spin' : undefined}>
        <circle r="97" fill="none" stroke="var(--gold)" strokeWidth="1" />
        <circle r="92.5" fill="none" stroke="var(--gold)" strokeWidth="0.5" />
        {range(48).map((i) => (
          <circle key={`d${i}`} r="1.5" cy="-86.5" fill="var(--gold)" transform={`rotate(${i * 7.5})`} />
        ))}
        {range(24).map((i) => (
          <path
            key={`o${i}`}
            d="M0 -59 C 7.5 -65 7.5 -75 0 -81 C -7.5 -75 -7.5 -65 0 -59 Z"
            fill="var(--rose-wash)"
            stroke="var(--sindoor)"
            strokeWidth="0.8"
            transform={`rotate(${i * 15})`}
          />
        ))}
        {range(24).map((i) => (
          <circle key={`od${i}`} r="1.2" cy="-70" fill="var(--sindoor)" transform={`rotate(${i * 15})`} />
        ))}
      </g>
      <circle r="57" fill="var(--paper)" stroke="var(--gold)" strokeWidth="1" />
      <circle r="53.5" fill="none" stroke="var(--gold)" strokeWidth="0.5" strokeDasharray="1.5 3" />
      {range(16).map((i) => (
        <g key={`m${i}`} transform={`rotate(${i * 22.5})`}>
          <path
            d="M0 -27 C 11 -34 11 -45 0 -51 C -11 -45 -11 -34 0 -27 Z"
            fill="var(--ivory)"
            stroke="var(--maroon)"
            strokeWidth="0.9"
          />
          <path d="M0 -31 V -47" stroke="var(--gold)" strokeWidth="0.7" />
        </g>
      ))}
      {range(16).map((i) => (
        <circle key={`md${i}`} r="1.3" cy="-31" fill="var(--gold)" transform={`rotate(${i * 22.5 + 11.25})`} />
      ))}
      <circle r="26" fill="var(--paper)" stroke="var(--gold)" strokeWidth="1" />
      {range(8).map((i) => (
        <path
          key={`i${i}`}
          d="M0 -8 C 5 -13 5 -19 0 -23 C -5 -19 -5 -13 0 -8 Z"
          fill="var(--sindoor)"
          opacity="0.88"
          transform={`rotate(${i * 45})`}
        />
      ))}
      <circle r="7.5" fill="var(--gold)" />
      <circle r="3.2" fill="var(--paper)" />
    </svg>
  );
}

/** Quarter-circle alpana used in page corners. Orientation is set with CSS transforms. */
export function AlpanaCorner({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 160 160" aria-hidden="true" focusable="false">
      <g fill="none" stroke="var(--gold)" strokeWidth="1">
        <path d="M0 40 A40 40 0 0 0 40 0" />
        <path d="M0 47 A47 47 0 0 0 47 0" strokeWidth="0.6" />
        <path d="M0 96 A96 96 0 0 0 96 0" strokeWidth="0.6" strokeDasharray="1.5 4" />
        <path d="M0 128 C 26 126 40 112 44 92 M128 0 C 126 26 112 40 92 44" strokeWidth="0.9" />
      </g>
      {range(6).map((i) => {
        const a = ((7.5 + i * 15) * Math.PI) / 180;
        const x = Math.cos(a) * 64;
        const y = Math.sin(a) * 64;
        const deg = 7.5 + i * 15;
        return (
          <ellipse
            key={i}
            cx={x}
            cy={y}
            rx="11"
            ry="4.6"
            transform={`rotate(${deg} ${x} ${y})`}
            fill="var(--rose-wash)"
            stroke="var(--sindoor)"
            strokeWidth="0.8"
          />
        );
      })}
      {range(10).map((i) => {
        const a = ((4.5 + i * 9) * Math.PI) / 180;
        return <circle key={`d${i}`} cx={Math.cos(a) * 82} cy={Math.sin(a) * 82} r="1.6" fill="var(--gold)" />;
      })}
      <circle cx="17" cy="17" r="6" fill="var(--sindoor)" opacity="0.85" />
      <circle cx="17" cy="17" r="2.2" fill="var(--paper)" />
      <path d="M44 92 c-8 -2 -12 4 -9 9 M92 44 c-2 -8 4 -12 9 -9" fill="none" stroke="var(--sage-deep)" strokeWidth="1" />
      <path d="M36 112 c6 -4 12 -3 15 1 c-6 4 -12 3 -15 -1z M112 36 c-4 6 -3 12 1 15 c4 -6 3 -12 -1 -15z" fill="var(--sage)" />
    </svg>
  );
}

/** The four corner ornaments that frame every chapter. */
export function PageCorners() {
  return (
    <div className="page-corners" aria-hidden="true">
      <AlpanaCorner className="tl" />
      <AlpanaCorner className="tr" />
      <AlpanaCorner className="bl" />
      <AlpanaCorner className="br" />
    </div>
  );
}
