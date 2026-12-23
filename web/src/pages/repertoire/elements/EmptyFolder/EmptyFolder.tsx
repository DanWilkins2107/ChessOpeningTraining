import './EmptyFolder.css';

export function EmptyFolder({ folderId }: { folderId: string }) {
  return (
    <li
      className="empty-folder"
      data-tree-row="empty_folder"
      data-tree-id={folderId}
    >
      No move trees yet
    </li>
  );
}
