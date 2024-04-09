import React from 'react';
// eslint-disable-next-line import/no-cycle
import { getFileLink } from '@/shared';
import { Link } from 'react-router-dom';
import * as styles from './ColorCard.styles';
import { Markers } from '../Markers/Markers';

export const ColorCard = ({ markers, cover, number, title, colorid }) => (
  <Link to={`${colorid}`}>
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
  </Link>
);
