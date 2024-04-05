import { Colors } from '@/shared/styles';
import React from 'react';

export const Circle = ({ fill = Colors.Dune, height, width }) => (
  <svg
    width={width}
    height={height}
    viewBox="0 0 6 6"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M0 3C0 1.34315 1.34315 0 3 0C4.65685 0 6 1.34315 6 3C6 4.65685 4.65685 6 3 6C1.34315 6 0 4.65685 0 3Z"
      fill={fill}
      fillOpacity="0.3"
    />
  </svg>
);
