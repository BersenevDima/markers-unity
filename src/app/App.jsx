import React from 'react';
import { RouterProvider } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { router } from '@/router';
import { SearchProvider } from '@/shared';
import { ThemeProvider } from './contexts';

const queryClient = new QueryClient();

export const App = () => (
  <QueryClientProvider client={queryClient}>
    <SearchProvider>
      <ThemeProvider>
        <RouterProvider router={router} />
      </ThemeProvider>
    </SearchProvider>
  </QueryClientProvider>
);
