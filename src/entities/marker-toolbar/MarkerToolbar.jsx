import React from 'react';
import { Colors } from '@/shared';

import { AddToCollection } from '@/features/add-to-collection';
import { AddToFavorites } from '@/features/add-to-favorites';
import { BuyMarker } from '@/features/buy-marker';

import * as styles from './Marker.styles';
import { Icons } from './constants';

const MarkerIcon = ({ cover }) => {
  const Icon = Icons[cover];
  return <Icon fill={Colors.Dune} width={16} height={16} />;
};

export const MarkerToolbar = ({ title, cover }) => (
  <styles.Wrapper>
    <styles.TitleBlock>
      <MarkerIcon cover={cover} />
      <styles.Title>{title}</styles.Title>
    </styles.TitleBlock>
    <styles.ButtonsBlock>
      <AddToFavorites />
      <AddToCollection />
      <BuyMarker />
    </styles.ButtonsBlock>
  </styles.Wrapper>
);
