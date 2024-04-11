import React from 'react';
// eslint-disable-next-line import/no-cycle
import { MarkerToolbar } from '@/entities';
import { useMatchingColorsContext } from '@/shared';
import * as styles from './MarkerToolbarMenu.styles';
import { ServerErrorModal } from '../server-error-modal';

export const MarkerToolbarMenu = () => {
  const { data: { data } = {}, isLoading, isError } = useMatchingColorsContext();
  if (isLoading) {
    return <div>Loading...</div>;
  }
  if (isError) {
    <ServerErrorModal />;
  }
  return (
    <styles.Wrapper>
      {data.markers.map(({ id, cover, title, inWishList }) => (
        <MarkerToolbar inWishList={inWishList} id={id} cover={cover} title={title} />
      ))}
    </styles.Wrapper>
  );
};
