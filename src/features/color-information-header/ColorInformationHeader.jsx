import React from 'react';
import { Arrow } from '@/shared';
import * as styles from './ColorInformationHeader.styles';

export const ColorInformationHeader = ({ number, title }) => (
  <styles.Wrapper>
    <Arrow />
    <styles.TextBlock>
      <styles.Number>{number}</styles.Number>
      <styles.Title>{title}</styles.Title>
    </styles.TextBlock>
  </styles.Wrapper>
);
