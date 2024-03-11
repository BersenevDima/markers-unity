import React from 'react';
import { ColorCard } from '@/entities';
import { useColorContext } from '@/shared';
import { Wrapper } from './ColorCards.styled';

export const ColorCards = () => {
  const { colorGroups } = useColorContext();

  return (
    <Wrapper>
      {colorGroups.map(({ id, abbreviation, title, cover: { filePath } }) => (
        <ColorCard key={id} abbreviation={abbreviation} title={title} src={filePath} id={id} />
      ))}
    </Wrapper>
  );
};
