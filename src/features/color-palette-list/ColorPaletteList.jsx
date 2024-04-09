import React from 'react';
import { PaletteCard } from '@/widgets/palette-card';
import { useMatchingColorsContext } from '@/shared';
import { ServerErrorModal } from '@/widgets';
import * as styles from './ColorPaletteList.styles';

export const ColorPaletteList = () => {
  const { data: { data } = {}, isLoading, isError } = useMatchingColorsContext();
  if (isLoading) {
    return <div>Loading...</div>;
  }
  if (isError) {
    <ServerErrorModal />;
  }

  return (
    <styles.Wrapper>
      <styles.TitleWrapper>
        <styles.Title>Палитры с этим цветом</styles.Title>
      </styles.TitleWrapper>
      <styles.PaletteWrapper>
        {data.palettes.map(({ id, cover, colorCovers, title, colorCount }) => (
          <PaletteCard
            key={id}
            src={cover}
            covers={colorCovers}
            title={title}
            number={colorCount}
          />
        ))}
      </styles.PaletteWrapper>
    </styles.Wrapper>
  );
};
