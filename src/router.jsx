import React from 'react';
import { createBrowserRouter } from 'react-router-dom';

import { Root } from '@/routes';
import { Paths } from '@/utils';

export const router = createBrowserRouter([
  {
    path: Paths.Root,
    element: <Root />,
  },
]);
