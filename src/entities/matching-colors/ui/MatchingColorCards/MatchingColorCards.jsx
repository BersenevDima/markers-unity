import React from 'react';
import { MatchingColorCard } from '../MatchingColorCard';
import * as styles from './ColorCards.styles';

export const MatchingColorCards = ({ cards }) => (
  <styles.Wrapper>
    {cards.map(({ markers, cover, number, title }) => (
      <MatchingColorCard markers={markers} cover={cover} number={number} title={title} />
    ))}
  </styles.Wrapper>
);
