import React from 'react';
import { AddToCollection, AddToFavorites, BuyMarker } from '@/features/index';
import { Colors } from '@/shared';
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
