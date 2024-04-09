import React from 'react';
// eslint-disable-next-line import/no-cycle
import { Colors } from '@/shared';

import { AddToCollection } from '@/features/add-to-collection';
import { AddToFavorites } from '@/features/add-to-favorites';
import { BuyMarker } from '@/features/buy-marker';

import * as styles from './Marker.styles';
import { Icons } from './constants';

const MarkerIcon = ({ cover }) => {
  const Icon = Icons[cover];
  return <Icon fill={Colors.Dune} width={12} height={12} />;
};

export const MarkerToolbar = ({ title, cover, inWishList }) => (
  <styles.Wrapper>
    <styles.TitleBlock>
      <MarkerIcon cover={cover} />
      <styles.Title>{title}</styles.Title>
    </styles.TitleBlock>
    <styles.ButtonsBlock>
      <AddToFavorites checked={inWishList} />
      <AddToCollection />
      <BuyMarker />
    </styles.ButtonsBlock>
  </styles.Wrapper>
);
