import React from 'react';
// eslint-disable-next-line import/no-cycle
import { CheckMark, getFileLink, getSuffixByLocale } from '@/shared';
import * as styles from './PaletteCard.styles';

const ColorCoversList = ({ colorCovers }) => (
  <styles.ColorCovers>
    {colorCovers.map((cover) => (
      <styles.ColorCoverImage key={cover} src={getFileLink(cover)} />
    ))}
  </styles.ColorCovers>
);

export const PaletteCard = ({ cover, colorCovers, title, colorCount }) => {
  const suffix = getSuffixByLocale({
    number: colorCount,
  });

  return (
    <styles.Wrapper>
      <styles.СoverWrapper>
        <styles.CoverBlock>
          <styles.Cover src={cover} />
        </styles.CoverBlock>
        <ColorCoversList colorCovers={colorCovers} />
      </styles.СoverWrapper>
      <styles.PaletteSubscribe>
        <styles.TextBlock>
          <styles.Title>{title}</styles.Title>
          <styles.Number>{`${colorCount} цвет${suffix}`}</styles.Number>
        </styles.TextBlock>
        <CheckMark />
      </styles.PaletteSubscribe>
    </styles.Wrapper>
  );
};
