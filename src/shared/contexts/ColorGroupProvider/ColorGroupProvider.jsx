import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { api } from '@/features/color-group-cards/api';
import { ColorGroupContext } from './context';

export const ColorGroupProvider = ({ children }) => {
  const query = useQuery({
    queryFn: api.getColorGroups,
    queryKey: ['colorGroups'],
    retry: false,
  });

  return <ColorGroupContext.Provider value={query}>{children}</ColorGroupContext.Provider>;
};
