import React from 'react';
import { Arrow } from '@/shared/ui/Icons/Arrow';
import { Card, Abbreviation, Preview, InfoBlock, TextBlock, Title } from './ColorCard.styles';

export const ColorCard = ({ src, abbreviation, title }) => (
  <Card>
    <Preview src={src} alt="Color card preview" />
    <InfoBlock>
      <TextBlock>
        <Abbreviation>{abbreviation}</Abbreviation>
        <Title>{title}</Title>
      </TextBlock>
      <Arrow />
    </InfoBlock>
  </Card>
);
