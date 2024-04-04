import React from 'react';
import { Colors } from '@/shared/styles';

export const Ellipse = ({ fill = Colors.Dune, width, height }) => (
  <svg
    width={width}
    height={height}
    viewBox="0 0 8 2"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M7.49994 1C7.49994 1.55228 5.93294 2 3.99994 2C2.06694 2 0.499939 1.55228 0.499939 1C0.499939 0.447715 2.06694 0 3.99994 0C5.93294 0 7.49994 0.447715 7.49994 1Z"
      fill={fill}
      fillOpacity="0.3"
    />
  </svg>
);
