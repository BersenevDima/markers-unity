import React from 'react';
// eslint-disable-next-line import/no-cycle
import { getFileLink, useMatchingColorsContext } from '@/shared';
import * as styles from './ColorPreview.styles';

export const ColorPreview = () => {
  const { data: { data } = {}, isLoading, isError } = useMatchingColorsContext();
  if (isLoading || isError) return undefined;
  return <styles.Preview src={getFileLink(data.cover)} alt="Color Information Preview" />;
};
