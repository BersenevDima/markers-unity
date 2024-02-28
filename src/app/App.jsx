import React from 'react';
import { RouterProvider } from 'react-router-dom';
import { router } from '@/router';
import { ThemeProvider } from './contexts';

import { GlobalStyle } from './styles';

export const App = () => (
  <ThemeProvider>
    <GlobalStyle />
    <RouterProvider router={router} />
  </ThemeProvider>
);
