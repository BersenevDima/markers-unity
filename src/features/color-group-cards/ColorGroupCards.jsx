import React from 'react';
import { ColorGroupCard } from '@/entities';
import { useColorGroupContext } from '@/shared';
import { Wrapper } from './ColorGroupCards.styled';

export const ColorGroupCards = () => {
  const { data: { data } = {}, isLoading } = useColorGroupContext();

  if (isLoading) {
    return <div>Loading</div>;
  }

  return (
    <Wrapper>
      {data.colorGroups.map(({ id, abbreviation, title, cover: { filePath } }) => (
        <ColorGroupCard key={id} abbreviation={abbreviation} title={title} src={filePath} id={id} />
      ))}
    </Wrapper>
  );
};
