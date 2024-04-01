import React from 'react';
import * as styles from './PaletteCard.styles';

const ColorCoversList = ({ covers }) => (
  <styles.ColorCovers>
    {covers && covers.map(({ id, cover }) => <styles.ColorCoverImage key={id} src={cover} />)}
  </styles.ColorCovers>
);

export const PaletteCard = ({ src, covers, title, number, icon }) => (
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
      <img src={icon} alt="MM" />
    </styles.PaletteSubscribe>
  </styles.Wrapper>
);
