import { createBrowserRouter } from 'react-router-dom';
import MainLayout from '@/layouts/MainLayout';
import AuthenticationLayout from '@/layouts/AuthenticationLayout';
import Home from '@/pages/Home';
import Login from '@/pages/Login';
import Upload from '@/pages/Upload';
import StudioAI from '@/pages/StudioAI';
import Analytics from '@/pages/Analytics';
import Library from '@/pages/Library';
import Support from '@/pages/Support';
import NotFound from '@/pages/NotFound';
import Feedback from '@/pages/feedback';

export const router = createBrowserRouter([
  {
    path: '/auth',
    element: <AuthenticationLayout />,
    children: [
      {
        path: 'login',
        element: <Login />,
      },
    ],
  },
  {
    path: '/',
    element: <MainLayout />,
    children: [
      {
        index: true,
        element: <Home />,
        handle: { breadcrumb: "Home" }
      },
      {
        path: 'upload',
        element: <Upload />,
      },
      {
        path: 'studio-ai',
        element: <StudioAI />,
      },
      {
        path: 'analytic',
        element: <Analytics />,
      },
      {
        path: 'library',
        element: <Library />,
      },
      {
        path: 'support',
        element: <Support />,
      },
      {
        path: 'feedback',
        element: <Feedback />,
      },
      {
        path: '*',
        element: <NotFound />,
      },
    ],
  },
]);
