import { CreateItemButtons } from '../../../../../CreateItemButtons/CreateItemButtons';
import { DialogActions } from '../../../../../../../../../../../../shared/DialogActions/DialogActions';
import { ErrorMessage } from '../../../../../../../../../../../../shared/ErrorMessage/ErrorMessage';
import './SheetFooter.css';

type SheetFooterProps = {
  name: string;
  pending: boolean;
  error?: string;
  createLabel?: string;
  onCancel: () => void;
};

export function SheetFooter({
  name,
  pending,
  error,
  createLabel,
  onCancel,
}: SheetFooterProps) {
  return (
    <div className="sheet-footer">
      {error && <ErrorMessage>{error}</ErrorMessage>}
      <DialogActions>
        <CreateItemButtons
          name={name}
          pending={pending}
          createLabel={createLabel}
          onCancel={onCancel}
        />
      </DialogActions>
    </div>
  );
}
