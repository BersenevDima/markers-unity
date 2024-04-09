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
        path: Paths.Root.path,
        element: <pages.Root />,
      },
      {
        path: Paths.Catalog.path,
        children: [
          {
            path: Paths.Catalog.path,
            element: <pages.Catalog />,
          },
          {
            path: Paths.Catalog.subroutes.id.path,
            element: <pages.ColorGroups />,
          },
          {
            path: Paths.Catalog.subroutes.id.subroutes.id.path,
            element: <pages.ColorInformation />,
          },
        ],
      },
      {
        path: Paths.Palette.path,
        element: <pages.Palette />,
      },
      {
        path: Paths.Favorite.path,
        element: <pages.Favorite />,
      },
      {
        path: Paths.Collection.path,
        element: <pages.Collection />,
      },
      {
        path: Paths.Profile.path,
        element: <pages.Profile />,
      },
    ],
  },
]);
