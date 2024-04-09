import React from 'react';
import { ColorInformationHeader } from '@/features/color-information-header';
import { ColorPreview } from '@/widgets/color-preview';
import { Container, MatchingColorsProvider } from '@/shared';
import { MatchingColors } from '@/entities';

export const ColorInformation = () => (
  <Container>
    <MatchingColorsProvider>
      <MatchingColors />
    </MatchingColorsProvider>
  </Container>
);
