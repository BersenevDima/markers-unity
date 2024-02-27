import React from 'react';
import { RouterProvider } from 'react-router-dom';
import { router } from '@/router';
import { ColorCards } from '@/features/color-cards';
import { ThemeProvider } from './contexts';

import { GlobalStyle } from './styles';

export const App = () => (
  <ThemeProvider>
    <GlobalStyle />
    <RouterProvider router={router} />
    <ColorCards />
  </ThemeProvider>
);
