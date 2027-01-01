import type { FolderTreeRowState } from '../../../../../../shared/FolderTreeRowState/FolderTreeRowState';

export const mustStayMounted = ({
  expanded,
  editing,
  namingForm,
}: FolderTreeRowState) => !!(expanded || editing || namingForm);
