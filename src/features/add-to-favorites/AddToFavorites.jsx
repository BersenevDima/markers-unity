import React, { useState } from 'react';
// eslint-disable-next-line import/no-cycle
import { Colors, Hearth } from '@/shared';
import * as styles from './AddToFavorites.styles';

export const AddToFavorites = ({ inWishList }) => {
  const [checked, setChecked] = useState(false);

  const handleChange = () => {
    setChecked(!checked);
  };
  const stroke = checked ? Colors.Green : Colors.Dune;
  const fill = checked ? Colors.Green : Colors.White;

  return (
    <styles.Wrapper>
      <styles.Checkbox type="checkbox" checked={inWishList} onChange={handleChange} />
      <Hearth fill={fill} stroke={stroke} width={16} height={16} />
    </styles.Wrapper>
  );
};
