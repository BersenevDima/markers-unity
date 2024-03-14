import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { api } from '@/features/color-group-cards/api';
import { ColorGroupContext } from './context';

export const ColorGroupProvider = ({ children }) => {
  const { data, isLoading } = useQuery({
    queryFn: api.getColorGroups,
    queryKey: ['colorGroups'],
  });

  if (isLoading) {
    return <div>Loading...</div>;
  }

  return <ColorGroupContext.Provider value={data}>{children}</ColorGroupContext.Provider>;
};
