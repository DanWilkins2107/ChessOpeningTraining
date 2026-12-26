import { LoadBoundary } from '../../shared/LoadBoundary/LoadBoundary';
import { HomeCards } from './elements/HomeCards/HomeCards';
import { RepertoireList } from './elements/RepertoireList/RepertoireList';
import { RepertoireLoadError } from './elements/RepertoireLoadError/RepertoireLoadError';
import { RepertoireLoading } from './elements/RepertoireLoading/RepertoireLoading';
import type { ReactNode } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Checklist } from './guide/Checklist';
import { FirstLine } from './guide/FirstLine';
import { Openings } from './guide/Openings';
import { Tour } from './guide/Tour';
import './page.css';
import './guide/guide.css';

// Prototype: /repertoire?guide=checklist, openings, first-line or tour.
const GUIDES: Record<string, () => ReactNode> = {
  checklist: Checklist,
  openings: Openings,
  'first-line': FirstLine,
  tour: Tour,
};

export function Repertoire() {
  const Guide = GUIDES[useSearchParams()[0].get('guide') ?? ''];
  if (Guide) return <Guide />;

  return (
    <div className="repertoire-page">
      <h1 className="repertoire-page-heading">Home</h1>
      <div className="repertoire-cards">
        <HomeCards />
      </div>
      <section className="repertoire">
        <LoadBoundary
          Loading={RepertoireLoading}
          LoadError={RepertoireLoadError}
        >
          <RepertoireList />
        </LoadBoundary>
      </section>
    </div>
  );
}
