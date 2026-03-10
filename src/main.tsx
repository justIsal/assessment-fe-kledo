import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import { createBrowserRouter, RouterProvider } from 'react-router';
import App from './App';
import { loader as appLoader } from './data-loader';

const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    loader: appLoader,
  },
]);

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
);
