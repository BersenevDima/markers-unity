import React from 'react';
import { getFileLink } from '@/shared';
import * as styles from './MatchingColorCard.styles';
import { MatchingMarkers } from '../MatchingMarkers';

export const MatchingColorCard = ({ markers, cover, number, title }) => (
  <styles.Wrapper>
    <styles.Cover src={getFileLink(cover)} alt={title} />
    <styles.InfoBlock>
      <MatchingMarkers markers={markers} />
      <styles.TextBlock>
        <styles.Number>{number}</styles.Number>
        <styles.Title>{title}</styles.Title>
      </styles.TextBlock>
    </styles.InfoBlock>
  </styles.Wrapper>
);
