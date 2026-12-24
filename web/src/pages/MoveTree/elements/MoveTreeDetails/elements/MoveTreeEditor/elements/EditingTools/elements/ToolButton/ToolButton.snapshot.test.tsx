import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { ToolButton } from './ToolButton';

const Icon = ({ className }: { className: string }) => (
  <svg className={className} />
);

describe('ToolButton', () => {
  it.each([false, true])('matches snapshot with danger %s', (danger) => {
    const { container } = render(
      <ToolButton icon={Icon} disabled danger={danger}>
        Tool
      </ToolButton>,
    );
    expect(container).toMatchSnapshot();
  });
});
