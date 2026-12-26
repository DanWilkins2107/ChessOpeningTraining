import { Outlet } from 'react-router-dom';
import { PageFrame } from '../../shared/PageFrame/PageFrame';
import { HeaderNav } from './elements/HeaderNav/HeaderNav';

export function RootLayout() {
  return (
    <PageFrame nav={<HeaderNav />}>
      <Outlet />
    </PageFrame>
  );
}
