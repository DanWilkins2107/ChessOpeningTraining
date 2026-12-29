import { Button } from '../../../../../../../../shared/Button/Button';

type CreateItemButtonsProps = {
  name: string;
  pending: boolean;
  createLabel?: string;
  onCancel: () => void;
};

export function CreateItemButtons({
  name,
  pending,
  createLabel = 'Create',
  onCancel,
}: CreateItemButtonsProps) {
  return (
    <>
      <Button disabled={pending} variant="secondary" onClick={onCancel}>
        Cancel
      </Button>
      <Button disabled={pending || name.trim() === ''}>{createLabel}</Button>
    </>
  );
}
