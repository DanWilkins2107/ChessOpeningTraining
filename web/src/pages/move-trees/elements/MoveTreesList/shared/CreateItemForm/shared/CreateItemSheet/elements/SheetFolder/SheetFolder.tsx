import './SheetFolder.css';

type SheetFolderProps = { id: string; name?: string };

export function SheetFolder({ id, name }: SheetFolderProps) {
  if (!name) return null;
  return (
    <p id={id} className="sheet-folder">
      In <strong>{name}</strong>
    </p>
  );
}
