import { EngineDownload } from './elements/EngineDownload/EngineDownload';
import { EngineStatusLoading } from './elements/EngineStatusLoading/EngineStatusLoading';

type EngineSearchingProps = { downloadPercent: number | null };

// Stands in for the score until the search finds its first line.
export function EngineSearching({ downloadPercent }: EngineSearchingProps) {
  return downloadPercent === null ? (
    <EngineStatusLoading />
  ) : (
    <EngineDownload percent={downloadPercent} />
  );
}
