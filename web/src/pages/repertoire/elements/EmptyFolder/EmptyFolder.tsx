import './EmptyFolder.css';

export function EmptyFolder({ folderId }: { folderId: string }) {
  return (
    <li
      className="empty-folder"
      data-drag-row
      data-kind="empty"
      data-parent={folderId}
    >
      No move trees yet
    </li>
  );
}
