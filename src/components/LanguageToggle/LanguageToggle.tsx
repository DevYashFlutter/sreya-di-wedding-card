import { useLanguage } from '../../hooks/useLanguage';
import { Languages } from '../Icons/Icons';

/** Switches the whole invitation between English and Bengali. */
export function LanguageToggle() {
  const { lang, toggle, t } = useLanguage();
  return (
    <button type="button" className="lang-toggle" onClick={toggle} aria-label={t('langToggleLabel')}>
      <Languages />
      <span className={lang === 'en' ? 'bn' : undefined} lang={lang === 'en' ? 'bn' : 'en'}>
        {lang === 'en' ? 'বাংলা' : 'English'}
      </span>
    </button>
  );
}
