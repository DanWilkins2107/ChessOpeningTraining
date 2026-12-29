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
import { PageLoadingBar } from './shared/PageLoadingBar/PageLoadingBar';
import { RootLayout } from './elements/RootLayout/RootLayout';
import { FORGOT_PASSWORD_ROUTE_PATH } from '../../pages/(auth)/forgot-password/router.constants';
import { SET_NEW_PASSWORD_ROUTE_PATH } from '../../pages/(auth)/set-new-password/router.constants';
import { SIGN_IN_ROUTE_PATH } from '../../pages/(auth)/sign-in/router.constants';
import { SIGN_UP_ROUTE_PATH } from '../../pages/(auth)/sign-up/router.constants';
import { ACCOUNT_EMAIL_ROUTE_PATH } from '../../pages/account/email/router.constants';
import {
  CHANGE_PASSWORD_CONFIRMATION_ROUTE_PATH,
  CHANGE_PASSWORD_ROUTE_PATH,
} from '../../pages/account/password/router.constants';
import { DELETE_ACCOUNT_ROUTE_PATH } from '../../pages/account/delete/router.constants';
import { RATING_LEVELS } from '../../pages/landing/router.constants';
import { TRAIN_ROUTE_PATH } from '../../pages/train/router.constants';
import { TRAIN_CHOOSE_ROUTE_PATH } from '../../pages/train-choose/router.constants';
import { DAILY_TEST_ROUTE_PATH } from '../../pages/daily-test/router.constants';
import { TRAIN_SESSION_ROUTE_PATH } from '../../pages/train-session/router.constants';
import { GET_STARTED_ROUTE_PATH } from '../../pages/get-started/router.constants';

export const router = createBrowserRouter([
  {
    path: ROOT_ROUTE_PATH,
    element: <RootLayout />,
    errorElement: <AppCrash />,
    children: [
      {
        errorElement: <CrashPage />,
        // Keeps the header up while the first page's code downloads.
        hydrateFallbackElement: <PageLoadingBar />,
        children: [
          {
            element: <ProtectedLayout />,
            handle: PROTECTED_ROUTE_HANDLE,
            children: [
              {
                path: ACCOUNT_ROUTE_PATH,
                lazy: async () => ({
                  Component: (await import('../../pages/account/page')).Account,
                }),
              },
              {
                path: ACCOUNT_EMAIL_ROUTE_PATH,
                lazy: async () => ({
                  Component: (await import('../../pages/account/email/page'))
                    .ChangeEmail,
                }),
              },
              {
                path: CHANGE_PASSWORD_ROUTE_PATH,
                lazy: async () => ({
                  Component: (await import('../../pages/account/password/page'))
                    .ChangePassword,
                }),
                children: [
                  {
                    path: CHANGE_PASSWORD_CONFIRMATION_ROUTE_PATH,
                    lazy: async () => ({
                      Component: (
                        await import('../../pages/account/password/confirmation/page')
                      ).ChangePasswordConfirmation,
                    }),
                  },
                ],
              },
              {
                path: DELETE_ACCOUNT_ROUTE_PATH,
                lazy: async () => ({
                  Component: (await import('../../pages/account/delete/page'))
                    .DeleteAccount,
                }),
              },
              {
                path: MOVE_TREES_ROUTE_PATH,
                lazy: async () => ({
                  Component: (await import('../../pages/move-trees/page'))
                    .MoveTrees,
                }),
              },
              {
                path: OLD_REPERTOIRE_ROUTE_PATH,
                element: <Navigate to={MOVE_TREES_ROUTE_PATH} replace />,
              },
              {
                path: MOVE_TREE_ROUTE_PATH,
                lazy: async () => ({
                  Component: (await import('../../pages/MoveTree/page'))
                    .MoveTree,
                }),
              },
              {
                path: TRAIN_ROUTE_PATH,
                lazy: async () => ({
                  Component: (await import('../../pages/train/page')).Training,
                }),
              },
              {
                path: TRAIN_CHOOSE_ROUTE_PATH,
                lazy: async () => ({
                  Component: (await import('../../pages/train-choose/page'))
                    .TrainChoose,
                }),
              },
              {
                path: DAILY_TEST_ROUTE_PATH,
                lazy: async () => ({
                  Component: (await import('../../pages/daily-test/page'))
                    .DailyTestPage,
                }),
              },
              {
                path: TRAIN_SESSION_ROUTE_PATH,
                lazy: async () => ({
                  Component: (await import('../../pages/train-session/page'))
                    .TrainSession,
                }),
              },
            ],
          },
          {
            path: GET_STARTED_ROUTE_PATH,
            lazy: async () => ({
              Component: (await import('../../pages/get-started/page'))
                .GetStarted,
            }),
          },
          {
            handle: LANDING_ROUTE_HANDLE,
            children: [
              {
                index: true,
                lazy: async () => ({
                  Component: (await import('../../pages/landing/page')).Landing,
                }),
              },
              ...RATING_LEVELS.map((level) => ({
                path: level.path,
                lazy: async () => {
                  const { Landing } = await import('../../pages/landing/page');
                  return { element: <Landing level={level} /> };
                },
              })),
            ],
          },
          {
            path: SIGN_IN_ROUTE_PATH,
            lazy: async () => ({
              Component: (await import('../../pages/(auth)/sign-in/page'))
                .SignIn,
            }),
          },
          {
            path: SIGN_UP_ROUTE_PATH,
            lazy: async () => ({
              Component: (await import('../../pages/(auth)/sign-up/page'))
                .SignUp,
            }),
          },
          {
            path: FORGOT_PASSWORD_ROUTE_PATH,
            lazy: async () => ({
              Component: (
                await import('../../pages/(auth)/forgot-password/page')
              ).ForgotPassword,
            }),
          },
          {
            path: SET_NEW_PASSWORD_ROUTE_PATH,
            lazy: async () => ({
              Component: (
                await import('../../pages/(auth)/set-new-password/page')
              ).SetNewPassword,
            }),
          },
          {
            path: '*',
            lazy: async () => ({
              Component: (await import('../../pages/(not-found)/page'))
                .NotFound,
            }),
          },
        ],
      },
    ],
  },
]);
