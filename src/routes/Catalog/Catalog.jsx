import React from 'react';
import { ColorProvider, Container } from '@/shared';
import { ColorCards } from '@/features';

export const Catalog = () => (
  <Container>
    <ColorProvider>
      <ColorCards />
    </ColorProvider>
  </Container>
);
