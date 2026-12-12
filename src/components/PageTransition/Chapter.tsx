import type { CSSProperties, ReactNode } from 'react';
import type { InvitationNavigation } from '../../hooks/useInvitationNavigation';
import { PageCorners } from '../Alpana/Alpana';

/** Props every chapter receives from the app shell. */
export interface ChapterProps {
  nav: InvitationNavigation;
  reducedMotion: boolean;
}

interface ChapterFrameProps {
  id: string;
  className?: string;
  children: ReactNode;
  /** Decorative layers placed behind the content (florals, petals…). */
  backdrop?: ReactNode;
}

/** A single page of the storybook, framed by alpana corners. */
export function ChapterFrame({ id, className, children, backdrop }: ChapterFrameProps) {
  return (
    <section className={`chapter ${className ?? ''}`} aria-labelledby={`${id}-title`}>
      <PageCorners />
      {backdrop}
      <div className="chapter__inner">{children}</div>
    </section>
  );
}

/** The chapter's main heading; receives focus when the page turns. */
export function ChapterHeading({
  id,
  className,
  children,
  style,
}: {
  id: string;
  className?: string;
  children: ReactNode;
  style?: CSSProperties;
}) {
  return (
    <h1 id={`${id}-title`} className={`chapter__heading ${className ?? ''}`} tabIndex={-1} data-chapter-heading style={style}>
      {children}
    </h1>
  );
}
