import type { CSSProperties } from 'react';

/** Stagger helper for the `.rise`, `.fade`, `.bloom` entrance classes. */
export function delay(ms: number, extra?: CSSProperties): CSSProperties {
  return { ...(extra ?? {}), ['--d' as string]: `${ms}ms` } as CSSProperties;
}

/** Set any CSS custom property inline in a type-safe way. */
export function cssVars(vars: Record<string, string | number>): CSSProperties {
  const out: Record<string, string | number> = {};
  for (const [k, v] of Object.entries(vars)) out[k.startsWith('--') ? k : `--${k}`] = v;
  return out as CSSProperties;
}
