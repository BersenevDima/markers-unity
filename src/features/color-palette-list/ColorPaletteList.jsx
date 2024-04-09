import React from 'react';
import { PaletteCard } from '@/widgets/palette-card';
import * as styles from './ColorPaletteList.styles';

export const ColorPaletteList = ({ palettes }) => (
  <styles.Wrapper>
    <styles.TitleWrapper>
      <styles.Title>Палитры с этим цветом</styles.Title>
    </styles.TitleWrapper>
    <styles.PaletteWrapper>
      {palettes.map(({ id, src, covers, title, number }) => (
        <PaletteCard key={id} src={src} covers={covers} title={title} number={number} />
      ))}
    </styles.PaletteWrapper>
  </styles.Wrapper>
);
