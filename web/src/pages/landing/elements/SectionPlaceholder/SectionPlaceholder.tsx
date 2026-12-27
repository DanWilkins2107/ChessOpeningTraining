import type { RatingLevel } from '../../router.constants';
import './SectionPlaceholder.css';

type SectionPlaceholderProps = {
  section: string;
  level?: RatingLevel;
};

export function SectionPlaceholder({
  section,
  level,
}: SectionPlaceholderProps) {
  return (
    <>
      <h2>Placeholder</h2>
      <p className="section-placeholder-note">
        {section}, {level ? `${level.label} version` : 'general version'}
      </p>
    </>
  );
}
