import React from 'react';
import { ColorCard } from '@/entities';
import { useColorGroups } from '@/shared';
import { Wrapper } from './ColorCards.styled';

export const ColorCards = () => {
  const { initionalState } = useColorGroups();

  return (
    <Wrapper>
      {initionalState.map(({ id, abbreviation, title, cover: { filePath } }) => (
        <ColorCard key={id} abbreviation={abbreviation} title={title} src={filePath} />
      ))}
    </Wrapper>
  );
};
