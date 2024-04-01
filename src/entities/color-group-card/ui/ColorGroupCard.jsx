import React from 'react';
import { API_SERVER, Arrow, Link, Paths } from '@/shared';
import * as styles from './ColorGroupCard.styles';

export const ColorGroupCard = ({ src, abbreviation, title, id }) => (
  <Link to={`${Paths.Catalog.path}/${id}`}>
    <styles.Wrapper>
      <styles.Preview src={`${API_SERVER}/${src}`} alt="Color card preview" />
      <styles.InfoBlock>
        <styles.TextBlock>
          <styles.Abbreviation>{abbreviation}</styles.Abbreviation>
          <styles.Title>{title}</styles.Title>
        </styles.TextBlock>
        <Arrow />
      </styles.InfoBlock>
    </styles.Wrapper>
  </Link>
);
