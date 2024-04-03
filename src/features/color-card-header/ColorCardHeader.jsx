import React from 'react';
import { Arrow, Button, ComponentThemes, ThemeSwitcher } from '@/shared';
import * as styles from './ColorCardHeader.styles';

export const ColorCardHeader = ({ abbreviation, title }) => (
  <styles.Wrapper>
    <styles.InfoBlock>
      <Button theme={ComponentThemes.Transparent}>
        <Arrow />
      </Button>
      <styles.TextBlock>
        <styles.Abbreviation>{abbreviation}</styles.Abbreviation>
        <styles.Title>{title}</styles.Title>
      </styles.TextBlock>
    </styles.InfoBlock>
    <ThemeSwitcher />
  </styles.Wrapper>
);
