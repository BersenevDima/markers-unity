import React from 'react';
import { Arrow } from '@/shared';
import * as styles from './СolorGroupCard.styles';

export const ColorCard = ({ src, abbreviation, title }) => (
  <styles.Card>
    <styles.Preview src={src} alt="Color card preview" />
    <styles.InfoBlock>
      <styles.TextBlock>
        <styles.Abbreviation>{abbreviation}</styles.Abbreviation>
        <styles.Title>{title}</styles.Title>
      </styles.TextBlock>
      <Arrow />
    </styles.InfoBlock>
  </styles.Card>
);
