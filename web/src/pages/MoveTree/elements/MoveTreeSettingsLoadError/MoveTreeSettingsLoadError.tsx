import { BoardSettingsLoadError } from '../../../../shared/BoardSettingsLoadError/BoardSettingsLoadError';
import { MoveTreeLayout } from '../../shared/MoveTreeLayout/MoveTreeLayout';

export function MoveTreeSettingsLoadError() {
  return (
    <MoveTreeLayout>
      <BoardSettingsLoadError />
    </MoveTreeLayout>
  );
}
