import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { api } from '@/features/color-cards/api';
import { ColorContext } from './context';

export const ColorProvider = ({ children }) => {
  const { data, isLoading, error } = useQuery({
    queryFn: api.getColorGroups,
    queryKey: ['colorGroups'],
  });

  if (isLoading) {
    return <div>Loading...</div>;
  }

  if (error) {
    return <div>{error.message}</div>;
  }

  return <ColorContext.Provider value={data.colorGroups}>{children}</ColorContext.Provider>;
};
