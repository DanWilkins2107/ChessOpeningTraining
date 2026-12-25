import { fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, expect, it, vi } from 'vitest';
import type { RepertoireMoveTree } from '../../../../../../../../shared/RepertoireMoveTree/RepertoireMoveTree';
import { buildRepertoireMoveTree } from '../../../../../../../../shared/RepertoireMoveTree/RepertoireMoveTree.builder.test';
import { useFlip } from './useFlip';

const flipJobava = buildRepertoireMoveTree({ id: 't1', name: 'Jobava' });
const flipScotch = buildRepertoireMoveTree({ id: 't2', name: 'Scotch' });
const flipSicilian = buildRepertoireMoveTree({ id: 't3', name: 'Sicilian' });

let reducedMotion = false;

beforeEach(() => {
  // mock-reason: jsdom lays nothing out; each row is 40px tall, 10px in, and
  // stacked in document order.
  vi.spyOn(HTMLElement.prototype, 'getBoundingClientRect').mockImplementation(
    function (this: HTMLElement) {
      const index = [...(this.parentElement?.children ?? [])].indexOf(this);
      return new DOMRect(10, index * 40, 300, 40);
    },
  );
  // jsdom has no media queries or Web Animations.
  window.matchMedia = (query) =>
    // as-reason: the slide only reads matches.
    ({ matches: reducedMotion && query.includes('reduce') }) as MediaQueryList;
  Element.prototype.animate = vi.fn();
});

afterEach(() => {
  vi.restoreAllMocks();
  reducedMotion = false;
});

function FlipList({ moveTrees }: { moveTrees: RepertoireMoveTree[] }) {
  const noteRows = useFlip([], moveTrees);
  return (
    <ul onClick={noteRows}>
      {moveTrees.map(({ id, name }) => (
        <li key={id} data-tree-row="move_tree" data-tree-id={id}>
          {name}
        </li>
      ))}
    </ul>
  );
}

const slides = () =>
  vi
    .mocked(Element.prototype.animate)
    // as-reason: contexts are typed unknown, but animate is called on rows.
    .mock.contexts.map((row) => (row as HTMLElement).textContent);

it('slides rows that moved from where they were noted', () => {
  // Given Jobava, Scotch and Sicilian, with their rows noted
  const { rerender } = render(
    <FlipList moveTrees={[flipJobava, flipScotch, flipSicilian]} />,
  );
  fireEvent.click(screen.getByRole('list'));

  // When Sicilian moves to the top
  rerender(<FlipList moveTrees={[flipSicilian, flipJobava, flipScotch]} />);

  // Then all three slide from their old places to their new ones
  expect(slides()).toEqual(['Sicilian', 'Jobava', 'Scotch']);
  expect(Element.prototype.animate).toHaveBeenCalledWith(
    [{ transform: 'translate(0px, 80px)' }, { transform: 'none' }],
    { duration: 200, easing: 'cubic-bezier(0.2, 0, 0, 1)' },
  );
});

it('leaves rows that stayed put or are new', () => {
  // Given Jobava and Scotch, with their rows noted
  const { rerender } = render(
    <FlipList moveTrees={[flipJobava, flipScotch]} />,
  );
  fireEvent.click(screen.getByRole('list'));

  // When Sicilian joins between them
  rerender(<FlipList moveTrees={[flipJobava, flipSicilian, flipScotch]} />);

  // Then only Scotch slides
  expect(slides()).toEqual(['Scotch']);
});

it('slides nothing unless the rows were noted first', () => {
  // Given Jobava then Scotch
  const { rerender } = render(
    <FlipList moveTrees={[flipJobava, flipScotch]} />,
  );

  // When they swap without being noted
  rerender(<FlipList moveTrees={[flipScotch, flipJobava]} />);

  // Then nothing slides
  expect(Element.prototype.animate).not.toHaveBeenCalled();
});

it('slides nothing for someone who prefers reduced motion', () => {
  // Given reduced motion, and Jobava then Scotch noted
  reducedMotion = true;
  const { rerender } = render(
    <FlipList moveTrees={[flipJobava, flipScotch]} />,
  );
  fireEvent.click(screen.getByRole('list'));

  // When they swap
  rerender(<FlipList moveTrees={[flipScotch, flipJobava]} />);

  // Then nothing slides
  expect(Element.prototype.animate).not.toHaveBeenCalled();
});
