import React from 'react';
// eslint-disable-next-line import/no-cycle
import { CheckMark, useMatchingColorsContext } from '@/shared';
import * as styles from './PaletteCard.styles';
import { ServerErrorModal } from '../server-error-modal';

const ColorCoversList = () => {
  const { data: { data } = {}, isLoading, isError } = useMatchingColorsContext();
  if (isLoading) {
    return <div>Loading...</div>;
  }
  if (isError) {
    <ServerErrorModal />;
  }
  return (
    <styles.ColorCoversrs>
      {data.palettes.colorCovers.map(({ id, cover }) => (
        <styles.ColorCoverImage key={id} src={cover} />
      ))}
    </styles.ColorCoversrs>
  );
};

export const PaletteCard = ({ cover, colorCovers, title, colorCount }) => (
  <styles.Wrapper>
    <styles.СoverWrapper>
      <styles.CoverBlock>
        <styles.Cover src={cover} />
      </styles.CoverBlock>
      <ColorCoversList covers={colorCovers} />
    </styles.СoverWrapper>
    <styles.PaletteSubscribe>
      <styles.TextBlock>
        <styles.Title>{title}</styles.Title>
        <styles.Number>{colorCount}</styles.Number>
      </styles.TextBlock>
      <CheckMark />
    </styles.PaletteSubscribe>
  </styles.Wrapper>
);
