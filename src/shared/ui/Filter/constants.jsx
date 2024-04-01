import React from 'react';
import * as shared from '../Icons';

export const Icons = {
  Ink: shared.Drop,
  Classic: shared.Square,
  Sketch: shared.Ellipse,
  Ciao: shared.Circle,
  Wide: shared.Oval,
};

export const MarkerIcon = ({ cover, fill }) => {
  const Icon = Icons[cover];
  return <Icon fill={fill} width={7} height={6} />;
};
