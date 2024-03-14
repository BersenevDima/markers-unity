import React from 'react';
import { ColorGroupProvider, Container } from '@/shared';
import { ColorGroupCards } from '@/features';

export const Catalog = () => (
  <Container>
    <ColorGroupProvider>
      <ColorGroupCards />
    </ColorGroupProvider>
  </Container>
);
