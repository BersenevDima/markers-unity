import React, { useState } from 'react';
import { Colors, Hearth } from '@/shared';
import { Checkbox, Wrapper } from './AddToFavorites.styles';

export const AddToFavorites = () => {
  const [checked, setChecked] = useState(false);

  const handleChange = () => {
    setChecked(!checked);
  };
  const stroke = checked ? Colors.Green : Colors.Dune;
  const fill = checked ? Colors.Green : Colors.White;

  return (
    <Wrapper>
      <Checkbox type="checkbox" onChange={handleChange} />
      <Hearth fill={fill} stroke={stroke} width={16} height={16} />
    </Wrapper>
  );
};
