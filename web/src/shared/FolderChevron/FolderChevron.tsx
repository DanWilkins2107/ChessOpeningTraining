import './FolderChevron.css';

export function FolderChevron({ open }: { open: boolean }) {
  return (
    <svg
      className={open ? 'folder-chevron folder-chevron-open' : 'folder-chevron'}
      viewBox="0 0 24 24"
      aria-hidden="true"
    >
      <path d="M9 6l6 6-6 6" />
    </svg>
  );
}
