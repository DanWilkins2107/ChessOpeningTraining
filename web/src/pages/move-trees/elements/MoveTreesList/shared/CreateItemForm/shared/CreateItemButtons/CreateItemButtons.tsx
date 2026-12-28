import { Button } from '../../../../../../../../shared/Button/Button';

type CreateItemButtonsProps = {
  name: string;
  pending: boolean;
  onCancel: () => void;
};

export function CreateItemButtons({
  name,
  pending,
  onCancel,
}: CreateItemButtonsProps) {
  return (
    <>
      <Button disabled={pending} variant="secondary" onClick={onCancel}>
        Cancel
      </Button>
      <Button disabled={pending || name.trim() === ''}>Create</Button>
    </>
  );
}
