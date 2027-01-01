import { createContext, type Dispatch, type SetStateAction } from 'react';
import type { FolderRowState } from '../FolderRowState/FolderRowState';

export const FolderRowsContext = createContext<{
  rowStates: Record<string, FolderRowState>;
  setRowStates: Dispatch<SetStateAction<Record<string, FolderRowState>>>;
  keptIds: ReadonlySet<string>;
} | null>(null);
