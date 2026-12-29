import { Outlet, useNavigation } from 'react-router-dom';
import { PageLoadingBar } from '../../shared/PageLoadingBar/PageLoadingBar';
import { PageFrame } from '../../shared/PageFrame/PageFrame';
import { HeaderNav } from './elements/HeaderNav/HeaderNav';

export function RootLayout() {
  const { state } = useNavigation();

  return (
    <PageFrame nav={<HeaderNav />}>
      {state === 'loading' && <PageLoadingBar />}
      <Outlet />
    </PageFrame>
  );
}
