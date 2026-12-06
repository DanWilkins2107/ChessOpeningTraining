import './PanelEmptyState.css';

export function PanelEmptyState({
  title,
  hint,
}: {
  title: string;
  hint: string;
}) {
  return (
    <div className="panel-empty-state">
      <p className="panel-empty-state-title">{title}</p>
      <p className="panel-empty-state-hint">{hint}</p>
    </div>
  );
}
