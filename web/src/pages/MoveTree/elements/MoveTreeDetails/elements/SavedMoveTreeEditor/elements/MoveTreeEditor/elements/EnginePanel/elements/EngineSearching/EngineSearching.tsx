import { EngineDownload } from './elements/EngineDownload/EngineDownload';
import { EngineStatusLoading } from './elements/EngineStatusLoading/EngineStatusLoading';

type EngineSearchingProps = { loaded: boolean };

// Stands in for the score until the search finds its first line.
export function EngineSearching({ loaded }: EngineSearchingProps) {
  return loaded ? (
    <EngineStatusLoading />
  ) : (
    // TODO b6ee6aec 2027-02-25: replace with the real download progress.
    <EngineDownload percent={42} />
  );
}
