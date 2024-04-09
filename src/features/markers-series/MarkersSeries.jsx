import React, { useState } from 'react';
import { Filter, useColorCardContext } from '@/shared';
import { ServerErrorModal } from '@/widgets';
import { useQuery } from '@tanstack/react-query';
import { Wrapper } from './MarkersSeries.styles';
import { api } from './api';

export const MarkersSeries = () => {
  const { setSeriesId } = useColorCardContext();
  const [selectedSeriesId, setSelectedSeriesId] = useState(null);
  const {
    data: { data } = {},
    isLoading,
    isError,
  } = useQuery({
    queryFn: api.getMarkersSeries,
    queryKey: ['markersSeries'],
    retry: false,
  });

  if (isLoading) {
    return <div>Loading</div>;
  }

  if (isError) {
    return <ServerErrorModal />;
  }

  const handleSeriesChange = (id) => {
    setSelectedSeriesId(id);
    setSeriesId(id);
  };

  return (
    <Wrapper>
      {data.map(({ id, title, cover }) => (
        <Filter
          key={id}
          id={id}
          text={title}
          cover={cover}
          onChange={handleSeriesChange}
          checked={id === selectedSeriesId}
        />
      ))}
    </Wrapper>
  );
};
