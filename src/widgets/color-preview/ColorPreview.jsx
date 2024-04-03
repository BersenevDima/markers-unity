import React from 'react';
import * as styles from './ColorPreview.styles';

export const ColorPreview = ({ src }) => (
  <styles.Preview src={src} alt="Color Information Preview" />
);
