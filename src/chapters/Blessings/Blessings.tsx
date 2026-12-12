import { useId, useState, type FormEvent } from 'react';
import { Heart, Send } from '../../components/Icons/Icons';
import { blessingSettings } from '../../data/blessings';
import { wedding } from '../../data/wedding';
import { useLanguage } from '../../hooks/useLanguage';
import { guestName } from '../../services/personal';
import './Blessings.css';

/** "Leave a Little Love for the Couple" — a handwritten-style blessing card. */
export function BlessingsForm() {
  const { t, loc, num } = useLanguage();
  const uid = useId();
  const [message, setMessage] = useState('');
  const [name, setName] = useState(guestName ?? '');
  const [errors, setErrors] = useState<{ message?: boolean; name?: boolean }>({});
  const [thanks, setThanks] = useState<string | null>(null);

  const names = { bride: loc(wedding.bride.firstName), groom: loc(wedding.groom.firstName) };
  const left = blessingSettings.maxLength - message.length;

  /**
   * Opens WhatsApp with the blessing already written, addressed to the family's
   * number. The guest presses Send in WhatsApp — we can't send it for them, so
   * the thank-you note says exactly that.
   */
  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const next = { message: !message.trim(), name: !name.trim() };
    setErrors(next);
    if (next.message) {
      document.getElementById(`${uid}-message`)?.focus();
      return;
    }
    if (next.name) {
      document.getElementById(`${uid}-from`)?.focus();
      return;
    }
    const text = t('blessWhatsAppMessage', { ...names, message: message.trim(), name: name.trim() });
    const url = `https://wa.me/${wedding.blessingsWhatsApp.number}?text=${encodeURIComponent(text)}`;
    // A new tab keeps the invitation open behind WhatsApp; if that is blocked, go straight there.
    const opened = window.open(url, '_blank', 'noopener,noreferrer');
    if (!opened) window.location.href = url;
    setThanks(name.trim());
  };

  return (
    <section className="bless-card paper-card" aria-labelledby={`${uid}-title`}>
      <h2 id={`${uid}-title`} className="reply-card__title">
        {t('blessTitle')}
      </h2>

      <form className="bless-card__form" onSubmit={onSubmit} noValidate>
        <div className="field">
          <label className="sr-only" htmlFor={`${uid}-message`}>
            {t('blessLabel')}
          </label>
          <textarea
            id={`${uid}-message`}
            className="bless-card__paper"
            rows={6}
            maxLength={blessingSettings.maxLength}
            placeholder={t('blessPlaceholder', names)}
            value={message}
            aria-invalid={!!errors.message}
            aria-describedby={`${uid}-count${errors.message ? ` ${uid}-message-error` : ''}`}
            onChange={(e) => {
              setMessage(e.target.value);
              setThanks(null);
            }}
          />
          <p id={`${uid}-count`} className="field__hint bless-card__count">
            {t('blessCount', { count: num(left) })}
          </p>
          {errors.message && (
            <p id={`${uid}-message-error`} className="field__error" role="alert">
              {t('blessEmpty')}
            </p>
          )}
        </div>

        <div className="field">
          <label className="field__label" htmlFor={`${uid}-from`}>
            {t('blessFrom')}
          </label>
          <input
            id={`${uid}-from`}
            className="input bless-card__from"
            type="text"
            autoComplete="name"
            placeholder={t('blessFromPlaceholder')}
            value={name}
            maxLength={blessingSettings.maxNameLength}
            aria-invalid={!!errors.name}
            onChange={(e) => setName(e.target.value)}
          />
          {errors.name && (
            <p className="field__error" role="alert">
              {t('blessNameError')}
            </p>
          )}
        </div>

        <button type="submit" className="btn btn--primary bless-card__send">
          <Send />
          {t('blessSend')}
        </button>

        <div aria-live="polite">
          {thanks && (
            <div className="bless-card__thanks">
              <Heart />
              <div>
                <p>{t('blessThanks', { name: thanks })}</p>
                <p className="field__hint">{t('blessWhatsAppNote')}</p>
              </div>
            </div>
          )}
        </div>
      </form>

    </section>
  );
}
