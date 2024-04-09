import React from 'react';
import { useQuery } from '@tanstack/react-query';
// eslint-disable-next-line import/no-cycle
import { api } from '@/entities/matching-colors';
import { useParams } from 'react-router';
import { MatchingColorsContext } from './context';

export const MatchingColorsProvider = ({ children }) => {
  const { colorid } = useParams();

  const query = useQuery({
    queryFn: () => api.getMatchingColors(colorid),
    queryKey: ['matchingColors'],
    retry: false,
  });

  return <MatchingColorsContext.Provider value={query}>{children}</MatchingColorsContext.Provider>;
};
