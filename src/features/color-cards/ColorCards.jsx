import React from 'react';
import { ColorCard } from '@/entities';
import { useColorCards } from '@/shared/contexts';
import { Wrapper } from './ColorCards.styled';

export const ColorCards = () => {
  const { cards } = useColorCards();

  return (
    <Wrapper>
      {cards.map(({ id, abbreviation, title, cover: { filePath } }) => (
        <ColorCard key={id} abbreviation={abbreviation} title={title} src={filePath} />
      ))}
    </Wrapper>
  );
};
