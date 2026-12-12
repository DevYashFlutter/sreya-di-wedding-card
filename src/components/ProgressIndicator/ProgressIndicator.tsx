import { useEffect, useRef, useState } from 'react';
import type { TranslationKey } from '../../data/translations';
import type { InvitationNavigation } from '../../hooks/useInvitationNavigation';
import { useLanguage } from '../../hooks/useLanguage';
import { Check, List, X } from '../Icons/Icons';
import './ProgressIndicator.css';

interface Props {
  nav: InvitationNavigation;
  chapterKeys: TranslationKey[];
}

/**
 * Chapter progress. Wide screens: a row of lotus-bud markers.
 * Phones: a compact "3 / 10" button that opens a list of chapters with large
 * touch targets. Only chapters already visited can be opened directly.
 */
export function ProgressIndicator({ nav, chapterKeys }: Props) {
  const { t, num } = useLanguage();
  const [open, setOpen] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };
    const onPointer = (e: PointerEvent) => {
      if (!panelRef.current?.contains(e.target as Node) && !buttonRef.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener('keydown', onKey);
    document.addEventListener('pointerdown', onPointer);
    panelRef.current?.querySelector<HTMLButtonElement>('[aria-current="step"]')?.focus();
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('pointerdown', onPointer);
    };
  }, [open]);

  const go = (i: number) => {
    setOpen(false);
    nav.goTo(i);
  };

  return (
    <nav className="progress" aria-label={t('navProgress')}>
      <ol className="progress__dots">
        {chapterKeys.map((key, i) => {
          const visited = nav.isVisited(i);
          const current = i === nav.index;
          const label = visited
            ? t('navGoTo', { count: i + 1, name: t(key) })
            : t('navLocked', { count: i + 1, name: t(key) });
          return (
            <li key={key}>
              <button
                type="button"
                className="progress__dot"
                data-state={current ? 'current' : visited ? 'visited' : 'locked'}
                aria-current={current ? 'step' : undefined}
                aria-label={label}
                title={t(key)}
                disabled={!visited || current}
                onClick={() => go(i)}
              >
                <span aria-hidden="true" />
              </button>
            </li>
          );
        })}
      </ol>

      <button
        ref={buttonRef}
        type="button"
        className="progress__compact"
        aria-expanded={open}
        aria-controls="chapter-list"
        onClick={() => setOpen((o) => !o)}
      >
        <List />
        <span>
          {num(String(nav.index + 1).padStart(2, '0'))} <span className="progress__of">/ {num(nav.total)}</span>
        </span>
        <span className="sr-only">{t(chapterKeys[nav.index])}</span>
      </button>

      {open && (
        <div ref={panelRef} id="chapter-list" className="progress__panel paper-card" role="dialog" aria-label={t('navProgress')}>
          <button type="button" className="progress__close icon-btn" aria-label={t('navClose')} onClick={() => setOpen(false)}>
            <X />
          </button>
          <ol>
            {chapterKeys.map((key, i) => {
              const visited = nav.isVisited(i);
              const current = i === nav.index;
              return (
                <li key={key}>
                  <button
                    type="button"
                    className="progress__row"
                    aria-current={current ? 'step' : undefined}
                    disabled={!visited}
                    onClick={() => (current ? setOpen(false) : go(i))}
                  >
                    <span className="progress__row-num">{num(String(i + 1).padStart(2, '0'))}</span>
                    <span className="progress__row-name">{t(key)}</span>
                    {visited && !current && <Check className="progress__row-check" />}
                  </button>
                </li>
              );
            })}
          </ol>
        </div>
      )}
    </nav>
  );
}
