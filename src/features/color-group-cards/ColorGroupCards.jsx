import React from 'react';
import { ColorGroupCard } from '@/entities';
import { useColorGroupContext } from '@/shared';
import { Wrapper } from './ColorGroupCards.styled';

export const ColorGroupCards = () => {
  const { colorGroups } = useColorGroupContext();

  return (
    <Wrapper>
      {colorGroups.map(({ id, abbreviation, title, cover: { filePath } }) => (
        <ColorGroupCard key={id} abbreviation={abbreviation} title={title} src={filePath} />
      ))}
    </Wrapper>
  );
};
