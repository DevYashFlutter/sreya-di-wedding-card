import { useSyncExternalStore } from 'react';
import { wedding } from '../data/wedding';

/**
 * Optional sound: a one-off opening sound (ulu-dhwani & shankha) and soft
 * background music. Both are configured in wedding.ts › audio and are off
 * entirely while those are null. Nothing plays before the guest taps
 * (browsers require that anyway), and the guest's on/off choice is remembered.
 */

const STORAGE_KEY = 'abb-sound';
const MUSIC_VOLUME = 0.35;

export const hasMusic = Boolean(wedding.audio.music);
const hasAnySound = hasMusic || Boolean(wedding.audio.opening);

function readEnabled(): boolean {
  try {
    return window.localStorage.getItem(STORAGE_KEY) !== 'off';
  } catch {
    return true;
  }
}

let enabled = typeof window !== 'undefined' ? readEnabled() : true;
let started = false;
let music: HTMLAudioElement | null = null;
const listeners = new Set<() => void>();
const emit = () => listeners.forEach((l) => l());

function getMusic(): HTMLAudioElement | null {
  if (!wedding.audio.music) return null;
  if (!music) {
    music = new Audio(wedding.audio.music);
    music.loop = true;
    music.preload = 'none';
    music.volume = MUSIC_VOLUME;
  }
  return music;
}

const playMusic = () => {
  const m = getMusic();
  if (m && enabled && !document.hidden) m.play().catch(() => {});
};

if (typeof document !== 'undefined' && hasMusic) {
  // Never keep playing while the guest is in another app (e.g. back in WhatsApp).
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) music?.pause();
    else if (started) playMusic();
  });
}

/** Called from the envelope tap: the opening sound, then the music fades in. */
export function startSound() {
  if (!hasAnySound || started) return;
  started = true;
  if (!enabled) return;
  if (wedding.audio.opening) {
    const opening = new Audio(wedding.audio.opening);
    opening.volume = 0.8;
    opening.play().catch(() => {});
    if (hasMusic) opening.addEventListener('ended', playMusic, { once: true });
  } else {
    playMusic();
  }
}

export function toggleSound() {
  enabled = !enabled;
  try {
    window.localStorage.setItem(STORAGE_KEY, enabled ? 'on' : 'off');
  } catch {
    /* ignore */
  }
  if (enabled) {
    started = true;
    playMusic();
  } else {
    music?.pause();
  }
  emit();
}

const subscribe = (l: () => void) => {
  listeners.add(l);
  return () => listeners.delete(l);
};

/** Whether sound is switched on (for the top-bar button). */
export function useSoundEnabled(): boolean {
  return useSyncExternalStore(subscribe, () => enabled, () => enabled);
}
