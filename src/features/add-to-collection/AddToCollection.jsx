import React, { useState } from 'react';
import { Checkbox, Text, Wrapper } from './AddToCollection.styles';
import { Icons } from './constants';

export const AddToCollection = ({ backgroundColor, textColor, fill }) => {
  const [active, setActive] = useState(false);

  const Icon = Icons[active];
  const buttonText = active ? 'В коллекции' : 'В мою коллекцию';

  return (
    <Wrapper backgroundColor={backgroundColor}>
      <Checkbox type="checkbox" onChange={() => setActive(!active)} />
      <Icon width={16} height={16} fill={fill} />
      <Text textColor={textColor}>{buttonText}</Text>
    </Wrapper>
  );
};
