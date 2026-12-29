import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { move } from '../../../../../../../../../../tests-shared/moveNode';
import { editorState } from '../../../../../../../../tests-shared/editorState';
import { EditingTools } from './EditingTools';

describe('EditingTools', () => {
  it('matches snapshot', () => {
    const tree = [
      move('e4', move('c5'), { ...move('e5'), comment: 'The classical reply' }),
    ];
    const { container } = render(
      <EditingTools
        state={editorState(tree, ['e4', 'e5'])}
        setState={() => {}}
        visibility={{ open: true, onToggle: () => {} }}
        newTreeDialog={{
          open: false,
          onOpenChange: () => {},
          onRemoveFromLastMoveOf: async () => 'saved',
        }}
        moveTree={{
          name: 'Italian',
          side: 'white',
          start_fen: null,
          folder_id: null,
        }}
      />,
    );
    expect(container).toMatchSnapshot();
  });
});
