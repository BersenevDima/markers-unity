import { ColorCardHeader, ColorCards, MarkersSeries } from '@/features';
import { ColorCardProvider, Container, Flex, SearchInput } from '@/shared';
import React from 'react';

export const ColorGroups = () => (
  <Container>
    <Flex gap="24px" flexdirection="column">
      <ColorCardProvider>
        <ColorCardHeader />
        <SearchInput />
        <MarkersSeries />
        <ColorCards />
      </ColorCardProvider>
    </Flex>
  </Container>
);
