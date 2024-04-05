import React from 'react';
import { MarkerToolbar } from '@/entities';
import * as styles from './MarkerToolbarMenu.styles';

export const MarkerToolbarMenu = ({ markertoolbars }) => (
  <styles.Wrapper>
    {markertoolbars.map(({ cover, title }) => (
      <MarkerToolbar cover={cover} title={title} />
    ))}
  </styles.Wrapper>
);
