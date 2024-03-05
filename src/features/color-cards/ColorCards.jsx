import React, { useEffect } from 'react';
import { HTTP_PREFIX, useColorContext } from '@/shared';
import { ColorCard } from '@/entities';
import { Wrapper } from './ColorCards.styled';

export const ColorCards = () => {
  const { colorGroups, dispatch } = useColorContext();

  useEffect(() => {
    fetch(`${HTTP_PREFIX}/api/color_group`)
      .then((response) => response.json())
      .then((data) => {
        dispatch({ type: 'ADD_CARDS', payload: data.colorGroups });
      });
  }, [dispatch]);

  return (
    <Wrapper>
      {colorGroups.map(({ id, abbreviation, title, cover: { filePath } }) => (
        <ColorCard key={id} abbreviation={abbreviation} title={title} src={filePath} />
      ))}
    </Wrapper>
  );
};
