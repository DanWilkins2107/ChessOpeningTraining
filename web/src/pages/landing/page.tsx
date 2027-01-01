import { type ReactNode, useRef } from 'react';
import { Navigate } from 'react-router-dom';
import { prefersReducedMotion } from '../../shared/prefersReducedMotion/prefersReducedMotion';
import { useUser } from '../../shared/useUser/useUser';
import { MOVE_TREES_ROUTE_PATH } from '../move-trees/router.constants';
import { ClosingSection } from './elements/ClosingSection/ClosingSection';
import { DailyTestSection } from './elements/DailyTestSection/DailyTestSection';
import { RatingPicker } from './elements/RatingPicker/RatingPicker';
import { SectionPlaceholder } from './elements/SectionPlaceholder/SectionPlaceholder';
import { TopSection } from './elements/TopSection/TopSection';
import { TrainSection } from './elements/TrainSection/TrainSection';
import { WhyNewToChess } from './elements/WhyNewToChess/WhyNewToChess';
import { WhyUnder800 } from './elements/WhyUnder800/WhyUnder800';
import type { RatingLevel } from './router.constants';
import './page.css';

const WHY_SECTIONS: Partial<Record<string, ReactNode>> = {
  '/new-to-chess': <WhyNewToChess />,
  '/under-800': <WhyUnder800 />,
};

export function Landing({ level }: { level?: RatingLevel }) {
  const user = useUser();
  const whySection = useRef<HTMLElement>(null);

  if (user === undefined) return null;
  if (user) return <Navigate to={MOVE_TREES_ROUTE_PATH} replace />;

  const scrollToWhy = () =>
    whySection.current?.scrollIntoView({
      behavior: prefersReducedMotion() ? 'auto' : 'smooth',
    });

  return (
    <>
      <TopSection />
      <RatingPicker picked={level !== undefined} onPick={scrollToWhy} />
      <section ref={whySection} className="landing-section">
        {(level && WHY_SECTIONS[level.path]) ?? (
          // TODO b78f8c3e 2027-02-25: replace with the real "Why" section.
          <SectionPlaceholder section="Why should you use ___" level={level} />
        )}
      </section>
      <TrainSection />
      <DailyTestSection level={level} />
      <section className="landing-section">
        {/* TODO ccc1cb9a 2027-02-25: replace with the real sections. */}
        <SectionPlaceholder section="Rest of the page" level={level} />
      </section>
      <ClosingSection />
    </>
  );
}
