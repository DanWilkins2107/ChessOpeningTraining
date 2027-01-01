import type { RowEdit } from '../../../../../../../../shared/RowEdit/RowEdit';
import type { NamingRow } from '../../../../shared/NamingRow/NamingRow';

export type FolderRowState = {
  expanded?: boolean;
  editing?: RowEdit;
  form?: NamingRow;
};
