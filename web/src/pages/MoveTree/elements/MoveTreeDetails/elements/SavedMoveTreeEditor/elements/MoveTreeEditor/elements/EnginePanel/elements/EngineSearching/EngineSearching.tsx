import { EngineDownload } from './elements/EngineDownload/EngineDownload';
import { EngineStatusLoading } from './elements/EngineStatusLoading/EngineStatusLoading';

type EngineSearchingProps = { downloadPercent: number | null };

export function EngineSearching({ downloadPercent }: EngineSearchingProps) {
  return downloadPercent === null ? (
    <EngineStatusLoading />
  ) : (
    <EngineDownload percent={downloadPercent} />
  );
}
