import { createContext, type Dispatch, type SetStateAction } from 'react';
import type { FolderTreeRowState } from '../FolderTreeRowState/FolderTreeRowState';

export const FolderTreeRowsContext = createContext<{
  rowStates: Record<string, FolderTreeRowState>;
  setRowStates: Dispatch<SetStateAction<Record<string, FolderTreeRowState>>>;
  keptIds: ReadonlySet<string>;
} | null>(null);
