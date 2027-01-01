import { render, screen } from '@testing-library/react';
import { expect, it } from 'vitest';
import { BarChart } from './BarChart';
import { registerToday } from '../../../../tests-shared/registerToday';

registerToday(2026, 12, 25);

it('names each day with its value', () => {
  // Given scores for two of the last three days
  render(
    <BarChart
      tone="ink"
      title="Daily test score"
      values={[70, null, 90]}
      unit="%"
    />,
  );

  // When the chart renders

  // Then each day says its own, oldest first
  expect(
    screen.getAllByRole('img').map((day) => day.getAttribute('aria-label')),
  ).toEqual([
    'Wednesday 23 December: 70%',
    'Thursday 24 December: None',
    'Friday 25 December: 90%',
  ]);
});

it.each([
  [undefined, '60'],
  [100, '100'],
])('with a max of %s, tops the axis at %s', (max, top) => {
  // Given a largest value of 54
  render(
    <BarChart
      tone="accent"
      title="Moves trained"
      values={[31, 54]}
      axisMax={max}
    />,
  );

  // When the chart renders

  // Then the axis ends there
  const ticks = screen.getAllByText(/^\d+$/, {
    selector: '.bar-chart-tick-label',
  });
  expect(ticks[ticks.length - 1]).toHaveTextContent(top);
});

it.each([
  [undefined, []],
  [100, ['0', '25', '50', '75', '100']],
])(
  'while loading with a max of %s, labels the axis %j and shows no values',
  (max, labels) => {
    // Given a chart whose values are still loading
    const { container } = render(
      <BarChart
        tone="ink"
        title="Daily test score"
        values={null}
        axisMax={max}
      />,
    );

    // When it renders

    // Then the last seven days show without values, over five lines
    expect(screen.getByText('Last 7 days')).toBeInTheDocument();
    expect(
      [...container.querySelectorAll('.bar-chart-day')].map(
        (day) => day.textContent,
      ),
    ).toEqual(['Sat', 'Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Today']);
    expect(screen.queryByRole('img')).not.toBeInTheDocument();
    expect(container.querySelectorAll('.bar-chart-tick')).toHaveLength(5);
    expect(
      [...container.querySelectorAll('.bar-chart-tick-label')].map(
        (label) => label.textContent,
      ),
    ).toEqual(labels);
  },
);
