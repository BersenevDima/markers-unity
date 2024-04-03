import React from 'react';
import { Arrow, Button, ComponentThemes } from '@/shared';
import * as styles from './ColorCardHeader.styles';

export const ColorCardHeader = ({ abbreviation, title }) => (
  <styles.Wrapper>
    <Button theme={ComponentThemes.Transparent}>
      <Arrow />
    </Button>
    <styles.TextBlock>
      <styles.Abbreviation>{abbreviation}</styles.Abbreviation>
      <styles.Title>{title}</styles.Title>
    </styles.TextBlock>
  </styles.Wrapper>
);
