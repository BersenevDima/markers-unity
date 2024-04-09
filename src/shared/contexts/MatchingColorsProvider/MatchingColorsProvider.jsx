import React from 'react';
import { queryOptions, useQuery } from '@tanstack/react-query';
import { api } from '@/entities/matching-colors';
import { useParams } from 'react-router';
import { MatchingColorsContext } from './context';

export const MatchingColorsProvider = ({ children }) => {
  const { colorId } = useParams();

  const query = useQuery({
    queryFn: () => api.getMatchingColors(colorId),
    queryKey: ['matchingColors'],
    retry: false,
  });

  return <MatchingColorsContext.Provider value={query}>{children}</MatchingColorsContext.Provider>;
};
