import React from 'react';
import { Outlet, createBrowserRouter } from 'react-router-dom';
import * as pages from './routes';
import { Footer } from './components/Footer';
import { Paths } from './shared';

const Layout = () => (
  <>
    <Outlet />
    <Footer />
  </>
);

export const router = createBrowserRouter([
  {
    element: <Layout />,
    children: [
      {
        path: Paths.Root,
        element: <pages.Root />,
      },
      {
        path: Paths.Catalog,
        element: <pages.Catalog />,
      },
      {
        path: Paths.Palette,
        element: <pages.Palette />,
      },
      {
        path: Paths.Hearth,
        element: <pages.Hearth />,
      },
      {
        path: Paths.Window,
        element: <pages.Window />,
      },
      {
        path: Paths.Portait,
        element: <pages.Portrait />,
      },
    ],
  },
]);
