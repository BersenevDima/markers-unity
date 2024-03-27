import React from 'react';
import { ColorInformationHeader } from '@/features/color-information-header';
import { ColorPreview } from '@/widgets/color-preview';
import { Container } from '@/shared';

export const ColorInformation = () => (
  <Container>
    <ColorInformationHeader number="" title="" />
    <ColorPreview src="" />
  </Container>
);
