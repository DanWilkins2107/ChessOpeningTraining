import { LoadBoundary } from '../../../../shared/LoadBoundary/LoadBoundary';
import { HomeStatusCard } from './elements/HomeStatusCard/HomeStatusCard';
import { HomeStatusLoadError } from './elements/HomeStatusLoadError/HomeStatusLoadError';
import { HomeStatusLoading } from './elements/HomeStatusLoading/HomeStatusLoading';
import { HomeStatusPrefetch } from './elements/HomeStatusPrefetch/HomeStatusPrefetch';

export function HomeStatus() {
  return (
    <LoadBoundary Loading={HomeStatusLoading} LoadError={HomeStatusLoadError}>
      <HomeStatusPrefetch>
        <HomeStatusCard />
      </HomeStatusPrefetch>
    </LoadBoundary>
  );
}
