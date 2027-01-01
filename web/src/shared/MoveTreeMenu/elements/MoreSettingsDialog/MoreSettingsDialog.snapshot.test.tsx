import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { MoreSettingsDialog } from './MoreSettingsDialog';

describe('MoreSettingsDialog', () => {
  it('matches snapshot', () => {
    const { container } = render(
      <MoreSettingsDialog
        name="Italian"
        movesToTrain={{ yourMoves: true, opponentsMoves: false }}
        onMovesToTrainChange={() => {}}
        onClose={() => {}}
      />,
    );
    expect(container).toMatchSnapshot();
  });
});
