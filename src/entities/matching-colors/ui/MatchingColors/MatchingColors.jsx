import React from 'react';
import { MatchingColorCards } from '../MatchingColorCards';
import * as styles from './MatchingColors.styles';

export const MatchingColors = ({ cover, cards }) => (
  <styles.Wrapper>
    <styles.TextBlock>
      <styles.Title>С этим цветом сочетаются</styles.Title>
    </styles.TextBlock>
    <styles.MatchingBlock>
      <styles.Cover src={cover} alt="Cover" />
      <MatchingColorCards cards={cards} />
    </styles.MatchingBlock>
  </styles.Wrapper>
);
