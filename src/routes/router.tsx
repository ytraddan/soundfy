import Layout from '@/components/Layout/Layout';
import { ROUTES } from '@/constants/routes';
import Home from '@/pages/Home/Home';
import NotFound from '@/pages/NotFound/NotFound';
import { createBrowserRouter } from 'react-router';

export const router = createBrowserRouter([
  {
    path: ROUTES.HOME,
    element: <Layout />,
    children: [
      { index: true, element: <Home /> },
      { path: '*', element: <NotFound /> },
    ],
  },
]);
