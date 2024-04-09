import React, { useEffect, useMemo, useState } from 'react';
import { api } from '@/features/color-cards/api';
import { useParams } from 'react-router';
import { ColorCardContext } from './context';

export const ColorCardProvider = ({ children }) => {
  const { id } = useParams();

  const [data, setData] = useState({ data: { colors: [] } });
  const [seriesId, setSeriesId] = useState(null);

  const [isLoading, setIsLoading] = useState(false);
  const [isError, setIsErrored] = useState(false);
  useEffect(() => {
    (async () => {
      try {
        setIsLoading(true);
        const responseData = await api.getColorCards({ id, seriesId });

        setData(responseData);
      } catch (e) {
        setIsErrored(true);
      } finally {
        setIsLoading(false);
      }
    })();
  }, [seriesId]);

  const value = useMemo(
    () => ({
      isLoading,
      isError,
      data,
      setSeriesId,
    }),
    [isLoading, isError, data, setSeriesId],
  );

  return <ColorCardContext.Provider value={value}>{children}</ColorCardContext.Provider>;
};
