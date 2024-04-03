import React from 'react';
import { CheckMark } from '@/shared';
import * as styles from './PaletteCard.styles';

const ColorCoversList = ({ covers }) => (
  <styles.ColorCovers>
    {covers && covers.map(({ id, cover }) => <styles.ColorCoverImage key={id} src={cover} />)}
  </styles.ColorCovers>
);

export const PaletteCard = ({ src, covers, title, number }) => (
  <styles.Wrapper>
    <styles.СoverWrapper>
      <styles.CoverBlock>
        <styles.Cover src={src} />
      </styles.CoverBlock>
      <ColorCoversList covers={covers} />
    </styles.СoverWrapper>
    <styles.PaletteSubscribe>
      <styles.TextBlock>
        <styles.Title>{title}</styles.Title>
        <styles.Number>{number}</styles.Number>
      </styles.TextBlock>
      <CheckMark />
    </styles.PaletteSubscribe>
  </styles.Wrapper>
);
