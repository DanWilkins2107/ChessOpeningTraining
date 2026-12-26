import { CrashPage } from '../../shared/CrashPage/CrashPage';
import { PageFrame } from '../../shared/PageFrame/PageFrame';

// For when the header itself crashed, so it leaves out the nav.
export function AppCrash() {
  return (
    <PageFrame reloadDocument>
      <CrashPage />
    </PageFrame>
  );
}
