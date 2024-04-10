import React from 'react';
import { Arrow, Link, Paths, getFileLink } from '@/shared';
import * as styles from './PopularColorGroup.styles';

export const PopularColorGroup = ({ src, abbreviation, title, id }) => (
  <Link to={`${Paths.Catalog.path}/${id}`}>
    <styles.Wrapper>
      <styles.Preview src={getFileLink(src)} alt="Color card preview" />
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
