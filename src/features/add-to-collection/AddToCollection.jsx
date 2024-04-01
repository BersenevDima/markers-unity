import React, { useState } from 'react';
import { Themes } from '@/shared/ui/Button/Button.mixins';
import { Checkbox, Text, Wrapper } from './AddToCollection.styles';
import { Icons } from './constants';

export const AddToCollection = ({ theme, fill, width, height }) => {
  const [active, setActive] = useState(false);

  const Icon = Icons[active];
  const buttonText = active ? 'В коллекции' : 'В мою коллекцию';

  return (
    <Wrapper theme={Themes[theme]}>
      <Checkbox type="checkbox" onChange={() => setActive(!active)} />
      <Icon width={width} height={height} fill={fill} />
      <Text>{buttonText}</Text>
    </Wrapper>
  );
};
