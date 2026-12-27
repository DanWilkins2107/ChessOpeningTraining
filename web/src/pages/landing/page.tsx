import { useRef } from 'react';
import { Navigate } from 'react-router-dom';
import { prefersReducedMotion } from '../../shared/prefersReducedMotion/prefersReducedMotion';
import { useUser } from '../../shared/useUser/useUser';
import { REPERTOIRE_ROUTE_PATH } from '../repertoire/router.constants';
import { ClosingSection } from './elements/ClosingSection/ClosingSection';
import { HowItWorks } from './elements/HowItWorks/HowItWorks';
import { RatingPicker } from './elements/RatingPicker/RatingPicker';
import { SectionPlaceholder } from './elements/SectionPlaceholder/SectionPlaceholder';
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
        <SectionPlaceholder section="Top section" level={level} heading="h1" />
      </section>
      <RatingPicker picked={level !== undefined} onPick={scrollToWhy} />
      <section ref={whySection} className="landing-section">
        <SectionPlaceholder section="Why should you use ___" level={level} />
      </section>
      <HowItWorks />
      <ClosingSection />
    </>
  );
}
