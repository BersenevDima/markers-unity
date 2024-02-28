import React from 'react';
import { createBrowserRouter } from 'react-router-dom';
import * as pages from './routes';
import { Paths } from './shared';
import { Layout } from './components';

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
        path: Paths.Portrait,
        element: <pages.Portrait />,
      },
    ],
  },
]);
