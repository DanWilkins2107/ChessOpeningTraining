import { render, screen } from '@testing-library/react';
import { expect, it } from 'vitest';
import { EngineStatus } from './EngineStatus';

const statusFill = (container: HTMLElement) =>
  container.querySelector('.engine-status-fill');

it('shows how far the search has got towards its limit', () => {
  const { container } = render(
    <EngineStatus
      score={{ centipawns: 34 }}
      depth={15}
      maxDepth={30}
      searching
    />,
  );

  expect(screen.getByText(/^Depth/)).toHaveTextContent('Depth 15/30');
  expect(statusFill(container)).toHaveStyle({ width: '50%' });
  expect(statusFill(container)).toHaveClass('engine-status-fill-searching');
});

it('shows only the depth reached when there is no limit', () => {
  const { container } = render(
    <EngineStatus
      score={{ centipawns: 34 }}
      depth={15}
      maxDepth={null}
      searching={false}
    />,
  );

  expect(screen.getByText(/^Depth/)).toHaveTextContent(/^Depth 15$/);
  expect(statusFill(container)).toHaveStyle({ width: '100%' });
  expect(statusFill(container)).not.toHaveClass('engine-status-fill-searching');
});

it('puts the score in the colour of whoever is ahead', () => {
  const status = (centipawns: number) => (
    <EngineStatus
      score={{ centipawns }}
      depth={1}
      maxDepth={30}
      searching={false}
    />
  );
  const { rerender } = render(status(34));
  expect(screen.getByText('+0.34')).not.toHaveClass(
    'engine-status-score-black',
  );

  rerender(status(-34));
  expect(screen.getByText('-0.34')).toHaveClass('engine-status-score-black');
});

it('shows the same download percentage in the score box and progress bar', () => {
  const { container } = render(<EngineStatus downloadPercent={65} />);

  expect(screen.getByText('65%')).toBeInTheDocument();
  expect(screen.getByText('Downloading engine')).toBeInTheDocument();
  expect(screen.getByRole('progressbar')).toHaveAttribute(
    'aria-valuenow',
    '65',
  );
  expect(statusFill(container)).toHaveStyle({ width: '65%' });
});
