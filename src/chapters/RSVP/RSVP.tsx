import { useId, useState, type FormEvent } from 'react';
import { Check, Phone, X } from '../../components/Icons/Icons';
import { wedding } from '../../data/wedding';
import { useLanguage } from '../../hooks/useLanguage';
import { guestName } from '../../services/personal';
import { submitRsvp, type Attendance } from '../../services/rsvpService';
import './RSVP.css';

type Status =
  | { kind: 'idle' }
  | { kind: 'sending'; attendance: Attendance }
  | { kind: 'done'; attendance: Attendance; name: string; delivered: 'local' | 'remote' }
  | { kind: 'error' };

/** "Will You Join Our Celebration?" — the reply card. */
export function RsvpForm() {
  const { t, lang, num, date, loc } = useLanguage();
  const uid = useId();
  const max = wedding.rsvp.maxAccompanyingGuests;
  const [name, setName] = useState(guestName ?? '');
  const [guests, setGuests] = useState(0);
  const [contact, setContact] = useState('');
  const [nameError, setNameError] = useState(false);
  const [status, setStatus] = useState<Status>({ kind: 'idle' });

  const send = async (attendance: Attendance) => {
    if (!name.trim()) {
      setNameError(true);
      document.getElementById(`${uid}-name`)?.focus();
      return;
    }
    setNameError(false);
    setStatus({ kind: 'sending', attendance });
    try {
      const result = await submitRsvp({ name, attendance, accompanyingGuests: guests, contact, language: lang }, max);
      setStatus({ kind: 'done', attendance, name: name.trim(), delivered: result.delivered });
    } catch {
      setStatus({ kind: 'error' });
    }
  };

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const submitter = (e.nativeEvent as SubmitEvent).submitter as HTMLButtonElement | null;
    void send(submitter?.value === 'decline' ? 'decline' : 'accept');
  };

  const reset = () => {
    setName('');
    setGuests(0);
    setContact('');
    setStatus({ kind: 'idle' });
  };

  return (
    <section className="reply-card paper-card" aria-labelledby={`${uid}-title`}>
      <h2 id={`${uid}-title`} className="reply-card__title">
        {t('rsvpTitle')}
      </h2>
      {wedding.rsvp.deadline && <p className="reply-card__sub">{t('rsvpReplyBy', { date: date(wedding.rsvp.deadline).long })}</p>}

      {status.kind === 'done' ? (
        <div className="reply-card__done" role="status">
          <span className={`reply-card__seal reply-card__seal--${status.attendance}`} aria-hidden="true">
            {status.attendance === 'accept' ? <Check /> : <X />}
          </span>
          <p className="reply-card__thanks">
            {t(status.attendance === 'accept' ? 'rsvpThanksAccept' : 'rsvpThanksDecline', { name: status.name })}
          </p>
          <p className="reply-card__note">{status.delivered === 'local' ? t('previewSavedNote') : t('liveSavedNote')}</p>
          <button type="button" className="btn btn--ghost" onClick={reset}>
            {t('rsvpAnother')}
          </button>
        </div>
      ) : (
        <form className="reply-card__form" onSubmit={onSubmit} noValidate>
          <div className="field">
            <label className="field__label" htmlFor={`${uid}-name`}>
              {t('rsvpName')}
            </label>
            <input
              id={`${uid}-name`}
              className="input"
              type="text"
              autoComplete="name"
              placeholder={t('rsvpNamePlaceholder')}
              value={name}
              maxLength={80}
              aria-invalid={nameError}
              aria-describedby={nameError ? `${uid}-name-error` : undefined}
              onChange={(e) => {
                setName(e.target.value);
                if (nameError && e.target.value.trim()) setNameError(false);
              }}
            />
            {nameError && (
              <p id={`${uid}-name-error`} className="field__error" role="alert">
                {t('rsvpNameError')}
              </p>
            )}
          </div>

          <div className="field">
            <span className="field__label" id={`${uid}-guests-label`}>
              {t('rsvpGuests')}
            </span>
            <div className="stepper" role="group" aria-labelledby={`${uid}-guests-label`}>
              <button type="button" className="stepper__btn" aria-label={t('rsvpFewer')} disabled={guests <= 0} onClick={() => setGuests((g) => Math.max(0, g - 1))}>
                −
              </button>
              <output className="stepper__value" aria-live="polite">
                {num(guests)}
              </output>
              <button type="button" className="stepper__btn" aria-label={t('rsvpMore')} disabled={guests >= max} onClick={() => setGuests((g) => Math.min(max, g + 1))}>
                +
              </button>
            </div>
            <p className="field__hint">{t('rsvpGuestsHint')}</p>
          </div>

          <div className="field">
            <label className="field__label" htmlFor={`${uid}-contact`}>
              {t('rsvpContact')} <small>({t('rsvpOptional')})</small>
            </label>
            <input
              id={`${uid}-contact`}
              className="input"
              type="text"
              inputMode="email"
              autoComplete="tel"
              value={contact}
              maxLength={120}
              onChange={(e) => setContact(e.target.value)}
            />
          </div>

          <div className="reply-card__actions">
            <button type="submit" name="attendance" value="accept" className="btn btn--sindoor" disabled={status.kind === 'sending'}>
              <Check />
              {status.kind === 'sending' && status.attendance === 'accept' ? t('sending') : t('rsvpAccept')}
            </button>
            <button type="submit" name="attendance" value="decline" className="btn btn--ghost" disabled={status.kind === 'sending'}>
              {status.kind === 'sending' && status.attendance === 'decline' ? t('sending') : t('rsvpDecline')}
            </button>
          </div>
          {status.kind === 'error' && (
            <p className="field__error" role="alert">
              {t('sendError')}
            </p>
          )}
        </form>
      )}

      {wedding.contacts.length > 0 && (
        <div className="reply-card__contacts">
          <p className="field__hint">{t('rsvpContacts')}</p>
          <ul>
            {wedding.contacts.map((c) => (
              <li key={c.phone}>
                <a href={`tel:${c.phone.replace(/\s+/g, '')}`}>
                  <Phone /> {loc(c.label)} · {c.phone}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </section>
  );
}
