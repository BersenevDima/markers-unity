import React from 'react';
import { Colors } from '@/shared';
import { Icons } from './constants';

const FillColors = {
  Accepted: Colors.Dune,
};

export const MatchingMarker = ({ state, cover }) => {
  const Icon = Icons[cover];

  const fill = FillColors[state];

  return <Icon width={8} height={8} fill={fill} />;
};
