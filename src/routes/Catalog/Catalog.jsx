import React from 'react';
import { ColorGroupProvider, Container, Flex, SearchInput } from '@/shared';
import { ColorGroupCards } from '@/features';
import { Header as CatalogHeader } from '@/features/header/catalog-header';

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
