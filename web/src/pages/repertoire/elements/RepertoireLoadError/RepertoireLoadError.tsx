import { ErrorMessage } from '../../../../shared/ErrorMessage/ErrorMessage';
import { RepertoireHeader } from '../../shared/RepertoireHeader/RepertoireHeader';

export function RepertoireLoadError() {
  return (
    <>
      <RepertoireHeader />
      <ErrorMessage>Couldn't load your repertoire</ErrorMessage>
    </>
  );
}
