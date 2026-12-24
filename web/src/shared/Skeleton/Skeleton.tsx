import './Skeleton.css';

const TONE_CLASS = {
  surface: 'skeleton',
  onColour: 'skeleton skeleton-on-colour',
} as const;

type SkeletonProps = {
  tone?: keyof typeof TONE_CLASS;
  /** Sets the size and shape. */
  className: string;
};

export function Skeleton({ tone = 'surface', className }: SkeletonProps) {
  return <span className={`${TONE_CLASS[tone]} ${className}`} />;
}
