import type { RatingLevel } from '../../router.constants';
import './SectionPlaceholder.css';

type SectionPlaceholderProps = {
  section: string;
  level?: RatingLevel;
  heading?: 'h1' | 'h2';
};

export function SectionPlaceholder({
  section,
  level,
  heading: Heading = 'h2',
}: SectionPlaceholderProps) {
  return (
    <>
      <Heading>Placeholder</Heading>
      <p className="section-placeholder-note">
        {section}, {level ? `${level.label} version` : 'general version'}
      </p>
    </>
  );
}
