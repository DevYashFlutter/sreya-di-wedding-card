/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  BACKEND CONNECTION — the single integration point for RSVPs and blessings.
 *
 *  By default there is NO backend: the invitation runs in "preview" mode, keeps
 *  replies only in the guest's own browser, and tells the guest so plainly.
 *
 *  To collect real replies, set environment variables before building
 *  (see README → "Collecting real RSVPs"):
 *
 *    Supabase   VITE_BACKEND=supabase
 *               VITE_SUPABASE_URL=https://xxxx.supabase.co
 *               VITE_SUPABASE_ANON_KEY=eyJ…
 *
 *    Webhook    VITE_BACKEND=webhook          (Google Apps Script, Formspree,
 *               VITE_WEBHOOK_URL=https://…     Make, Zapier, a Firebase Function…)
 *
 *  Nothing else in the app needs to change.
 * ─────────────────────────────────────────────────────────────────────────────
 */

export type BackendMode = 'preview' | 'supabase' | 'webhook';

export interface SubmissionResult {
  /** 'local' = stored only in this browser (preview). 'remote' = delivered to the families. */
  delivered: 'local' | 'remote';
}

export interface BackendAdapter {
  mode: BackendMode;
  submit(collection: 'rsvps' | 'blessings', record: Record<string, unknown>): Promise<SubmissionResult>;
}

interface Env {
  VITE_BACKEND?: string;
  VITE_SUPABASE_URL?: string;
  VITE_SUPABASE_ANON_KEY?: string;
  VITE_WEBHOOK_URL?: string;
}

const env: Env = ((import.meta as unknown as { env?: Env }).env ?? {}) as Env;

/* ── Preview: this browser only ─────────────────────────────────────────── */

const LOCAL_PREFIX = 'abb-preview-';

export function readLocal<T>(collection: string): T[] {
  try {
    const raw = window.localStorage.getItem(LOCAL_PREFIX + collection);
    return raw ? (JSON.parse(raw) as T[]) : [];
  } catch {
    return [];
  }
}

const previewAdapter: BackendAdapter = {
  mode: 'preview',
  async submit(collection, record) {
    try {
      const list = readLocal<Record<string, unknown>>(collection);
      list.unshift(record);
      window.localStorage.setItem(LOCAL_PREFIX + collection, JSON.stringify(list.slice(0, 50)));
    } catch {
      /* Storage can be blocked (private mode). The guest still sees the honest preview note. */
    }
    return { delivered: 'local' };
  },
};

/* ── Supabase (REST, no SDK needed) ─────────────────────────────────────── */

function supabaseAdapter(url: string, anonKey: string): BackendAdapter {
  return {
    mode: 'supabase',
    async submit(collection, record) {
      const res = await fetch(`${url.replace(/\/$/, '')}/rest/v1/${collection}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          apikey: anonKey,
          Authorization: `Bearer ${anonKey}`,
          Prefer: 'return=minimal',
        },
        body: JSON.stringify(record),
      });
      if (!res.ok) throw new Error(`Supabase responded ${res.status}`);
      return { delivered: 'remote' };
    },
  };
}

/* ── Generic webhook ───────────────────────────────────────────────────── */

function webhookAdapter(endpoint: string): BackendAdapter {
  return {
    mode: 'webhook',
    async submit(collection, record) {
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ type: collection, ...record }),
      });
      if (!res.ok) throw new Error(`Webhook responded ${res.status}`);
      return { delivered: 'remote' };
    },
  };
}

function createAdapter(): BackendAdapter {
  if (env.VITE_BACKEND === 'supabase' && env.VITE_SUPABASE_URL && env.VITE_SUPABASE_ANON_KEY) {
    return supabaseAdapter(env.VITE_SUPABASE_URL, env.VITE_SUPABASE_ANON_KEY);
  }
  if (env.VITE_BACKEND === 'webhook' && env.VITE_WEBHOOK_URL) {
    return webhookAdapter(env.VITE_WEBHOOK_URL);
  }
  return previewAdapter;
}

export const backend: BackendAdapter = createAdapter();
export const isPreviewMode = backend.mode === 'preview';
