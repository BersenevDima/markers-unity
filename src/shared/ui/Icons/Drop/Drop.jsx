import { Colors } from '@/shared/styles';
import React from 'react';

export const Drop = ({ fill = Colors.Dune, width, height }) => (
  <svg
    width={width}
    height={height}
    viewBox="0 0 6 8"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M5.51086 4.875C5.51086 6.32475 4.39158 7.5 3.01086 7.5C1.63015 7.5 0.510864 6.32475 0.510864 4.875C0.510864 3.42525 3.01086 0.5 3.01086 0.5C3.01086 0.5 5.51086 3.42525 5.51086 4.875Z"
      fill={fill}
      fillOpacity="0.3"
    />
  </svg>
);
