import React from 'react';
import { useColorCardContext } from '@/shared';
import { ServerErrorModal } from '@/widgets';
import { ColorCard } from '@/entities';
import { Wrapper } from './ColorCards.styled';

export const ColorCards = () => {
  const { data: { data } = {}, isLoading, isError } = useColorCardContext();

  if (!data && isLoading) {
    return <div>Loading</div>;
  }

  if (!data && isError) {
    return <ServerErrorModal />;
  }

  return (
    <Wrapper>
      {data.colors.map(({ markers, cover, number, title, id }) => (
        <ColorCard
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
