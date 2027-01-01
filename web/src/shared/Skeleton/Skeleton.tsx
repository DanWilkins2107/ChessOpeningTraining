import './Skeleton.css';

type SkeletonProps = {
  tone?: 'surface' | 'onColour';
  /** Sets the size and shape. */
  className: string;
};

export function Skeleton({ tone = 'surface', className }: SkeletonProps) {
  const toneClass = {
    surface: 'skeleton',
    onColour: 'skeleton skeleton-on-colour',
  }[tone];

  return <span className={`${toneClass} ${className}`} />;
}
