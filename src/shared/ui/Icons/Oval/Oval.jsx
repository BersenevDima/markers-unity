import React from 'react';
import { Colors } from '@/shared/styles';

export const Oval = ({ fill = Colors.Dune, width, height }) => (
  <svg
    width={width}
    height={height}
    viewBox="0 0 8 5"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M7.49994 2.25C7.49994 3.49264 5.93294 4.5 3.99994 4.5C2.06694 4.5 0.499939 3.49264 0.499939 2.25C0.499939 1.00736 2.06694 0 3.99994 0C5.93294 0 7.49994 1.00736 7.49994 2.25Z"
      fill={fill}
      fillOpacity="0.3"
    />
  </svg>
);
