import React from 'react';
import { Arrow, Paths, useMatchingColorsContext } from '@/shared';
import { Link, useParams } from 'react-router-dom';
import * as styles from './ColorInformationHeader.styles';

export const ColorInformationHeader = () => {
  const { id } = useParams();
  const { data: { data } = {}, isLoading, isError } = useMatchingColorsContext();

  if (isLoading || isError) return undefined;
  return (
    <styles.Wrapper>
      <Link to={`${Paths.Catalog.path}/${id}`}>
        <Arrow />
      </Link>
      <styles.TextBlock>
        <styles.Number>{data.number}</styles.Number>
        <styles.Title>{data.title}</styles.Title>
      </styles.TextBlock>
    </styles.Wrapper>
  );
};
