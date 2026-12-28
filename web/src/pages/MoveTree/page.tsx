import { useParams } from 'react-router-dom';
import { BoardSettingsBoundary } from '../../shared/BoardSettingsBoundary/BoardSettingsBoundary';
import { LoadBoundary } from '../../shared/LoadBoundary/LoadBoundary';
import { z } from '../../z';
import { MoveTreeDetails } from './elements/MoveTreeDetails/MoveTreeDetails';
import { MoveTreeLoadError } from './elements/MoveTreeLoadError/MoveTreeLoadError';
import { MoveTreeSettingsLoadError } from './elements/MoveTreeSettingsLoadError/MoveTreeSettingsLoadError';
import { MoveTreeLoading } from './shared/MoveTreeLoading/MoveTreeLoading';
import { MoveTreeNotFound } from './shared/MoveTreeNotFound/MoveTreeNotFound';

const paramsSchema = z.object({ moveTreeId: z.uuid() });

export function MoveTree() {
  const params = paramsSchema.safeParse(useParams());

  return params.success ? (
    <BoardSettingsBoundary
      key={params.data.moveTreeId}
      Loading={MoveTreeLoading}
      LoadError={MoveTreeSettingsLoadError}
    >
      <LoadBoundary Loading={MoveTreeLoading} LoadError={MoveTreeLoadError}>
        <MoveTreeDetails moveTreeId={params.data.moveTreeId} />
      </LoadBoundary>
    </BoardSettingsBoundary>
  ) : (
    <MoveTreeNotFound />
  );
}
