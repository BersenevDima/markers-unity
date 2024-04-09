import React from 'react';
import { getFileLink } from '@/shared';
import * as styles from './ColorCard.styles';
import { Markers } from '../Markers/Markers';

export const ColorCard = ({ markers, cover, number, title }) => (
  <styles.Wrapper>
    <styles.Cover src={getFileLink(cover)} alt={title} />
    <styles.InfoBlock>
      <Markers markers={markers} />
      <styles.TextBlock>
        <styles.Number>{number}</styles.Number>
        <styles.Title>{title}</styles.Title>
      </styles.TextBlock>
    </styles.InfoBlock>
  </styles.Wrapper>
);
