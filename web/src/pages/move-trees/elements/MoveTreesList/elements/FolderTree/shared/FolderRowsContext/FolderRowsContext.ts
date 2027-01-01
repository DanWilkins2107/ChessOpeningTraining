import { createContext, type Dispatch, type SetStateAction } from 'react';
import type { FolderRowState } from '../FolderRowState/FolderRowState';

export const FolderRowsContext = createContext<{
  rows: Record<string, FolderRowState>;
  setRows: Dispatch<SetStateAction<Record<string, FolderRowState>>>;
  kept: ReadonlySet<string>;
} | null>(null);
