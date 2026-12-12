import { blessingSettings } from '../data/blessings';
import { backend, isPreviewMode, readLocal, type SubmissionResult } from './backend';

export interface BlessingInput {
  name: string;
  message: string;
  language: 'en' | 'bn';
}

export interface BlessingRecord extends BlessingInput {
  submittedAt: string;
}

export async function submitBlessing(input: BlessingInput): Promise<SubmissionResult> {
  const record: BlessingRecord = {
    name: input.name.trim().slice(0, blessingSettings.maxNameLength),
    message: input.message.trim().slice(0, blessingSettings.maxLength),
    language: input.language,
    submittedAt: new Date().toISOString(),
  };
  if (!record.name || !record.message) throw new Error('Name and message are required');
  return backend.submit('blessings', { ...record });
}

/**
 * Blessings written in this browser during preview.
 * With a real backend, a "blessings wall" would be loaded from the server instead.
 */
export function localBlessings(): BlessingRecord[] {
  return isPreviewMode ? readLocal<BlessingRecord>('blessings') : [];
}
