import { createBrowserRouter, Navigate } from 'react-router-dom';
import { ProtectedLayout } from './elements/ProtectedLayout/ProtectedLayout';
import {
  LANDING_ROUTE_HANDLE,
  PROTECTED_ROUTE_HANDLE,
} from './shared/routes/routes.constants';
import { ROOT_ROUTE_PATH } from '../../pages/router.constants';
import {
  OLD_REPERTOIRE_ROUTE_PATH,
  MOVE_TREES_ROUTE_PATH,
} from '../../pages/move-trees/router.constants';
import { MOVE_TREE_ROUTE_PATH } from '../../pages/MoveTree/router.constants';
import { ACCOUNT_ROUTE_PATH } from '../../pages/account/router.constants';
import { AppCrash } from './elements/AppCrash/AppCrash';
import { CrashPage } from './shared/CrashPage/CrashPage';
import { RootLayout } from './elements/RootLayout/RootLayout';
import { Account } from '../../pages/account/page';
import { FORGOT_PASSWORD_ROUTE_PATH } from '../../pages/(auth)/forgot-password/router.constants';
import { SET_NEW_PASSWORD_ROUTE_PATH } from '../../pages/(auth)/set-new-password/router.constants';
import { SIGN_IN_ROUTE_PATH } from '../../pages/(auth)/sign-in/router.constants';
import { SIGN_UP_ROUTE_PATH } from '../../pages/(auth)/sign-up/router.constants';
import { ACCOUNT_EMAIL_ROUTE_PATH } from '../../pages/account/email/router.constants';
import { ChangeEmail } from '../../pages/account/email/page';
import { Feedback } from '../../pages/account/feedback/page';
import { ACCOUNT_FEEDBACK_ROUTE_PATH } from '../../pages/account/feedback/router.constants';
import { ChangePassword } from '../../pages/account/password/page';
import { ChangePasswordConfirmation } from '../../pages/account/password/confirmation/page';
import {
  CHANGE_PASSWORD_CONFIRMATION_ROUTE_PATH,
  CHANGE_PASSWORD_ROUTE_PATH,
} from '../../pages/account/password/router.constants';
import { DeleteAccount } from '../../pages/account/delete/page';
import { DELETE_ACCOUNT_ROUTE_PATH } from '../../pages/account/delete/router.constants';
import { ForgotPassword } from '../../pages/(auth)/forgot-password/page';
import { NotFound } from '../../pages/(not-found)/page';
import { SetNewPassword } from '../../pages/(auth)/set-new-password/page';
import { SignIn } from '../../pages/(auth)/sign-in/page';
import { SignUp } from '../../pages/(auth)/sign-up/page';
import { Landing } from '../../pages/landing/page';
import { RATING_LEVELS } from '../../pages/landing/router.constants';
import { MoveTrees } from '../../pages/move-trees/page';
import { MoveTree } from '../../pages/MoveTree/page';
import { Training } from '../../pages/train/page';
import { TRAIN_ROUTE_PATH } from '../../pages/train/router.constants';
import { TrainChoose } from '../../pages/train-choose/page';
import { TRAIN_CHOOSE_ROUTE_PATH } from '../../pages/train-choose/router.constants';
import { DailyTestPage } from '../../pages/daily-test/page';
import { DAILY_TEST_ROUTE_PATH } from '../../pages/daily-test/router.constants';
import { TrainSession } from '../../pages/train-session/page';
import { TRAIN_SESSION_ROUTE_PATH } from '../../pages/train-session/router.constants';
import { GetStarted } from '../../pages/get-started/page';
import { GET_STARTED_ROUTE_PATH } from '../../pages/get-started/router.constants';

export const router = createBrowserRouter([
  {
    path: ROOT_ROUTE_PATH,
    element: <RootLayout />,
    errorElement: <AppCrash />,
    children: [
      {
        errorElement: <CrashPage />,
        children: [
          {
            element: <ProtectedLayout />,
            handle: PROTECTED_ROUTE_HANDLE,
            children: [
              { path: ACCOUNT_ROUTE_PATH, element: <Account /> },
              { path: ACCOUNT_EMAIL_ROUTE_PATH, element: <ChangeEmail /> },
              { path: ACCOUNT_FEEDBACK_ROUTE_PATH, element: <Feedback /> },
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
              { path: MOVE_TREES_ROUTE_PATH, element: <MoveTrees /> },
              {
                path: OLD_REPERTOIRE_ROUTE_PATH,
                element: <Navigate to={MOVE_TREES_ROUTE_PATH} replace />,
              },
              { path: MOVE_TREE_ROUTE_PATH, element: <MoveTree /> },
              { path: TRAIN_ROUTE_PATH, element: <Training /> },
              { path: TRAIN_CHOOSE_ROUTE_PATH, element: <TrainChoose /> },
              { path: DAILY_TEST_ROUTE_PATH, element: <DailyTestPage /> },
              { path: TRAIN_SESSION_ROUTE_PATH, element: <TrainSession /> },
            ],
          },
          { path: GET_STARTED_ROUTE_PATH, element: <GetStarted /> },
          {
            handle: LANDING_ROUTE_HANDLE,
            children: [
              { index: true, element: <Landing /> },
              ...RATING_LEVELS.map((level) => ({
                path: level.path,
                element: <Landing level={level} />,
              })),
            ],
          },
          { path: SIGN_IN_ROUTE_PATH, element: <SignIn /> },
          { path: SIGN_UP_ROUTE_PATH, element: <SignUp /> },
          { path: FORGOT_PASSWORD_ROUTE_PATH, element: <ForgotPassword /> },
          { path: SET_NEW_PASSWORD_ROUTE_PATH, element: <SetNewPassword /> },
          { path: '*', element: <NotFound /> },
        ],
      },
    ],
  },
]);
