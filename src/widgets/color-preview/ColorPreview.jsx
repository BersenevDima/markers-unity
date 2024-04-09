import React, { useContext } from 'react';
import { useMatchingColorsContext } from '@/shared';
import * as styles from './ColorPreview.styles';

export const ColorPreview = ({ src }) => {
  const data = useMatchingColorsContext();

  console.log(data);
  return <styles.Preview src={src} alt="Color Information Preview" />;
};
