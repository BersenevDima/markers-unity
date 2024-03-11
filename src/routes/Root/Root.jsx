import React from 'react';

import { Navigate } from 'react-router';
import { Routes } from '@/shared';

export const Root = () => <Navigate to={Routes.Catalog} />;
