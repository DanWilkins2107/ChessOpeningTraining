import { useRef } from 'react';
import { Navigate } from 'react-router-dom';
import { prefersReducedMotion } from '../../shared/prefersReducedMotion/prefersReducedMotion';
import { useUser } from '../../shared/useUser/useUser';
import { REPERTOIRE_ROUTE_PATH } from '../repertoire/router.constants';
import { ClosingSection } from './elements/ClosingSection/ClosingSection';
import { RatingPicker } from './elements/RatingPicker/RatingPicker';
import { SectionPlaceholder } from './elements/SectionPlaceholder/SectionPlaceholder';
import { Why800To1500 } from './elements/Why800To1500/Why800To1500';
import { WhyNewToChess } from './elements/WhyNewToChess/WhyNewToChess';
import type { RatingLevel } from './router.constants';
import './page.css';

export function Landing({ level }: { level?: RatingLevel }) {
  const user = useUser();
  const whySection = useRef<HTMLElement>(null);

  if (user === undefined) return null;
  if (user) return <Navigate to={REPERTOIRE_ROUTE_PATH} replace />;

  const scrollToWhy = () =>
    whySection.current?.scrollIntoView({
      behavior: prefersReducedMotion() ? 'auto' : 'smooth',
    });

  return (
    <>
      <section className="landing-section landing-top">
        {/* TODO f87968d2 2027-02-25: replace with the real top section. */}
        <SectionPlaceholder section="Top section" level={level} heading="h1" />
      </section>
      <RatingPicker picked={level !== undefined} onPick={scrollToWhy} />
      <section ref={whySection} className="landing-section">
        {level?.path === '/new-to-chess' ? (
          <WhyNewToChess />
        ) : level?.path === '/800-1500' ? (
          <Why800To1500 />
        ) : (
          // TODO b78f8c3e 2027-02-25: replace with the real "Why" section.
          <SectionPlaceholder section="Why should you use ___" level={level} />
        )}
      </section>
      <section className="landing-section">
        {/* TODO ccc1cb9a 2027-02-25: replace with the real sections. */}
        <SectionPlaceholder section="Rest of the page" level={level} />
      </section>
      <ClosingSection />
    </>
  );
}
