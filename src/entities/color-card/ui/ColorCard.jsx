import React from 'react';
import { Arrow } from '@/shared/ui/Icons/Arrow';
import { Card, Description, Preview, InfoBlock, TextBlock, Title } from './ColorCard.styles';

export const ColorCard = ({ imgSrc, titleText, descriptionText }) => (
  <Card>
    <Preview src={imgSrc} alt="Color card preview" />
    <InfoBlock>
      <TextBlock>
        <Title>{titleText}</Title>
        <Description>{descriptionText}</Description>
      </TextBlock>
      <Arrow />
    </InfoBlock>
  </Card>
);
