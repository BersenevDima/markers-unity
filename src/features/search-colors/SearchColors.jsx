import React, { useEffect, useState } from 'react';
import { ServerErrorModal } from '@/widgets';
import { useQuery } from '@tanstack/react-query';
import { useSearchContext } from '@/shared/contexts/SearchProvider';
import { PopularColor } from '@/entities';
import { Title, Wrapper } from './SearchColors.styles';
import { api } from './api';

export const SearchColors = () => {
  const { searchQuery } = useSearchContext();
  const [colors, setColors] = useState();

  const {
    data: { data } = {},
    isLoading,
    isError,
  } = useQuery({
    queryFn: searchQuery ? () => api.getSearch({ searchQuery }) : api.getPopularColors,
    queryKey: ['colors', searchQuery],
  });

  useEffect(() => {
    if (searchQuery) setColors(data?.colors);
    else setColors(data);
  }, [data]);

  if (isLoading) {
    return <div>Loading...</div>;
  }

  if (isError) {
    return <ServerErrorModal />;
  }

  return (
    <Wrapper>
      <Title>{searchQuery ? 'Цвета' : 'Популярные цвета'}</Title>
      {colors?.map(({ markers, cover, number, title, id }) => (
        <PopularColor
          cover={cover}
          key={number}
          markers={markers}
          number={number}
          title={title}
          colorid={id}
        />
      ))}
    </Wrapper>
  );
};
