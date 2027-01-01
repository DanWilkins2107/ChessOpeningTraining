import type { RowEdit } from '../../../../../../../../shared/RowEdit/RowEdit';
import type { NamingForm } from '../../../../shared/NamingForm/NamingForm';

export type FolderTreeRowState = {
  expanded?: boolean;
  editing?: RowEdit;
  namingForm?: NamingForm;
};
