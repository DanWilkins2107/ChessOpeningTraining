import type { ReactNode } from 'react';
import './TreeList.css';

export function TreeList({ children }: { children: ReactNode }) {
  return <ul className="tree-list">{children}</ul>;
}
