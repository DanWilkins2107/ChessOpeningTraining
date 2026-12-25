import type { ReactNode } from 'react';
import './TreeList.css';

// The top level's rows of folders and move trees.
export function TreeList({ children }: { children: ReactNode }) {
  return <ul className="tree-list">{children}</ul>;
}
