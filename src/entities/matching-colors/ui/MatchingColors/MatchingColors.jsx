import React, { useEffect, useState } from 'react';
import { ServerErrorModal } from '@/widgets';
import { API_PREFIX, getFileLink, useMatchingColorsContext } from '@/shared';
import { useParams } from 'react-router';
import { MatchingColorCards } from '../MatchingColorCards';
import * as styles from './MatchingColors.styles';

export const MatchingColors = () => {
  const { data: { data } = {}, isLoading, isError } = useMatchingColorsContext();
  if (isLoading) {
    return <div>Loading...</div>;
  }
  if (isError) {
    <ServerErrorModal />;
  }

  return (
    <styles.Wrapper>
      <styles.TextBlock>
        <styles.Title>С этим цветом сочетаются</styles.Title>
      </styles.TextBlock>
      <styles.MatchingBlock>
        <styles.Cover src={getFileLink(data.cover)} alt="Cover" />
        <MatchingColorCards cards={getFileLink(data.MatchingColorCards)} />
      </styles.MatchingBlock>
    </styles.Wrapper>
  );
};
