import React from 'react';
import { ColorProvider, Container, SearchInput, Flex } from '@/shared';
import { ColorCards, Header } from '@/features';

export const Catalog = () => (
  <Container>
    <Flex gap="24px" flexDirection="column">
      <ColorProvider>
        <Header />
        <SearchInput />
        <ColorCards />
      </ColorProvider>
    </Flex>
  </Container>
);
