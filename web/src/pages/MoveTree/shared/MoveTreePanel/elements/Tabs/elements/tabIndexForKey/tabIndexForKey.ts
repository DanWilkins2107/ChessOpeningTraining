export function tabIndexForKey(key: string, selected: number, count: number) {
  switch (key) {
    case 'ArrowLeft':
      return (selected - 1 + count) % count;
    case 'ArrowRight':
      return (selected + 1) % count;
    case 'Home':
      return 0;
    case 'End':
      return count - 1;
    default:
      return null;
  }
}
