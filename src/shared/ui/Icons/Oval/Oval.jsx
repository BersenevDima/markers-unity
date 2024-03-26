import React from 'react';
import { Colors } from '@/shared/styles';

export const Oval = ({ fill = Colors.Dune, width, height }) => (
  <svg
    width={width}
    height={height}
    viewBox="0 0 8 2"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M7.5 1C7.5 1.55228 5.933 2 4 2C2.067 2 0.5 1.55228 0.5 1C0.5 0.447715 2.067 0 4 0C5.933 0 7.5 0.447715 7.5 1Z"
      fill={fill}
    />
  </svg>
);
