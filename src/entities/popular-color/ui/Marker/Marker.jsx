import React from 'react';
import { FillColors, Icons } from './constants';

export const Marker = ({ state, cover }) => {
  const Icon = Icons[cover];

  const fill = FillColors[state];

  return <Icon width={8} height={8} fill={fill} />;
};
