const STEPS = [
  { id: 'welcome', name: 'Welcome' },
  { id: 'pick', name: 'Pick' },
  { id: 'build', name: 'Build' },
  { id: 'train', name: 'Train' },
  { id: 'done', name: 'Keep it' },
] as const;

export type StepId = (typeof STEPS)[number]['id'];

const stateOf = (index: number, at: number) => {
  if (index < at) return 'done';
  return index === at ? 'current' : 'next';
};

type StepsProps = { current: StepId; onBack?: () => void };

export function Steps({ current, onBack }: StepsProps) {
  const at = STEPS.findIndex(({ id }) => id === current);
  return (
    <div className="gs-steps">
      <button
        type="button"
        className="gs-back"
        onClick={onBack}
        disabled={!onBack}
      >
        ← Back
      </button>
      <ol className="gs-steps-list" aria-label="Your progress">
        {STEPS.map(({ id, name }, i) => (
          <li
            key={id}
            data-state={stateOf(i, at)}
            aria-current={i === at ? 'step' : undefined}
          >
            <span>{name}</span>
          </li>
        ))}
      </ol>
      <span className="gs-steps-count">
        {at + 1} of {STEPS.length}
      </span>
    </div>
  );
}
