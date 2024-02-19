import React from 'react';
import { createBrowserRouter } from 'react-router-dom';

import { Root } from '@/routes';
import { Paths } from '@/shared';

export const router = createBrowserRouter([
  {
    path: Paths.Root,
    element: <Root />,
  },
]);
