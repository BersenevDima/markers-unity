import React from 'react';
import { createBrowserRouter } from 'react-router-dom';
import * as pages from './routes';
import { Routes } from './shared';
import { Layout } from './components';

export const router = createBrowserRouter([
  {
    element: <Layout />,
    children: [
      {
        path: Routes.Root.path,
        element: <pages.Root />,
      },
      {
        path: Routes.Catalog.path,
        children: [
          {
            path: Routes.Catalog.path,
            element: <pages.Catalog />,
          },
          {
            path: Routes.Catalog.subroutes.id.path,
            element: <pages.ColorGroups />,
          },
        ],
      },
      {
        path: Routes.Palette.path,
        element: <pages.Palette />,
      },
      {
        path: Routes.Favorite.path,
        element: <pages.Favorite />,
      },
      {
        path: Routes.Collection.path,
        element: <pages.Collection />,
      },
      {
        path: Routes.Profile.path,
        element: <pages.Profile />,
      },
    ],
  },
]);
