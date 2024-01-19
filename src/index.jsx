import React from 'react';
import { RouterProvider } from 'react-router-dom';

import ReactDOM from 'react-dom/client';

import { GlobalStyle } from '@/styles';
import { router } from '@/router';

ReactDOM.createRoot(document.getElementById('root')).render(
  <>
    <RouterProvider router={router} />
    <GlobalStyle />
  </>,
);
