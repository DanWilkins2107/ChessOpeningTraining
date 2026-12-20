import { createBrowserRouter } from 'react-router-dom';
import { ProtectedLayout } from '../ProtectedLayout/ProtectedLayout';
import { PROTECTED_ROUTE_HANDLE } from '../routes/routes.constants';
import { ROOT_ROUTE_PATH } from '../../pages/router.constants';
import {
  REPERTOIRE_ROUTE_PATH,
  FOLDER_ROUTE_PATH,
} from '../../pages/repertoire/router.constants';
import { MOVE_TREE_ROUTE_PATH } from '../../pages/MoveTree/router.constants';
import { ACCOUNT_ROUTE_PATH } from '../../pages/account/router.constants';
import { RootLayout } from '../RootLayout/RootLayout';
import { Account } from '../../pages/account/page';
import { FORGOT_PASSWORD_ROUTE_PATH } from '../../pages/(auth)/forgot-password/router.constants';
import { SET_NEW_PASSWORD_ROUTE_PATH } from '../../pages/(auth)/set-new-password/router.constants';
import { SIGN_IN_ROUTE_PATH } from '../../pages/(auth)/sign-in/router.constants';
import { SIGN_UP_ROUTE_PATH } from '../../pages/(auth)/sign-up/router.constants';
import { ACCOUNT_EMAIL_ROUTE_PATH } from '../../pages/account/email/router.constants';
import { ChangeEmail } from '../../pages/account/email/page';
import { ChangePassword } from '../../pages/account/password/page';
import { ChangePasswordConfirmation } from '../../pages/account/password/confirmation/page';
import {
  CHANGE_PASSWORD_CONFIRMATION_ROUTE_PATH,
  CHANGE_PASSWORD_ROUTE_PATH,
} from '../../pages/account/password/router.constants';
import { DeleteAccount } from '../../pages/account/delete/page';
import { DELETE_ACCOUNT_ROUTE_PATH } from '../../pages/account/delete/router.constants';
import { ForgotPassword } from '../../pages/(auth)/forgot-password/page';
import { Home } from '../../pages/page';
import { NotFound } from '../../pages/(not-found)/page';
import { SetNewPassword } from '../../pages/(auth)/set-new-password/page';
import { SignIn } from '../../pages/(auth)/sign-in/page';
import { SignUp } from '../../pages/(auth)/sign-up/page';
import { Repertoire } from '../../pages/repertoire/page';
import { Folder } from '../../pages/repertoire/[folderId]/page';
import { MoveTree } from '../../pages/MoveTree/page';
import { MoveTreeEditor } from '../../pages/MoveTree/elements/MoveTreeEditor/MoveTreeEditor';
import {
  BUSY_LINE,
  BUSY_TREE,
  DEEP_LINE,
  DEEP_TREE,
  DEMO_LINE,
  DEMO_TREE,
} from '../../pages/MoveTree/elements/MoveTreeEditor/demoTree';

export const router = createBrowserRouter([
  {
    path: ROOT_ROUTE_PATH,
    element: <RootLayout />,
    children: [
      {
        element: <ProtectedLayout />,
        handle: PROTECTED_ROUTE_HANDLE,
        children: [
          { index: true, element: <Home /> },
          { path: ACCOUNT_ROUTE_PATH, element: <Account /> },
          { path: ACCOUNT_EMAIL_ROUTE_PATH, element: <ChangeEmail /> },
          {
            path: CHANGE_PASSWORD_ROUTE_PATH,
            element: <ChangePassword />,
            children: [
              {
                path: CHANGE_PASSWORD_CONFIRMATION_ROUTE_PATH,
                element: <ChangePasswordConfirmation />,
              },
            ],
          },
          { path: DELETE_ACCOUNT_ROUTE_PATH, element: <DeleteAccount /> },
          { path: REPERTOIRE_ROUTE_PATH, element: <Repertoire /> },
          { path: FOLDER_ROUTE_PATH, element: <Folder /> },
          { path: MOVE_TREE_ROUTE_PATH, element: <MoveTree /> },
        ],
      },
      {
        path: 'tree-demo/rows',
        element: (
          <MoveTreeEditor
            key="rows"
            name="Italian Game"
            side="white"
            initialTree={DEMO_TREE}
            initialLine={DEMO_LINE}
          />
        ),
      },
      {
        path: 'tree-demo/deep',
        element: (
          <MoveTreeEditor
            key="deep"
            name="Italian Game"
            side="white"
            initialTree={DEEP_TREE}
            initialLine={DEEP_LINE}
          />
        ),
      },
      {
        path: 'tree-demo/busy',
        element: (
          <MoveTreeEditor
            key="busy"
            name="Italian Game"
            side="white"
            initialTree={BUSY_TREE}
            initialLine={BUSY_LINE}
          />
        ),
      },
      { path: SIGN_IN_ROUTE_PATH, element: <SignIn /> },
      { path: SIGN_UP_ROUTE_PATH, element: <SignUp /> },
      { path: FORGOT_PASSWORD_ROUTE_PATH, element: <ForgotPassword /> },
      { path: SET_NEW_PASSWORD_ROUTE_PATH, element: <SetNewPassword /> },
      { path: '*', element: <NotFound /> },
    ],
  },
]);
