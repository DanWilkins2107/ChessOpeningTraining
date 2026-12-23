import './Skeleton.css';

type SkeletonProps = {
  className: string;
  /** Announced as the loading status. Left out, the skeleton is decorative. */
  label?: string;
};

export function Skeleton({ className, label }: SkeletonProps) {
  return (
    <span
      className={`skeleton ${className}`}
      role={label ? 'status' : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
    />
  );
}
