import { CrashPage } from '../../shared/CrashPage/CrashPage';
import { PageFrame } from '../../shared/PageFrame/PageFrame';

export function AppCrash() {
  return (
    <PageFrame reloadDocument>
      <CrashPage />
    </PageFrame>
  );
}
