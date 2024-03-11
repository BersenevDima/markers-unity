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
        children: [
          {
            path: Paths.Catalog,
            element: <pages.Catalog />,
          },
          {
            path: Paths.GroupColors,
            element: <pages.GroupColors />,
          },
        ],
      },
      {
        path: Paths.Palette,
        element: <pages.Palette />,
      },
      {
        path: Paths.Favorite,
        element: <pages.Favorite />,
      },
      {
        path: Paths.Collection,
        element: <pages.Collection />,
      },
      {
        path: Paths.Profile,
        element: <pages.Profile />,
      },
    ],
  },
]);
