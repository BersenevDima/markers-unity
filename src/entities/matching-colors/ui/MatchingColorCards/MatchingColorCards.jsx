import React from 'react';
import { ServerErrorModal } from '@/widgets';
import { useMatchingColorsContext } from '@/shared';
import { MatchingColorCard } from '../MatchingColorCard';
import * as styles from './ColorCards.styles';

export const MatchingColorCards = () => {
  const { data, isLoading, isError } = useMatchingColorsContext();

  console.log(data);
  if (isLoading) {
    return <div>Loading</div>;
  }

  if (isError) {
    return <ServerErrorModal />;
  }

  return (
    <styles.Wrapper>
      {data.matchingColors.map(({ id, markers, cover, number, title }) => (
        <MatchingColorCard key={id} markers={markers} cover={cover} number={number} title={title} />
      ))}
    </styles.Wrapper>
  );
};
