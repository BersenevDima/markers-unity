import React from 'react';
import { RouterProvider } from 'react-router-dom';

import { router } from '@/router';
import { GlobalStyle } from '@/shared';

export const App = () => (
  <>
    <GlobalStyle />
    <RouterProvider router={router} />
  </>
);
