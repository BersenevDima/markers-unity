import React, { useEffect, useState } from 'react';
import { ServerErrorModal } from '@/widgets';
import { useQuery } from '@tanstack/react-query';
import { useSearchContext } from '@/shared/contexts/SearchProvider';
import { PopularColorGroup } from '@/entities';
import { Title, Wrapper } from './SearchColorGroups.styles';
import { api } from './api';

export const SearchColorGroups = () => {
  const { searchQuery } = useSearchContext();
  const [groups, setGroups] = useState();

  const {
    data: { data } = {},
    isLoading,
    isError,
  } = useQuery({
    queryFn: searchQuery ? () => api.getSearch({ searchQuery }) : api.getPopularColorGroups,
    queryKey: ['colorGroups', searchQuery],
  });

  useEffect(() => {
    if (searchQuery) setGroups(data?.colorGroups);
    else setGroups(data);
  }, [data]);

  if (isLoading) {
    return <div>Loading</div>;
  }

  if (isError) {
    return <ServerErrorModal />;
  }

  return (
    <Wrapper>
      <Title>{searchQuery ? 'Цветовые группы' : 'Популярные цветовые группы'}</Title>
      {groups?.map(({ id, abbreviation, title, cover }) => (
        <PopularColorGroup key={id} abbreviation={abbreviation} title={title} src={cover} id={id} />
      ))}
    </Wrapper>
  );
};
