import React from 'react';

export const Hearth = ({ width = 25, height = 24, fill, background }) => (
  <svg
    width={width}
    height={height}
    viewBox="0 0 25 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M18.1538 3.5C14.1154 3.5 12.5 7.59091 12.5 7.59091C12.5 7.59091 10.8846 3.5 6.84616 3.5C2.8077 3.5 1.99999 7.19892 1.99999 9.22727C1.99999 15.7483 12.5 21.5 12.5 21.5C12.5 21.5 23 15.6375 23 9.22727C23 7.19892 22.1923 3.5 18.1538 3.5Z"
      stroke={fill}
      fill={background}
      strokeLinejoin="round"
    />
  </svg>
);
