import React, { useState } from 'react';
import { Colors } from '@/shared';
import { Checkbox, Wrapper } from './AddToFavorites.styles';

export const AddToFavorites = ({ Icon, width, height }) => {
  const [checked, setChecked] = useState(false);

  const handleChange = () => {
    setChecked(!checked);
  };
  const fill = checked ? Colors.Green : Colors.Dune;
  const background = checked ? Colors.Green : Colors.White;

  return (
    <Wrapper>
      <Checkbox type="checkbox" onChange={handleChange} />
      <Icon fill={fill} background={background} width={width} height={height} />
    </Wrapper>
  );
};
