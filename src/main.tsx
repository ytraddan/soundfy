import { createRoot } from 'react-dom/client';
import { router } from '@/routes/router';
import { RouterProvider } from 'react-router/dom';
import { Provider } from 'react-redux';
import { store } from './store/store';
import { StrictMode } from 'react';
import '@/styles/global.scss';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Provider store={store}>
      <RouterProvider router={router} />
    </Provider>
  </StrictMode>,
);
