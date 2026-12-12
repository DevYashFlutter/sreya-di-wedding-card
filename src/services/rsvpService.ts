import { backend, type SubmissionResult } from './backend';

export type Attendance = 'accept' | 'decline';

export interface RsvpInput {
  name: string;
  attendance: Attendance;
  /** Guests coming along, not counting the person replying. 0 when declining. */
  accompanyingGuests: number;
  contact: string;
  language: 'en' | 'bn';
}

export interface RsvpRecord extends RsvpInput {
  submittedAt: string;
}

export function sanitiseRsvp(input: RsvpInput, maxGuests: number): RsvpRecord {
  const guests = Number.isFinite(input.accompanyingGuests) ? Math.round(input.accompanyingGuests) : 0;
  return {
    name: input.name.trim().slice(0, 80),
    attendance: input.attendance,
    accompanyingGuests: input.attendance === 'accept' ? Math.min(Math.max(guests, 0), maxGuests) : 0,
    contact: input.contact.trim().slice(0, 120),
    language: input.language,
    submittedAt: new Date().toISOString(),
  };
}

export async function submitRsvp(input: RsvpInput, maxGuests: number): Promise<SubmissionResult> {
  const record = sanitiseRsvp(input, maxGuests);
  if (!record.name) throw new Error('Name is required');
  return backend.submit('rsvps', { ...record });
}
