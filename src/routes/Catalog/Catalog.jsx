import React from 'react';
import { Container, SearchInput, Flex, ColorGroupProvider } from '@/shared';
import { Header as CatalogHeader, ColorGroupCards } from '@/features';

export const Catalog = () => (
  <Container>
    <Flex gap="24px" flexdirection="column">
      <ColorGroupProvider>
        <CatalogHeader />
        <SearchInput />
        <ColorGroupCards />
      </ColorGroupProvider>
    </Flex>
  </Container>
);
