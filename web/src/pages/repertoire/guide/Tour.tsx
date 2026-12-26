import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Button } from '../../../shared/Button/Button';
import { RepertoireCard } from '../../../shared/RepertoireCard/RepertoireCard';
import { EmptyRepertoire } from '../elements/RepertoireList/elements/EmptyRepertoire/EmptyRepertoire';
import { RepertoireHeader } from '../shared/RepertoireHeader/RepertoireHeader';
import { CreateForm, Editor, HomeWithTree, Train, plies } from './parts';
import type { Tree } from './parts';

const TRAINING_LINK = '.header-nav a[href="/train"]';
const STEPS = [
  {
    target: '.empty-repertoire-card .button',
    title: 'Start with a move tree',
    text: 'It holds one opening, played as one colour.',
  },
  {
    target: '.naming-row',
    title: 'Name it and pick your side',
    text: 'The arrows switch between White and Black.',
  },
  {
    target: '.move-tree-editor-board .board',
    title: 'Play the moves for both sides',
    text: 'Your move, then the reply you expect. Add at least three to go on.',
  },
  {
    target: '.move-tree-layout-panel',
    title: 'See what others play',
    text: 'Book lists the most common moves here. Pick one to add it.',
  },
  {
    target: TRAINING_LINK,
    title: 'Now train it',
    text: 'Open Training to play your moves back from memory.',
  },
];

// D: today's real screens, with pointers to the next thing to press.
export function Tour() {
  const [step, setStep] = useState(0);
  const [on, setOn] = useState(true);
  const [tree, setTree] = useState<Tree>();
  const [page, setPage] = useState<'home' | 'editor' | 'train' | 'end'>('home');

  // The header link leaves this page, so the tour's last step catches it.
  useEffect(() => {
    if (step !== 4) return;
    const catchClick = (event: MouseEvent) => {
      if (!(event.target as Element).closest(TRAINING_LINK)) return;
      event.preventDefault();
      event.stopPropagation();
      setPage('train');
      setStep(5);
    };
    document.addEventListener('click', catchClick, true);
    return () => document.removeEventListener('click', catchClick, true);
  }, [step]);

  const next = () => {
    if (step === 2)
      [...document.querySelectorAll<HTMLElement>('[role=tab]')]
        .find((tab) => tab.textContent === 'Book')
        ?.click();
    setStep(step + 1);
  };
  const pointer = on && step < STEPS.length && (
    <Pointer
      key={step}
      step={step}
      onSkip={() => setOn(false)}
      onNext={step === 2 || step === 3 ? next : undefined}
      nextDisabled={step === 2 && plies(tree?.moves ?? []) < 3}
    />
  );

  if (page === 'end' && tree) return <HomeWithTree tree={tree} />;
  if (page === 'train' && tree)
    return (
      <Train
        tree={tree}
        done={
          <Button disabled={false} onClick={() => setPage('end')}>
            Go to Home
          </Button>
        }
      />
    );
  if (page === 'editor' && tree)
    return (
      <>
        <Editor tree={tree} onMoves={(moves) => setTree({ ...tree, moves })} />
        {pointer}
      </>
    );
  return (
    <div className="repertoire">
      <RepertoireHeader />
      {step === 0 ? (
        <EmptyRepertoire
          onCreateMoveTree={() => setStep(1)}
          onCreateFolder={() => {}}
        />
      ) : (
        <RepertoireCard>
          <CreateForm
            onCancel={() => setStep(0)}
            onCreate={(created) => {
              setTree(created);
              setPage('editor');
              setStep(2);
            }}
          />
        </RepertoireCard>
      )}
      {pointer}
    </div>
  );
}

const GAP = 14;

// Below the target if it fits, else beside it, else along the bottom.
function placeBeside(rect: DOMRect, box: DOMRect) {
  const width = document.documentElement.clientWidth;
  const height = window.innerHeight;
  const clamp = (value: number, max: number) =>
    Math.max(GAP, Math.min(value, max - GAP));
  const centred = clamp(
    rect.left + rect.width / 2 - box.width / 2,
    width - box.width,
  );
  if (rect.bottom + 2 * GAP + box.height < height)
    return { left: centred, top: rect.bottom + GAP };
  const top = clamp(rect.top + rect.height / 4, height - box.height);
  if (rect.right + 2 * GAP + box.width < width)
    return { left: rect.right + GAP, top };
  if (rect.left - 2 * GAP - box.width > 0)
    return { left: rect.left - GAP - box.width, top };
  return { left: centred, top: height - box.height - GAP };
}

function Pointer({
  step,
  onSkip,
  onNext,
  nextDisabled,
}: {
  step: number;
  onSkip: () => void;
  onNext?: () => void;
  nextDisabled: boolean;
}) {
  const { target, title, text } = STEPS[step]!;
  const spot = useRef<HTMLDivElement>(null);
  const card = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    document.querySelector(target)?.scrollIntoView({ block: 'nearest' });
    let frame = 0;
    const follow = () => {
      const rect = document.querySelector(target)?.getBoundingClientRect();
      if (rect && spot.current && card.current) {
        Object.assign(spot.current.style, {
          left: `${rect.left - 6}px`,
          top: `${rect.top - 6}px`,
          width: `${rect.width + 12}px`,
          height: `${rect.height + 12}px`,
        });
        const at = placeBeside(rect, card.current.getBoundingClientRect());
        card.current.style.left = `${at.left}px`;
        card.current.style.top = `${at.top}px`;
      }
      frame = requestAnimationFrame(follow);
    };
    follow();
    return () => cancelAnimationFrame(frame);
  }, [target]);

  return (
    <>
      <div ref={spot} className="guide-spot" />
      <div ref={card} className="guide-pointer" role="status">
        <p className="guide-pointer-count">
          {step + 1} of {STEPS.length}
        </p>
        <h2>{title}</h2>
        <p>{text}</p>
        <div className="guide-pointer-actions">
          <button className="guide-link" onClick={onSkip}>
            Skip tour
          </button>
          {onNext && (
            <Button disabled={nextDisabled} onClick={onNext}>
              Next
            </Button>
          )}
        </div>
      </div>
    </>
  );
}
