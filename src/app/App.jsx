import React from 'react';
import { RouterProvider } from 'react-router-dom';

import { router } from '@/router';
import { ThemeProvider } from 'styled-components';

const theme = {
  row: {
    justifyContent: 'row',
  },
  tiles: {
    justifyContent: 'column',
  },
};

export const App = () => (
  <ThemeProvider theme={theme}>
    <RouterProvider router={router} />
  </ThemeProvider>
);
