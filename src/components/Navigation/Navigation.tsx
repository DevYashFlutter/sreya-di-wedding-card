import type { TranslationKey } from '../../data/translations';
import type { InvitationNavigation } from '../../hooks/useInvitationNavigation';
import { useLanguage } from '../../hooks/useLanguage';
import { ChevronLeft, ChevronRight } from '../Icons/Icons';
import { ProgressIndicator } from '../ProgressIndicator/ProgressIndicator';
import './Navigation.css';

interface Props {
  nav: InvitationNavigation;
  chapterKeys: TranslationKey[];
}

/** Bottom page-turn controls: large, thumb-friendly, no conventional menu. */
export function Navigation({ nav, chapterKeys }: Props) {
  const { t } = useLanguage();
  return (
    <footer className="bottombar">
      <button
        type="button"
        className="btn btn--ghost nav-btn"
        onClick={nav.previous}
        disabled={!nav.canGoBack}
        aria-label={t('navPrevious')}
      >
        <ChevronLeft />
        <span className="nav-btn__label">{t('navPrevious')}</span>
      </button>

      <ProgressIndicator nav={nav} chapterKeys={chapterKeys} />

      <button
        type="button"
        className="btn btn--primary nav-btn"
        onClick={nav.next}
        disabled={!nav.canGoForward}
        aria-label={t('navNext')}
      >
        <span className="nav-btn__label">{t('navNext')}</span>
        <ChevronRight />
      </button>
    </footer>
  );
}
