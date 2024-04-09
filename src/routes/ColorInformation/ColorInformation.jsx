import React from 'react';
import { ColorInformationHeader } from '@/features/color-information-header/ColorInformationHeader';
import { ColorPreview } from '@/widgets/color-preview';
import { Container, MatchingColorsProvider } from '@/shared';
import { MatchingColors } from '@/entities';
import { MarkerToolbarMenu } from '@/widgets';
import { ColorPaletteList } from '@/features/color-palette-list';

export const ColorInformation = () => (
  <Container>
    <MatchingColorsProvider>
      <ColorInformationHeader />
      <ColorPreview />
      <MarkerToolbarMenu />
      <MatchingColors />
      <ColorPaletteList />
    </MatchingColorsProvider>
  </Container>
);
