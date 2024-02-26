import React from 'react';
import { RouterProvider } from 'react-router-dom';

import { router } from '@/router';
import { GlobalStyle } from './styles';

export const App = () => (
  <>
    <GlobalStyle />
    <RouterProvider router={router} />
  </>
);
