import type { ChapterProps } from '../../components/PageTransition/Chapter';
import { ProfileChapter } from '../ProfileChapter';

/** CHAPTER 04 — Meet the groom (a mirror of the bride's page, equal in weight). */
export function GroomFamily(_props: ChapterProps) {
  return <ProfileChapter who="groom" />;
}
