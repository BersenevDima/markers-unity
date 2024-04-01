import React from 'react';
import { ColorGroupCard } from '@/entities';
import { useColorGroupContext } from '@/shared';
import { ServerErrorModal } from '@/widgets';
import { Wrapper } from './ColorGroupCards.styled';

export const ColorGroupCards = () => {
  const { data: { data } = {}, isLoading, isError } = useColorGroupContext();

  if (isLoading) {
    return <div>Loading</div>;
  }

  if (isError) {
    return <ServerErrorModal />;
  }

  return (
    <Wrapper>
      {data.colorGroups.map(({ id, abbreviation, title, cover: { filePath } }) => (
        <ColorGroupCard key={id} abbreviation={abbreviation} title={title} src={filePath} id={id} />
      ))}
    </Wrapper>
  );
};
