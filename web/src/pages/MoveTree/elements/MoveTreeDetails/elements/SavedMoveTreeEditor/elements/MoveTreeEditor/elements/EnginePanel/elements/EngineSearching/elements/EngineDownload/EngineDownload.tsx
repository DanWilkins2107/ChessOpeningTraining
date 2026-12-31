import { EngineRow } from '../../../../shared/EngineRow/EngineRow';
import './EngineDownload.css';

type EngineDownloadProps = { percent: number };

export function EngineDownload({ percent }: EngineDownloadProps) {
  return (
    <EngineRow
      value={`${percent}%`}
      label="Downloading engine"
      bar={
        <progress
          className="engine-download-bar"
          value={percent}
          max={100}
          aria-label="Downloading engine"
        />
      }
    />
  );
}
