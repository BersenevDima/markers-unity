import React from 'react';
import { Arrow, Link, Paths } from '@/shared';

import * as styles from './ColorCard.styles';

export const ColorCard = ({ src, abbreviation, title, id }) => (
  <Link to={`${Paths.Catalog}/${id}`}>
    <styles.Wrapper>
      <styles.Preview src={src} alt="Color card preview" />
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
